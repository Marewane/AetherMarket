'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { 
  Button, 
  Card, 
  CardContent, 
  CircularProgress, 
  Typography, 
  Avatar, 
  TextField,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Google as GoogleIcon, 
  GitHub as GitHubIcon, 
  Apple as AppleIcon,
  CheckCircle as CheckIcon,
  Security as SecurityIcon,
  ArrowBack as ArrowBackIcon,
  PersonAdd as PersonAddIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';

interface Account {
  name: string;
  email: string;
  avatar: string;
  isCustom?: boolean;
}

const defaultAccounts = {
  google: [
    { name: 'Alexander Wright', email: 'alexander.wright@gmail.com', avatar: 'AW' },
    { name: 'Sophia Vance', email: 'sophia.vance@design.co', avatar: 'SV' }
  ],
  github: [
    { name: 'OctoCoder Dev', email: 'octocoder@github.com', avatar: 'OC' }
  ],
  apple: [
    { name: 'Aether Cloud Member', email: 'member@icloud.com', avatar: 'AM' }
  ]
};

export default function AuthPopupPage() {
  const params = useParams();
  const provider = (params.provider as string || '').toLowerCase();
  
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ name: string; email: string } | null>(null);
  
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');

  // Load custom accounts from localStorage and merge with default accounts
  useEffect(() => {
    try {
      const stored = localStorage.getItem('aether_custom_auth_accounts');
      const defaults = defaultAccounts[provider as keyof typeof defaultAccounts] || defaultAccounts.google;
      
      if (stored) {
        const parsed = JSON.parse(stored);
        const savedProviderAccounts = (parsed[provider] || []).map((acc: any) => ({ ...acc, isCustom: true }));
        
        // Merge lists, putting custom/saved accounts first, filter duplicates by email
        const combined = [...savedProviderAccounts, ...defaults];
        const unique = combined.filter((acc, index, self) => 
          index === self.findIndex((t) => t.email === acc.email)
        );
        setAccounts(unique);
      } else {
        setAccounts(defaults);
      }
    } catch (e) {
      console.error("Failed to load custom accounts", e);
      setAccounts(defaultAccounts[provider as keyof typeof defaultAccounts] || defaultAccounts.google);
    }
  }, [provider]);

  const handleSelectAccount = (name: string, email: string) => {
    setSelectedUser({ name, email });
    setLoading(true);

    // Simulate authorization loading delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Post authentication details back to parent window
      if (window.opener) {
        window.opener.postMessage(
          { 
            type: 'AUTH_SUCCESS', 
            user: { name, email } 
          }, 
          window.location.origin
        );
      }

      // Close the popup window
      setTimeout(() => {
        window.close();
      }, 1000);
    }, 1500);
  };

  const handleAddAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customEmail.trim()) return;

    const email = customEmail.trim();
    const name = customName.trim();
    const avatar = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U';
    const newAccount = { name, email, avatar };

    try {
      const stored = localStorage.getItem('aether_custom_auth_accounts');
      const parsed = stored ? JSON.parse(stored) : {};
      const savedProviderAccounts = parsed[provider] || [];
      
      // Remove any pre-existing account with same email in custom accounts to avoid duplicate values
      const filtered = savedProviderAccounts.filter((acc: any) => acc.email !== email);
      
      // Add the new account at the top of custom accounts list
      const updated = [newAccount, ...filtered];
      parsed[provider] = updated;
      localStorage.setItem('aether_custom_auth_accounts', JSON.stringify(parsed));
      
      // Update local state list
      const defaults = defaultAccounts[provider as keyof typeof defaultAccounts] || defaultAccounts.google;
      const combined = [...updated.map((acc: any) => ({ ...acc, isCustom: true })), ...defaults];
      const unique = combined.filter((acc, index, self) => 
        index === self.findIndex((t) => t.email === acc.email)
      );
      setAccounts(unique);
    } catch (err) {
      console.error("Failed to save custom account to local storage", err);
    }

    // Connect automatically
    handleSelectAccount(name, email);
  };

  const handleDeleteAccount = (emailToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering login click
    try {
      const stored = localStorage.getItem('aether_custom_auth_accounts');
      const parsed = stored ? JSON.parse(stored) : {};
      const savedProviderAccounts = parsed[provider] || [];
      
      const filtered = savedProviderAccounts.filter((acc: any) => acc.email !== emailToDelete);
      parsed[provider] = filtered;
      localStorage.setItem('aether_custom_auth_accounts', JSON.stringify(parsed));
      
      // Update local state list
      const defaults = defaultAccounts[provider as keyof typeof defaultAccounts] || defaultAccounts.google;
      const combined = [...filtered.map((acc: any) => ({ ...acc, isCustom: true })), ...defaults];
      const unique = combined.filter((acc, index, self) => 
        index === self.findIndex((t) => t.email === acc.email)
      );
      setAccounts(unique);
    } catch (err) {
      console.error("Failed to delete custom account from local storage", err);
    }
  };

  const isDark = provider === 'github' || provider === 'apple';

  return (
    <div className={`min-h-screen flex flex-col justify-center items-center p-6 ${
      isDark ? 'bg-[#0b0f19] text-white' : 'bg-slate-50 text-slate-900'
    } font-sans`}>
      
      <Card className={`max-w-md w-full rounded-2xl shadow-xl border transition-all duration-300 ${
        isDark ? 'bg-[#161d30] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
          
          {/* Header Icon */}
          {!loading && !success && !showForm && (
            <div className="flex items-center justify-center">
              {provider === 'google' && (
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md">
                  <GoogleIcon sx={{ fontSize: 36, color: '#4285f4' }} />
                </div>
              )}
              {provider === 'github' && (
                <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-700 shadow-md">
                  <GitHubIcon sx={{ fontSize: 36, color: '#ffffff' }} />
                </div>
              )}
              {provider === 'apple' && (
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center border border-slate-800 shadow-md">
                  <AppleIcon sx={{ fontSize: 36, color: '#ffffff' }} />
                </div>
              )}
            </div>
          )}

          {/* Core States */}
          {loading ? (
            <div className="py-8 flex flex-col items-center space-y-4 w-full">
              <CircularProgress color={isDark ? "primary" : "secondary"} />
              <Typography className="text-sm font-semibold">
                Authorizing with {provider} servers...
              </Typography>
              <Typography className="text-xs text-slate-400">
                Verifying credentials for {selectedUser?.email}
              </Typography>
            </div>
          ) : success ? (
            <div className="py-8 flex flex-col items-center space-y-4 text-emerald-500 w-full">
              <CheckIcon sx={{ fontSize: 48 }} />
              <div>
                <Typography className="text-base font-bold">Successfully Connected!</Typography>
                <Typography className="text-xs text-slate-400 mt-0.5">Closing popup window...</Typography>
              </div>
            </div>
          ) : showForm ? (
            /* Custom Form State (Toggled when clicking "Use another account") */
            <div className="w-full text-left">
              {provider === 'google' && (
                <div className="space-y-5">
                  <div className="flex items-center gap-1 -ml-2 text-slate-500">
                    <IconButton size="small" onClick={() => setShowForm(false)}>
                      <ArrowBackIcon fontSize="small" />
                    </IconButton>
                    <span className="text-xs font-semibold">Back to accounts</span>
                  </div>
                  
                  <div className="space-y-1">
                    <Typography variant="h5" className="font-extrabold text-slate-900">
                      Sign in with Google
                    </Typography>
                    <Typography className="text-xs text-slate-500">
                      Enter your real Gmail account details to connect.
                    </Typography>
                  </div>

                  <form onSubmit={handleAddAccountSubmit} className="space-y-4 pt-2">
                    <TextField
                      label="Display Name"
                      size="medium"
                      fullWidth
                      required
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. Alexander Wright"
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField
                      label="Gmail Email Address"
                      size="medium"
                      fullWidth
                      required
                      type="email"
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="e.g. name@gmail.com"
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      className="rounded-xl font-bold bg-[#1a73e8] hover:bg-[#1557b0] text-white py-3 text-xs transition-colors cursor-pointer shadow-md"
                    >
                      Authorize Connection
                    </Button>
                  </form>
                </div>
              )}

              {provider === 'github' && (
                <div className="space-y-5">
                  <div className="flex items-center gap-1 -ml-2 text-slate-400">
                    <IconButton size="small" onClick={() => setShowForm(false)} className="text-slate-400">
                      <ArrowBackIcon fontSize="small" />
                    </IconButton>
                    <span className="text-xs font-semibold">Back to accounts</span>
                  </div>
                  
                  <div className="space-y-1">
                    <Typography variant="h5" className="font-extrabold text-white">
                      Sign in to GitHub
                    </Typography>
                    <Typography className="text-xs text-slate-400">
                      Connect using your real GitHub developer identity.
                    </Typography>
                  </div>

                  <form onSubmit={handleAddAccountSubmit} className="space-y-4 pt-2">
                    <TextField
                      label="GitHub Name"
                      size="medium"
                      fullWidth
                      required
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. octocoder"
                      variant="outlined"
                      slotProps={{
                        input: { sx: { color: '#ffffff' } },
                        inputLabel: { sx: { color: '#94a3b8' } }
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          backgroundColor: '#0f172a',
                          '& fieldset': { borderColor: '#334155' },
                          '&:hover fieldset': { borderColor: '#475569' },
                          '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                        }
                      }}
                    />
                    <TextField
                      label="GitHub Email Address"
                      size="medium"
                      fullWidth
                      required
                      type="email"
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="e.g. user@github.com"
                      variant="outlined"
                      slotProps={{
                        input: { sx: { color: '#ffffff' } },
                        inputLabel: { sx: { color: '#94a3b8' } }
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          backgroundColor: '#0f172a',
                          '& fieldset': { borderColor: '#334155' },
                          '&:hover fieldset': { borderColor: '#475569' },
                          '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                        }
                      }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      className="rounded-xl font-bold bg-[#2da44e] hover:bg-[#2c974b] text-white py-3 text-xs transition-colors cursor-pointer shadow-md"
                    >
                      Authorize Connection
                    </Button>
                  </form>
                </div>
              )}

              {provider === 'apple' && (
                <div className="space-y-5">
                  <div className="flex items-center gap-1 -ml-2 text-slate-400">
                    <IconButton size="small" onClick={() => setShowForm(false)} className="text-slate-400">
                      <ArrowBackIcon fontSize="small" />
                    </IconButton>
                    <span className="text-xs font-semibold">Back to accounts</span>
                  </div>
                  
                  <div className="space-y-1">
                    <Typography variant="h5" className="font-extrabold text-white">
                      Sign in with Apple ID
                    </Typography>
                    <Typography className="text-xs text-slate-400">
                      Connect using your real Apple account.
                    </Typography>
                  </div>

                  <form onSubmit={handleAddAccountSubmit} className="space-y-4 pt-2">
                    <TextField
                      label="Apple Display Name"
                      size="medium"
                      fullWidth
                      required
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. Apple Member"
                      variant="outlined"
                      slotProps={{
                        input: { sx: { color: '#ffffff' } },
                        inputLabel: { sx: { color: '#94a3b8' } }
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          backgroundColor: '#0f172a',
                          '& fieldset': { borderColor: '#334155' },
                          '&:hover fieldset': { borderColor: '#475569' },
                          '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                        }
                      }}
                    />
                    <TextField
                      label="Apple ID Email Address"
                      size="medium"
                      fullWidth
                      required
                      type="email"
                      value={customEmail}
                      onChange={(e) => setCustomEmail(e.target.value)}
                      placeholder="e.g. member@icloud.com"
                      variant="outlined"
                      slotProps={{
                        input: { sx: { color: '#ffffff' } },
                        inputLabel: { sx: { color: '#94a3b8' } }
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          backgroundColor: '#0f172a',
                          '& fieldset': { borderColor: '#334155' },
                          '&:hover fieldset': { borderColor: '#475569' },
                          '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                        }
                      }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      className="rounded-xl font-bold bg-white hover:bg-slate-100 text-black py-3 text-xs transition-colors cursor-pointer shadow-md"
                    >
                      Authorize Connection
                    </Button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            /* Choose Account List (Default Screen) */
            <div className="w-full space-y-4">
              <div className="space-y-1">
                <Typography variant="h5" className="font-extrabold capitalize">
                  Sign In with {provider}
                </Typography>
                <Typography className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Choose an account to authorize <span className="font-bold text-brand-violet">AetherMarket</span> access.
                </Typography>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 w-full my-4" />

              <Typography className={`text-xs text-left font-bold uppercase tracking-wider ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Select Account
              </Typography>
              
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {accounts.map((account) => (
                  <div
                    key={account.email}
                    onClick={() => handleSelectAccount(account.name, account.email)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer group ${
                      isDark 
                        ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-700' 
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar sx={{ 
                        width: 36, 
                        height: 36, 
                        background: account.isCustom 
                          ? 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)'
                          : 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
                        color: '#ffffff',
                        fontSize: '13px',
                        fontWeight: 'bold'
                      }}>
                        {account.avatar}
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Typography className="font-bold text-sm truncate">{account.name}</Typography>
                          {account.isCustom && (
                            <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.25 rounded-full bg-pink-500/10 text-pink-500 border border-pink-500/20">
                              Real
                            </span>
                          )}
                        </div>
                        <Typography className={`text-xs truncate ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                          {account.email}
                        </Typography>
                      </div>
                    </div>
                    
                    {account.isCustom && (
                      <Tooltip title="Forget account" arrow>
                        <IconButton 
                          size="small" 
                          onClick={(e) => handleDeleteAccount(account.email, e)}
                          className={isDark ? 'text-slate-500 hover:text-red-400' : 'text-slate-400 hover:text-red-500'}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </div>
                ))}

                {/* "Use another account" button */}
                <button
                  onClick={() => {
                    setCustomName('');
                    setCustomEmail('');
                    setShowForm(true);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border border-dashed text-left transition-all cursor-pointer ${
                    isDark 
                      ? 'border-slate-800 bg-slate-900/10 hover:bg-slate-900/40 hover:border-slate-700 text-slate-300' 
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-100/80 hover:border-slate-350 text-slate-600'
                  }`}
                >
                  <Avatar sx={{ 
                    width: 36, 
                    height: 36, 
                    backgroundColor: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#94a3b8' : '#64748b',
                    border: `1px dashed ${isDark ? '#475569' : '#cbd5e1'}`
                  }}>
                    <PersonAddIcon fontSize="small" />
                  </Avatar>
                  <div className="min-w-0">
                    <Typography className="font-bold text-sm">Use another account</Typography>
                    <Typography className={`text-xs truncate ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      Connect with your real {provider} email
                    </Typography>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Secure Note */}
          <div className="flex items-center gap-1.5 justify-center pt-2 w-full">
            <SecurityIcon sx={{ fontSize: 14 }} className="text-slate-400" />
            <span className="text-[10px] text-slate-400 font-medium">Secured by Aether Auth Sandbox</span>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
