import { StyleSheet } from 'react-native';
import { Dialog, Portal, Text } from 'react-native-paper';
import BotaoGrande from './BotaoGrande';
import { cores, espacos, raios, tipografia } from '../config/theme';

// Modal de confirmação: botão vermelho (confirmar) e botão de contorno (Cancelar).
// Usado em "Sair sem salvar?" e "Excluir registro?".
export default function DialogoConfirmacao({ visivel, titulo, texto, textoConfirmar, onConfirmar, onCancelar }) {
  return (
    <Portal>
      <Dialog visible={visivel} onDismiss={onCancelar} style={styles.dialogo}>
        <Dialog.Title style={styles.titulo}>{titulo}</Dialog.Title>
        <Dialog.Content>
          <Text style={styles.texto}>{texto}</Text>
        </Dialog.Content>
        <Dialog.Actions style={styles.botoes}>
          <BotaoGrande texto={textoConfirmar} perigo onPress={onConfirmar} style={styles.botao} />
          <BotaoGrande texto="Cancelar" contorno onPress={onCancelar} style={styles.botao} />
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

const styles = StyleSheet.create({
  dialogo: {
    marginHorizontal: espacos.margem,
    borderRadius: raios.modal,
  },
  titulo: {
    ...tipografia.tituloModal,
    color: cores.texto,
  },
  texto: {
    ...tipografia.corpo,
    color: cores.textoSecundario,
  },
  // Um botão embaixo do outro (o padrão do Dialog.Actions é lado a lado)
  botoes: {
    flexDirection: 'column',
    gap: espacos.entreCards,
  },
  // marginRight: 0 tira o espaço que o Dialog.Actions coloca entre os botões
  botao: {
    width: '100%',
    marginRight: 0,
  },
});
