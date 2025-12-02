import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import Map from './components/map';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Map />
    </NavigationContainer>
  );
}
