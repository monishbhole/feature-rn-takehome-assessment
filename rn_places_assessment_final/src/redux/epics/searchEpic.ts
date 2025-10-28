import { ofType, ActionsObservable } from 'redux-observable';
import { from, of } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import axios from 'axios';
import { fetchPlaceDetails, fetchPlaceDetailsSuccess, fetchPlaceDetailsError } from '../slices/searchSlice';
import { GOOGLE_API_KEY } from '../../config/constants';

export const fetchPlaceDetailsEpic = (action$: ActionsObservable<any>) =>
  action$.pipe(
    ofType(fetchPlaceDetails.type),
    switchMap((action) => {
      const placeId: string = action.payload;
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_API_KEY}`;
      return from(axios.get(url)).pipe(
        map((res) => fetchPlaceDetailsSuccess(res.data.result)),
        catchError((err) => of(fetchPlaceDetailsError(err.message || 'Unknown error')))
      );
    })
  );

export const rootEpic = fetchPlaceDetailsEpic;
