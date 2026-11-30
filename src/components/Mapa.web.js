import { Text } from 'react-native-paper';

// O react-native-maps só funciona no celular. O Expo usa este arquivo sozinho na web,
// para o resto do app continuar abrindo no navegador.
export default function Mapa() {
  return <Text>O mapa está disponível no celular (Android ou iOS).</Text>;
}
