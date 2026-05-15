import React, { createContext, useContext, useState } from 'react';
import { Produit } from '@/types/produit';

export interface CartItem {
  produit: Produit;
  quantite: number;
  periodicite: 'mensuel' | 'annuel';
}

interface CartContextValue {
  items: CartItem[];
  addItem: (produit: Produit, periodicite: 'mensuel' | 'annuel') => void;
  removeItem: (produitId: number) => void;
  updateQuantite: (produitId: number, quantite: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (produit: Produit, periodicite: 'mensuel' | 'annuel') => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.produit.id === produit.id && i.periodicite === periodicite
      );
      if (existing) {
        return prev.map((i) =>
          i.produit.id === produit.id && i.periodicite === periodicite
            ? { ...i, quantite: i.quantite + 1 }
            : i
        );
      }
      return [...prev, { produit, quantite: 1, periodicite }];
    });
  };

  const removeItem = (produitId: number) => {
    setItems((prev) => prev.filter((i) => i.produit.id !== produitId));
  };

  const updateQuantite = (produitId: number, quantite: number) => {
    if (quantite <= 0) { removeItem(produitId); return; }
    setItems((prev) => prev.map((i) => (i.produit.id === produitId ? { ...i, quantite } : i)));
  };

  const clearCart = () => setItems([]);

  const getPrix = (item: CartItem) => {
    const base = item.periodicite === 'mensuel'
      ? parseFloat(item.produit.prix)
      : parseFloat(item.produit.prixAnnuel ?? item.produit.prix) / 12;
    return base * item.quantite;
  };

  const total = items.reduce((sum, item) => sum + getPrix(item), 0);
  const count = items.reduce((sum, item) => sum + item.quantite, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantite, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
