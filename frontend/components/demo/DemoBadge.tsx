import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DemoBadge() {
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + 2 }]}>
      <View style={styles.pill} accessibilityLabel="Mode démo : données fictives">
        <View style={styles.dot} />
        <Text style={styles.text}>MODE DÉMO</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 9999 },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10,
    backgroundColor: 'rgba(7,12,23,0.82)',
    borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(245,200,66,0.45)',
  },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#F5C842' },
  text: { color: '#F5C842', fontSize: 8.5, fontWeight: '800', letterSpacing: 1.4 },
});
