import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { DetailedCartItem, useCart } from '../context/CartContext';
import { formatInr } from '../data/products';
import { ProductImage } from '../components/ProductImage';
import { RouteView } from '../components/Header';

interface CheckoutPageProps {
  onNavigate: (route: RouteView) => void;
}

interface CheckoutFormValues {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  pinCode: string;
}

type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

interface DemoOrderConfirmation {
  orderRef: string;
  placedAt: string;
  customer: CheckoutFormValues;
  items: DetailedCartItem[];
  totalQuantity: number;
  subtotalInr: number;
}

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function validateCheckoutForm(values: CheckoutFormValues): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const normalizedMobile = normalizeIndianMobile(values.mobile);
  if (!values.mobile.trim()) {
    errors.mobile = 'Please enter your mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (e.g. name@example.com).';
  }

  const trimmedAddress = values.address.trim();
  if (!trimmedAddress) {
    errors.address = 'Please enter your delivery address.';
  } else if (trimmedAddress.length < 10) {
    errors.address = 'Please include house/flat number, street, and city.';
  }

  const cleanedPin = values.pinCode.replace(/\s+/g, '');
  if (!cleanedPin) {
    errors.pinCode = 'Please enter your 6-digit PIN code.';
  } else if (!/^[1-9]\d{5}$/.test(cleanedPin)) {
    errors.pinCode = 'Enter a valid 6-digit Indian PIN code (e.g. 560001).';
  }

  return errors;
}

function generateDemoOrderRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `TVA-DEMO-${yy}${mm}${dd}-${suffix}`;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const {
    detailedItems,
    totalQuantity,
    subtotalInr,
    openCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [formValues, setFormValues] = useState<CheckoutFormValues>({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    pinCode: '',
  });
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof CheckoutFormValues, boolean>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrderConfirmation | null>(null);

  const handleFieldChange = (field: keyof CheckoutFormValues, value: string) => {
    const nextValues = { ...formValues, [field]: value };
    setFormValues(nextValues);
    if (touched[field] || errors[field]) {
      const nextErrors = validateCheckoutForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field: keyof CheckoutFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateCheckoutForm(formValues);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (detailedItems.length === 0) return;

    const validationErrors = validateCheckoutForm(formValues);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      mobile: true,
      email: true,
      address: true,
      pinCode: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const normalizedMobile = normalizeIndianMobile(formValues.mobile);
    const orderSnapshot: DemoOrderConfirmation = {
      orderRef: generateDemoOrderRef(),
      placedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: {
        fullName: formValues.fullName.trim(),
        mobile: `+91 ${normalizedMobile.slice(0, 5)} ${normalizedMobile.slice(5)}`,
        email: formValues.email.trim(),
        address: formValues.address.trim(),
        pinCode: formValues.pinCode.replace(/\s+/g, ''),
      },
      items: detailedItems.map((item) => ({ ...item })),
      totalQuantity,
      subtotalInr,
    };

    setConfirmedOrder(orderSnapshot);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ─── DEMO ORDER CONFIRMATION SCREEN ───────────────────────────────────────── */
  if (confirmedOrder) {
    return (
      <div>
        <section className="bg-gradient-to-b from-[#A9C9F5]/55 via-[#DCEAFB]/65 to-[#F8FBFF]">
          <div className="mx-auto max-w-4xl px-6 pt-36 pb-12 sm:px-10 md:pt-40 lg:pt-44">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#E3F6F3]/90 px-4 py-1.5 text-xs font-semibold text-[#0D9488]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>DEMO ORDER — Simulated Confirmation</span>
            </div>

            <h1 className="balance-text mt-4 font-serif text-4xl font-light tracking-[-0.015em] text-[#14213D] sm:text-5xl">
              Demo order confirmed
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475875] sm:text-base">
              Thank you, {confirmedOrder.customer.fullName}. Your simulated TVACHA order summary is
              ready below.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 pt-2 pb-20 sm:px-10">
          {/* Explicit Demo Notice */}
          <div className="rounded-3xl border border-[#3B6EC2]/25 bg-[#DCEAFB]/60 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#3B6EC2]">
                <Info className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="text-sm leading-relaxed text-[#14213D]/90">
                <p className="font-semibold text-[#14213D]">DEMO ORDER — No real purchase made</p>
                <p className="mt-1 text-xs leading-relaxed text-[#475875] sm:text-[13px]">
                  This is a simulated checkout demonstration. No payment has been processed, no
                  order has been transmitted to a store, and no physical shipment or delivery will
                  occur.
                </p>
              </div>
            </div>
          </div>

          {/* Order Reference & Customer Details */}
          <div className="mt-6 rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_44px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#A9C9F5]/35 pb-5">
              <div>
                <p className="text-xs font-medium text-[#475875]">Demo order reference</p>
                <p className="mt-1 font-serif text-2xl font-normal tracking-tight text-[#14213D] tabular-nums">
                  {confirmedOrder.orderRef}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-[#475875]">Simulated timestamp</p>
                <p className="mt-1 text-sm font-medium text-[#14213D] tabular-nums">
                  {confirmedOrder.placedAt}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-b border-[#A9C9F5]/30 pb-6 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#3B6EC2]">Recipient</p>
                <p className="mt-1 font-medium text-[#14213D]">
                  {confirmedOrder.customer.fullName}
                </p>
                <p className="mt-0.5 text-xs text-[#475875] tabular-nums">
                  {confirmedOrder.customer.mobile}
                </p>
                <p className="mt-0.5 text-xs text-[#475875]">{confirmedOrder.customer.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#3B6EC2]">Delivery address</p>
                <p className="mt-1 text-xs leading-relaxed text-[#14213D] sm:text-sm">
                  {confirmedOrder.customer.address}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#475875] tabular-nums">
                  PIN: {confirmedOrder.customer.pinCode}
                </p>
              </div>
            </div>

            {/* Ordered Products List */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-normal text-[#14213D]">Ordered formulas</h2>
                <span className="text-xs font-medium text-[#475875] tabular-nums">
                  {confirmedOrder.totalQuantity}{' '}
                  {confirmedOrder.totalQuantity === 1 ? 'item' : 'items'}
                </span>
              </div>

              <ul className="mt-3 divide-y divide-[#A9C9F5]/25">
                {confirmedOrder.items.map(({ product, quantity, lineTotalInr }) => (
                  <li key={product.id} className="flex items-center gap-4 py-4">
                    <div className="shrink-0 overflow-hidden rounded-2xl border border-[#A9C9F5]/35 bg-white">
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        brand={product.brand}
                        title={product.name}
                        category={product.category}
                        packagingFormat={product.packagingFormat}
                        activeLabel={product.illustrationLabel}
                        packSize={product.packSize}
                        presentation={product.imagePresentation}
                        compact
                        className="h-16 w-16"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#3B6EC2]">
                        {product.brand}{' '}
                        <span className="font-normal text-[#475875]">· {product.packSize}</span>
                      </p>
                      <p className="mt-0.5 font-serif text-base font-normal text-[#14213D]">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475875] tabular-nums">
                        Qty {quantity} × {formatInr(product.priceInr)}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-[#14213D] tabular-nums">
                      {formatInr(lineTotalInr)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-baseline justify-between border-t border-[#A9C9F5]/35 pt-5">
                <div>
                  <p className="text-sm font-semibold text-[#14213D]">Demo order total</p>
                  <p className="text-xs text-[#475875]">
                    Simulated total · ₹0 actually charged
                  </p>
                </div>
                <span className="font-serif text-3xl font-normal text-[#14213D] tabular-nums">
                  {formatInr(confirmedOrder.subtotalInr)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'shop' })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2.5 text-xs font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
              >
                <span>Continue Exploring</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'home' })}
                className="inline-flex min-h-11 items-center rounded-full border border-[#A9C9F5]/55 bg-[#F8FBFF] px-5 py-2.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:bg-[#DCEAFB]/55 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── CHECKOUT FORM & ORDER SUMMARY ────────────────────────────────────────── */
  return (
    <div>
      {/* Atmospheric Luminous Top Wash */}
      <section className="bg-gradient-to-b from-[#A9C9F5]/60 via-[#DCEAFB]/70 to-[#F8FBFF]">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-12 sm:px-10 md:pt-40 lg:pt-44 sm:pb-14">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:text-[#14213D] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Continue Exploring</span>
          </button>

          <p className="mt-5 text-xs font-semibold tracking-wide text-[#3B6EC2]">
            Simulated checkout · Demo order flow
          </p>
          <h1 className="balance-text mt-2 font-serif text-4xl font-light tracking-[-0.015em] text-[#14213D] sm:text-5xl">
            Complete Your Demo Order
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475875] sm:text-base">
            Review your selected formulas and enter delivery details below to preview the TVACHA
            order confirmation flow. No payment is collected.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pt-4 pb-20 sm:px-10">
        {detailedItems.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-[30px] border border-[#A9C9F5]/45 bg-white/88 px-8 py-16 text-center shadow-[0_18px_44px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#A9C9F5]/45 bg-[#DCEAFB]/55 text-[#3B6EC2]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-light text-[#14213D]">
              Your shopping cart is empty
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475875]">
              Add cleansers, moisturisers, sunscreens, or serums from our curated catalogue before
              proceeding to checkout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop' })}
              className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#14213D] px-7 py-2.5 text-sm font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <span>Continue Exploring</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        ) : (
          <form
            id="tvacha-demo-checkout-form"
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10"
          >
            {/* Left Column: Customer & Delivery Form */}
            <div className="space-y-6 lg:col-span-7">
              {/* Transparent Demo Checkout Banner */}
              <div className="rounded-3xl border border-[#3B6EC2]/25 bg-[#DCEAFB]/60 p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#3B6EC2]">
                    <Info className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#14213D]">
                      Simulated checkout (DEMO ORDER)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475875] sm:text-[13px]">
                      Submitting this form generates a demo order reference in your browser only. No
                      payment gateway is connected and no real purchase or delivery takes place.
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Details Card */}
              <div className="rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_16px_40px_-26px_rgba(20,33,61,0.14)] backdrop-blur-md sm:p-8">
                <div className="border-b border-[#A9C9F5]/30 pb-4">
                  <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
                    Contact &amp; delivery details
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
                    Where should this demo order be addressed?
                  </h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-full-name"
                      className="block text-xs font-semibold text-[#14213D]"
                    >
                      Full name <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="checkout-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formValues.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      onBlur={() => handleFieldBlur('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      placeholder="e.g. Ananya Sharma"
                      className={`mt-1.5 h-11 w-full rounded-2xl border bg-[#F8FBFF]/85 px-4 text-sm text-[#14213D] placeholder:text-[#475875]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-[#E11D48]/60 focus:ring-[#E11D48]/25'
                          : 'border-[#A9C9F5]/55 focus:border-[#3B6EC2] focus:ring-[#3B6EC2]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-full-name" role="alert" className="mt-1.5 text-xs text-[#E11D48]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="checkout-mobile"
                      className="block text-xs font-semibold text-[#14213D]"
                    >
                      Mobile number <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="checkout-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      value={formValues.mobile}
                      onChange={(e) => handleFieldChange('mobile', e.target.value)}
                      onBlur={() => handleFieldBlur('mobile')}
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'error-mobile' : 'hint-mobile'}
                      placeholder="10-digit mobile (e.g. 9876543210)"
                      className={`mt-1.5 h-11 w-full rounded-2xl border bg-[#F8FBFF]/85 px-4 text-sm text-[#14213D] tabular-nums placeholder:text-[#475875]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.mobile
                          ? 'border-[#E11D48]/60 focus:ring-[#E11D48]/25'
                          : 'border-[#A9C9F5]/55 focus:border-[#3B6EC2] focus:ring-[#3B6EC2]/20'
                      }`}
                    />
                    {errors.mobile ? (
                      <p id="error-mobile" role="alert" className="mt-1.5 text-xs text-[#E11D48]">
                        {errors.mobile}
                      </p>
                    ) : (
                      <p id="hint-mobile" className="mt-1.5 text-[11px] text-[#475875]">
                        Indian mobile format (10 digits, optional +91).
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-semibold text-[#14213D]"
                    >
                      Email address <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formValues.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@example.com"
                      className={`mt-1.5 h-11 w-full rounded-2xl border bg-[#F8FBFF]/85 px-4 text-sm text-[#14213D] placeholder:text-[#475875]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-[#E11D48]/60 focus:ring-[#E11D48]/25'
                          : 'border-[#A9C9F5]/55 focus:border-[#3B6EC2] focus:ring-[#3B6EC2]/20'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 text-xs text-[#E11D48]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Delivery Address */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-[#14213D]"
                    >
                      Delivery address <span className="text-[#E11D48]">*</span>
                    </label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      rows={3}
                      autoComplete="street-address"
                      required
                      value={formValues.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      onBlur={() => handleFieldBlur('address')}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'error-address' : undefined}
                      placeholder="Flat / House no., Building, Street, Locality, City, State"
                      className={`mt-1.5 w-full rounded-2xl border bg-[#F8FBFF]/85 px-4 py-3 text-sm leading-relaxed text-[#14213D] placeholder:text-[#475875]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.address
                          ? 'border-[#E11D48]/60 focus:ring-[#E11D48]/25'
                          : 'border-[#A9C9F5]/55 focus:border-[#3B6EC2] focus:ring-[#3B6EC2]/20'
                      }`}
                    />
                    {errors.address && (
                      <p id="error-address" role="alert" className="mt-1.5 text-xs text-[#E11D48]">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* PIN Code */}
                  <div>
                    <label
                      htmlFor="checkout-pincode"
                      className="block text-xs font-semibold text-[#14213D]"
                    >
                      PIN code <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="checkout-pincode"
                      name="pinCode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      autoComplete="postal-code"
                      required
                      value={formValues.pinCode}
                      onChange={(e) =>
                        handleFieldChange('pinCode', e.target.value.replace(/[^\d]/g, '').slice(0, 6))
                      }
                      onBlur={() => handleFieldBlur('pinCode')}
                      aria-invalid={Boolean(errors.pinCode)}
                      aria-describedby={errors.pinCode ? 'error-pincode' : 'hint-pincode'}
                      placeholder="e.g. 560001"
                      className={`mt-1.5 h-11 w-full rounded-2xl border bg-[#F8FBFF]/85 px-4 text-sm text-[#14213D] tabular-nums placeholder:text-[#475875]/55 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.pinCode
                          ? 'border-[#E11D48]/60 focus:ring-[#E11D48]/25'
                          : 'border-[#A9C9F5]/55 focus:border-[#3B6EC2] focus:ring-[#3B6EC2]/20'
                      }`}
                    />
                    {errors.pinCode ? (
                      <p id="error-pincode" role="alert" className="mt-1.5 text-xs text-[#E11D48]">
                        {errors.pinCode}
                      </p>
                    ) : (
                      <p id="hint-pincode" className="mt-1.5 text-[11px] text-[#475875]">
                        6-digit India Post PIN code.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Itemized Order Summary & Submit CTA */}
            <aside className="rounded-[28px] border border-white/90 bg-white/92 p-6 shadow-[0_18px_42px_-26px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-8 lg:sticky lg:top-32 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-[#A9C9F5]/35 pb-4">
                <h2 className="font-serif text-2xl font-light text-[#14213D]">Order Summary</h2>
                <span className="text-xs font-medium text-[#475875] tabular-nums">
                  {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                </span>
              </div>

              <ul className="divide-y divide-[#A9C9F5]/25">
                {detailedItems.map(({ product, quantity, lineTotalInr }) => (
                  <li key={product.id} className="flex gap-3.5 py-4">
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'product', slug: product.slug })}
                      className="shrink-0 overflow-hidden rounded-2xl border border-[#A9C9F5]/35 bg-white cursor-pointer"
                      aria-label={`View ${product.brand} ${product.name}`}
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        brand={product.brand}
                        title={product.name}
                        category={product.category}
                        packagingFormat={product.packagingFormat}
                        activeLabel={product.illustrationLabel}
                        packSize={product.packSize}
                        presentation={product.imagePresentation}
                        compact
                        className="h-18 w-18"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#3B6EC2]">
                            {product.brand}{' '}
                            <span className="font-normal text-[#475875]">· {product.packSize}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'product', slug: product.slug })}
                            className="mt-0.5 text-left font-serif text-base font-normal leading-snug text-[#14213D] hover:text-[#3B6EC2] cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#475875]/70 transition-colors hover:bg-[#FFF2F4] hover:text-[#E11D48] cursor-pointer"
                          aria-label={`Remove ${product.brand} ${product.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#A9C9F5]/50 bg-[#F8FBFF]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-l-full text-[#14213D] hover:bg-[#DCEAFB]/70 cursor-pointer"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus className="h-3 w-3" strokeWidth={2} />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold text-[#14213D] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-r-full text-[#14213D] hover:bg-[#DCEAFB]/70 cursor-pointer"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus className="h-3 w-3" strokeWidth={2} />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <p className="text-sm font-semibold text-[#14213D]">
                            {formatInr(lineTotalInr)}
                          </p>
                          <p className="text-[11px] text-[#475875]">
                            {formatInr(product.priceInr)} × {quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="mt-2 space-y-2.5 border-t border-[#A9C9F5]/35 pt-5 text-sm">
                <div className="flex items-center justify-between text-[#475875]">
                  <span>Items subtotal</span>
                  <span className="font-medium text-[#14213D] tabular-nums">
                    {formatInr(subtotalInr)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#475875]">
                  <span>Payment mode</span>
                  <span className="text-xs font-medium text-[#3B6EC2]">Simulated (Demo)</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#A9C9F5]/35 pt-3.5">
                  <span className="text-sm font-semibold text-[#14213D]">Subtotal</span>
                  <span className="font-serif text-2xl font-normal text-[#14213D] tabular-nums">
                    {formatInr(subtotalInr)}
                  </span>
                </div>
              </div>

              {/* Submit & Secondary Actions */}
              <div className="mt-6 space-y-2.5">
                <button
                  type="submit"
                  disabled={detailedItems.length === 0}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#14213D] px-6 py-3 text-sm font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                >
                  <span>Place Demo Order</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={openCart}
                    className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#A9C9F5]/55 bg-[#F8FBFF] px-4 py-2 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:bg-[#DCEAFB]/55 cursor-pointer"
                  >
                    Edit Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'shop' })}
                    className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#A9C9F5]/55 bg-white px-4 py-2 text-xs font-medium text-[#3B6EC2] whitespace-nowrap transition-colors hover:bg-[#DCEAFB]/40 hover:text-[#14213D] cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
