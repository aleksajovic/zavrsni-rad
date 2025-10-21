import React from 'react';
import { CartProvider } from './components/cartContext';
import { DrawerProvider } from './components/DrawerContext';
import Ruta from './Routes'; 
import { CartDrawer } from './components/CartDrawer';

function App() {
  return (
    <CartProvider>
      <DrawerProvider>
        <div className="App">
          <Ruta /> 
          <CartDrawer /> 
        </div>
      </DrawerProvider>
    </CartProvider>
  );
}

export default App;
