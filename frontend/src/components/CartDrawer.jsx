import { useState } from 'react';
import { X, Trash2, ShoppingBag, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { getVisitorSessionId } from '../utils/tracker';

const INITIAL_CHECKOUT = {
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  companyName: '',
  notes: '',
};

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }) {
  const [form, setForm] = useState(INITIAL_CHECKOUT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: cartItems,
          sessionId: getVisitorSessionId(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not submit your request. Please try again.');
        return;
      }

      setSubmittedCode(data.requestCode || 'CONFIRMED');
      setForm(INITIAL_CHECKOUT);
      onClearCart();
    } catch {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedCode('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Service Request Cart"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0B1220] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              Service Cart ({cartItems.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close service cart"
            className="rounded-lg border border-white/10 bg-[#111C30] p-2 text-[#A8B3C7] transition-colors hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {submittedCode ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">
                Service Request Submitted!
              </h3>
              <p className="mt-2 text-xs text-[#A8B3C7]">
                Reference ID:{' '}
                <strong className="font-mono text-[#22D3EE]">{submittedCode}</strong>
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A8B3C7]">
                Thank you! Your selected service packages have been saved. Our team will review
                your request and reach out shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-6 py-2.5 text-sm font-semibold text-[#0B1220]"
              >
                Done
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-white/20" aria-hidden="true" />
              <p className="mt-4 text-sm font-medium text-[#F8FAFC]">Your service cart is empty</p>
              <p className="mt-1.5 max-w-xs text-xs text-[#A8B3C7]">
                Select any solution package from the Solution Packages section to request a quote.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-3">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#111C30]/80 p-4"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-display text-sm font-bold text-[#F8FAFC]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#A8B3C7]">{item.priceLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-lg p-1.5 text-[#A8B3C7] transition-colors hover:bg-rose-500/15 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* Checkout Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5 border-t border-white/10 pt-5">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
                  Your Details
                </h3>

                <input
                  name="customerName"
                  type="text"
                  required
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                />

                <input
                  name="customerEmail"
                  type="email"
                  required
                  value={form.customerEmail}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    name="customerPhone"
                    type="tel"
                    value={form.customerPhone}
                    onChange={handleChange}
                    placeholder="Phone (Optional)"
                    className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                  />
                  <input
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Company (Optional)"
                    className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <textarea
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Project notes or timeline (Optional)"
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                />

                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1220] shadow-glow transition-all hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? 'Submitting Request...' : 'Submit Service Request'}
                </button>

                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full rounded-xl border border-white/10 bg-transparent px-4 py-2 text-xs font-medium text-[#A8B3C7] transition-colors hover:border-white/20 hover:text-[#F8FAFC]"
                >
                  Clear Cart
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
