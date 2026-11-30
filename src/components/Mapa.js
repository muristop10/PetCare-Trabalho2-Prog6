import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import MapView, { Marker } from 'react-native-maps';
import * as Device from 'expo-device';
import * as Location from 'expo-location';
import { cores, espacos, raios, tipografia } from '../config/theme';

const ZOOM_MINIMO = 0.01; // quanto menor, mais perto

// Região que mostra a clínica e a pessoa ao mesmo tempo
function regiaoComOsDois(clinica, pessoa) {
  return {
    latitude: (clinica.latitude + pessoa.latitude) / 2,
    longitude: (clinica.longitude + pessoa.longitude) / 2,
    latitudeDelta: Math.max(Math.abs(clinica.latitude - pessoa.latitude) * 1.5, ZOOM_MINIMO),
    longitudeDelta: Math.max(Math.abs(clinica.longitude - pessoa.longitude) * 1.5, ZOOM_MINIMO),
  };
}

// Mapa com o pino da clínica e botão que mostra a localização da pessoa (GPS)
export default function Mapa({ latitude, longitude, titulo, descricao }) {
  const [regiao, setRegiao] = useState({
    latitude,
    longitude,
    latitudeDelta: ZOOM_MINIMO,
    longitudeDelta: ZOOM_MINIMO,
  });
  const [location, setLocation] = useState(null);
  const [endereco, setEndereco] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function getCurrentLocation() {
    setErrorMsg(null);

    if (Platform.OS === 'android' && !Device.isDevice) {
      setErrorMsg('A localização não funciona no emulador Android. Teste no celular.');
      return;
    }

    setCarregando(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permissão de localização negada.');
        setCarregando(false);
        return;
      }

      const { coords } = await Location.getCurrentPositionAsync({});
      setLocation(coords);
      setRegiao(regiaoComOsDois({ latitude, longitude }, coords));

      const [local] = await Location.reverseGeocodeAsync(coords);
      setEndereco(local);
    } catch (error) {
      setErrorMsg('Não foi possível obter a localização. Verifique se o GPS está ligado.');
    }
    setCarregando(false);
  }

  return (
    <View style={styles.container}>
      {/* A View arredonda os cantos (o MapView sozinho ignora borderRadius no Android) */}
      <View style={styles.moldura}>
        <MapView style={styles.mapa} region={regiao}>
          <Marker coordinate={{ latitude, longitude }} title={titulo} description={descricao} />
          {location && (
            <Marker
              coordinate={{ latitude: location.latitude, longitude: location.longitude }}
              title="Você está aqui"
              pinColor={cores.primaria}
            />
          )}
        </MapView>
      </View>

      <Button mode="contained" icon="crosshairs-gps" onPress={getCurrentLocation} loading={carregando} disabled={carregando}>
        Obter Localização
      </Button>

      {errorMsg && <Text style={styles.erro}>{errorMsg}</Text>}

      {location && (
        <Text style={styles.texto}>
          Latitude: {location.latitude.toFixed(6)} · Longitude: {location.longitude.toFixed(6)}
        </Text>
      )}

      {endereco && (
        <Text style={styles.texto}>
          Você está em: {endereco.street || 'Rua não encontrada'}, {endereco.district || '-'}, {endereco.city || '-'},{' '}
          {endereco.region || '-'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: espacos.entreCards,
  },
  moldura: {
    width: '100%',
    height: 280,
    borderRadius: raios.mapa,
    overflow: 'hidden',
  },
  mapa: {
    flex: 1,
  },
  texto: {
    ...tipografia.corpoPequeno,
    color: cores.textoSecundario,
  },
  erro: {
    ...tipografia.corpoPequeno,
    color: cores.perigo,
  },
});
