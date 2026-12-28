import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('modeLaneCart');
    return saved ? JSON.parse(saved) : [];
  });

  const [coupon, setCoupon] = useState(() => {
    const saved = localStorage.getItem('modeLaneCoupon');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('modeLaneCart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem('modeLaneCoupon', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('modeLaneCoupon');
    }
  }, [coupon]);

  const addToCart = (product, qty = 1, size = 'M', color = 'Standard') => {
    const effectivePrice = product.discountPrice || product.price;
    const selectedImage = product.images?.[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800';

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product === product._id && item.size === size && item.color === color
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = Math.min(updated[existingIndex].qty + qty, product.countInStock);
        updated[existingIndex] = { ...updated[existingIndex], qty: newQty };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            product: product._id,
            name: product.name,
            image: selectedImage,
            price: effectivePrice,
            countInStock: product.countInStock,
            qty: Math.min(qty, product.countInStock),
            size,
            color,
          },
        ];
      }
    });
  };

  const updateQty = (productId, size, color, qty) => {
    if (qty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product === productId && item.size === size && item.color === color) {
          const validQty = Math.min(qty, item.countInStock);
          return { ...item, qty: validQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId, size, color) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product === productId && item.size === size && item.color === color)
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCoupon(null);
    localStorage.removeItem('modeLaneCart');
    localStorage.removeItem('modeLaneCoupon');
  };

  const applyCoupon = async (code) => {
    try {
      const { data } = await api.post('/coupons/validate', {
        code,
        subtotal: getSubtotal(),
      });
      setCoupon(data);
      return { success: true, message: `Coupon ${data.code} applied: ${data.percentage}% off!` };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Invalid promo code',
      };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const getSubtotal = () => {
    return Math.round(cartItems.reduce((acc, item) => acc + item.price * item.qty, 0) * 100) / 100;
  };

  const subtotal = getSubtotal();
  const discountAmount = coupon
    ? Math.round(((subtotal * coupon.percentage) / 100) * 100) / 100
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  // Free shipping over $150, else $15
  const shippingAmount = subtotal > 150 || subtotal === 0 ? 0 : 15;
  // 8% tax on discounted amount
  const taxAmount = Math.round(discountedSubtotal * 0.08 * 100) / 100;
  const total = Math.round((discountedSubtotal + shippingAmount + taxAmount) * 100) / 100;
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        coupon,
        subtotal,
        discountAmount,
        shippingAmount,
        taxAmount,
        total,
        totalCartCount,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
