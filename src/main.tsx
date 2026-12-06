import React from 'react';
import ReactDOM from 'react-dom/client';

import { Provider } from 'react-redux';
import { AppRouter } from '@/app/router/AppRouter';

import '@/app/styles/index.css';
import { store } from './app/providers/store-provider/store';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppRouter />
    </Provider>
  </React.StrictMode>,
);
