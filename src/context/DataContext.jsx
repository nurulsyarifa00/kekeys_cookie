import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_PO_PERIODS, INITIAL_ORDERS } from '../data/mockData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  // 1. Products state
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('kekeys_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  // 2. PO Periods state
  const [poPeriods, setPoPeriods] = useState(() => {
    const saved = localStorage.getItem('kekeys_po_periods');
    return saved ? JSON.parse(saved) : INITIAL_PO_PERIODS;
  });

  // 3. Orders state
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('kekeys_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // 4. Customer cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('kekeys_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('kekeys_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kekeys_po_periods', JSON.stringify(poPeriods));
  }, [poPeriods]);

  useEffect(() => {
    localStorage.setItem('kekeys_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kekeys_cart', JSON.stringify(cart));
  }, [cart]);

  // Active PO helper
  const activePeriod = poPeriods.find((p) => p.status === 'Terbuka') || null;

  // Product Operations
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      isActive: true,
    };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  const deleteProduct = (id) => {
    // Check if product is in existing orders
    const hasOrders = orders.some((ord) =>
      ord.items.some((item) => item.productId === id)
    );
    if (hasOrders) {
      // Soft disable to preserve historical order reference as per PRD Rule 10
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isActive: false } : p))
      );
      return { softDeleted: true, message: 'Produk dinonaktifkan (diarsipkan) karena memiliki riwayat pesanan.' };
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      return { softDeleted: false, message: 'Produk berhasil dihapus.' };
    }
  };

  // PO Period Operations
  const addPoPeriod = (newPeriod) => {
    const period = {
      ...newPeriod,
      id: `po-${Date.now()}`,
    };
    // If setting to Terbuka, optionally close others or allow active
    setPoPeriods((prev) => [period, ...prev]);
    return period;
  };

  const updatePoPeriod = (id, updatedData) => {
    setPoPeriods((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  const deletePoPeriod = (id) => {
    setPoPeriods((prev) => prev.filter((p) => p.id !== id));
  };

  // Order Operations
  const createOrder = ({ customer, items, source = 'Online', periodId }) => {
    const period = poPeriods.find((p) => p.id === periodId) || activePeriod;
    const periodName = period ? period.name : 'PO Umum';

    const totalAmount = items.reduce((acc, curr) => acc + curr.subtotal, 0);

    const newOrder = {
      id: `ORD-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      periodId: period ? period.id : null,
      periodName,
      source, // 'Online' | 'WhatsApp'
      customer,
      items: items.map((i) => ({ ...i })),
      totalAmount,
      paymentStatus: 'Belum Dibayar',
      paymentDetails: {
        recordedAt: null,
        amount: 0,
        note: '',
      },
      shipmentStatus: 'Belum Dikirim',
      shipmentDetails: {
        courier: '',
        shippedAt: null,
        trackingNumber: '',
        note: '',
      },
    };

    // Deduct stock for each variant
    setProducts((prevProducts) =>
      prevProducts.map((prod) => {
        const orderItem = items.find((it) => it.productId === prod.id);
        if (!orderItem) return prod;

        return {
          ...prod,
          variants: prod.variants.map((v) => {
            const vItem = items.find((it) => it.productId === prod.id && it.variantId === v.id);
            if (!vItem) return v;
            return {
              ...v,
              stock: Math.max(0, v.stock - vItem.quantity),
            };
          }),
        };
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  // Payment Operations
  const updatePayment = (orderId, { status, amount, note, recordedAt }) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        return {
          ...ord,
          paymentStatus: status,
          paymentDetails: {
            amount: amount !== undefined ? amount : ord.paymentDetails.amount,
            recordedAt: recordedAt || (status === 'Sudah Dibayar' ? new Date().toISOString() : null),
            note: note !== undefined ? note : ord.paymentDetails.note,
          },
        };
      })
    );
  };

  // Shipment Operations
  const updateShipment = (orderId, { status, courier, trackingNumber, note, shippedAt }) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        return {
          ...ord,
          shipmentStatus: status,
          shipmentDetails: {
            courier: courier !== undefined ? courier : ord.shipmentDetails.courier,
            trackingNumber: trackingNumber !== undefined ? trackingNumber : ord.shipmentDetails.trackingNumber,
            shippedAt: shippedAt || (status === 'Sudah Dikirim' ? new Date().toISOString() : null),
            note: note !== undefined ? note : ord.shipmentDetails.note,
          },
        };
      })
    );
  };

  // Cart operations for customer flow
  const addToCart = (product, variant, quantity = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          subtotal: newQty * variant.price,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            productId: product.id,
            productName: product.name,
            productImage: product.image,
            variantId: variant.id,
            variantLabel: variant.label,
            price: variant.price,
            quantity,
            subtotal: quantity * variant.price,
          },
        ];
      }
    });
  };

  const updateCartQuantity = (variantId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.variantId === variantId
          ? { ...item, quantity, subtotal: quantity * item.price }
          : item
      )
    );
  };

  const removeFromCart = (variantId) => {
    setCart((prev) => prev.filter((item) => item.variantId !== variantId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Reset to initial dummy data
  const resetToDefaultData = () => {
    setProducts(INITIAL_PRODUCTS);
    setPoPeriods(INITIAL_PO_PERIODS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    localStorage.removeItem('kekeys_products');
    localStorage.removeItem('kekeys_po_periods');
    localStorage.removeItem('kekeys_orders');
    localStorage.removeItem('kekeys_cart');
  };

  return (
    <DataContext.Provider
      value={{
        products,
        poPeriods,
        orders,
        cart,
        activePeriod,
        addProduct,
        updateProduct,
        deleteProduct,
        addPoPeriod,
        updatePoPeriod,
        deletePoPeriod,
        createOrder,
        updatePayment,
        updateShipment,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        resetToDefaultData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
