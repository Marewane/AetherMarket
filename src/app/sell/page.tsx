'use client';

import React, { useState } from 'react';
import { 
  Button, 
  Card, 
  CardContent, 
  TextField, 
  MenuItem, 
  Select, 
  FormControl, 
  InputLabel,
  Snackbar,
  Alert,
  Typography,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton
} from '@mui/material';
import {
  Add as AddIcon,
  Dashboard as DashboardIcon,
  Percent as PercentIcon,
  Visibility as EyeIcon,
  TouchApp as ClickIcon,
  DeleteOutlined as DeleteIcon,
  LocalAtm as CashIcon,
  Inventory as InventoryIcon,
  CheckCircleOutlined as ActiveIcon,
  CloudUpload as UploadIcon,
  ShoppingCartOutlined as PurchaseIcon,
  StorageOutlined as DatabaseIcon,
  SensorsOutlined as ListenerIcon
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMarketplace } from '@/context/MarketplaceContext';

const PRESET_IMAGES = [
  { label: 'Laptop', url: 'https://images.unsplash.com/photo-1496181130204-755241544e35?w=800&auto=format&fit=crop&q=80' },
  { label: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80' },
  { label: 'Art Canvas', url: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&auto=format&fit=crop&q=80' },
  { label: 'Smart Watch', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80' },
  { label: 'Designer Chair', url: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80' },
  { label: 'Camera', url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80' }
];

function ModernBarChart({ 
  themeMode, 
  totalViews, 
  totalClicks 
}: { 
  themeMode: 'light' | 'dark'; 
  totalViews: number; 
  totalClicks: number; 
}) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const hasData = totalViews > 0;
  
  const chartData = [
    { day: 'Mon', views: hasData ? Math.round(totalViews * 0.08) : 0, clicks: hasData ? Math.round(totalClicks * 0.08) : 0 },
    { day: 'Tue', views: hasData ? Math.round(totalViews * 0.12) : 0, clicks: hasData ? Math.round(totalClicks * 0.12) : 0 },
    { day: 'Wed', views: hasData ? Math.round(totalViews * 0.10) : 0, clicks: hasData ? Math.round(totalClicks * 0.10) : 0 },
    { day: 'Thu', views: hasData ? Math.round(totalViews * 0.18) : 0, clicks: hasData ? Math.round(totalClicks * 0.18) : 0 },
    { day: 'Fri', views: hasData ? Math.round(totalViews * 0.24) : 0, clicks: hasData ? Math.round(totalClicks * 0.24) : 0 },
    { day: 'Sat', views: hasData ? Math.round(totalViews * 0.16) : 0, clicks: hasData ? Math.round(totalClicks * 0.16) : 0 },
    { day: 'Sun', views: hasData ? Math.round(totalViews * 0.12) : 0, clicks: hasData ? Math.round(totalClicks * 0.12) : 0 }
  ];

  const maxDayViews = Math.max(...chartData.map(d => d.views), 100);
  const scale = 140 / maxDayViews;

  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
      themeMode === 'dark' ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
    } shadow-sm space-y-6 relative overflow-hidden`}>
      <div className="flex justify-between items-center relative z-10">
        <div>
          <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider">Weekly Performance Traffic</h3>
          <p className="text-xs text-slate-500 mt-0.5">Performance tracking of catalog visitors over the last 7 days.</p>
        </div>
        <span className="text-xs font-bold text-brand-pink uppercase tracking-wider bg-brand-pink/10 border border-brand-pink/20 px-3 py-1 rounded-full">
          Report Live
        </span>
      </div>
 
      <div className="relative w-full h-[220px]">
        {/* Hover statistics popup */}
        {hoveredBar !== null && (
          <div 
            className={`absolute z-20 pointer-events-none p-2.5 rounded-xl border backdrop-blur-md shadow-md text-xs font-sans transition-all duration-150 ${
              themeMode === 'dark' ? 'bg-slate-900/90 border-slate-700 text-white' : 'bg-white/90 border-slate-200 text-slate-800'
            }`}
            style={{
              left: `${(hoveredBar * 14.2) + 7}%`,
              top: '10px',
              transform: 'translateX(-50%)'
            }}
          >
            <div className="font-bold text-center border-b border-slate-100 dark:border-slate-800 pb-1 mb-1 text-[10px] text-brand-violet uppercase">
              {chartData[hoveredBar].day} Analytics
            </div>
            <div className="flex gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1"><EyeIcon sx={{ fontSize: 13 }} /> {chartData[hoveredBar].views} views</span>
              <span className="text-brand-pink font-semibold inline-flex items-center gap-1"><ClickIcon sx={{ fontSize: 13 }} /> {chartData[hoveredBar].clicks} clicks</span>
            </div>
          </div>
        )}
 
        <svg className="w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="none">
          {/* Horizontal lines */}
          <line x1="40" y1="20" x2="570" y2="20" stroke={themeMode === 'dark' ? '#232c45' : '#f1f5f9'} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="70" x2="570" y2="70" stroke={themeMode === 'dark' ? '#232c45' : '#f1f5f9'} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="120" x2="570" y2="120" stroke={themeMode === 'dark' ? '#232c45' : '#f1f5f9'} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="170" x2="570" y2="170" stroke={themeMode === 'dark' ? '#334155' : '#cbd5e1'} strokeWidth="1.5" />
 
          {/* Bar rendering */}
          {chartData.map((d, idx) => {
            const barHeight = d.views * scale;
            const x = 50 + (idx * 75);
            const y = 170 - barHeight;
            const width = 30;
 
            return (
              <g key={idx}>
                {/* Glow Filter behind the hovered bar */}
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={barHeight}
                  rx="6"
                  fill="url(#bar-grad)"
                  className="transition-all duration-300"
                  style={{
                    fill: hoveredBar === idx ? 'url(#bar-grad-hover)' : 'url(#bar-grad)',
                    filter: hoveredBar === idx ? 'drop-shadow(0px 0px 8px rgba(139, 92, 246, 0.4))' : 'none'
                  }}
                />
                
                {/* Small indicator dot on top of the bar */}
                <circle
                  cx={x + width / 2}
                  cy={y}
                  r="3.5"
                  fill="#ffffff"
                  stroke="#8b5cf6"
                  strokeWidth="2.5"
                  className="transition-opacity"
                  style={{ opacity: hoveredBar === idx ? 1 : 0 }}
                />
 
                {/* X Axis Labels */}
                <text
                  x={x + width / 2}
                  y="190"
                  textAnchor="middle"
                  className={`font-bold text-[10px] transition-colors duration-250 ${
                    hoveredBar === idx ? 'fill-brand-violet font-black' : 'fill-slate-400'
                  }`}
                >
                  {d.day}
                </text>
 
                {/* Invisible hover trigger zone */}
                <rect
                  x={x - 20}
                  y="10"
                  width="70"
                  height="180"
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                />
              </g>
            );
          })}
          
          <defs>
            <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="bar-grad-hover" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function SellPage() {
  const { userListings, addProduct, deleteProduct, themeMode, user } = useMarketplace();
  const [tabIndex, setTabIndex] = useState(0);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<'New' | 'Like New' | 'Good' | 'Fair'>('New');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Metrics details
  const activeCount = userListings.length;
  const totalViews = userListings.reduce((sum, item) => sum + item.views, 0);
  const totalClicks = userListings.reduce((sum, item) => sum + item.clicks, 0);
  const totalEarnings = userListings.reduce((sum, item) => sum + (item.price * (item.salesCount || 0)), 0);

  const handlePresetSelect = (url: string) => {
    setImageUrl(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !price || !imageUrl.trim() || !description.trim()) {
      setErrorMsg('Please fill in all the required form fields.');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMsg('Please enter a valid price greater than zero.');
      return;
    }

    addProduct({
      title,
      category,
      price: priceNum,
      condition,
      imageUrl,
      description
    });

    // Reset Form
    setTitle('');
    setCategory('Electronics');
    setPrice('');
    setCondition('New');
    setImageUrl('');
    setDescription('');
    setErrorMsg('');
    setSnackbarOpen(true);
    setTabIndex(1); // Auto switch to inventory tab after listing
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Sidebar Navigation Panel */}
          <aside className="lg:col-span-3 space-y-6">
            <Card className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-violet to-brand-pink flex items-center justify-center font-bold text-white shadow-sm">
                  {user ? user.name.substring(0, 2).toUpperCase() : 'AM'}
                </div>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-slate-800 text-sm truncate">{user ? user.name : 'Merchant'}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold truncate">{user ? user.email : 'merchant@aether.com'}</p>
                </div>
              </div>

              <nav className="flex flex-col gap-1.5">
                {[
                  { label: 'Overview & Stats', val: 0, icon: <DashboardIcon fontSize="small" /> },
                  { label: 'Manage Inventory', val: 1, icon: <InventoryIcon fontSize="small" /> },
                  { label: 'List New Product', val: 2, icon: <AddIcon fontSize="small" /> }
                ].map((item) => (
                  <button
                    key={item.val}
                    onClick={() => setTabIndex(item.val)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-left cursor-pointer ${
                      tabIndex === item.val
                        ? 'bg-brand-violet text-white shadow-md shadow-brand-violet/20'
                        : 'text-slate-600 hover:text-brand-violet hover:bg-slate-50 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </nav>
            </Card>

            {/* Quick Actions Panel */}
            <Card className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hidden lg:block">
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Merchant Actions</h5>
              <div className="flex flex-col gap-2">
                <button className="w-full text-center text-xs font-semibold py-2 rounded-lg border border-slate-250 hover:bg-slate-50 text-slate-700 transition-colors">
                  Export Listings CSV
                </button>
                <button className="w-full text-center text-xs font-semibold py-2 rounded-lg border border-slate-250 hover:bg-slate-50 text-slate-700 transition-colors">
                  Payout Settings
                </button>
              </div>
            </Card>
          </aside>

          {/* RIGHT: Active View Container */}
          <div className="lg:col-span-9 space-y-8">
            
            {/* VIEW 0: Overview & Stats */}
            {tabIndex === 0 && (
              <div className="space-y-8">
                {/* Stats Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm rounded-2xl">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Total Sales</span>
                      <CashIcon className="text-brand-violet" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-black text-slate-900">${totalEarnings.toFixed(2)}</span>
                      <p className="text-xs text-brand-emerald mt-1 font-semibold">100% Payout Rate</p>
                    </div>
                  </Card>

                  <Card className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm rounded-2xl">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Active Listings</span>
                      <DashboardIcon className="text-brand-pink" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-black text-slate-900">{activeCount} Items</span>
                      <p className="text-xs text-slate-500 mt-1">Available for sale</p>
                    </div>
                  </Card>

                  <Card className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm rounded-2xl">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Listing Views</span>
                      <EyeIcon className="text-brand-blue" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-black text-slate-900">{totalViews}</span>
                      <p className="text-xs text-slate-500 mt-1">Across all products</p>
                    </div>
                  </Card>

                  <Card className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm rounded-2xl">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Item Clicks</span>
                      <ClickIcon className="text-brand-violet" />
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-black text-slate-900">{totalClicks}</span>
                      <p className="text-xs text-brand-emerald mt-1 font-semibold">
                        {totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0'}% CTR
                      </p>
                    </div>
                  </Card>
                </div>

                {/* SVG Bar Chart */}
                <ModernBarChart 
                  themeMode={themeMode} 
                  totalViews={totalViews} 
                  totalClicks={totalClicks} 
                />

                {/* Leaderboards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Top performing items */}
                  <Card className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                    <CardContent className="p-0 space-y-4">
                      <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400">Conversion Leaderboard</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Your listings with the highest traffic click-through rates.</p>
                      </div>
                      <div className="space-y-4">
                        {userListings.slice(0, 3).map((item, idx) => {
                          const ctr = item.views > 0 ? ((item.clicks / item.views) * 100) : 0;
                          return (
                            <div key={item.id} className="space-y-2">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-bold text-slate-800 truncate max-w-[200px]">
                                  {idx + 1}. {item.title}
                                </span>
                                <span className="font-mono text-slate-500 font-semibold">{ctr.toFixed(1)}% CTR</span>
                              </div>
                              {/* Progress bar */}
                              <div className="w-full bg-slate-100 dark:bg-slate-850 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className="bg-gradient-to-r from-brand-violet to-brand-pink h-full rounded-full transition-all duration-500" 
                                  style={{ width: `${Math.min(100, ctr * 4)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                        {userListings.length === 0 && (
                          <p className="text-xs text-slate-400 italic text-center py-6">No performance logs found. Create listings to see leaderboard logs.</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent activity log (Modern Redesign) */}
                  <Card className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                    <CardContent className="p-0 space-y-6">
                      <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400">Live Activity Feed</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Audits of actions, checkouts, and visitor traffic triggers.</p>
                      </div>

                      {/* Timeline List */}
                      <div className="flex flex-col gap-0 font-sans">
                        
                        {/* Event 1 */}
                        <div className="flex gap-4">
                          {/* Timeline node */}
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-brand-violet/10 dark:bg-brand-violet/20 border border-brand-violet/20 flex items-center justify-center text-brand-violet">
                              <PurchaseIcon sx={{ fontSize: 16 }} />
                            </div>
                            <div className="w-0.5 bg-slate-100 dark:bg-slate-800 flex-grow h-6"></div>
                          </div>
                          {/* Details */}
                          <div className="pb-6">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[9px] font-bold bg-slate-100 dark:bg-slate-850 text-slate-550 px-2 py-0.5 rounded">
                                12:38:09
                              </span>
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Mock Checkout Event</span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1">
                              Completed authorization with a <span className="font-semibold text-brand-pink">custom Google identity</span> popup.
                            </p>
                          </div>
                        </div>

                        {/* Event 2 */}
                        <div className="flex gap-4">
                          {/* Timeline node */}
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-brand-blue/10 dark:bg-brand-blue/20 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
                              <DatabaseIcon sx={{ fontSize: 16 }} />
                            </div>
                            <div className="w-0.5 bg-slate-100 dark:bg-slate-800 flex-grow h-6"></div>
                          </div>
                          {/* Details */}
                          <div className="pb-6">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[9px] font-bold bg-slate-100 dark:bg-slate-850 text-slate-550 px-2 py-0.5 rounded">
                                11:13:48
                              </span>
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Catalog Database Seeded</span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1">
                              Added 8 new premium items to context under <span className="font-semibold text-brand-violet">Collectibles & Books</span>.
                            </p>
                          </div>
                        </div>

                        {/* Event 3 (Active Listener) */}
                        <div className="flex gap-4">
                          {/* Timeline node */}
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/20 flex items-center justify-center text-emerald-500 relative">
                              <span className="absolute w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                              <ListenerIcon sx={{ fontSize: 16 }} className="relative z-10" />
                            </div>
                          </div>
                          {/* Details */}
                          <div className="pt-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450">Listening to Actions</span>
                            </div>
                            <p className="text-[11px] text-slate-400 dark:text-slate-550 italic mt-0.5">
                              Awaiting live browser triggers and catalog adjustments...
                            </p>
                          </div>
                        </div>

                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* VIEW 1: Inventory Table */}
            {tabIndex === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Seeded & Custom Listings</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage live catalog directories and delete listed profiles.</p>
                </div>

                {userListings.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-4 shadow-sm">
                    <div className="flex justify-center">
                      <InventoryIcon className="text-slate-300" sx={{ fontSize: 60 }} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">Your Inventory is Empty</h3>
                    <p className="text-slate-500 text-xs max-w-xs mx-auto leading-relaxed">
                      Listings you create using the creation form will show up in this manager.
                    </p>
                  </div>
                ) : (
                  <TableContainer component={Paper} className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-x-auto">
                    <Table>
                      <TableHead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800">
                        <TableRow>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4">Product Details</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4">Price</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4 hidden sm:table-cell">Category</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4 text-center hidden md:table-cell">Condition</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4 text-center hidden sm:table-cell">Traffic</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4 text-center">Status</TableCell>
                          <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-wider py-4 text-right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {userListings.map((item) => (
                          <TableRow key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 border-b border-slate-100 dark:border-slate-800/80">
                            <TableCell className="py-4 border-none">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.imageUrl}
                                  alt={item.title}
                                  className="w-12 h-12 object-cover rounded-xl bg-slate-100"
                                />
                                <div className="min-w-0">
                                  <h4 className="font-bold text-slate-800 text-sm truncate max-w-[150px] sm:max-w-[200px]">{item.title}</h4>
                                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {item.id}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="font-bold text-slate-900 py-4 border-none">${item.price.toFixed(2)}</TableCell>
                            <TableCell className="py-4 border-none hidden sm:table-cell">
                              <span className="text-xs text-brand-violet font-semibold bg-brand-violet/10 border border-brand-violet/20 px-2 py-0.5 rounded">
                                {item.category}
                              </span>
                            </TableCell>
                            <TableCell className="text-center py-4 border-none hidden md:table-cell">
                              <span className="text-xs text-slate-600 font-medium px-2 py-0.5 rounded-full border border-slate-200">
                                {item.condition}
                              </span>
                            </TableCell>
                            <TableCell className="text-center py-4 border-none hidden sm:table-cell">
                              <div className="flex flex-col items-center justify-center font-mono text-xs text-slate-500">
                                <span className="flex items-center gap-1"><EyeIcon sx={{ fontSize: 12 }} /> {item.views} views</span>
                                <span className="flex items-center gap-1 mt-0.5"><ClickIcon sx={{ fontSize: 12 }} /> {item.clicks} clicks</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-center py-4 border-none">
                              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                <ActiveIcon sx={{ fontSize: 12 }} /> Active
                              </div>
                            </TableCell>
                            <TableCell className="text-right py-4 border-none">
                              <IconButton
                                onClick={() => deleteProduct(item.id)}
                                className="text-slate-400 hover:text-red-500 p-2"
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </div>
            )}

            {/* VIEW 2: Add Product Form */}
            {tabIndex === 2 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">List a New Product</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Fill in descriptions and pricing to upload items directly into the catalog.</p>
                </div>

                {errorMsg && (
                  <Alert severity="error" className="bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl">
                    {errorMsg}
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <TextField
                    label="Product Title"
                    variant="outlined"
                    fullWidth
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Vintage Leather Messenger Bag"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormControl variant="outlined" fullWidth required>
                      <InputLabel>Category</InputLabel>
                      <Select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        label="Category"
                      >
                        <MenuItem value="Electronics">Electronics</MenuItem>
                        <MenuItem value="Digital Art">Digital Art</MenuItem>
                        <MenuItem value="Apparel">Apparel</MenuItem>
                        <MenuItem value="Furniture">Furniture</MenuItem>
                        <MenuItem value="Collectibles">Collectibles</MenuItem>
                        <MenuItem value="Books">Books</MenuItem>
                      </Select>
                    </FormControl>

                    <FormControl variant="outlined" fullWidth required>
                      <InputLabel>Condition</InputLabel>
                      <Select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value as any)}
                        label="Condition"
                      >
                        <MenuItem value="New">New</MenuItem>
                        <MenuItem value="Like New">Like New</MenuItem>
                        <MenuItem value="Good">Good</MenuItem>
                        <MenuItem value="Fair">Fair</MenuItem>
                      </Select>
                    </FormControl>
                  </div>

                  <TextField
                    label="Price ($ USD)"
                    variant="outlined"
                    fullWidth
                    required
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 149.99"
                    slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
                  />

                  {/* Drag and Drop area mock up */}
                  <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-2 hover:border-brand-violet transition-colors">
                    <div className="flex justify-center text-slate-400">
                      <UploadIcon sx={{ fontSize: 32 }} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Drag & drop your product image here</span>
                      <span className="text-[10px] text-slate-400">Supports PNG, JPG, or web links below...</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <TextField
                      label="Image URL"
                      variant="outlined"
                      fullWidth
                      required
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="Paste Unsplash URL or select a preset below..."
                    />
                    
                    {/* Preset image suggestions */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quick Preset Mockups:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {PRESET_IMAGES.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => handlePresetSelect(preset.url)}
                            className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                              imageUrl === preset.url 
                                ? 'border-brand-violet bg-brand-violet/10 text-brand-violet font-semibold' 
                                : 'border-slate-200 bg-slate-50 text-slate-655 hover:text-brand-violet hover:bg-slate-100'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <TextField
                    label="Description"
                    variant="outlined"
                    fullWidth
                    required
                    multiline
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Explain the item's state, unique selling points, sizing, specs, or download links..."
                  />

                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outlined" 
                      onClick={() => setTabIndex(0)}
                      className="border-slate-200 text-slate-600 hover:text-slate-900"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<AddIcon />}
                      className="glow-btn flex-1 bg-gradient-to-r from-brand-violet to-brand-pink hover:opacity-90 font-bold py-3 text-white shadow-md border-0"
                    >
                      List Product Now
                    </Button>
                  </div>
                </form>
              </div>
            )}

          </div>

        </div>
      </main>

      {/* Success alert snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: '100%' }}>
          Listing created successfully! It is now live in the catalog.
        </Alert>
      </Snackbar>

      <Footer />
    </div>
  );
}
