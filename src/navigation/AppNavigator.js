import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import BarraAbas from '../components/BarraAbas';
import InicioScreen from '../screens/InicioScreen';
import AgendamentoListScreen from '../screens/agendamentos/AgendamentoListScreen';
import AgendamentoFormScreen from '../screens/agendamentos/AgendamentoFormScreen';
import PetListScreen from '../screens/pets/PetListScreen';
import PetFormScreen from '../screens/pets/PetFormScreen';
import SobreScreen from '../screens/SobreScreen';

const Tab = createBottomTabNavigator();

const Stack = createNativeStackNavigator();

// Cria a função que desenha o ícone de uma aba
const icone = (nome) => {
  return ({ color, size }) => <MaterialCommunityIcons name={nome} size={size} color={color} />;
};

// Nos formulários não há gesto de voltar: a saída passa pelo modal "Sair sem salvar?"
function PetsStack() {
  return (
    <Stack.Navigator initialRouteName="ListaPets" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ListaPets" component={PetListScreen} />
      <Stack.Screen name="CadastrarPet" component={PetFormScreen} options={{ gestureEnabled: false }} />
    </Stack.Navigator>
  );
}

// A aba Agendar usa o mesmo formulário, mas só para agendamentos novos
function AgendamentosStack() {
  return (
    <Stack.Navigator initialRouteName="ListaAgendamentos" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ListaAgendamentos" component={AgendamentoListScreen} />
      <Stack.Screen name="EditarAgendamento" component={AgendamentoFormScreen} options={{ gestureEnabled: false }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Inicio"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BarraAbas {...props} />}
    >
      <Tab.Screen
        name="Inicio"
        component={InicioScreen}
        options={{ title: 'Início', tabBarIcon: icone('home-outline') }}
      />
      <Tab.Screen
        name="Agendamentos"
        component={AgendamentosStack}
        options={{ title: 'Agendamentos', tabBarIcon: icone('calendar-blank-outline') }}
      />
      <Tab.Screen
        name="Agendar"
        component={AgendamentoFormScreen}
        options={{ title: 'Agendar', tabBarIcon: icone('calendar-plus') }}
      />
      <Tab.Screen
        name="MeusPets"
        component={PetsStack}
        options={{ title: 'Meus Pets', tabBarIcon: icone('paw-outline') }}
      />
      <Tab.Screen
        name="Sobre"
        component={SobreScreen}
        options={{ title: 'Sobre', tabBarIcon: icone('information-outline') }}
      />
    </Tab.Navigator>
  );
}
