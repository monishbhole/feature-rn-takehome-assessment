import React from 'react';
import { Provider } from 'react-redux';
import store, { persistor } from './redux/store';
import HomeScreen from './screens/HomeScreen';
import { Root } from '@ant-design/react-native';
import { PersistGate } from 'redux-persist/integration/react';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Root>
          <HomeScreen />
        </Root>
      </PersistGate>
    </Provider>
  );
}
