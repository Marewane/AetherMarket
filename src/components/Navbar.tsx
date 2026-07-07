'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Badge, 
  Drawer, 
  IconButton, 
  Button, 
  Divider, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemSecondaryAction,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  TextField,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Alert
} from '@mui/material';
import { 
  ShoppingCart as ShoppingCartIcon, 
  Close as CloseIcon, 
  DeleteOutlined as DeleteIcon,
  Storefront as StorefrontIcon,
  Add as AddIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Login as LoginIcon,
  Person as PersonIcon,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  Apple as AppleIcon,
  Menu as HamburgerIcon
} from '@mui/icons-material';
import { useMarketplace } from '@/context/MarketplaceContext';

export default function Navbar() {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    themeMode, 
    toggleThemeMode, 
    user, 
    login, 
    logout 
  } = useMarketplace();

  useEffect(() => {
    const handleAuthMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      
      if (event.data && event.data.type === 'AUTH_SUCCESS') {
        const { name, email } = event.data.user;
        login(email, name);
        setAuthModalOpen(false);
      }
    };
    
    window.addEventListener('message', handleAuthMessage);
    return () => window.removeEventListener('message', handleAuthMessage);
  }, [login]);
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authTab, setAuthTab] = useState(0);
  
  // Auth Form State
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // User Menu State
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const userMenuOpen = Boolean(anchorEl);

  const pathname = usePathname();
  const router = useRouter();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const isActive = (path: string) => pathname === path;

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthError('Please fill in email and password.');
      return;
    }
    if (authTab === 1 && !authName.trim()) {
      setAuthError('Please enter your name.');
      return;
    }

    setIsSubmitting(true);
    setAuthError('');

    // Mock API response delay
    setTimeout(() => {
      login(authEmail, authTab === 1 ? authName : authEmail.split('@')[0]);
      setIsSubmitting(false);
      setAuthModalOpen(false);
      // Reset forms
      setAuthEmail('');
      setAuthPassword('');
      setAuthName('');
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    const width = 480;
    const height = 620;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    
    window.open(
      `/auth/${provider.toLowerCase()}`, 
      `${provider} Authentication`, 
      `width=${width},height=${height},left=${left},top=${top},status=no,resizable=yes,location=no,toolbar=no,menubar=no`
    );
  };

  return (
    <>
      <header className={`sticky top-0 z-40 w-full glassmorphism border-b backdrop-blur-md transition-colors duration-250 ${
        themeMode === 'dark' ? 'border-slate-800/80 bg-[#0b0f19]/70' : 'border-slate-200/80 bg-white/70'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2 group">
                <StorefrontIcon className="text-brand-violet group-hover:text-brand-pink transition-colors duration-300" fontSize="large" />
                <span className="text-2xl font-black tracking-tight text-gradient">
                  AetherMarket
                </span>
              </Link>
            </div>

            {/* Navigation links */}
            <nav className="hidden md:flex space-x-8">
              <Link 
                href="/catalog" 
                className={`text-sm font-semibold transition-colors duration-205 ${
                  isActive('/catalog') 
                    ? 'text-brand-violet font-bold' 
                    : themeMode === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Explore Marketplace
              </Link>
              <Link 
                href="/sell" 
                className={`text-sm font-semibold transition-colors duration-205 ${
                  isActive('/sell') 
                    ? 'text-brand-violet font-bold' 
                    : themeMode === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Seller Dashboard
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {/* Theme Toggle */}
              <IconButton 
                onClick={toggleThemeMode}
                className={themeMode === 'dark' ? 'text-amber-400 hover:text-amber-300' : 'text-slate-600 hover:text-brand-violet'}
                aria-label="Toggle theme mode"
              >
                {themeMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>

              {/* Hamburger Menu Toggle (Mobile Only) */}
              <IconButton 
                onClick={() => setMobileMenuOpen(true)}
                className="block md:hidden text-slate-600 dark:text-slate-350 hover:text-brand-violet"
                aria-label="open navigation menu"
              >
                <HamburgerIcon />
              </IconButton>

              {/* Cart Toggle */}
              <IconButton 
                onClick={() => setDrawerOpen(true)}
                className={themeMode === 'dark' ? 'text-slate-300 hover:text-brand-violet' : 'text-slate-600 hover:text-brand-violet'}
                aria-label="cart"
              >
                <Badge 
                  badgeContent={cartItemsCount} 
                  color="secondary"
                  sx={{
                    '& .MuiBadge-badge': {
                      background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                      boxShadow: '0 0 10px rgba(236, 72, 153, 0.4)'
                    }
                  }}
                >
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              <Divider orientation="vertical" variant="middle" flexItem className={themeMode === 'dark' ? 'border-slate-800' : 'border-slate-200'} />

              {/* Authentication Button/Menu */}
              {user ? (
                <>
                  <IconButton 
                    onClick={handleOpenUserMenu}
                    className="p-0.5 border border-brand-violet/30"
                    aria-controls={userMenuOpen ? 'user-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={userMenuOpen ? 'true' : undefined}
                  >
                    <Avatar 
                      sx={{ 
                        width: 32, 
                        height: 32, 
                        background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                        fontSize: '13px',
                        fontWeight: 'bold',
                        color: '#ffffff'
                      }}
                    >
                      {user.name.substring(0, 2).toUpperCase()}
                    </Avatar>
                  </IconButton>
                  <Menu
                    id="user-menu"
                    anchorEl={anchorEl}
                    open={userMenuOpen}
                    onClose={handleCloseUserMenu}
                    slotProps={{
                      list: {
                        'aria-labelledby': 'basic-button',
                      },
                      paper: {
                        sx: {
                          backgroundColor: themeMode === 'dark' ? '#161d30' : '#ffffff',
                          border: `1px solid ${themeMode === 'dark' ? '#232c45' : '#e2e8f0'}`,
                          color: themeMode === 'dark' ? '#f8fafc' : '#0f172a',
                          borderRadius: '12px',
                          mt: 1,
                          minWidth: '150px'
                        }
                      }
                    }}
                  >
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs text-slate-400 font-semibold uppercase">Logged in as</p>
                      <p className="text-sm font-bold truncate max-w-[130px]">{user.name}</p>
                    </div>
                    <MenuItem onClick={() => { handleCloseUserMenu(); router.push('/sell'); }} className="text-sm">Dashboard</MenuItem>
                    <MenuItem onClick={() => { handleCloseUserMenu(); router.push('/cart'); }} className="text-sm">My Cart</MenuItem>
                    <Divider className="dark:border-slate-800 my-1" />
                    <MenuItem 
                      onClick={() => {
                        handleCloseUserMenu();
                        logout();
                      }}
                      className="text-sm text-red-500 font-semibold"
                    >
                      Sign Out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => { setAuthTab(0); setAuthModalOpen(true); }}
                  startIcon={<LoginIcon />}
                  className={`border-brand-violet text-brand-violet hover:bg-brand-violet/10 font-medium px-4 py-1.5 rounded-xl`}
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Auth Dialog Modal */}
      <Dialog 
        open={authModalOpen} 
        onClose={() => setAuthModalOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '24px',
              backgroundColor: themeMode === 'dark' ? '#0f172a' : '#ffffff',
              backgroundImage: 'none',
              border: `1px solid ${themeMode === 'dark' ? '#1e293b' : '#e2e8f0'}`,
              color: themeMode === 'dark' ? '#f8fafc' : '#0f172a',
              p: 2
            }
          }
        }}
      >
        <div className="flex justify-between items-center px-4 pt-2">
          <Typography className="text-gradient font-black text-xl flex items-center gap-1.5">
            <StorefrontIcon /> AetherMarket
          </Typography>
          <IconButton onClick={() => setAuthModalOpen(false)} className={themeMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'}>
            <CloseIcon />
          </IconButton>
        </div>

        <DialogContent className="space-y-6">
          {/* Tabs header */}
          <Tabs 
            value={authTab} 
            onChange={(e, val) => { setAuthTab(val); setAuthError(''); }}
            variant="fullWidth"
            sx={{
              '& .MuiTabs-indicator': { backgroundColor: '#8b5cf6' },
              '& .MuiTab-root': { 
                textTransform: 'none', 
                fontWeight: 'bold', 
                fontSize: '14px',
                color: themeMode === 'dark' ? '#94a3b8' : '#64748b'
              },
              '& .MuiTab-root.Mui-selected': { color: '#8b5cf6' }
            }}
          >
            <Tab label="Sign In" />
            <Tab label="Register" />
          </Tabs>

          {authError && (
            <Alert severity="error" className="bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl py-1 text-xs">
              {authError}
            </Alert>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4 pt-2">
            {authTab === 1 && (
              <TextField
                label="Full Name"
                variant="outlined"
                fullWidth
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="e.g. Alice Smith"
                size="small"
              />
            )}
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              required
              type="email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="e.g. alice@example.com"
              size="small"
            />
            <TextField
              label="Password"
              variant="outlined"
              fullWidth
              required
              type="password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="••••••••"
              size="small"
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              className="bg-brand-violet hover:bg-brand-violet/90 text-white font-bold py-2.5 rounded-xl border-0 shadow-md shadow-brand-violet/10 w-full mt-2"
            >
              {isSubmitting ? 'Processing...' : authTab === 0 ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          {/* Social Auth Providers */}
          <div className="space-y-4">
            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              <span className="px-3 text-xs text-slate-400 font-semibold uppercase tracking-wider">Or continue with</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="outlined"
                onClick={() => handleSocialLogin('Google')}
                startIcon={<GoogleIcon sx={{ color: '#db4437' }} />}
                className="border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 py-2 rounded-xl text-xs flex justify-center hover:bg-slate-50 dark:hover:bg-slate-900/60"
              >
                Google
              </Button>
              <Button
                variant="outlined"
                onClick={() => handleSocialLogin('GitHub')}
                startIcon={<GitHubIcon className="text-slate-800 dark:text-slate-100" />}
                className="border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 py-2 rounded-xl text-xs flex justify-center hover:bg-slate-50 dark:hover:bg-slate-900/60"
              >
                GitHub
              </Button>
              <Button
                variant="outlined"
                onClick={() => handleSocialLogin('Apple')}
                startIcon={<AppleIcon className="text-slate-800 dark:text-slate-100" />}
                className="border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 py-2 rounded-xl text-xs flex justify-center hover:bg-slate-50 dark:hover:bg-slate-900/60"
              >
                Apple
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cart Drawer Overlay */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: '100%', sm: 380 },
              backgroundColor: themeMode === 'dark' ? '#0f172a' : '#ffffff',
              backgroundImage: 'none',
              borderLeft: `1px solid ${themeMode === 'dark' ? '#1e293b' : '#e2e8f0'}`,
              color: themeMode === 'dark' ? '#f8fafc' : '#0f172a',
              display: 'flex',
              flexDirection: 'column',
            }
          }
        }}
      >
        {/* Drawer Header */}
        <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <Typography variant="h6" className="font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200">
            <ShoppingCartIcon className="text-brand-violet" />
            Your Cart ({cartItemsCount})
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} className={themeMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'}>
            <CloseIcon />
          </IconButton>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingCartIcon className={themeMode === 'dark' ? 'text-slate-750' : 'text-slate-300'} sx={{ fontSize: 60 }} />
              <div>
                <p className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Your cart is empty</p>
                <p className="text-slate-500 text-sm mt-1">Add items from the catalog to get started</p>
              </div>
              <Button 
                variant="outlined" 
                color="primary"
                onClick={() => {
                  setDrawerOpen(false);
                  router.push('/catalog');
                }}
                className="mt-2 border-brand-violet text-brand-violet hover:bg-brand-violet/10"
              >
                Browse Catalog
              </Button>
            </div>
          ) : (
            <List disablePadding className="space-y-3">
              {cart.map((item) => (
                <ListItem 
                  key={item.product.id} 
                  disablePadding
                  className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 rounded-xl p-3 flex gap-3 hover:border-slate-200 dark:hover:border-slate-700/50 transition-colors"
                >
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.title} 
                    className="w-16 h-16 object-cover rounded-lg bg-slate-200 dark:bg-slate-800"
                  />
                  <div className="flex-1 min-w-0 pr-8">
                    <Typography className="font-bold text-sm truncate text-slate-800 dark:text-slate-250">
                      {item.product.title}
                    </Typography>
                    <Typography className="text-xs text-brand-violet font-semibold mt-0.5">
                      ${item.product.price.toFixed(2)}
                    </Typography>
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-350 dark:hover:bg-slate-705 text-xs font-bold text-slate-650 dark:text-slate-300"
                      >
                        -
                      </button>
                      <span className="text-xs font-semibold px-1 text-slate-700 dark:text-slate-300">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-350 dark:hover:bg-slate-705 text-xs font-bold text-slate-650 dark:text-slate-300"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <ListItemSecondaryAction className="right-2 top-4">
                    <IconButton 
                      edge="end" 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 dark:text-slate-500 hover:text-red-500 p-1.5"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 space-y-4">
            <div className="flex justify-between items-center text-slate-800 dark:text-slate-200">
              <span className="text-sm text-slate-500 dark:text-slate-400">Total amount:</span>
              <span className="text-xl font-bold text-gradient">${cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="grid grid-cols-1 gap-2">
              <Button 
                variant="contained" 
                onClick={() => {
                  setDrawerOpen(false);
                  router.push('/cart');
                }}
                className="bg-brand-violet hover:bg-brand-violet/90 text-white py-2.5 font-semibold rounded-lg shadow-lg shadow-brand-violet/10"
                fullWidth
              >
                Checkout Now
              </Button>
              <Button 
                variant="text" 
                onClick={() => {
                  setDrawerOpen(false);
                  router.push('/cart');
                }}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 py-1.5 text-xs"
              >
                View Full Cart
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: themeMode === 'dark' ? '#0f172a' : '#ffffff',
              backgroundImage: 'none',
              color: themeMode === 'dark' ? '#f8fafc' : '#0f172a',
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              gap: 3
            }
          }
        }}
      >
        <div className="flex justify-between items-center">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2">
            <StorefrontIcon className="text-brand-violet" />
            <span className="text-lg font-black tracking-tight text-gradient">AetherMarket</span>
          </Link>
          <IconButton onClick={() => setMobileMenuOpen(false)} className={themeMode === 'dark' ? 'text-slate-400' : 'text-slate-600'}>
            <CloseIcon />
          </IconButton>
        </div>

        <Divider className="dark:border-slate-800" />

        <List className="space-y-2 flex-grow">
          <ListItem disablePadding>
            <Link 
              href="/catalog" 
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full px-4 py-2.5 rounded-xl font-bold text-sm transition-colors block ${
                isActive('/catalog') 
                  ? 'bg-brand-violet/10 text-brand-violet' 
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/60'
              }`}
            >
              Explore Marketplace
            </Link>
          </ListItem>
          <ListItem disablePadding>
            <Link 
              href="/sell" 
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full px-4 py-2.5 rounded-xl font-bold text-sm transition-colors block ${
                isActive('/sell') 
                  ? 'bg-brand-violet/10 text-brand-violet' 
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/60'
              }`}
            >
              Seller Dashboard
            </Link>
          </ListItem>
        </List>

        <div className="mt-auto space-y-4">
          {user ? (
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl flex items-center gap-2 border border-slate-100 dark:border-slate-800">
                <Avatar sx={{ width: 32, height: 32, background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' }}>
                  {user.name.substring(0, 2).toUpperCase()}
                </Avatar>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <Button
                variant="outlined"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                fullWidth
                color="error"
                className="rounded-xl font-bold py-2 text-xs"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <Button
              variant="contained"
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModalOpen(true);
              }}
              fullWidth
              className="bg-brand-violet hover:bg-brand-violet/90 text-white font-bold py-2.5 rounded-xl border-0 shadow-md shadow-brand-violet/10"
            >
              Sign In
            </Button>
          )}
        </div>
      </Drawer>
    </>
  );
}
