import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SummaryData {
  label: string;
  value: string;
}

interface Props {
  data: SummaryData[];
}

const SummaryCards: React.FC<Props> = ({ data }) => (
  <View style={styles.row}>
    {data.map((item) => (
      <View style={styles.card} key={item.label}>
        <Text style={styles.label}>{item.label}</Text>
        <Text style={styles.value}>{item.value}</Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, flex: 1, marginHorizontal: 4, alignItems: 'center', elevation: 2 },
  label: { fontSize: 14, color: '#888' },
  value: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
});

export default SummaryCards;
