import { useEffect, useState } from "react";
import {
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity, 
  Linking
} from "react-native";

export default function HomeScreen() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    console.log("O nome foi atualizado:", nome);
  }, [nome]);

  return (
      <View style={{ flex: 1, backgroundColor: '#8DAA81', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Jardim Secreto</Text>
      
      <Image source={require('../images/LogoJardimSecreto.jpg')} style={{ width: 250, height: 250 }} />

      <Text style={{ textAlign: 'center', marginVertical: 15 }}>Onde a natureza viva seus pequenos segundos.</Text>

      <TouchableOpacity 
        style={{ backgroundColor: '#4A5D23', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 10 }}
        onPress={() => Linking.openURL('')}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Acessar</Text>
      </TouchableOpacity>
    </View>

  );
}