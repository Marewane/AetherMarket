'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Button, 
  Card, 
  CardContent, 
  CardMedia, 
  Rating, 
  Typography 
} from '@mui/material';
import { 
  Search as SearchIcon, 
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Bolt as BoltIcon,
  Percent as PercentIcon,
  Devices as DevicesIcon,
  Palette as PaletteIcon,
  Checkroom as CheckroomIcon,
  Chair as ChairIcon,
  AutoStories as BooksIcon,
  WorkspacePremium as CollectiblesIcon
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMarketplace } from '@/context/MarketplaceContext';

export default function Home() {
  const { products, addToCart, userListings, incrementClicks } = useMarketplace();
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Pick top 4 products as featured
  const featuredProducts = products.slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/catalog');
    }
  };

  const categories = [
    { name: 'Electronics', gradient: 'from-blue-50 to-indigo-50/40', icon: <DevicesIcon className="text-blue-600" sx={{ fontSize: 32 }} /> },
    { name: 'Digital Art', gradient: 'from-pink-50 to-purple-50/40', icon: <PaletteIcon className="text-pink-600" sx={{ fontSize: 32 }} /> },
    { name: 'Apparel', gradient: 'from-emerald-50 to-teal-50/40', icon: <CheckroomIcon className="text-emerald-600" sx={{ fontSize: 32 }} /> },
    { name: 'Furniture', gradient: 'from-amber-50 to-orange-50/40', icon: <ChairIcon className="text-amber-600" sx={{ fontSize: 32 }} /> },
    { name: 'Collectibles', gradient: 'from-violet-50 to-purple-50/40', icon: <CollectiblesIcon className="text-violet-600" sx={{ fontSize: 32 }} /> },
    { name: 'Books', gradient: 'from-cyan-50 to-teal-50/40', icon: <BooksIcon className="text-cyan-600" sx={{ fontSize: 32 }} /> }
  ].map(cat => ({
    ...cat,
    count: products.filter(p => p.category === cat.name).length
  }));

  const totalViews = userListings.reduce((sum, item) => sum + item.views, 0);
  const totalClicks = userListings.reduce((sum, item) => sum + item.clicks, 0);
  const conversionRate = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';
  const totalEarnings = userListings.reduce((sum, item) => sum + (item.price * (item.salesCount || 0)), 0);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow">
        <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 border-b border-slate-200 bg-white">
          {/* Glowing orbs background */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-10 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200/80 rounded-full px-4 py-1.5 text-xs text-brand-violet font-semibold uppercase tracking-wider backdrop-blur-md">
              <TrendingUpIcon fontSize="small" /> The Future of Commerce is Here
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-tight text-slate-900">
              Discover, Buy, & Sell Anything in the{' '}
              <span className="text-gradient">Aether</span>
            </h1>
            
            <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Explore high-fidelity items, digital art assets, fashion, and custom electronics in a modern design ecosystem. Listed by builders, for builders.
            </p>

            {/* Glowing Search Bar */}
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto">
              <div className="relative flex items-center p-1 bg-white border border-slate-250/80 focus-within:border-brand-violet/60 focus-within:shadow-[0_0_25px_rgba(139,92,246,0.1)] rounded-2xl transition-all duration-300 backdrop-blur-xl">
                <div className="pl-4 text-slate-400 pointer-events-none">
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  placeholder="Search products, brands, digital assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 py-3 pl-3 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 text-base"
                />
                <button
                  type="submit"
                  className="bg-brand-violet hover:bg-brand-violet/90 text-white font-medium px-6 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-brand-violet/10 text-sm md:text-base cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Popular tags */}
            <div className="flex flex-wrap justify-center items-center gap-2 max-w-2xl mx-auto text-sm text-slate-500">
              <span>Popular Categories:</span>
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={`/catalog?category=${encodeURIComponent(cat.name)}`}
                  className="bg-slate-100 border border-slate-200 text-slate-600 hover:text-brand-violet hover:border-brand-violet hover:bg-white px-3.5 py-1 rounded-full transition-all duration-200 text-xs"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
          <div className="text-center md:text-left mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Browse by Category</h2>
              <p className="text-slate-500 text-sm mt-1">Curated item segments tailored to modern builders.</p>
            </div>
            <Link href="/catalog" className="text-sm font-semibold text-brand-violet hover:text-brand-pink transition-colors">
              Explore All Products &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link 
                key={cat.name} 
                href={`/catalog?category=${encodeURIComponent(cat.name)}`}
                className={`group flex items-center p-6 bg-gradient-to-r ${cat.gradient} border border-slate-200 hover:border-brand-violet/30 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300`}
              >
                <div className="mr-4 group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg group-hover:text-brand-violet transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {cat.count}+ items available
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
          <div className="text-center md:text-left mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Trending Collections</h2>
              <p className="text-slate-500 text-sm mt-1">Highly requested products and community drops.</p>
            </div>
            <Link href="/catalog" className="text-sm font-semibold text-brand-violet hover:text-brand-pink transition-colors">
              View Entire Catalog &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card 
                key={product.id}
                className="group flex flex-col h-full bg-white border border-slate-200 hover:border-brand-violet/40 hover:shadow-lg transition-all duration-300 overflow-hidden rounded-2xl"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                  <Link href={`/product/${product.id}`} onClick={() => incrementClicks(product.id)}>
                    <CardMedia
                      component="img"
                      image={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </Link>
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-100 text-xs text-brand-emerald px-2.5 py-0.5 rounded-full font-semibold shadow-sm">
                    {product.condition}
                  </div>
                </div>

                {/* Details */}
                <CardContent className="flex flex-col flex-grow p-4 space-y-2">
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                    {product.category}
                  </span>
                  
                  <Link href={`/product/${product.id}`} onClick={() => incrementClicks(product.id)} className="hover:text-brand-violet transition-colors">
                    <Typography className="font-bold text-slate-800 text-base line-clamp-1">
                      {product.title}
                    </Typography>
                  </Link>

                  <div className="flex items-center space-x-1.5">
                    <Rating value={product.rating} precision={0.1} readOnly size="small" />
                    <span className="text-xs text-slate-500 font-medium">({product.reviewsCount})</span>
                  </div>

                  <div className="pt-2 mt-auto flex items-center justify-between">
                    <span className="text-lg font-extrabold text-slate-900">${product.price.toFixed(2)}</span>
                    
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="bg-brand-violet/10 hover:bg-brand-violet text-brand-violet hover:text-white border border-brand-violet/20 hover:border-brand-violet text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                    >
                      Add +
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Callout Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-50/20 via-white to-pink-50/20 border border-slate-200/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center gap-8 shadow-sm">
            <div className="absolute -top-24 -left-24 w-[250px] h-[250px] bg-brand-violet/5 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-[250px] h-[250px] bg-brand-pink/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex-1 space-y-6 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Unlock Your Earning Potential. <br />
                <span className="text-gradient">List Your Items Today.</span>
              </h2>
              <p className="text-slate-655 text-sm sm:text-base leading-relaxed">
                Whether it is high-tech gear, digital illustrations, or pre-loved designer products, list them in seconds. We offer a flat 0% listing fee, premium search discovery, and instant payments.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-brand-emerald">
                    <PercentIcon fontSize="small" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">0% Commision</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-brand-blue">
                    <BoltIcon fontSize="small" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Instant Listing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center text-brand-pink">
                    <SecurityIcon fontSize="small" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Safe Sandbox Payments</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link href="/sell" passHref legacyBehavior>
                  <Button variant="contained" className="bg-brand-violet hover:bg-brand-violet/90 text-white font-semibold py-2.5 px-6 rounded-xl shadow-md border-0">
                    Go to Dashboard
                  </Button>
                </Link>
                <Link href="/catalog" passHref legacyBehavior>
                  <Button variant="outlined" className="border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 font-semibold py-2.5 px-6 rounded-xl">
                    Browse All Products
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex-1 relative w-full aspect-video lg:aspect-auto lg:h-[280px] bg-white/80 border border-slate-200 rounded-2xl overflow-hidden glassmorphism flex flex-col justify-center p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-slate-500">YOUR SELLER ACTIVITY</span>
                  <span className="bg-brand-emerald/10 text-brand-emerald text-[10px] font-bold px-2 py-0.5 rounded-full">ACTIVE</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl text-center">
                    <p className="text-slate-400 text-[10px] font-semibold uppercase">Earnings</p>
                    <p className="text-gradient font-black text-lg mt-1">${totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                  <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl text-center">
                    <p className="text-slate-400 text-[10px] font-semibold uppercase">Views</p>
                    <p className="text-slate-700 font-bold text-lg mt-1">{totalViews.toLocaleString('en-US')}</p>
                  </div>
                  <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl text-center">
                    <p className="text-slate-400 text-[10px] font-semibold uppercase">Conversion</p>
                    <p className="text-slate-700 font-bold text-lg mt-1">{conversionRate}%</p>
                  </div>
                </div>
                <div className="text-center text-xs text-slate-400 italic mt-2">
                  "Live activity data based on your dashboard metrics."
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
