import React, { useEffect } from 'react';
import { Drawer, Typography, IconButton, Button } from '@material-tailwind/react';
import { useCart } from './cartContext';
import { useDrawer } from './DrawerContext';

export function CartDrawer() {
  const { cartItems, removeItemFromCart, clearCart } = useCart();
  const { drawerOpen, closeDrawer } = useDrawer();

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <Drawer
      placement="right"
      open={drawerOpen}
      onClose={closeDrawer}
      className="p-6 w-80 bg-gray-50"
    >
      <div className="flex items-center justify-between mb-6">
        <Typography variant="h5" color="blue-gray">
          Korpa
        </Typography>
        <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </IconButton>
      </div>
      {cartItems.length > 0 ? (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-4 mb-4"
            >
              <div>
                <Typography color="gray" className="text-sm">
                  {item.naziv} ({item.size})
                </Typography>
                <Typography color="gray" className="text-sm">
                  {item.cena} RSD x {item.quantity}
                </Typography>
              </div>
              <Button
                size="sm"
                variant="outlined"
                onClick={() => removeItemFromCart(item.id)}
              >
                Ukloni
              </Button>
            </div>
          ))}
          <div className="flex items-center justify-between mt-6">
            <Typography color="blue-gray" className="font-medium">
              Ukupno:
            </Typography>
            <Typography color="blue-gray" className="font-medium">
              {cartItems.reduce((total, item) => total + item.cena * item.quantity, 0)} RSD
            </Typography>
          </div>
          <Button
            fullWidth
            variant="gradient"
            color="red"
            className="mt-4"
            onClick={clearCart}
          >
            Očisti korpu
          </Button>
        </div>
      ) : (
        <Typography color="gray" className="text-center">
          Vaša korpa je prazna.
        </Typography>
      )}
    </Drawer>
  );
}
