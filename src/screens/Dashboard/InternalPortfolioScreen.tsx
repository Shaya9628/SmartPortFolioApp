import React from 'react';
import { View, StyleSheet } from 'react-native';
import SummaryCards from '../../components/portfolio/SummaryCards';
import AssetPieChart from '../../components/portfolio/AssetPieChart';
import HoldingsList from '../../components/portfolio/HoldingsList';
import { dummyInternalData } from '../../features/portfolio/dummyData';

const InternalPortfolioScreen: React.FC = () => (
  <View style={styles.container}>
    <SummaryCards data={dummyInternalData.summary} />
    <AssetPieChart data={dummyInternalData.allocation} />
    <HoldingsList data={dummyInternalData.holdings} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

export default InternalPortfolioScreen;
