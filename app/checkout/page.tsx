'use client';

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: { color: string };
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
}

export default function CheckoutPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  });
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<boolean>(false);
  const [scriptLoaded, setScriptLoaded] = useState<boolean>(false);

  const PRICE_PER_UNIT = 1499;
  const total = PRICE_PER_UNIT * quantity;

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const validateForm = (): boolean => {
    if (!form.name.trim()) { setError('Please enter your full name.'); return false; }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Please enter a valid email address.'); return false; }
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) { setError('Please enter a valid 10-digit Indian phone number.'); return false; }
    if (!form.address.trim()) { setError('Please enter your delivery address.'); return false; }
    if (!form.city.trim()) { setError('Please enter your city.'); return false; }
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) { setError('Please enter a valid 6-digit pincode.'); return false; }
    if (!form.state.trim()) { setError('Please select your state.'); return false; }
    return true;
  };

  const handlePayment = async () => {
    if (!validateForm()) return;
    if (!scriptLoaded) { setError('Payment gateway is loading. Please try again.'); return; }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, quantity, customerName: form.name, email: form.email }),
      });

      const data: { orderId?: string; key?: string; error?: string } = await res.json();

      if (!res.ok || !data.orderId) {
        throw new Error(data.error || 'Failed to create order.');
      }

      const options: RazorpayOptions = {
        key: data.key || '',
        amount: total * 100,
        currency: 'INR',
        name: 'Remotes',
        description: `AC Remote Control × ${quantity}`,
        order_id: data.orderId,
        handler: (response: RazorpayResponse) => {
          console.log('Payment successful:', response);
          setSuccess(true);
          setLoading(false);
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: '#111111' },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Order Confirmed!</h1>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              Thank you, {form.name}. Your Remotes AC Remote Control is on its way.
              A confirmation will be sent to <strong>{form.email}</strong>.
            </p>
          </div>
          <div className="w-full bg-gray-50 rounded-xl p-5 text-left">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-3">Order Summary</p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">AC Remote Control × {quantity}</span>
              <span className="text-gray-900 font-medium">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-600">Shipping</span>
              <span className="text-gray-900 font-medium">Free</span>
            </div>
          </div>
          <a
            href="/"
            className="inline-flex items-center px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Heading */}
        <div className="mb-12">
          <h1 className="text-3xl font-light text-gray-900">Checkout</h1>
          <p className="text-gray-400 mt-1 text-sm">Complete your order below. Secure payment via Razorpay.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Contact */}
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ravi Kumar"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ravi@example.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-gray-500" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-gray-500" htmlFor="address">Street Address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Flat 4B, Sunflower Apartments, MG Road"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500" htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Bengaluru"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500" htmlFor="pincode">Pincode</label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="560001"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-gray-500" htmlFor="state">State</label>
                  <select
                    id="state"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition bg-white"
                  >
                    <option value="">Select State</option>
                    {[
                      'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
                      'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
                      'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
                      'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
                      'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
                      'Delhi','Jammu & Kashmir','Ladakh',
                    ].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-3 px-4 py-3 bg-red-50 border border-red-100 rounded-lg">
                <svg className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 sticky top-24">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-5">Order Summary</h2>

              {/* Product */}
              <div className="flex items-start gap-4 pb-5 border-b border-gray-200">
                <div className="w-16 h-16 bg-white rounded-xl border border-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=200&h=200&fit=crop&crop=center"
                    alt="AC Remote Control"
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">AC Remote Control</p>
                  <p className="text-xs text-gray-400 mt-0.5">Universal · 50+ brands</p>
                  <p className="text-xs text-gray-400 mt-0.5">₹{PRICE_PER_UNIT.toLocaleString('en-IN')} each</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between py-4 border-b border-gray-200">
                <span className="text-sm text-gray-600">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-100 transition text-sm font-medium"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="text-sm font-semibold text-gray-900 w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-7 h-7 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-100 transition text-sm font-medium"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Pricing */}
              <div className="flex flex-col gap-2 py-4 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Taxes</span>
                  <span className="text-gray-900">Included</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-4">
                <span className="text-sm font-semibold text-gray-900">Total</span>
                <span className="text-lg font-bold text-gray-900">₹{total.toLocaleString('en-IN')}</span>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing…
                  </>
                ) : (
                  `Pay ₹${total.toLocaleString('en-IN')}`
                )}
              </button>

              <p className="text-xs text-gray-400 text-center mt-4">
                🔒 Secured by Razorpay · All major cards & UPI accepted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
