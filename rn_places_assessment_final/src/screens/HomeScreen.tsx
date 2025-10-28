import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, useColorScheme } from 'react-native';
import PlacesSearch from '../components/PlacesSearch';
import MapDisplay from '../components/MapDisplay';
import PlaceCard from '../components/PlaceCard';
import { Button, WingBlank, List, Text, ActivityIndicator, Toast } from '@ant-design/react-native';
import { useSelector, useDispatch } from 'react-redux';
import { clearHistory } from '../redux/slices/searchSlice';
import { persistor } from '../redux/store';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const dispatch = useDispatch();
  const history = useSelector((s: any) => s.search.history);
  const loading = useSelector((s: any) => s.search.loading);
  const error = useSelector((s: any) => s.search.error);
  const placeDetails = useSelector((s: any) => s.search.placeDetails);

  React.useEffect(() => {
    if (error) Toast.fail(error, 2);
  }, [error]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: isDark ? '#0b1220' : '#f3f4f6' }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <WingBlank size='lg'>
          <Text style={[styles.title, { color: isDark ? '#fff' : '#111' }]}>Find My Place</Text>
          <PlacesSearch />
          {loading && <ActivityIndicator toast text='Loading place details...' />}
          <MapDisplay isDark={isDark} />
          <PlaceCard details={placeDetails} isDark={isDark} />
          <Button type='warning' onPress={() => dispatch(clearHistory())}>Clear History</Button>
          <List>
            {history.length === 0 && <List.Item>No recent searches</List.Item>}
            {history.slice(0,12).map((h: any) => <List.Item key={h.id}>{h.name}</List.Item>)}
          </List>
        </WingBlank>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontSize: 28, fontWeight: '700', marginTop: 12 }
});
