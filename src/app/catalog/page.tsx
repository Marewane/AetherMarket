'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardMedia,
  Rating,
  Slider,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Button,
  Typography
} from '@mui/material';
import {
  FilterList as FilterIcon,
  Clear as ClearIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMarketplace, Product } from '@/context/MarketplaceContext';

function CatalogContent() {
  const { products, addToCart, incrementClicks } = useMarketplace();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Filter & Sort States
  const [searchVal, setSearchVal] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [conditions, setConditions] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [category, searchVal, priceRange, conditions, sortBy]);

  // Sync state with URL params
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const urlSearch = searchParams.get('search');
    
    if (urlCategory) {
      setCategory(urlCategory);
    } else {
      setCategory('All');
    }

    if (urlSearch) {
      setSearchVal(urlSearch);
    } else {
      setSearchVal('');
    }
  }, [searchParams]);

  // Handle condition checkboxes
  const handleConditionChange = (cond: string) => {
    setConditions(prev => 
      prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
    );
  };

  const handlePriceRangeChange = (event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  const handleProductClick = (product: Product) => {
    incrementClicks(product.id);
  };

  const resetFilters = () => {
    setCategory('All');
    setSearchVal('');
    setPriceRange([0, 1000]);
    setConditions([]);
    setSortBy('featured');
    // Clear URL params
    router.push('/catalog');
  };

  // Filter Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchVal.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchVal.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesCondition = conditions.length === 0 || conditions.includes(product.condition);

    return matchesSearch && matchesCategory && matchesPrice && matchesCondition;
  });

  // Sort Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'newest') return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    return 0; // default featured
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Page title and top bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-200 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Explore the Marketplace</h1>
            <p className="text-slate-500 text-sm mt-1">
              Showing {paginatedProducts.length} of {sortedProducts.length} items (Page {currentPage} of {Math.max(1, totalPages)})
            </p>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            {/* Search inputs */}
            <div className="relative flex-1 md:w-64 max-w-sm">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <SearchIcon fontSize="small" />
              </span>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Quick search..."
                className="w-full bg-white border border-slate-200 focus:border-brand-violet focus:ring-1 focus:ring-brand-violet rounded-xl py-2 pl-9 pr-4 text-sm text-slate-900 focus:outline-none transition-colors shadow-sm"
              />
              {searchVal && (
                <button 
                  onClick={() => setSearchVal('')} 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <ClearIcon fontSize="inherit" />
                </button>
              )}
            </div>

            {/* Sorting */}
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              size="small"
              className="bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:border-brand-violet hover:border-slate-350 shadow-sm"
              sx={{
                height: '38px',
                minWidth: '140px',
                '.MuiSelect-select': { py: 1 },
                '.MuiOutlinedInput-notchedOutline': { border: 'none' }
              }}
            >
              <MenuItem value="featured">Sort: Featured</MenuItem>
              <MenuItem value="price-asc">Price: Low to High</MenuItem>
              <MenuItem value="price-desc">Price: High to Low</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
              <MenuItem value="newest">Newest</MenuItem>
            </Select>

            {/* Mobile Filter Toggle */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 px-3.5 py-2 rounded-xl text-slate-700 text-sm font-semibold shadow-sm"
            >
              <FilterIcon fontSize="small" />
              Filters
            </button>
          </div>
        </div>

        {/* Sidebar & Product Grid */}
        <div className="flex gap-8 relative items-start">
          {/* Filters Sidebar (Desktop) */}
          <aside className={`w-64 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm shrink-0 space-y-6 ${
            sidebarOpen ? 'fixed inset-y-0 left-0 z-50 w-80 bg-white p-8 overflow-y-auto block shadow-xl' : 'hidden md:block'
          }`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-800 flex items-center gap-2">
                <FilterIcon className="text-brand-violet" fontSize="small" />
                Filter Options
              </span>
              {sidebarOpen ? (
                <IconButton onClick={() => setSidebarOpen(false)} className="text-slate-500 hover:text-slate-800">
                  <ClearIcon />
                </IconButton>
              ) : (
                <button 
                  onClick={resetFilters}
                  className="text-xs text-slate-400 hover:text-brand-violet transition-colors font-medium cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</span>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      if (sidebarOpen) setSidebarOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      category === cat 
                        ? 'bg-brand-violet/10 text-brand-violet font-semibold border-l-2 border-brand-violet' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Price Range</span>
              <div className="px-2">
                <Slider
                  value={priceRange}
                  onChange={handlePriceRangeChange}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1000}
                  sx={{
                    color: '#8b5cf6',
                    '& .MuiSlider-thumb': {
                      boxShadow: '0 0 10px rgba(139, 92, 246, 0.2)'
                    }
                  }}
                />
                <div className="flex justify-between items-center text-xs text-slate-500 mt-2 font-mono">
                  <span>Min: ${priceRange[0]}</span>
                  <span>Max: ${priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Condition Filters */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Condition</span>
              <FormGroup className="flex flex-col gap-1">
                {['New', 'Like New', 'Good', 'Fair'].map((cond) => (
                  <FormControlLabel
                    key={cond}
                    control={
                      <Checkbox
                        checked={conditions.includes(cond)}
                        onChange={() => handleConditionChange(cond)}
                        size="small"
                        sx={{
                          color: '#cbd5e1',
                          '&.Mui-checked': { color: '#8b5cf6' }
                        }}
                      />
                    }
                    label={<span className="text-sm text-slate-650 font-medium">{cond}</span>}
                  />
                ))}
              </FormGroup>
            </div>
            
            {sidebarOpen && (
              <Button 
                variant="contained" 
                onClick={resetFilters} 
                fullWidth
                className="bg-brand-violet hover:bg-brand-violet/95 text-white font-semibold"
              >
                Reset All Filters
              </Button>
            )}
          </aside>

          {/* Catalog Grid */}
          <div className="flex-1 space-y-6">
            {/* Active filters display */}
            {(category !== 'All' || searchVal || priceRange[0] > 0 || priceRange[1] < 1000 || conditions.length > 0) && (
              <div className="flex flex-wrap items-center gap-2 bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                <span className="text-xs font-semibold text-slate-400 mr-2">Active filters:</span>
                {category !== 'All' && (
                  <Chip
                    label={`Category: ${category}`}
                    onDelete={() => setCategory('All')}
                    size="small"
                    className="bg-brand-violet/10 text-brand-violet border border-brand-violet/20"
                  />
                )}
                {searchVal && (
                  <Chip
                    label={`Query: "${searchVal}"`}
                    onDelete={() => setSearchVal('')}
                    size="small"
                    className="bg-brand-violet/10 text-brand-violet border border-brand-violet/20"
                  />
                )}
                {(priceRange[0] > 0 || priceRange[1] < 1000) && (
                  <Chip
                    label={`Price: $${priceRange[0]}-${priceRange[1]}`}
                    onDelete={() => setPriceRange([0, 1000])}
                    size="small"
                    className="bg-brand-violet/10 text-brand-violet border border-brand-violet/20"
                  />
                )}
                {conditions.map((cond) => (
                  <Chip
                    key={cond}
                    label={`Condition: ${cond}`}
                    onDelete={() => handleConditionChange(cond)}
                    size="small"
                    className="bg-brand-violet/10 text-brand-violet border border-brand-violet/20"
                  />
                ))}
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-brand-pink hover:underline ml-auto pr-1"
                >
                  Reset
                </button>
              </div>
            )}

            {/* Products grid layout */}
            {sortedProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-4 shadow-sm w-full">
                <div className="flex justify-center">
                  <SearchIcon className="text-slate-350" sx={{ fontSize: 60 }} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">No products match your criteria</h3>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  Try adjusting your search queries, widening your price slider, or selecting different categories.
                </p>
                <Button 
                  variant="outlined" 
                  onClick={resetFilters}
                  className="border-brand-violet text-brand-violet hover:bg-brand-violet/10 rounded-lg font-semibold mt-4"
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedProducts.map((product) => (
                    <Card
                      key={product.id}
                      className="group flex flex-col h-full bg-white border border-slate-200 hover:border-brand-violet/40 hover:shadow-lg transition-all duration-300 overflow-hidden rounded-2xl"
                    >
                      {/* Media */}
                      <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                        <Link href={`/product/${product.id}`} onClick={() => handleProductClick(product)}>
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
                        
                        <Link 
                          href={`/product/${product.id}`} 
                          onClick={() => handleProductClick(product)}
                          className="hover:text-brand-violet transition-colors"
                        >
                          <Typography className="font-bold text-slate-800 text-base line-clamp-1">
                            {product.title}
                          </Typography>
                        </Link>

                        <div className="flex items-center space-x-1.5">
                          <Rating value={product.rating} precision={0.1} readOnly size="small" />
                          <span className="text-xs text-slate-500 font-semibold">({product.reviewsCount})</span>
                        </div>

                        <div className="pt-2 mt-auto flex items-center justify-between">
                          <span className="text-lg font-extrabold text-slate-900">${product.price.toFixed(2)}</span>
                          
                          <button
                            onClick={() => addToCart(product, 1)}
                            className="bg-brand-violet/10 hover:bg-brand-violet text-brand-violet hover:text-white border border-brand-violet/20 hover:border-brand-violet text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Custom Glassmorphic Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 pt-4">
                    <button 
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-650 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
                    >
                      &larr;
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                          currentPage === page 
                            ? 'bg-brand-violet text-white shadow-md shadow-brand-violet/20' 
                            : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-650'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button 
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-650 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
                    >
                      &rarr;
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-violet"></div>
        <p className="text-slate-500 text-sm font-semibold">Loading marketplace collections...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
