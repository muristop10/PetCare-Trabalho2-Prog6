import { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Divider, List, Modal, Portal, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Cabecalho from './Cabecalho';
import { cores, espacos, pesos, raios, tipografia } from '../config/theme';

// Campo de seleção: ao tocar, abre um modal em tela inteira com as opções.
// "opcoes" é uma lista de { valor, texto } (ex.: { valor: 'Thor', texto: 'Thor · Cachorro' }).
export default function CampoSelecao({ rotulo, opcoes, valor, onChange, placeholder }) {
  const [aberto, setAberto] = useState(false);

  const escolhida = opcoes.find((opcao) => opcao.valor === valor);
  // Se a opção não existe mais na lista (ex.: pet excluído), mostra o valor guardado
  const textoMostrado = escolhida ? escolhida.texto : valor;

  function escolher(opcao) {
    onChange(opcao.valor);
    setAberto(false);
  }

  return (
    <View style={styles.campo}>
      <Text style={styles.rotulo}>{rotulo}</Text>

      <TouchableOpacity style={styles.caixa} onPress={() => setAberto(true)}>
        <Text style={[styles.texto, textoMostrado === '' && styles.vazio]} numberOfLines={1}>
          {textoMostrado || placeholder}
        </Text>
        <MaterialCommunityIcons name="chevron-down" size={24} color={cores.textoSecundario} />
      </TouchableOpacity>

      <Portal>
        <Modal
          visible={aberto}
          onDismiss={() => setAberto(false)}
          style={styles.modal}
          contentContainerStyle={styles.telaInteira}
        >
          <Cabecalho titulo={rotulo} subtitulo={placeholder} onVoltar={() => setAberto(false)} />

          <ScrollView contentContainerStyle={styles.lista}>
            {opcoes.map((opcao) => {
              const marcada = opcao.valor === valor;
              return (
                <View key={opcao.valor}>
                  <List.Item
                    title={opcao.texto}
                    titleStyle={[styles.opcao, marcada && styles.opcaoMarcada]}
                    right={() => (
                      <MaterialCommunityIcons
                        name={marcada ? 'radiobox-marked' : 'radiobox-blank'}
                        size={24}
                        color={marcada ? cores.primaria : cores.textoSecundario}
                      />
                    )}
                    onPress={() => escolher(opcao)}
                  />
                  <Divider style={styles.divisor} />
                </View>
              );
            })}

            {opcoes.length === 0 && <Text style={styles.semOpcoes}>Nenhuma opção disponível.</Text>}
          </ScrollView>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    gap: 8,
  },
  rotulo: {
    ...tipografia.rotuloCampo,
    color: cores.texto,
  },
  caixa: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingLeft: 16,
    paddingRight: 12,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.campo,
  },
  texto: {
    ...tipografia.corpo,
    flex: 1,
    color: cores.texto,
  },
  vazio: {
    color: cores.textoSecundario,
  },
  // Tira as margens que o Modal do Paper deixa em cima e embaixo
  modal: {
    marginTop: 0,
    marginBottom: 0,
  },
  telaInteira: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    paddingTop: 8,
    paddingBottom: espacos.margem,
    paddingHorizontal: 8,
  },
  opcao: {
    ...tipografia.corpoMedio,
    fontSize: 16,
    color: cores.texto,
  },
  opcaoMarcada: {
    fontWeight: pesos.seminegrito,
    color: cores.primaria,
  },
  divisor: {
    backgroundColor: cores.borda,
  },
  semOpcoes: {
    ...tipografia.corpo,
    color: cores.textoSecundario,
    textAlign: 'center',
    marginTop: espacos.margem,
  },
});
