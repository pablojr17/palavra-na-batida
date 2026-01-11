import { useRouter } from 'expo-router';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AudioService from './services/AudioService';


export default function Index() {
  const router = useRouter();
const handleStart = async () => {
  await AudioService.init(); // 🎵 desbloqueia o áudio
  await AudioService.play(); // 🎵 começa aqui (tap do usuário)
  router.push('/game')
};
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#191919'
      }}
    >
      <StatusBar backgroundColor="#292929" barStyle="light-content" />
     

      <TouchableOpacity
        style={styles.button}
        onPress={() => handleStart()}
      >
        <Text style={styles.buttonText}>INICIAR</Text>
      </TouchableOpacity>
 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F4F4'
  },
  logo: {
    width: 220,
    height: 220,
    marginBottom: 40
  },
  button: {
    backgroundColor: '#00C853',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 12
  },
  buttonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold'
  }
});