import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { cores, raios, tipografia } from '../config/theme';

// Rótulo + Picker. "opcoes" é uma lista de { valor, texto } (ex.: { valor: 'Thor', texto: 'Thor · Cachorro' }).
export default function CampoSelecao({ rotulo, opcoes, valor, onChange, placeholder }) {
  // Se a opção não existe mais na lista (ex.: pet excluído), continua mostrando o valor guardado
  const opcaoExiste = opcoes.some((opcao) => opcao.valor === valor);
  const lista = valor === '' || opcaoExiste ? opcoes : [{ valor, texto: valor }, ...opcoes];

  return (
    <View style={styles.campo}>
      <Text style={styles.rotulo}>{rotulo}</Text>

      <View style={styles.caixa}>
        <Picker
          selectedValue={valor}
          onValueChange={onChange}
          style={styles.picker}
          dropdownIconColor={cores.textoSecundario}
        >
          <Picker.Item label={placeholder} value="" />
          {lista.map((opcao) => (
            <Picker.Item key={opcao.valor} label={opcao.texto} value={opcao.valor} />
          ))}
        </Picker>
      </View>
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
    justifyContent: 'center',
    minHeight: 56,
    overflow: 'hidden',
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.campo,
  },
  picker: {
    color: cores.texto,
    backgroundColor: cores.superficie,
  },
});
