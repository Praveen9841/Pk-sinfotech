import { X, Trash2, ShoppingBag, Mail } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }) {
  if (!isOpen) return null;

  const mailtoBody = [
    `Hello ${COMPANY.name} Team,`,
    '',
    'I would like to request a quote for the following selected packages:',
    ...cartItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.category})`),
    '',
    'Please let me know the next steps.',
  ].join('\n');

  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[Quote Request] ${cartItems.length} Selected Solution Package(s)`
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quote Cart"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0B1220] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              Your Quote Cart ({cartItems.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote cart"
            className="rounded-lg border border-white/10 bg-[#111C30] p-2 text-[#A8B3C7] transition-colors hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-white/20" aria-hidden="true" />
              <p className="mt-4 text-sm font-medium text-[#F8FAFC]">Your quote cart is empty</p>
              <p className="mt-1.5 max-w-xs text-xs text-[#A8B3C7]">
                Select any solution package from the Solution Packages section to include it in
                your inquiry.
              </p>
            </div>
          ) : (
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
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 bg-[#111C30]/60 p-6 space-y-3">
            <a
              href={mailtoUrl}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1220] shadow-glow transition-all hover:brightness-110"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send Quote Request via Email
            </a>
            <button
              type="button"
              onClick={onClearCart}
              className="w-full rounded-xl border border-white/10 bg-transparent px-4 py-2.5 text-xs font-medium text-[#A8B3C7] transition-colors hover:border-white/20 hover:text-[#F8FAFC]"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
