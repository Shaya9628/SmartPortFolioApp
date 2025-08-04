import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
interface AllocationData {
  label: string;
  value: number;
  color: string;
}

interface Props {
  data: AllocationData[];
}

const AssetPieChart: React.FC<Props> = ({ data }) => {
  // react-native-chart-kit expects an array of objects with name, population, color, legendFontColor, legendFontSize
  const chartData = data.map(item => ({
    name: item.label,
    population: item.value,
    color: item.color,
    legendFontColor: '#333',
    legendFontSize: 14,
  }));
  const chartWidth = Math.min(Dimensions.get('window').width - 40, 320);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Asset Allocation</Text>
      <PieChart
        data={chartData}
        width={chartWidth}
        height={160}
        chartConfig={{
          color: () => '#333',
          labelColor: () => '#333',
        }}
        accessor={'population'}
        backgroundColor={'transparent'}
        paddingLeft={0}
        hasLegend={false}
        center={[0, 0]}
        absolute
      />
      <View style={styles.legend}>
        {data.map((item) => (
          <View key={item.label} style={styles.legendRow}>
            <View style={[styles.legendColor, { backgroundColor: item.color }]} />
            <Text style={styles.legendLabel}>{item.label}: {item.value}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  legend: { marginTop: 8 },
  legendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  legendColor: { width: 16, height: 16, borderRadius: 8, marginRight: 8 },
  legendLabel: { fontSize: 14 },
});

export default AssetPieChart;
