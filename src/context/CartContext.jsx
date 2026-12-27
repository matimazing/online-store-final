import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/helpers.js';

const CartContext = createContext(null);

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ],
      };
    }
    case 'REMOVE':
      return { items: state.items.filter((item) => item.id !== action.payload.id) };
    case 'SET_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state;
      return { items: state.items.map((item) => (item.id === id ? { ...item, quantity } : item)) };
    }
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

const init = () => ({ items: readStorage(STORAGE_KEYS.cart, []) });

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, init);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, state.items);
  }, [state.items]);

  // функции стабильны (useCallback) — иначе React.memo у CartItem / ProductCard был бы бесполезен
  const addItem = useCallback((product) => dispatch({ type: 'ADD', payload: { product } }), []);
  const removeItem = useCallback((id) => dispatch({ type: 'REMOVE', payload: { id } }), []);
  const setQuantity = useCallback(
    (id, quantity) => dispatch({ type: 'SET_QUANTITY', payload: { id, quantity } }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const value = useMemo(
    () => ({
      items: state.items,
      totalCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    }),
    [state.items, addItem, removeItem, setQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart нужно вызывать внутри <CartProvider>');
  return context;
}
