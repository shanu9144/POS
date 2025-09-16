import React from 'react';
import { Provider } from 'react-redux';
import { store } from './stores';
import POS from './pages/POS';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

export default function App() {
  return (
    <Provider store={store}>
      <div className="p-4">
        <h1 className="text-2xl font-bold">POS System</h1>
        <div className="grid grid-cols-1 gap-4 mt-4">
          <POS />
          <Inventory />
          <Orders />
          <Reports />
          <Admin />
        </div>
      </div>
    </Provider>
  );
}


