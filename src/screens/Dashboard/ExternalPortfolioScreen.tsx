import React from 'react';
import { View, StyleSheet } from 'react-native';
import SummaryCards from '../../components/portfolio/SummaryCards';
import AssetPieChart from '../../components/portfolio/AssetPieChart';
import HoldingsList from '../../components/portfolio/HoldingsList';
import { dummyExternalData } from '../../features/portfolio/dummyData';

const ExternalPortfolioScreen: React.FC = () => (
  <View style={styles.container}>
    <SummaryCards data={dummyExternalData.summary} />
    <AssetPieChart data={dummyExternalData.allocation} />
    <HoldingsList data={dummyExternalData.holdings} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

export default ExternalPortfolioScreen;
