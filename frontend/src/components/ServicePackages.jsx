import { ShoppingBag, Check, Plus } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

export default function ServicePackages({ cartItems, onAddToCart, onOpenCart }) {
  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section
      id="packages"
      className="relative border-t border-white/5 bg-[#0B1220] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              Solution Packages
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Select Services for Your Project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
              Add one or more digital solution packages to your quote cart to share your exact
              interests with our team.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 rounded-xl border border-[#3B82F6]/40 bg-[#111C30] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
          >
            <ShoppingBag className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            View Quote Cart ({cartItems.length})
          </button>
        </RevealOnScroll>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PACKAGES.map((pkg, index) => {
            const added = isInCart(pkg.id);
            return (
              <RevealOnScroll key={pkg.id} delay={index * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111C30]/80 p-6 shadow-card transition-all duration-300 hover:border-[#3B82F6]/50">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#3B82F6]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                        {pkg.category}
                      </span>
                      <span className="text-xs font-medium text-[#A8B3C7]">{pkg.priceLabel}</span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
                      {pkg.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8B3C7]">
                      {pkg.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(pkg)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      added
                        ? 'border border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#22D3EE]'
                        : 'bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] hover:brightness-110 active:scale-[0.98]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
