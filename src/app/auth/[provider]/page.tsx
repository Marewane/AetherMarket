'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button, Card, CardContent, CircularProgress, Typography, Avatar, TextField } from '@mui/material';
import { 
  Google as GoogleIcon, 
  GitHub as GitHubIcon, 
  Apple as AppleIcon,
  CheckCircle as CheckIcon,
  Security as SecurityIcon
} from '@mui/icons-material';

export default function AuthPopupPage() {
  const params = useParams();
  const provider = (params.provider as string || '').toLowerCase();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ name: string; email: string } | null>(null);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');

  const mockAccounts = {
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

  const isDark = provider === 'github' || provider === 'apple';

  return (
    <div className={`min-h-screen flex flex-col justify-center items-center p-6 ${
      isDark ? 'bg-[#0b0f19] text-white' : 'bg-slate-50 text-slate-900'
    } font-sans`}>
      
      <Card className={`max-w-md w-full rounded-2xl shadow-xl border ${
        isDark ? 'bg-[#161d30] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
          
          {/* Header Icon */}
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

          {/* Heading */}
          <div className="space-y-1">
            <Typography variant="h5" className="font-extrabold capitalize">
              Sign In with {provider}
            </Typography>
            <Typography className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              to authorize <span className="font-bold text-brand-violet">AetherMarket</span> access.
            </Typography>
          </div>

          <Divider className={isDark ? 'border-slate-800 w-full' : 'border-slate-100 w-full'} />

          {/* Core States */}
          {loading ? (
            <div className="py-8 flex flex-col items-center space-y-4">
              <CircularProgress color="secondary" />
              <Typography className="text-sm font-semibold">Authorizing with {provider} servers...</Typography>
            </div>
          ) : success ? (
            <div className="py-8 flex flex-col items-center space-y-4 text-brand-emerald">
              <CheckIcon sx={{ fontSize: 48 }} />
              <div>
                <Typography className="text-base font-bold">Successfully Logged In!</Typography>
                <Typography className="text-xs text-slate-400 mt-0.5">Closing popup window...</Typography>
              </div>
            </div>
          ) : (
            <div className="w-full space-y-4">
              <Typography className={`text-xs text-left font-bold uppercase tracking-wider ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Choose an account to continue
              </Typography>
              
              <div className="space-y-2">
                {(mockAccounts[provider as keyof typeof mockAccounts] || mockAccounts.google).map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleSelectAccount(account.name, account.email)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isDark 
                        ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-700' 
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-350'
                    }`}
                  >
                    <Avatar sx={{ 
                      width: 36, 
                      height: 36, 
                      backgroundColor: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 'bold'
                    }}>
                      {account.avatar}
                    </Avatar>
                    <div className="min-w-0">
                      <Typography className="font-bold text-sm truncate">{account.name}</Typography>
                      <Typography className={`text-xs truncate ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        {account.email}
                      </Typography>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center my-3 w-full">
                <div className={`flex-grow border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}></div>
                <span className={`px-2.5 text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Or use a custom account</span>
                <div className={`flex-grow border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}></div>
              </div>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (customName.trim() && customEmail.trim()) {
                    handleSelectAccount(customName.trim(), customEmail.trim());
                  }
                }} 
                className="space-y-3 w-full"
              >
                <TextField
                  label="Display Name"
                  size="small"
                  fullWidth
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. John Doe"
                  slotProps={{
                    input: {
                      sx: { color: isDark ? '#ffffff' : '#0f172a' }
                    }
                  }}
                />
                <TextField
                  label="Email Address"
                  size="small"
                  fullWidth
                  required
                  type="email"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  placeholder="e.g. john@gmail.com"
                  slotProps={{
                    input: {
                      sx: { color: isDark ? '#ffffff' : '#0f172a' }
                    }
                  }}
                />
                <Button
                  type="submit"
                  variant="outlined"
                  fullWidth
                  className="rounded-xl font-bold border-brand-violet text-brand-violet hover:bg-brand-violet/10 py-2 text-xs transition-colors cursor-pointer"
                >
                  Authorize as Custom User
                </Button>
              </form>
            </div>
          )}

          {/* Secure Note */}
          <div className="flex items-center gap-1.5 justify-center pt-2">
            <SecurityIcon sx={{ fontSize: 14 }} className="text-slate-400" />
            <span className="text-[10px] text-slate-400 font-medium">Secured by Aether Auth Sandbox</span>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

function Divider({ className }: { className?: string }) {
  return <div className={`border-t ${className}`} />;
}
