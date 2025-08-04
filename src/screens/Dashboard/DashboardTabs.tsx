import * as React from 'react';
import { StatusBar, View, StyleSheet, Text } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { TabView, SceneMap, TabBar, Route } from 'react-native-tab-view';
import InternalPortfolioScreen from './InternalPortfolioScreen';
import ExternalPortfolioScreen from './ExternalPortfolioScreen';
import SecuritySettings from '../Settings/SecuritySettings';
// If you have react-native-linear-gradient installed, uncomment below and use it for background
// import LinearGradient from 'react-native-linear-gradient';

const renderScene = SceneMap({
  internal: InternalPortfolioScreen,
  external: ExternalPortfolioScreen,
  settings: SecuritySettings,
});

export default function DashboardTabs() {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'internal', title: 'Internal Portfolio' },
    { key: 'external', title: 'External Portfolio' },
    { key: 'settings', title: 'Security' },
  ]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" hidden={false} />
      {/* Use LinearGradient if available for a modern background */}
      {/*
      <LinearGradient colors={['#f8fafc', '#e0e7ef']} style={styles.background}>
        ...
      </LinearGradient>
      */}
      <View style={styles.background}>
        <TabView
          style={{ flex: 1 }}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              indicatorStyle={styles.indicator}
              style={styles.tabBar}
              tabStyle={styles.tab}
              activeColor="#2563eb"
              inactiveColor="#64748b"
              pressColor="#e0e7ef"
              renderLabel={({ route, focused }) => {
                const routeWithTitle = route as Route & { title: string };
                return (
                  <Text style={[styles.label, { color: focused ? '#2563eb' : '#64748b' }]}>
                    {routeWithTitle.title}
                  </Text>
                );
              }}
            />
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#f8fafc', // fallback if no LinearGradient
    paddingTop: 0,
  },
  tabBar: {
    backgroundColor: '#fff',
    // borderRadius: 16,
    margin: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  tab: {
    borderRadius: 16,
    minHeight: 48,
  },
  label: {
    color: '#2563eb',
    fontWeight: '700',
    fontSize: 16,
    textTransform: 'capitalize',
  },
  indicator: {
    backgroundColor: '#2563eb',
    height: 4,
    // borderRadius: 2,
    // marginHorizontal: 16,
  },
});