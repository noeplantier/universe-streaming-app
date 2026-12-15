import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function DemoUnavailable() {
  const router = useRouter();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/(tabs)' as any));

  return (
    <View style={styles.screen}>
      <Ionicons name="lock-closed-outline" size={34} color="rgba(255,255,255,0.55)" />
      <Text style={styles.title}>Indisponible en mode démo</Text>
      <Text style={styles.body}>Cette page ne fait pas partie de la démonstration.</Text>
      <TouchableOpacity style={styles.button} onPress={goBack} accessibilityRole="button">
        <Text style={styles.buttonText}>Retour</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 32, backgroundColor: '#070C17' },
  title: { color: '#fff', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  body: { color: 'rgba(255,255,255,0.55)', fontSize: 13, textAlign: 'center' },
  button: { marginTop: 12, paddingHorizontal: 24, paddingVertical: 11, borderRadius: 12, backgroundColor: '#0D2240' },
  buttonText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
