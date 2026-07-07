'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  rating: number;
  reviewsCount: number;
  sellerName: string;
  sellerRating: number;
  dateAdded: string;
  views: number;
  clicks: number;
  isUserListing?: boolean;
  salesCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

interface MarketplaceContextType {
  products: Product[];
  cart: CartItem[];
  userListings: Product[];
  user: User | null;
  themeMode: 'light' | 'dark';
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewsCount' | 'sellerName' | 'sellerRating' | 'dateAdded' | 'views' | 'clicks' | 'isUserListing' | 'salesCount'>) => void;
  deleteProduct: (id: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkoutCart: () => void;
  incrementViews: (productId: string) => void;
  incrementClicks: (productId: string) => void;
  toggleThemeMode: () => void;
  login: (email: string, name: string) => void;
  logout: () => void;
}

const defaultProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'AeroSpace Max ANC Headphones',
    description: 'Next-generation active noise cancellation with hybrid titanium drivers. Provides up to 60 hours of high-fidelity spatial audio playback and immersive bass.',
    price: 349.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.8,
    reviewsCount: 142,
    sellerName: 'Aura Electronics',
    sellerRating: 4.9,
    dateAdded: '2026-06-20',
    views: 1240,
    clicks: 340
  },
  {
    id: 'prod-2',
    title: 'CyberPunk Mech Keyboard V2',
    description: 'Hot-swappable mechanical switches with customized OLED display and ambient bottom-glow RGB lighting. CNC milled aluminum frame in a matte black finish.',
    price: 189.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.7,
    reviewsCount: 89,
    sellerName: 'RetroTech Co.',
    sellerRating: 4.6,
    dateAdded: '2026-06-25',
    views: 850,
    clicks: 198
  },
  {
    id: 'prod-3',
    title: 'Nebula Digital Art Canvas',
    description: 'An interactive 27-inch digital canvas with matte glare-free glass. Seamlessly streams NFT art, digital illustrations, and motion graphics in UHD 4K.',
    price: 499.00,
    category: 'Digital Art',
    imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&auto=format&fit=crop&q=80',
    condition: 'Like New',
    rating: 4.9,
    reviewsCount: 36,
    sellerName: 'PixelAlchemy',
    sellerRating: 4.8,
    dateAdded: '2026-07-01',
    views: 932,
    clicks: 154
  },
  {
    id: 'prod-4',
    title: 'Chronos Minimalist Watch',
    description: 'Swiss-movement quartz watch housed in surgical-grade stainless steel with sapphire crystal glass and interchangeable top-grain Italian leather straps.',
    price: 220.00,
    category: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.5,
    reviewsCount: 57,
    sellerName: 'Chronos Lab',
    sellerRating: 4.7,
    dateAdded: '2026-06-15',
    views: 520,
    clicks: 88
  },
  {
    id: 'prod-5',
    title: 'Vortex Ergonomic Task Chair',
    description: 'Custom mesh office chair engineered with 4D armrests, full-dynamic lumbar adaptation, and synchronous recline tension control for high productivity.',
    price: 649.99,
    category: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80',
    condition: 'Like New',
    rating: 4.6,
    reviewsCount: 65,
    sellerName: 'Spacetech Design',
    sellerRating: 4.5,
    dateAdded: '2026-07-03',
    views: 710,
    clicks: 120
  },
  {
    id: 'prod-6',
    title: 'Spectra VR Headset Ultra',
    description: 'Wireless VR headset featuring dual 2K micro-OLED displays, advanced pass-through mixed reality cameras, and precise hand-tracking controllers.',
    price: 899.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.9,
    reviewsCount: 112,
    sellerName: 'Aura Electronics',
    sellerRating: 4.9,
    dateAdded: '2026-07-05',
    views: 2430,
    clicks: 560
  },
  {
    id: 'prod-7',
    title: 'NeoClassic Distressed Leather Jacket',
    description: 'Premium heavyweight cowhide leather jacket with quilted thermal lining, heavy-duty YKK brass zippers, and subtle vintage distressed styling details.',
    price: 295.00,
    category: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80',
    condition: 'Good',
    rating: 4.4,
    reviewsCount: 48,
    sellerName: 'Vanguard Vintage',
    sellerRating: 4.3,
    dateAdded: '2026-06-18',
    views: 430,
    clicks: 72
  },
  {
    id: 'prod-8',
    title: 'Aether Smart Wellness Ring',
    description: 'Discreet titanium ring tracking 24/7 heart rate, sleep quality, blood oxygen, and activity levels. Synergizes with our mobile app without any monthly subscription fees.',
    price: 279.00,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.6,
    reviewsCount: 71,
    sellerName: 'You (Aether Seller)',
    sellerRating: 4.8,
    dateAdded: '2026-07-06',
    views: 1150,
    clicks: 290,
    isUserListing: true,
    salesCount: 4
  },
  {
    id: 'prod-9',
    title: 'Quantum VR Tracker Pro',
    description: 'High-precision SteamVR tracking sensor nodes with 360-degree coverage and zero latency for dynamic body tracking.',
    price: 149.00,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.7,
    reviewsCount: 22,
    sellerName: 'Vortex VR',
    sellerRating: 4.8,
    dateAdded: '2026-07-07',
    views: 310,
    clicks: 45
  },
  {
    id: 'prod-10',
    title: 'Aether Solid Oak Desk',
    description: 'Minimalist solid oak writing desk with built-in hidden cable management tray and clean metal support framing.',
    price: 399.99,
    category: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.8,
    reviewsCount: 33,
    sellerName: 'You (Aether Seller)',
    sellerRating: 4.5,
    dateAdded: '2026-07-06',
    views: 450,
    clicks: 72,
    isUserListing: true,
    salesCount: 3
  },
  {
    id: 'prod-11',
    title: 'Neon Cyberpunk Digital Canvas',
    description: 'Vibrant abstract geometry digital artwork print. Pre-framed in a matte black high-density polymer frame.',
    price: 89.00,
    category: 'Digital Art',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.5,
    reviewsCount: 14,
    sellerName: 'PixelAlchemy',
    sellerRating: 4.8,
    dateAdded: '2026-07-04',
    views: 290,
    clicks: 39
  },
  {
    id: 'prod-12',
    title: 'Urban Commuter Waterproof Backpack',
    description: 'Weatherproof heavy-duty nylon backpack containing dedicated pockets for standard 16-inch laptops, tablets, and water bottles.',
    price: 110.00,
    category: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.6,
    reviewsCount: 45,
    sellerName: 'Vanguard Vintage',
    sellerRating: 4.3,
    dateAdded: '2026-07-05',
    views: 530,
    clicks: 110
  },
  {
    id: 'prod-13',
    title: 'Classic Leather Retro Watch',
    description: 'Classic analog dial watch complete with surgical steel chassis and vintage brown leather straps.',
    price: 175.00,
    category: 'Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&auto=format&fit=crop&q=80',
    condition: 'Like New',
    rating: 4.4,
    reviewsCount: 19,
    sellerName: 'Chronos Lab',
    sellerRating: 4.7,
    dateAdded: '2026-07-03',
    views: 210,
    clicks: 32
  },
  {
    id: 'prod-14',
    title: 'Precision Capture Drone 4K',
    description: 'GPS drone equipped with a 4K camera and 3-axis mechanical gimbal stabilizer. Up to 31 minutes flight time.',
    price: 599.00,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.8,
    reviewsCount: 62,
    sellerName: 'Aura Electronics',
    sellerRating: 4.9,
    dateAdded: '2026-07-07',
    views: 890,
    clicks: 198
  },
  {
    id: 'prod-15',
    title: 'Abstract Fluid Geometry Canvas',
    description: 'Acrylic paint canvas poster print depicting geometric interactions of color and shape.',
    price: 75.00,
    category: 'Digital Art',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.7,
    reviewsCount: 8,
    sellerName: 'PixelAlchemy',
    sellerRating: 4.8,
    dateAdded: '2026-07-02',
    views: 145,
    clicks: 22
  },
  {
    id: 'prod-16',
    title: 'Velvet Ergonomic Armchair',
    description: 'Extremely soft velvet padded armchair containing solid beech wood legs and custom curved support framing.',
    price: 249.99,
    category: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80',
    condition: 'Good',
    rating: 4.6,
    reviewsCount: 29,
    sellerName: 'Spacetech Design',
    sellerRating: 4.5,
    dateAdded: '2026-07-01',
    views: 610,
    clicks: 98
  },
  {
    id: 'prod-17',
    title: 'Vintage Handheld Game Console',
    description: 'Original classic 8-bit handheld gaming console. Screen is in pristine shape, fully working, and comes preloaded with standard retro games.',
    price: 150.00,
    category: 'Collectibles',
    imageUrl: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800&auto=format&fit=crop&q=80',
    condition: 'Good',
    rating: 4.7,
    reviewsCount: 16,
    sellerName: 'RetroTech Co.',
    sellerRating: 4.6,
    dateAdded: '2026-07-05',
    views: 180,
    clicks: 29
  },
  {
    id: 'prod-18',
    title: 'Rare Holographic Card',
    description: 'Mint condition limited-edition holographic cards. Encased in clear acrylic protective display casing with official grading certificates.',
    price: 299.99,
    category: 'Collectibles',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.9,
    reviewsCount: 4,
    sellerName: 'Vanguard Vintage',
    sellerRating: 4.3,
    dateAdded: '2026-07-06',
    views: 320,
    clicks: 85
  },
  {
    id: 'prod-19',
    title: 'Vintage Wood Vinyl Player',
    description: 'Belt-driven retro vinyl record player housed in polished wood styling with built-in stereo speakers and Bluetooth pairing backup.',
    price: 180.00,
    category: 'Collectibles',
    imageUrl: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&auto=format&fit=crop&q=80',
    condition: 'Like New',
    rating: 4.6,
    reviewsCount: 22,
    sellerName: 'Vanguard Vintage',
    sellerRating: 4.3,
    dateAdded: '2026-07-02',
    views: 450,
    clicks: 68
  },
  {
    id: 'prod-20',
    title: 'Classic Metal Miniature Car',
    description: 'Precision die-cast miniature replicas of classic sports cars. Hand-painted detailing with workable steering mechanics.',
    price: 45.00,
    category: 'Collectibles',
    imageUrl: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.8,
    reviewsCount: 11,
    sellerName: 'Vortex VR',
    sellerRating: 4.8,
    dateAdded: '2026-07-07',
    views: 90,
    clicks: 14
  },
  {
    id: 'prod-21',
    title: 'Designing Tomorrow Concept Book',
    description: 'Prestige hardback book illustrating science-fiction architectures, industrial concepts, and futuristic design methodologies.',
    price: 55.00,
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.9,
    reviewsCount: 18,
    sellerName: 'PixelAlchemy',
    sellerRating: 4.8,
    dateAdded: '2026-07-06',
    views: 240,
    clicks: 50
  },
  {
    id: 'prod-22',
    title: 'NextJS 16 Production Architectures',
    description: 'A comprehensive handbook mapping out serverside rendering, cache patterns, routing, and high-load Next.js project deployments.',
    price: 49.99,
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.8,
    reviewsCount: 35,
    sellerName: 'Aether Labs',
    sellerRating: 4.8,
    dateAdded: '2026-07-05',
    views: 610,
    clicks: 142
  },
  {
    id: 'prod-23',
    title: 'Classic Sci-Fi Anthologies',
    description: 'Gold-leaf leatherbound collector edition comprising retro sci-fi novels and speculative short stories.',
    price: 35.00,
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=80',
    condition: 'Like New',
    rating: 4.7,
    reviewsCount: 9,
    sellerName: 'Chronos Lab',
    sellerRating: 4.7,
    dateAdded: '2026-07-03',
    views: 130,
    clicks: 18
  },
  {
    id: 'prod-24',
    title: 'Minimalist UI/UX Design Bible',
    description: 'Practical visual design methodologies, typography rules, layout systems, and responsive design systems.',
    price: 29.00,
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&auto=format&fit=crop&q=80',
    condition: 'New',
    rating: 4.6,
    reviewsCount: 27,
    sellerName: 'Spacetech Design',
    sellerRating: 4.5,
    dateAdded: '2026-07-04',
    views: 410,
    clicks: 95
  }
];

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [userListings, setUserListings] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem('aether_products');
      const storedCart = localStorage.getItem('aether_cart');
      const storedListings = localStorage.getItem('aether_listings');
      const storedUser = localStorage.getItem('aether_user');
      const storedTheme = localStorage.getItem('aether_theme');

      let currentProducts = defaultProducts;
      if (storedProducts) {
        const parsed = JSON.parse(storedProducts);
        // Force refresh if they have older seeded data, or if migration is needed to add salesCount
        const needsMigration = parsed.length < 20 || !parsed.some((p: any) => p.salesCount !== undefined);
        if (needsMigration) {
          setProducts(defaultProducts);
          localStorage.setItem('aether_products', JSON.stringify(defaultProducts));
          currentProducts = defaultProducts;
        } else {
          setProducts(parsed);
          currentProducts = parsed;
        }
      } else {
        setProducts(defaultProducts);
        localStorage.setItem('aether_products', JSON.stringify(defaultProducts));
        currentProducts = defaultProducts;
      }

      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }

      if (storedListings) {
        const parsedListings = JSON.parse(storedListings);
        const needsMigration = parsedListings.length > 0 && !parsedListings.some((p: any) => p.salesCount !== undefined);
        if (needsMigration) {
          const initialUserListings = currentProducts.filter(p => p.isUserListing);
          setUserListings(initialUserListings);
          localStorage.setItem('aether_listings', JSON.stringify(initialUserListings));
        } else {
          setUserListings(parsedListings);
        }
      } else {
        const initialUserListings = currentProducts.filter(p => p.isUserListing);
        setUserListings(initialUserListings);
        localStorage.setItem('aether_listings', JSON.stringify(initialUserListings));
      }

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      if (storedTheme === 'dark' || storedTheme === 'light') {
        setThemeMode(storedTheme);
      }
    } catch (e) {
      console.error("Failed to load local storage data:", e);
      setProducts(defaultProducts);
    }
    setIsLoaded(true);
  }, []);

  // Save changes to local storage
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('aether_products', JSON.stringify(products));
  }, [products, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('aether_cart', JSON.stringify(cart));
  }, [cart, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('aether_listings', JSON.stringify(userListings));
  }, [userListings, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    if (user) {
      localStorage.setItem('aether_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aether_user');
    }
  }, [user, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('aether_theme', themeMode);
  }, [themeMode, isLoaded]);

  const addProduct = (newProd: Omit<Product, 'id' | 'rating' | 'reviewsCount' | 'sellerName' | 'sellerRating' | 'dateAdded' | 'views' | 'clicks' | 'isUserListing' | 'salesCount'>) => {
    const freshProduct: Product = {
      ...newProd,
      id: `user-prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      sellerName: user ? user.name : 'You (Aether Seller)',
      sellerRating: 5.0,
      dateAdded: new Date().toISOString().split('T')[0],
      views: 0,
      clicks: 0,
      isUserListing: true,
      salesCount: 0
    };

    setProducts(prev => [freshProduct, ...prev]);
    setUserListings(prev => [freshProduct, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setUserListings(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutCart = () => {
    setProducts(prev =>
      prev.map(p => {
        const cartItem = cart.find(item => item.product.id === p.id);
        if (cartItem) {
          const currentSales = p.salesCount || 0;
          return { ...p, salesCount: currentSales + cartItem.quantity };
        }
        return p;
      })
    );
    setUserListings(prev =>
      prev.map(p => {
        const cartItem = cart.find(item => item.product.id === p.id);
        if (cartItem) {
          const currentSales = p.salesCount || 0;
          return { ...p, salesCount: currentSales + cartItem.quantity };
        }
        return p;
      })
    );
    setCart([]);
  };

  const incrementViews = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, views: p.views + 1 } : p))
    );
    setUserListings(prev =>
      prev.map(p => (p.id === productId ? { ...p, views: p.views + 1 } : p))
    );
  };

  const incrementClicks = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, clicks: p.clicks + 1 } : p))
    );
    setUserListings(prev =>
      prev.map(p => (p.id === productId ? { ...p, clicks: p.clicks + 1 } : p))
    );
  };

  const toggleThemeMode = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const login = (email: string, name: string) => {
    setUser({
      name,
      email,
      isLoggedIn: true
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <MarketplaceContext.Provider value={{
      products,
      cart,
      userListings,
      user,
      themeMode,
      addProduct,
      deleteProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      checkoutCart,
      incrementViews,
      incrementClicks,
      toggleThemeMode,
      login,
      logout
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
