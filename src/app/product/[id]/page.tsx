'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Rating, 
  Button, 
  Card, 
  CardContent, 
  CardMedia,
  Breadcrumbs, 
  Typography,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon, 
  ShoppingCart as ShoppingCartIcon,
  LocalMall as BuyIcon,
  Visibility as EyeIcon,
  TouchApp as ClickIcon,
  CalendarToday as DateIcon,
  ShieldOutlined as ShieldIcon,
  WorkspacePremiumOutlined as PremiumIcon,
  Warning as WarningIcon
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMarketplace, Product } from '@/context/MarketplaceContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { products, addToCart, incrementViews } = useMarketplace();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  const id = params.id as string;
  const product = products.find(p => p.id === id);

  // Increment views on load
  useEffect(() => {
    if (product) {
      incrementViews(product.id);
      setActiveImage(product.imageUrl);
    }
  }, [id, product?.id]);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="flex justify-center">
            <WarningIcon className="text-amber-500" sx={{ fontSize: 60 }} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
          <p className="text-slate-500 text-sm max-w-sm">
            The item you are looking for does not exist or has been removed by the seller.
          </p>
          <Link href="/catalog" passHref legacyBehavior>
            <Button variant="contained" className="bg-brand-violet hover:bg-brand-violet/90 text-white rounded-lg">
              Back to Catalog
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Find similar items (same category, different ID)
  const similarItems = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push('/cart');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-850 font-sans">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        {/* Navigation & Breadcrumbs */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
          <Link 
            href="/catalog" 
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowBackIcon fontSize="small" /> Back to Explore
          </Link>
          
          <Breadcrumbs className="text-slate-400 text-xs">
            <Link href="/" className="hover:underline text-slate-400">Home</Link>
            <Link href="/catalog" className="hover:underline text-slate-400">Marketplace</Link>
            <Typography className="text-slate-700 text-xs truncate max-w-xs">{product.title}</Typography>
          </Breadcrumbs>
        </div>

        {/* Core details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full rounded-2xl bg-white border border-slate-200 overflow-hidden relative group shadow-sm">
              <img 
                src={activeImage} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-white/95 border border-slate-100 text-xs text-brand-emerald px-3 py-1 rounded-full font-bold shadow-sm">
                {product.condition}
              </div>
            </div>

            {/* Micro Gallery Thumbnails */}
            <div className="flex gap-3">
              {[product.imageUrl, 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&auto=format&fit=crop&q=80'].slice(0, product.category === 'Electronics' ? 3 : 1).map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(url)}
                  className={`w-20 h-16 rounded-xl border overflow-hidden bg-slate-100 hover:opacity-100 transition-all ${
                    activeImage === url 
                      ? 'border-brand-violet opacity-100 ring-2 ring-brand-violet/20' 
                      : 'border-slate-200 opacity-60'
                  }`}
                >
                  <img src={url} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Actions and Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-violet uppercase tracking-wider bg-brand-violet/10 border border-brand-violet/20 px-3 py-1 rounded-full">
                {product.category}
              </span>
              
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {product.title}
              </h1>

              <div className="flex items-center space-x-2">
                <Rating value={product.rating} precision={0.1} readOnly size="small" />
                <span className="text-sm font-semibold text-slate-700">
                  {product.rating} <span className="text-slate-400 font-normal">({product.reviewsCount} verified reviews)</span>
                </span>
              </div>
            </div>

            <Divider className="border-slate-200" />

            {/* Price display */}
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-semibold uppercase">Market Price</span>
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-black text-slate-900">${product.price.toFixed(2)}</span>
                <span className="text-xs text-brand-emerald font-semibold uppercase bg-emerald-500/10 px-2 py-0.5 rounded">
                  0% Seller Fees
                </span>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed">
              {product.description}
            </p>

            <Divider className="border-slate-200" />

            {/* Quantity Selector and CTA buttons */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-400 font-semibold uppercase">Quantity</span>
                <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-semibold text-sm text-slate-800">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button 
                  onClick={handleAddToCart}
                  variant="outlined" 
                  startIcon={<ShoppingCartIcon />}
                  className="border-brand-violet hover:bg-brand-violet/10 text-brand-violet py-3 rounded-xl font-bold transition-all duration-200"
                >
                  Add to Cart
                </Button>
                <Button 
                  onClick={handleBuyNow}
                  variant="contained" 
                  startIcon={<BuyIcon />}
                  className="bg-gradient-to-r from-brand-violet to-brand-pink hover:opacity-95 text-white py-3 rounded-xl font-bold shadow-md border-0"
                >
                  Buy Now
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-3 shadow-sm">
              <div className="flex items-start gap-3">
                <PremiumIcon className="text-brand-violet mt-0.5" fontSize="small" />
                <div>
                  <h4 className="text-xs font-bold text-slate-700">Sandbox Verified Listing</h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">This listing has been fully seeded and verified for immediate sandbox testing.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldIcon className="text-brand-pink mt-0.5" fontSize="small" />
                <div>
                  <h4 className="text-xs font-bold text-slate-700">Zero Commissions Guarantee</h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">We charge no listing fees. All profits go straight to the seller.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications and Seller details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-slate-200">
          {/* Specifications */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Technical Specifications</h3>
            
            <TableContainer component={Paper} className="bg-white border border-slate-200 rounded-2xl shadow-none">
              <Table size="small">
                <TableBody>
                  <TableRow className="border-b border-slate-100">
                    <TableCell className="text-slate-400 font-medium py-3 border-slate-100">Condition</TableCell>
                    <TableCell className="text-slate-700 font-bold py-3 border-slate-100 text-right">{product.condition}</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-slate-100">
                    <TableCell className="text-slate-400 font-medium py-3 border-slate-100">Category</TableCell>
                    <TableCell className="text-slate-700 font-bold py-3 border-slate-100 text-right">{product.category}</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-slate-100">
                    <TableCell className="text-slate-400 font-medium py-3 border-slate-100">Seller Name</TableCell>
                    <TableCell className="text-slate-700 font-bold py-3 border-slate-100 text-right">{product.sellerName}</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-slate-100">
                    <TableCell className="text-slate-400 font-medium py-3 border-slate-100">Date Listed</TableCell>
                    <TableCell className="text-slate-700 font-mono py-3 border-slate-100 text-right">{product.dateAdded}</TableCell>
                  </TableRow>
                  <TableRow className="border-none">
                    <TableCell className="text-slate-400 font-medium py-3 border-none">Listing Views / Clicks</TableCell>
                    <TableCell className="text-slate-700 font-mono py-3 border-none text-right">
                      {product.views} views &middot; {product.clicks} clicks
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </div>

          {/* Seller Profile Summary */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Merchant Profile</h3>
            
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-violet to-brand-pink flex items-center justify-center font-bold text-lg text-white">
                  {product.sellerName.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{product.sellerName}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Rating value={product.sellerRating} precision={0.1} readOnly size="small" />
                    <span className="text-xs text-slate-500 font-semibold">{product.sellerRating} Merchant Rating</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center border-t border-b border-slate-100 py-4">
                <div>
                  <p className="text-slate-400 text-[10px] font-semibold uppercase">Total Sales</p>
                  <p className="text-slate-700 font-bold text-lg mt-0.5">850+</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-semibold uppercase">Reputation</p>
                  <p className="text-brand-emerald font-bold text-lg mt-0.5">99.8%</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-xs font-semibold py-2 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 transition-colors">
                  Contact Merchant
                </button>
                <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-xs font-semibold py-2 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 transition-colors">
                  View All Listings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Items */}
        {similarItems.length > 0 && (
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Related Products</h3>
              <p className="text-slate-500 text-xs mt-1">Recommended items based on the current category.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {similarItems.map((item) => (
                <Card 
                  key={item.id}
                  className="group flex flex-col h-full bg-white border border-slate-200 hover:border-brand-violet/40 hover:shadow-lg transition-all duration-300 overflow-hidden rounded-2xl"
                >
                  <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                    <Link href={`/product/${item.id}`}>
                      <CardMedia
                        component="img"
                        image={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                    </Link>
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-100 text-xs text-brand-emerald px-2.5 py-0.5 rounded-full font-semibold shadow-sm">
                      {item.condition}
                    </div>
                  </div>

                  <CardContent className="flex flex-col flex-grow p-4 space-y-2">
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                      {item.category}
                    </span>
                    
                    <Link href={`/product/${item.id}`} className="hover:text-brand-violet transition-colors">
                      <Typography className="font-bold text-slate-800 text-base line-clamp-1">
                        {item.title}
                      </Typography>
                    </Link>

                    <div className="pt-2 mt-auto flex items-center justify-between">
                      <span className="text-base font-extrabold text-slate-900">${item.price.toFixed(2)}</span>
                      
                      <button
                        onClick={() => addToCart(item, 1)}
                        className="bg-brand-violet/10 hover:bg-brand-violet text-brand-violet hover:text-white border border-brand-violet/20 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
