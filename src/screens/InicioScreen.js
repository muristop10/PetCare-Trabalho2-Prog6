import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import firebase from '../config/firebaseConfig';
import Cabecalho from '../components/Cabecalho';
import MenuNotificacoes from '../components/MenuNotificacoes';
import CartaoAtalho from '../components/CartaoAtalho';
import SecaoServicos from '../components/SecaoServicos';
import { servicosEsteticos, servicosVeterinarios } from '../config/dados';
import { acharProximoAgendamento } from '../utils/agendamentos';
import { cores, espacos, pesos, raios, tipografia } from '../config/theme';

const agendamentosRef = firebase.database().ref('agendamentos');

export default function InicioScreen({ navigation }) {
  const [agendamentos, setAgendamentos] = useState([]);

  useEffect(() => {
    const aoReceberDados = (snapshot) => {
      const dados = snapshot.val() || {};
      const lista = Object.keys(dados).map((id) => ({ id, ...dados[id] }));
      setAgendamentos(lista);
    };

    agendamentosRef.on('value', aoReceberDados);
    return () => agendamentosRef.off('value', aoReceberDados);
  }, []);

  function agendar(servico) {
    navigation.navigate('Agendar', { servico: servico.nome });
  }

  return (
    <View style={styles.tela}>
      <Cabecalho>
        <View style={styles.linhaTopo}>
          <View style={styles.marca}>
            <Image source={require('../../assets/favicon.png')} style={styles.logo} />
            <Text style={styles.textoMarca}>
              Pet<Text style={styles.textoMarcaDestaque}>Care</Text>
            </Text>
          </View>

          <MenuNotificacoes
            agendamento={acharProximoAgendamento(agendamentos)}
            onAbrirAgendamento={() => navigation.navigate('Agendamentos')}
          />
        </View>

        <Text style={styles.saudacao}>Olá! Como podemos cuidar do seu pet hoje?</Text>
      </Cabecalho>

      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        <View style={[styles.blocoComMargem, styles.atalhos]}>
          <CartaoAtalho
            icone="plus"
            titulo="Cadastrar pet"
            onPress={() => navigation.navigate('MeusPets', { screen: 'CadastrarPet', initial: false })}
          />
          <CartaoAtalho
            icone="calendar-blank-outline"
            titulo="Ver agendamentos"
            onPress={() => navigation.navigate('Agendamentos')}
          />
        </View>

        <SecaoServicos titulo="Serviços estéticos" servicos={servicosEsteticos} onAgendar={agendar} />

        <SecaoServicos
          titulo="Serviços veterinários"
          servicos={servicosVeterinarios}
          veterinario
          onAgendar={agendar}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  linhaTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  marca: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: cores.superficie,
    borderRadius: raios.pilula,
    paddingLeft: 6,
    paddingRight: 14,
    paddingVertical: 5,
    marginTop: 12
  },
  logo: {
    width: 28,
    height: 28,
  },
  textoMarca: {
    ...tipografia.marca,
    color: cores.texto,
  },
  textoMarcaDestaque: {
    fontWeight: pesos.negrito,
    color: cores.primaria,
  },
  saudacao: {
    ...tipografia.saudacao,
    color: cores.superficie,
  },
  conteudo: {
    paddingTop: 12,
    paddingBottom: espacos.margem,
    gap: espacos.entreBlocos,
  },
  blocoComMargem: {
    marginHorizontal: espacos.margem,
  },
  atalhos: {
    flexDirection: 'row',
    gap: espacos.entreCards,
  },
});
