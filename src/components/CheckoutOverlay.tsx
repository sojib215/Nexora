import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ShieldCheck, CheckCircle2, Loader2, Sparkles, Building, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';

type PaymentType = 'card' | 'mobile_banking' | 'apple_pay';

export default function CheckoutOverlay() {
  const { isCheckoutOpen, setCheckoutOpen, cart, cartTotal, clearCart } = useCart();
  
  // Dynamic order summary calculations
  const subtotal = cartTotal;
  const shippingCost = subtotal > 250 || subtotal === 0 ? 0 : 15;
  const grandTotal = subtotal + shippingCost;

  // Snapshot of order to display on success screen
  const [purchaseSnapshot, setPurchaseSnapshot] = useState<{
    items: typeof cart;
    subtotal: number;
    shippingCost: number;
    grandTotal: number;
  } | null>(null);

  const [paymentType, setPaymentType] = useState<PaymentType>('card');
  const [selectedBank, setSelectedBank] = useState<string>('');
  
  // Card input states for the live interactive mockupCard
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  // Submission/Verification animation states
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'processing' | 'success'>('form');
  const [statusMessage, setStatusMessage] = useState('Initiating secure vault...');

  // Form validations
  const isFormValid = () => {
    if (!email || !fullName || !address || !city || !zip) return false;
    if (paymentType === 'card') {
      return cardNumber.replace(/\s/g, '').length === 16 && cardName && cardExpiry.length === 5 && cardCvv.length >= 3;
    }
    if (paymentType === 'mobile_banking') {
      return selectedBank !== '';
    }
    return true; // Apple Pay is pre-approved for mock purposes
  };

  // Handle card formatting
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Numeric only
    if (value.length > 16) value = value.slice(0, 16);
    // Format to 1111 2222 3333 4444
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) return;
    setCardCvv(value);
  };

  const executePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    // Take snapshot of cart before step transition and cart clearance
    setPurchaseSnapshot({
      items: [...cart],
      subtotal,
      shippingCost,
      grandTotal
    });

    setCheckoutStep('processing');
    
    // Smooth loader steps
    const messages = [
      'Authenticating Nexora Vault credentials...',
      'Encrypting financial vectors (AES-256)...',
      'Authorizing payment transaction with bank networks...',
      'Securing complimentary express shipment drop...',
      'Finalizing high-fashion reservation...'
    ];

    for (let i = 0; i < messages.length; i++) {
      setStatusMessage(messages[i]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    setCheckoutStep('success');
    clearCart();
  };

  if (!isCheckoutOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (checkoutStep !== 'processing') setCheckoutOpen(false);
          }}
          className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs cursor-pointer"
        />

        {/* Right slide panel checkout wrapper */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative w-full max-w-[1000px] h-full bg-[#FAF9F6] shadow-2xl flex flex-col z-10"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-black/10">
            <div>
              <span className="text-[#C5A880] text-[9px] uppercase tracking-[0.25em] font-extrabold block">
                // SECURE CHECKOUT
              </span>
              <h2 className="font-display italic text-2xl font-light text-[#111111]">
                {checkoutStep === 'success' ? 'Silhouettes Reserved' : 'Reserve Architecture'}
              </h2>
            </div>
            {checkoutStep !== 'processing' && (
              <button
                onClick={() => setCheckoutOpen(false)}
                className="w-10 h-10 border border-black/5 rounded-full flex items-center justify-center hover:bg-black/5 text-[#111111] cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Main Interactive Flow */}
          <div className="flex-1 overflow-y-auto">
            {checkoutStep === 'form' && (
              <form onSubmit={executePayment} className="grid grid-cols-1 lg:grid-cols-12 h-full">
                
                {/* Left Side: Shipping and Payment */}
                <div className="lg:col-span-7 p-6 md:p-12 space-y-10 border-b lg:border-b-0 lg:border-r border-black/10">
                  
                  {/* Step 1: Contact Detail inputs */}
                  <div className="space-y-6">
                    <h3 className="text-[10px] uppercase tracking-[0.25em] font-black text-[#111111] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-black/5 flex items-center justify-center text-[9px]">1</span>
                      <span>DELIVERY CHANNELS</span>
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Email Address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vessel@nexora.design"
                          className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Recipient Full Name</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Rei Kawakubo"
                          className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Shipping Address</label>
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Avantgarde Allee 108, Apt 4B"
                          className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">City</label>
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Aoyama, Tokyo"
                            className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Postal Code</label>
                          <input
                            type="text"
                            required
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            placeholder="107-0062"
                            className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Payment Selector Methods */}
                  <div className="space-y-6">
                    <h3 className="text-[10px] uppercase tracking-[0.25em] font-black text-[#111111] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-black/5 flex items-center justify-center text-[9px]">2</span>
                      <span>SECURE VAULT GATEWAY</span>
                    </h3>

                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentType('card')}
                        className={`p-4 border text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                          paymentType === 'card'
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'bg-white border-black/10 hover:border-black text-gray-500 hover:text-[#111111]'
                        }`}
                      >
                        <CreditCard size={18} />
                        <span className="text-[8px] uppercase tracking-widest font-extrabold">Credit Card</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPaymentType('mobile_banking');
                          setSelectedBank('');
                        }}
                        className={`p-4 border text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                          paymentType === 'mobile_banking'
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'bg-white border-black/10 hover:border-black text-gray-500 hover:text-[#111111]'
                        }`}
                      >
                        <Building size={18} />
                        <span className="text-[8px] uppercase tracking-widest font-extrabold">Instant Bank</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPaymentType('apple_pay');
                        }}
                        className={`p-4 border text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                          paymentType === 'apple_pay'
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'bg-white border-black/10 hover:border-black text-gray-500 hover:text-[#111111]'
                        }`}
                      >
                        <Smartphone size={18} />
                        <span className="text-[8px] uppercase tracking-widest font-extrabold">Express Pay</span>
                      </button>
                    </div>

                    {/* Conditional Payment Wrappers with motion layout */}
                    <motion.div layout className="overflow-hidden">
                      {paymentType === 'card' && (
                        <div className="space-y-4 pt-4 border-t border-black/5">
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Card Number</label>
                            <input
                              type="text"
                              required
                              value={cardNumber}
                              onChange={handleCardNumberChange}
                              onFocus={() => setIsFlipped(false)}
                              placeholder="4111 2222 3333 4444"
                              className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Cardholder Name</label>
                            <input
                              type="text"
                              required
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value.toUpperCase())}
                              onFocus={() => setIsFlipped(false)}
                              placeholder="REI KAWAKUBO"
                              className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">Expiry Date</label>
                              <input
                                type="text"
                                required
                                value={cardExpiry}
                                onChange={handleExpiryChange}
                                onFocus={() => setIsFlipped(false)}
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">CVV Code</label>
                              <input
                                type="password"
                                required
                                value={cardCvv}
                                onChange={handleCvvChange}
                                onFocus={() => setIsFlipped(true)}
                                onBlur={() => setIsFlipped(false)}
                                placeholder="•••"
                                className="w-full px-4 py-3 bg-white border border-black/10 outline-none focus:border-black text-sm rounded-none transition-all font-mono animate-pulse"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentType === 'mobile_banking' && (
                        <div className="space-y-4 pt-4 border-t border-black/5">
                          <label className="block text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-2">Select Preferred Bank</label>
                          <div className="grid grid-cols-2 gap-3">
                            {['Stripe Direct Transfer', 'Chase Premier Bank', 'HSBC Avantgarde', 'Revolut Ultra'].map((bank) => (
                              <button
                                key={bank}
                                type="button"
                                onClick={() => setSelectedBank(bank)}
                                className={`p-4 border text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                                  selectedBank === bank
                                    ? 'border-black bg-black/5 text-[#111111]'
                                    : 'border-black/5 bg-white hover:border-black/25 text-gray-500'
                                }`}
                              >
                                <span>{bank}</span>
                                {selectedBank === bank && <span className="w-1.5 h-1.5 bg-black rounded-full" />}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {paymentType === 'apple_pay' && (
                        <div className="pt-4 border-t border-black/5 text-center py-6 bg-black/[0.02] border border-dashed border-black/10">
                          <p className="text-xs text-gray-600 mb-2">Apple Pay and Paypal tokens will be processed instantly during confirmation.</p>
                          <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#C5A880]">⚡ EXTREME SECURE DISPATCH COMPATIBLE</span>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>

                {/* Right Side: Visual interactive Credit Card and Cart Summary */}
                <div className="lg:col-span-5 p-6 md:p-12 flex flex-col justify-between bg-black/[0.02]">
                  
                  {/* Credit Card Graphic Card template */}
                  <div className="mb-10 flex justify-center">
                    {paymentType === 'card' ? (
                      <div className="w-full max-w-[340px] aspect-[1.586/1] perspective-1000">
                        <motion.div
                          animate={{ rotateY: isFlipped ? 180 : 0 }}
                          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full h-full relative transform-style-3d shadow-xl rounded-2xl overflow-hidden"
                        >
                          {/* Front of Card */}
                          <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-[#1C1C1E] via-[#2C2C2E] to-[#3A3A3C] p-6 text-white backface-hidden flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[7px] text-[#C5A880] tracking-widest uppercase font-extrabold block">NEXORA PLATINUM</span>
                                <span className="text-[12px] font-syne font-black tracking-widest italic text-white/90">VAULT CARD</span>
                              </div>
                              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <span className="text-[9px] font-black">N</span>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <div className="text-lg font-mono tracking-[0.16em] text-white/90">
                                {cardNumber || '•••• •••• •••• ••••'}
                              </div>

                              <div className="flex justify-between items-end">
                                <div>
                                  <span className="text-[6px] tracking-widest text-zinc-500 uppercase font-bold block mb-0.5">HOLDER</span>
                                  <div className="text-[10px] uppercase font-bold font-sans tracking-wider truncate max-w-[150px]">
                                    {cardName || 'YOUR NAME'}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <span className="text-[6px] tracking-widest text-zinc-500 uppercase font-bold block mb-0.5">EXPIRES</span>
                                  <div className="text-[10px] font-mono font-bold tracking-wider">
                                    {cardExpiry || 'MM/YY'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Back of Card */}
                          <div className="absolute inset-0 w-full h-full bg-[#1C1C1E] py-6 text-white backface-hidden flex flex-col justify-between [transform:rotateY(180deg)]">
                            <div className="w-full h-10 bg-black/80 my-2"></div>
                            <div className="px-6 flex justify-between items-center">
                              <div className="flex-1 bg-white/20 h-7 flex items-center justify-end px-3">
                                <span className="text-white text-xs font-mono font-bold italic tracking-widest">
                                  {cardCvv || '•••'}
                                </span>
                              </div>
                              <span className="text-[7.5px] uppercase tracking-widest font-extrabold text-zinc-500 ml-4 max-w-[80px]">
                                SECURITY VAULT
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[340px] aspect-[1.586/1] bg-white border border-black/10 p-6 flex flex-col justify-between shadow-xs">
                        <div>
                          <span className="text-[#C5A880] text-[8px] uppercase tracking-[0.15em] font-extrabold block mb-1">SELECTED GATEWAY</span>
                          <span className="text-sm font-bold uppercase tracking-wider text-black">
                            {paymentType === 'apple_pay' ? '⚡ EXPRESS APPLE PAY TOKEN' : `Instant: ${selectedBank || 'None chosen'}`}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400">
                          Secure API pipelines will bypass traditional credential gates using hardware cryptos.
                        </p>
                        <ShieldCheck size={28} className="text-[#C5A880] self-end" />
                      </div>
                    )}
                  </div>

                  {/* Cart Total Block */}
                  <div className="space-y-4 border-t border-black/10 pt-6">
                    <h4 className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-[#C5A880] mb-4">// ORDER BILLING DETAILS</h4>
                    
                    <div className="max-h-40 overflow-y-auto space-y-3 pr-2 border-b border-black/5 pb-4">
                      {cart.map((item) => (
                        <div key={`${item.product.id}-${item.size}`} className="flex justify-between items-center text-xs border-b border-black/[0.02] pb-2 last:border-0 last:pb-0">
                          <span className="text-gray-500 font-sans truncate pr-4">
                            {item.product.name} ({item.size}) <span className="font-mono font-semibold">x{item.quantity}</span>
                          </span>
                          <span className="font-mono text-gray-800">${item.product.price * item.quantity}.00</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Subtotal</span>
                        <span className="font-mono">${subtotal}.00</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Shipping Cost</span>
                        <span className="font-mono text-gray-600">
                          {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}.00`}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-black/5 pt-3">
                        <span>Grand Total</span>
                        <span className="font-mono text-lg">${grandTotal}.00</span>
                      </div>
                    </div>

                    {/* Submit Secure Payment */}
                    <button
                      type="submit"
                      disabled={!isFormValid()}
                      className={`w-full py-4 mt-4 font-bold text-[10px] uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isFormValid()
                          ? 'bg-[#111111] text-white hover:bg-[#C5A880]'
                          : 'bg-black/5 border border-black/10 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <span>SECURE VAULT SETTLEMENT</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Step 3: Processing Animation Screen */}
            {checkoutStep === 'processing' && (
              <div className="h-[60vh] flex flex-col items-center justify-center space-y-6 px-12 text-center bg-white">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, ease: 'linear', duration: 1.5 }}
                >
                  <Loader2 size={44} className="text-[#C5A880]" />
                </motion.div>
                <div className="space-y-2 max-w-md">
                  <h3 className="font-syne text-sm uppercase tracking-widest font-black text-[#111111]">
                    TRANSACTION IN PROGRESS
                  </h3>
                  <p className="text-xs text-gray-400 font-mono italic">
                    {statusMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Success Confirmatory Screen */}
            {checkoutStep === 'success' && (
              <div className="min-h-[75vh] flex flex-col items-center justify-start py-12 px-6 md:px-12 text-center bg-white overflow-y-auto space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-100 flex-shrink-0"
                >
                  <CheckCircle2 size={32} className="animate-pulse" />
                </motion.div>

                <div className="space-y-2 max-w-lg">
                  <span className="text-[9px] uppercase tracking-[0.3em] font-extrabold text-[#C5A880] block">
                    TRANSACTION VERIFIED
                  </span>
                  <h3 className="font-display text-3xl italic font-light text-[#111111] leading-tight font-syne">
                    Welcome to the Nexora Archives
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-500 max-w-md mx-auto">
                    We have successfully approved your secure payment transaction. A courier express tracking label is routing to your registered email address.
                  </p>
                </div>

                {/* Real Receipt Details from Snapshot */}
                {purchaseSnapshot && (
                  <div className="w-full max-w-md bg-[#FAF9F6] border border-black/10 p-5 text-left space-y-3 font-sans">
                    <div className="flex justify-between items-center border-b border-black/10 pb-2">
                      <span className="text-[8px] font-mono font-extrabold text-[#C5A880] uppercase tracking-widest">// ORDER RECEIPT REVIEW</span>
                      <span className="text-[8px] font-mono text-gray-400">ID: NX-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>

                    <div className="space-y-1 bg-white border border-black/[0.03] p-3 max-h-32 overflow-y-auto pr-1">
                      {purchaseSnapshot.items.map((item) => (
                        <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-[11px] text-gray-600">
                          <span className="truncate pr-4 font-normal">
                            {item.product.name} ({item.size}) <span className="font-semibold text-gray-800">x{item.quantity}</span>
                          </span>
                          <span className="font-mono text-gray-700">${item.product.price * item.quantity}.00</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1 text-xs pt-1">
                      <div className="flex justify-between text-gray-500 text-[11px]">
                        <span>Subtotal</span>
                        <span className="font-mono">${purchaseSnapshot.subtotal}.00</span>
                      </div>
                      <div className="flex justify-between text-gray-500 text-[11px]">
                        <span>Shipping Cost</span>
                        <span className="font-mono font-medium text-gray-600">
                          {purchaseSnapshot.shippingCost === 0 ? 'Complimentary' : `$${purchaseSnapshot.shippingCost}.00`}
                        </span>
                      </div>
                      <div className="flex justify-between font-bold text-gray-900 border-t border-black/10 pt-2 mt-2">
                        <span>Grand Total</span>
                        <span className="font-mono text-sm">${purchaseSnapshot.grandTotal}.00</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border border-black/[0.05] p-4 max-w-xs flex items-center gap-3 bg-neutral-50 border-r-4 border-r-[#C5A880]">
                  <Sparkles size={16} className="text-[#C5A880]" />
                  <div className="text-left">
                    <div className="text-[8px] uppercase tracking-widest text-[#C5A880] font-extrabold">Next Drop Access</div>
                    <div className="text-[10px] font-bold text-gray-600">VIP Ticket #NEX-2026 holds complimentary early access.</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="px-8 py-3 bg-[#111111] hover:bg-[#C5A880] transition-colors text-white text-[9px] uppercase tracking-[0.2em] font-bold cursor-pointer"
                >
                  Return to Collection
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
