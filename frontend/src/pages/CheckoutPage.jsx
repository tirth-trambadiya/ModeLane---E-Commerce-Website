import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  QrCode,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, discountAmount, shippingAmount, taxAmount, total, coupon, clearCart } = useCart();
  const { user } = useAuth();

  // Redirect if cart empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  // Address State
  const defaultAddr = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0];
  const [shippingAddress, setShippingAddress] = useState({
    fullName: defaultAddr?.fullName || user?.name || '',
    phone: defaultAddr?.phone || '',
    street: defaultAddr?.street || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || '',
    postalCode: defaultAddr?.postalCode || '',
    country: defaultAddr?.country || 'India',
  });

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState('standard'); // 'standard' or 'express'

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('Card'); // 'Card', 'UPI', 'Cash On Delivery'

  // Mock Card Details
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4242 •••• •••• 4242',
    nameOnCard: user?.name || 'Aarav Sharma',
    expiry: '12/28',
    cvv: '888',
  });

  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const finalShippingPrice = shippingMethod === 'express' ? 25 : shippingAmount;
  const finalTotalPrice = Math.round((subtotal - discountAmount + finalShippingPrice + taxAmount) * 100) / 100;

  const handleAutofillDemoCard = () => {
    setCardDetails({
      cardNumber: '4111 2222 3333 4444',
      nameOnCard: user?.name || 'Aarav Sharma',
      expiry: '09/29',
      cvv: '321',
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Form validations
    if (
      !shippingAddress.fullName ||
      !shippingAddress.phone ||
      !shippingAddress.street ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.postalCode
    ) {
      setErrorMessage('Please complete all shipping address fields.');
      return;
    }

    setProcessing(true);

    try {
      // Simulate realistic gateway delay (1.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const orderPayload = {
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          size: item.size,
          color: item.color,
          product: item.product,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice: subtotal,
        taxPrice: taxAmount,
        shippingPrice: finalShippingPrice,
        discountPrice: discountAmount,
        totalPrice: finalTotalPrice,
        isPaid: paymentMethod !== 'Cash On Delivery',
        paymentResult: {
          id: `MOCK_TXN_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          status: 'SUCCESS',
          updateTime: new Date().toISOString(),
          emailAddress: user?.email,
        },
      };

      const { data } = await api.post('/orders', orderPayload);

      clearCart();
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      console.error('Order creation error:', err);
      setErrorMessage(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-6 border-b border-stone-200">
        <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900">
          Secure Checkout
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Complete your delivery details and choose your preferred payment option.
        </p>
      </div>

      {errorMessage && (
        <div className="mt-6 p-4 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-3 text-xs text-rose-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Address, Shipping, and Payment Options */}
        <div className="lg:col-span-8 space-y-10">
          {/* Section 1: Shipping Destination */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-stone-100">
              <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center font-bold">
                1
              </span>
              <h2 className="font-editorial text-xl font-bold text-stone-900">
                Shipping Destination
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-stone-700 font-medium mb-1">Full Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.fullName}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  value={shippingAddress.phone}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-stone-700 font-medium mb-1">Street Address / Suite *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.street}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                  placeholder="e.g. 42 Luxury Way, Flat 3B"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.city}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                  placeholder="e.g. Mumbai"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">State / Province *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.state}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                  placeholder="e.g. Maharashtra"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">Postal / ZIP Code *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.postalCode}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                  placeholder="e.g. 400001"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">Country</label>
                <input
                  type="text"
                  disabled
                  value={shippingAddress.country}
                  className="w-full p-2.5 bg-stone-100 border border-stone-300 rounded-md text-stone-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Method */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-stone-100">
              <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center font-bold">
                2
              </span>
              <h2 className="font-editorial text-xl font-bold text-stone-900">
                Delivery Method
              </h2>
            </div>

            <div className="space-y-3">
              <label
                onClick={() => setShippingMethod('standard')}
                className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  shippingMethod === 'standard'
                    ? 'border-stone-900 bg-stone-50/50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    checked={shippingMethod === 'standard'}
                    onChange={() => setShippingMethod('standard')}
                    className="accent-stone-900"
                  />
                  <div>
                    <p className="text-xs font-semibold text-stone-900">Complimentary Standard Delivery</p>
                    <p className="text-[11px] text-stone-500">Delivered within 3-5 business days via BlueDart</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-stone-900">
                  {shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`}
                </span>
              </label>

              <label
                onClick={() => setShippingMethod('express')}
                className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  shippingMethod === 'express'
                    ? 'border-stone-900 bg-stone-50/50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    checked={shippingMethod === 'express'}
                    onChange={() => setShippingMethod('express')}
                    className="accent-stone-900"
                  />
                  <div>
                    <p className="text-xs font-semibold text-stone-900">Priority White Glove Air Express</p>
                    <p className="text-[11px] text-stone-500">Guaranteed 24-48h dispatch in insulated luxury packaging</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-stone-900">$25.00</span>
              </label>
            </div>
          </div>

          {/* Section 3: Payment Method Simulator */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-stone-100">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center font-bold">
                  3
                </span>
                <h2 className="font-editorial text-xl font-bold text-stone-900">
                  Payment Method
                </h2>
              </div>
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5" /> 256-bit SSL Encrypted
              </span>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-3 rounded-lg border-2 text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'Card'
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Credit / Debit</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('UPI')}
                className={`p-3 rounded-lg border-2 text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>UPI / QR</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Cash On Delivery')}
                className={`p-3 rounded-lg border-2 text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'Cash On Delivery'
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>Cash on Delivery</span>
              </button>
            </div>

            {/* Sub-form: Credit Card Mock Interface */}
            {paymentMethod === 'Card' && (
              <div className="bg-stone-50 p-5 rounded-lg border border-stone-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                    Card Information (Sandbox Simulator)
                  </span>
                  <button
                    type="button"
                    onClick={handleAutofillDemoCard}
                    className="text-[11px] text-amber-800 font-semibold hover:underline"
                  >
                    Autofill Test Card
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-600 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardDetails.cardNumber}
                      onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-md font-mono focus:outline-none focus:ring-1 focus:ring-stone-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-stone-600 mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardDetails.nameOnCard}
                        onChange={(e) => setCardDetails({ ...cardDetails, nameOnCard: e.target.value })}
                        className="w-full p-2.5 bg-white border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1">Expiry & CVV</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          className="w-1/2 p-2.5 bg-white border border-stone-300 rounded-md font-mono text-center"
                        />
                        <input
                          type="password"
                          value={cardDetails.cvv}
                          maxLength={4}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          className="w-1/2 p-2.5 bg-white border border-stone-300 rounded-md font-mono text-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-form: UPI Simulator */}
            {paymentMethod === 'UPI' && (
              <div className="bg-stone-50 p-6 rounded-lg border border-stone-200 text-center space-y-4">
                <p className="text-xs font-medium text-stone-700">
                  Scan the dynamic ModeLane QR code with any UPI app (Google Pay, PhonePe, Paytm):
                </p>
                <div className="inline-block p-4 bg-white rounded-xl border border-stone-300 shadow-md">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=upi://pay?pa=modelane@icici&pn=ModeLaneAtelier&am=348.99&cu=INR"
                    alt="UPI Simulator QR"
                    className="w-40 h-40 mx-auto"
                  />
                  <span className="block mt-2 font-mono text-xs font-semibold text-stone-900">
                    modelane@icici
                  </span>
                </div>
                <p className="text-[11px] text-stone-500">
                  Order will auto-confirm instantly upon simulated authorization.
                </p>
              </div>
            )}

            {/* Sub-form: Cash On Delivery */}
            {paymentMethod === 'Cash On Delivery' && (
              <div className="bg-amber-50/70 p-5 rounded-lg border border-amber-200 text-xs text-amber-900 space-y-1">
                <p className="font-semibold">Cash On Delivery Selected</p>
                <p className="text-amber-800 leading-relaxed">
                  Please keep exact change ready upon BlueDart doorstep delivery. An SMS OTP will be requested by the courier agent.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Order Summary & Pay Action */}
        <div className="lg:col-span-4">
          <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 shadow-sm sticky top-28 space-y-6">
            <h3 className="font-editorial text-xl font-bold text-stone-900 pb-3 border-b border-stone-200">
              Order Review
            </h3>

            {/* Items Mini-list */}
            <div className="max-h-60 overflow-y-auto divide-y divide-stone-200 pr-1">
              {cartItems.map((item) => (
                <div key={`${item.product}-${item.size}-${item.color}`} className="py-3 flex gap-3 items-center">
                  <img src={item.image} alt={item.name} className="w-12 h-16 object-cover rounded bg-stone-200 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-stone-900 truncate">{item.name}</p>
                    <p className="text-[11px] text-stone-500">Qty: {item.qty} &middot; Size: {item.size}</p>
                    <p className="text-xs font-mono text-stone-900 mt-0.5">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculation summary */}
            <div className="pt-4 border-t border-stone-200 space-y-2.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-stone-900">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-amber-700 font-medium">
                  <span>Promo Discount ({coupon?.code})</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({shippingMethod})</span>
                <span className="font-mono text-stone-900">
                  {finalShippingPrice === 0 ? 'FREE' : `$${finalShippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono text-stone-900">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="text-sm font-bold text-stone-900 uppercase">Total</span>
                <span className="font-editorial text-2xl font-bold text-stone-950 font-mono">
                  ${finalTotalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Submit Place Order Button */}
            <button
              type="submit"
              disabled={processing}
              className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-500 text-white rounded-md text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all active:scale-98"
            >
              {processing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Securing & Authorizing...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Authorize & Place Order</span>
                </>
              )}
            </button>

            <div className="text-[11px] text-stone-500 text-center leading-relaxed">
              By authorizing this transaction, you agree to ModeLane's bespoke order policies and terms of sale.
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
