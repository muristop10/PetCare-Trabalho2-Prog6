import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePreventRemove } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import firebase from '../../config/firebaseConfig';
import { CLOUDINARY_UPLOAD_PRESET, CLOUDINARY_UPLOAD_URL } from '../../config/cloudinary';
import Cabecalho from '../../components/Cabecalho';
import CampoTexto from '../../components/CampoTexto';
import CampoOpcoes from '../../components/CampoOpcoes';
import BotaoGrande from '../../components/BotaoGrande';
import DialogoConfirmacao from '../../components/DialogoConfirmacao';
import { especies, sexos } from '../../config/dados';
import { dataNascimentoValida, mascararData } from '../../utils/datas';
import { cores, espacos, tipografia } from '../../config/theme';

const petsRef = firebase.database().ref('pets');

const petVazio = { nome: '', especie: '', raca: '', dataNascimento: '', sexo: '', foto: '' };

// Serve para cadastrar e para editar: se vier um pet nos parâmetros da rota, é edição
export default function PetFormScreen({ navigation, route }) {
  const petOriginal = route.params?.pet ?? petVazio;
  const editando = Boolean(route.params?.pet);

  const [nome, setNome] = useState(petOriginal.nome);
  const [especie, setEspecie] = useState(petOriginal.especie);
  const [raca, setRaca] = useState(petOriginal.raca);
  const [dataNascimento, setDataNascimento] = useState(petOriginal.dataNascimento);
  const [sexo, setSexo] = useState(petOriginal.sexo);
  const fotoOriginal = petOriginal.foto || ''; // pets antigos não têm foto
  const [fotoUri, setFotoUri] = useState(fotoOriginal);
  const [salvo, setSalvo] = useState(false);
  const [salvando, setSalvando] = useState(false);
  // Ação de sair que ficou esperando a resposta do modal (null = modal fechado)
  const [saidaPendente, setSaidaPendente] = useState(null);

  const alterado =
    nome !== petOriginal.nome ||
    especie !== petOriginal.especie ||
    raca !== petOriginal.raca ||
    dataNascimento !== petOriginal.dataNascimento ||
    sexo !== petOriginal.sexo ||
    fotoUri !== fotoOriginal;

  const podeSalvar = nome.trim() !== '' && especie !== '' && sexo !== '' && dataNascimentoValida(dataNascimento);

  // Segura qualquer saída da tela (seta, Cancelar, voltar do Android) se houver algo alterado
  usePreventRemove(alterado && !salvo, ({ data }) => {
    setSaidaPendente(data.action);
  });

  // Depois de salvar, espera a tela atualizar (sem o bloqueio acima) e volta para a lista
  useEffect(() => {
    if (salvo) {
      navigation.goBack();
    }
  }, [salvo, navigation]);

  async function escolherFoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setFotoUri(result.assets[0].uri);
    }
  }

  // Envia a foto para o Cloudinary e devolve o endereço dela na nuvem
  async function uploadFoto(id, imageUri) {
    const formData = new FormData();
    // A data no nome evita conflito com a foto antiga (o upload unsigned não sobrescreve)
    const nomeFoto = 'pet_' + id + '_' + Date.now();

    formData.append('file', {
      uri: imageUri,
      type: 'image/jpeg',
      name: nomeFoto + '.jpg',
    });
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('public_id', 'fotos_pets/' + nomeFoto);

    const result = await fetch(CLOUDINARY_UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });
    const resultado = await result.json();

    if (!result.ok) {
      throw new Error(resultado.error ? resultado.error.message : 'Falha ao enviar a foto.');
    }
    return resultado.secure_url;
  }

  // Envia a foto (se mudou), grava no Firebase e só volta para a lista se deu certo
  async function salvar() {
    setSalvando(true);
    try {
      const id = editando ? petOriginal.id : petsRef.push().key;
      const foto = fotoUri !== fotoOriginal ? await uploadFoto(id, fotoUri) : fotoOriginal;
      const pet = { nome: nome.trim(), especie, raca: raca.trim(), dataNascimento, sexo, foto };

      await petsRef.child(id).update(pet);
      setSalvo(true);
    } catch (error) {
      alert('Erro ao salvar: ' + error.message);
    }
    setSalvando(false);
  }

  function sairSemSalvar() {
    navigation.dispatch(saidaPendente);
    setSaidaPendente(null);
  }

  return (
    <View style={styles.tela}>
      <Cabecalho
        titulo={editando ? 'Editar pet' : 'Cadastrar pet'}
        subtitulo="Preencha os dados do seu pet"
        onVoltar={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.foto} onPress={escolherFoto} disabled={salvando}>
          {fotoUri ? (
            <Image source={{ uri: fotoUri }} style={styles.imagem} />
          ) : (
            <View style={styles.circuloFoto}>
              <MaterialCommunityIcons name="camera-outline" size={28} color={cores.primaria} />
            </View>
          )}
          <Text style={styles.textoFoto}>{fotoUri ? 'Trocar foto' : 'Adicionar foto'}</Text>
        </TouchableOpacity>

        <CampoTexto rotulo="Nome" valor={nome} onChangeText={setNome} placeholder="Ex.: Thor" />

        <CampoOpcoes rotulo="Espécie" opcoes={especies} valor={especie} onChange={setEspecie} />

        <CampoTexto rotulo="Raça" valor={raca} onChangeText={setRaca} placeholder="Ex.: Golden Retriever" />

        <View style={styles.linha}>
          <CampoTexto
            rotulo="Data de nascimento"
            valor={dataNascimento}
            onChangeText={(texto) => setDataNascimento(mascararData(texto))}
            placeholder="DD/MM/AAAA"
            icone="calendar-blank-outline"
            keyboardType="number-pad"
            maxLength={10}
            style={styles.metade}
          />
          <CampoOpcoes
            rotulo="Sexo"
            opcoes={sexos}
            valor={sexo}
            onChange={setSexo}
            esticar
            style={styles.metade}
          />
        </View>

        <View style={styles.linha}>
          <BotaoGrande texto="Cancelar" contorno onPress={() => navigation.goBack()} style={styles.metade} />
          <BotaoGrande
            texto="Salvar pet"
            onPress={salvar}
            disabled={!podeSalvar || salvando}
            carregando={salvando}
            style={styles.metade}
          />
        </View>
      </ScrollView>

      <DialogoConfirmacao
        visivel={saidaPendente !== null}
        titulo="Sair sem salvar?"
        texto="Tem certeza que deseja sair da tela sem salvar o registro?"
        textoConfirmar="Sair"
        onConfirmar={sairSemSalvar}
        onCancelar={() => setSaidaPendente(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingHorizontal: espacos.margem,
    paddingTop: 16,
    paddingBottom: espacos.margem,
    gap: espacos.entreCampos,
  },
  foto: {
    alignItems: 'center',
    gap: 8,
  },
  imagem: {
    width: 84,
    height: 84,
    borderRadius: 42,
  },
  circuloFoto: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cores.primaria,
    backgroundColor: cores.primariaSuave,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoFoto: {
    ...tipografia.rotuloBotao,
    color: cores.primaria,
  },
  linha: {
    flexDirection: 'row',
    gap: espacos.entreCards,
  },
  metade: {
    flex: 1,
  },
});
