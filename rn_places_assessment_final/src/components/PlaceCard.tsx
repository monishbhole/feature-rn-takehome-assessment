import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, Flex } from '@ant-design/react-native';

export default function PlaceCard({ details, isDark }: { details: any; isDark: boolean }) {
  if (!details) return null;
  return (
    <Card style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
      <Card.Body>
        <Flex direction='column'>
          <Text style={styles.title}>{details.name}</Text>
          {details.formatted_address && <Text style={styles.address}>{details.formatted_address}</Text>}
          {details.rating && <Text>Rating: {details.rating} ({details.user_ratings_total || 0})</Text>}
        </Flex>
      </Card.Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, overflow: 'hidden', marginHorizontal: 12 },
  cardLight: { backgroundColor: '#ffffff' },
  cardDark: { backgroundColor: '#111827' },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  address: { color: '#6b7280', marginBottom: 8 }
});
