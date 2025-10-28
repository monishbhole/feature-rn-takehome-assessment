import React, { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useDispatch } from 'react-redux';
import { addResult, setSelectedPlace, fetchPlaceDetails } from '../redux/slices/searchSlice';
import { GOOGLE_API_KEY } from '../config/constants';

export default function PlacesSearch({ placeholder = 'Search places' }: { placeholder?: string }) {
  const dispatch = useDispatch();
  const ref = useRef<any>();

  return (
    <View style={styles.container}>
      <GooglePlacesAutocomplete
        ref={ref}
        placeholder={placeholder}
        fetchDetails={true}
        onPress={(data: any, details: any = null) => {
          const place = {
            place_id: data.place_id,
            description: data.description,
            name: data.structured_formatting?.main_text || data.description,
            details,
          };
          dispatch(addResult(place));
          dispatch(setSelectedPlace(place));
          dispatch(fetchPlaceDetails(data.place_id));
        }}
        query={{
          key: GOOGLE_API_KEY,
          language: 'en',
        }}
        styles={{
          textInputContainer: { backgroundColor: 'transparent', paddingHorizontal: 8 },
          textInput: { height: 44, fontSize: 16, borderRadius: 8, paddingHorizontal: 12, backgroundColor: '#fff' },
          listView: { backgroundColor: '#fff' }
        }}
        enablePoweredByContainer={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 8, zIndex: 999 }
});
