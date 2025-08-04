import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

interface Holding {
  name: string;
  amount: string;
  value: string;
}

interface Props {
  data: Holding[];
}

const HoldingsList: React.FC<Props> = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.title}>Holdings</Text>
    <FlatList
      data={data}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.amount}>{item.amount}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No holdings</Text>}
    />
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { flex: 2, fontSize: 14 },
  amount: { flex: 1, fontSize: 14, textAlign: 'right' },
  value: { flex: 1, fontSize: 14, textAlign: 'right' },
  empty: { textAlign: 'center', color: '#888', marginTop: 16 },
});

export default HoldingsList;
