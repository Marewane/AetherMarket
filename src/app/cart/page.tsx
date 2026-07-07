'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Button, 
  Card, 
  CardContent, 
  TextField, 
  Stepper, 
  Step, 
  StepLabel,
  IconButton,
  Typography,
  Divider,
  Alert
} from '@mui/material';
import { 
  DeleteOutlined as DeleteIcon,
  ShoppingBag as ShoppingBagIcon,
  LocalShipping as ShippingIcon,
  Payment as PaymentIcon,
  CheckCircle as SuccessIcon,
  ArrowBack as BackIcon,
  CreditCard as CardIcon
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMarketplace } from '@/context/MarketplaceContext';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, checkoutCart } = useMarketplace();
  const [activeStep, setActiveStep] = useState(0);
  
  // Shipping details state
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  
  // Payment state
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  
  const [formError, setFormError] = useState('');
  const [mockOrderNumber, setMockOrderNumber] = useState('');

  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  const steps = ['Review Cart', 'Shipping Details', 'Payment Info', 'Order Placed'];

  const handleNextStep = () => {
    if (activeStep === 1) {
      // Validate Shipping
      if (!fullName.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
        setFormError('Please fill out all shipping fields.');
        return;
      }
    }
    if (activeStep === 2) {
      // Validate Payment
      if (!cardName.trim() || !cardNumber.trim() || !expiryDate.trim() || !cvv.trim()) {
        setFormError('Please fill out all payment details.');
        return;
      }
      if (cardNumber.replace(/\s/g, '').length < 16) {
        setFormError('Please enter a valid 16-digit card number.');
        return;
      }
      // Success - Place Order
      const randomOrder = `AETHER-${Math.floor(100000 + Math.random() * 900000)}`;
      setMockOrderNumber(randomOrder);
      checkoutCart();
    }
    setFormError('');
    setActiveStep(prev => prev + 1);
  };

  const handleBackStep = () => {
    setFormError('');
    setActiveStep(prev => prev - 1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Stepper Progress */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <Stepper 
            activeStep={activeStep} 
            alternativeLabel
            sx={{
              '& .MuiStepLabel-label': { color: '#64748b', fontSize: '12px', mt: 1 },
              '& .MuiStepLabel-label.Mui-active': { color: '#6366f1', fontWeight: 600 },
              '& .MuiStepLabel-label.Mui-completed': { color: '#ec4899' },
              '& .MuiStepIcon-root': { color: '#e2e8f0' },
              '& .MuiStepIcon-root.Mui-active': { color: '#6366f1' },
              '& .MuiStepIcon-root.Mui-completed': { color: '#ec4899' }
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </div>

        {formError && (
          <Alert severity="error" className="bg-red-500/10 text-red-600 border border-red-500/20 rounded-xl">
            {formError}
          </Alert>
        )}

        {/* Step Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Flow Content */}
          <div className={`${activeStep === 3 ? 'lg:col-span-12' : 'lg:col-span-7'} space-y-6`}>
            
            {/* STEP 0: Cart Review */}
            {activeStep === 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Review Items in Cart ({cart.length})</h2>
                
                {cart.length === 0 ? (
                  <Card className="bg-white border border-slate-200 p-12 text-center space-y-4 shadow-sm rounded-2xl">
                    <div className="flex justify-center">
                      <ShoppingBagIcon className="text-slate-300" sx={{ fontSize: 60 }} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">Your shopping bag is empty</h3>
                    <p className="text-slate-500 text-xs max-w-xs mx-auto">
                      Explore our collections and add items to your cart before proceeding to checkout.
                    </p>
                    <Link href="/catalog" passHref legacyBehavior>
                      <Button variant="contained" className="bg-brand-violet hover:bg-brand-violet/90 text-white rounded-lg">
                        Browse Catalog
                      </Button>
                    </Link>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div 
                        key={item.product.id} 
                        className="bg-white border border-slate-200 rounded-2xl p-4 flex gap-4 hover:border-slate-300 transition-colors shadow-sm"
                      >
                        <img 
                          src={item.product.imageUrl} 
                          alt={item.product.title} 
                          className="w-16 h-16 object-cover rounded-xl bg-slate-100"
                        />
                        <div className="flex-1 min-w-0 pr-8">
                          <h4 className="font-bold text-slate-800 text-sm truncate">{item.product.title}</h4>
                          <span className="text-xs text-slate-400">{item.product.category} &middot; {item.product.condition}</span>
                          
                          {/* Quantity Selector */}
                          <div className="flex items-center gap-3 mt-2">
                            <button 
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center rounded bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-650"
                            >
                              -
                            </button>
                            <span className="text-xs font-semibold text-slate-700">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center rounded bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-650"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between items-end">
                          <IconButton 
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-red-500 p-1"
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                          <span className="text-sm font-bold text-slate-800 mt-2">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 1: Shipping Details */}
            {activeStep === 1 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <ShippingIcon className="text-brand-violet" />
                    Shipping Information
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">Please provide your physical address for order delivery.</p>
                </div>

                <div className="space-y-4">
                  <TextField 
                    label="Full Name" 
                    variant="outlined" 
                    fullWidth 
                    required 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <TextField 
                    label="Shipping Address" 
                    variant="outlined" 
                    fullWidth 
                    required 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <TextField 
                      label="City" 
                      variant="outlined" 
                      fullWidth 
                      required 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    <TextField 
                      label="Postal / Zip Code" 
                      variant="outlined" 
                      fullWidth 
                      required 
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                    />
                  </div>
                  <TextField 
                    label="Country" 
                    variant="outlined" 
                    fullWidth 
                    required 
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button 
                    variant="outlined" 
                    startIcon={<BackIcon />}
                    onClick={handleBackStep}
                    className="border-slate-200 text-slate-600 hover:text-slate-900"
                  >
                    Back
                  </Button>
                  <Button 
                    variant="contained" 
                    onClick={handleNextStep}
                    className="flex-1 bg-brand-violet hover:bg-brand-violet/90 text-white font-semibold border-0"
                  >
                    Proceed to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: Payment Details */}
            {activeStep === 2 && (
              <div className="space-y-6">
                {/* Mock Card Preview */}
                <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-brand-violet via-indigo-650 to-brand-pink p-6 relative overflow-hidden flex flex-col justify-between shadow-lg shadow-brand-violet/10">
                  <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white/70 uppercase tracking-widest font-sans">AETHER LABS CARD</span>
                    <CardIcon className="text-white/80" />
                  </div>
                  
                  <div>
                    <span className="text-xl font-bold tracking-widest text-white font-mono block">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </span>
                    <div className="flex justify-between items-end mt-6 text-white/80 font-mono">
                      <div>
                        <span className="text-[9px] text-white/50 block">CARD HOLDER</span>
                        <span className="text-xs uppercase font-bold text-white">{cardName || 'YOUR FULL NAME'}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-white/50 block">EXPIRES</span>
                        <span className="text-xs font-bold text-white">{expiryDate || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                      <PaymentIcon className="text-brand-violet" />
                      Mock Sandbox Payment
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">Please fill out these dummy payment details. Do not enter real credit cards.</p>
                  </div>

                  <div className="space-y-4">
                    <TextField 
                      label="Cardholder Name" 
                      variant="outlined" 
                      fullWidth 
                      required 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="e.g. John Doe"
                    />
                    <TextField 
                      label="Card Number" 
                      variant="outlined" 
                      fullWidth 
                      required 
                      value={cardNumber}
                      onChange={(e) => {
                        // basic 16 digit masking logic
                        const val = e.target.value.replace(/\s/g, '').substring(0, 16);
                        const masked = val.replace(/(.{4})/g, '$1 ').trim();
                        setCardNumber(masked);
                      }}
                      placeholder="1234 5678 1234 5678"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <TextField 
                        label="Expiry Date (MM/YY)" 
                        variant="outlined" 
                        fullWidth 
                        required 
                        value={expiryDate}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').substring(0, 4);
                          if (val.length >= 2) {
                            setExpiryDate(`${val.substring(0,2)}/${val.substring(2,4)}`);
                          } else {
                            setExpiryDate(val);
                          }
                        }}
                        placeholder="MM/YY"
                      />
                      <TextField 
                        label="CVV / CVC" 
                        variant="outlined" 
                        fullWidth 
                        required 
                        type="password"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                        placeholder="•••"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outlined" 
                      startIcon={<BackIcon />}
                      onClick={handleBackStep}
                      className="border-slate-200 text-slate-600 hover:text-slate-900"
                    >
                      Back
                    </Button>
                    <Button 
                      variant="contained" 
                      onClick={handleNextStep}
                      className="flex-1 bg-gradient-to-r from-brand-violet to-brand-pink hover:opacity-90 text-white font-bold border-0"
                    >
                      Complete Sandbox Purchase (${cartTotal.toFixed(2)})
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Success Screen */}
            {activeStep === 3 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-16 text-center space-y-6 max-w-2xl mx-auto shadow-sm">
                <div className="flex justify-center">
                  <SuccessIcon className="text-brand-emerald" sx={{ fontSize: 80 }} />
                </div>
                
                <div className="space-y-2">
                  <h1 className="text-3xl font-extrabold text-slate-900 font-sans">Order Successfully Confirmed!</h1>
                  <p className="text-slate-500 text-sm">
                    Thank you for your purchase. Since this is a sandbox environment, your items have been mock processed immediately.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl inline-block max-w-sm w-full mx-auto text-left space-y-2 shadow-inner">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Order ID:</span>
                    <span className="font-mono text-slate-800 font-bold">{mockOrderNumber}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Customer:</span>
                    <span className="text-slate-800 font-bold">{fullName}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Shipping To:</span>
                    <span className="text-slate-800 font-bold truncate max-w-[200px]">{city}, {country}</span>
                  </div>
                  <Divider className="border-slate-200 my-1" />
                  <div className="flex justify-between text-sm text-slate-700 font-bold">
                    <span>Amount Paid:</span>
                    <span className="text-gradient">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div>
                  <Link href="/catalog" passHref legacyBehavior>
                    <Button 
                      variant="contained" 
                      className="bg-brand-violet hover:bg-brand-violet/90 text-white px-8 py-3 rounded-xl font-bold shadow-md shadow-brand-violet/10"
                    >
                      Continue Exploring
                    </Button>
                  </Link>
                </div>
              </div>
            )}

          </div>

          {/* Right Sidebar: Order Summary (Visible except on Success Step) */}
          {activeStep < 3 && (
            <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Order Summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Subtotal ({cartItemsCount} items)</span>
                  <span className="text-slate-800 font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Shipping Cost</span>
                  <span className="text-brand-emerald font-semibold uppercase">FREE (Mock)</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Estimated Taxes</span>
                  <span className="text-slate-800 font-medium">$0.00</span>
                </div>
                
                <Divider className="border-slate-100" />
                
                <div className="flex justify-between items-center text-slate-800">
                  <span className="text-sm font-semibold">Total Price:</span>
                  <span className="text-2xl font-black text-gradient">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              {activeStep === 0 && (
                <Button 
                  onClick={handleNextStep}
                  disabled={cart.length === 0}
                  variant="contained" 
                  fullWidth
                  className="bg-brand-violet hover:bg-brand-violet/90 disabled:opacity-40 disabled:hover:bg-brand-violet text-white font-bold py-3.5 rounded-xl shadow-md border-0"
                >
                  Proceed to Checkout
                </Button>
              )}
            </aside>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
