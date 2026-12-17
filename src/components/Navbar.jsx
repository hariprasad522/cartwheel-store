import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import BudgetRing from "./BudgetRing";
import Container from "./Container";
import { CATEGORIES } from "../lib/categories";
import { formatINR } from "../lib/format";
import CartDrawer from "./cart/CartDrawer";
import ThemeToggle from "./themeToggle";
import { useTheme } from "../lib/useTheme";
import { useCart } from "../lib/useCart";
import { useBudget } from "../lib/useBudget";
import { leftLabel } from "../lib/budget";
import { useWishlist } from "../lib/useWishlist";
import { useCompare } from "../lib/useCompare";



const topLink = ({ isActive }) =>
  isActive
    ? "font-bold underline decoration-marigold decoration-2 underline-offset-8"
    : "hover:text-muted";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const { count } = useCart();
  const navigate = useNavigate();

  const { count: wishCount } = useWishlist();
  const { count: compareCount } = useCompare();

const { limit, used, left } = useBudget();
const over = left < 0;
const label = leftLabel(left);

  return (
    <>
      {/* announcement bar */}
      <div className="bg-bar px-4 py-2 text-center text-[13px] text-on-bar">
        Free delivery above ₹999 · <b className="text-marigold">New:</b> set a
        budget and watch it as you shop
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-panel">
        <Container className="flex flex-wrap items-center gap-3 py-3 md:flex-nowrap md:gap-5">
          {/* logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 font-display text-xl font-bold text-ink md:text-2xl"
          >
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <circle
                cx="15"
                cy="15"
                r="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="15" cy="15" r="4" className="fill-marigold" />
              <path
                d="M15 3v8M15 19v8M3 15h8M19 15h8"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            CartWheel
          </Link>

          {/* search */}
          <form
  role="search"
  onSubmit={(e) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }}
  className="order-last flex w-full md:order-none md:flex-1"
>
  <label htmlFor="search" className="sr-only">Search products</label>
  <input
    id="search"
    name="q"
    type="search"
    placeholder="Search kurtas, headphones, yoga mats…"
    className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-panel px-4 text-sm placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
  />
</form>

          {/* right side */}
          <div className="ml-auto flex items-center gap-3 md:gap-5">
            <nav
              aria-label="Main"
              className="hidden items-center gap-5 text-[15px] font-medium md:flex"
            >
              <NavLink to="/wishlist" className={topLink}>
                Wishlist ({wishCount})
              </NavLink>
              <NavLink to="/compare" className={topLink}>
                Compare{compareCount > 0 && ` (${compareCount})`}
              </NavLink>
            </nav>

            <div className="hidden md:block">
              <ThemeToggle dark={dark} onToggle={toggle} />
            </div>

            {/* budget chip */}
            <div
              className={`hidden shrink-0 items-center gap-2 rounded-full py-1 pr-3.5 pl-1 sm:flex ${
                over ? "bg-over/10 text-over" : "bg-marigold-soft"
              }`}
            >
              <BudgetRing used={used} limit={limit} size={36} />
              <span className="whitespace-nowrap text-[13px] font-semibold">
                {label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-sm font-semibold text-panel"
            >
              Cart ({count})
            </button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Menu"
              className="grid size-11 place-items-center rounded-lg border border-line md:hidden"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </Container>

        {/* mobile menu */}
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="border-t border-line md:hidden"
          >
            <Container className="py-2">
              <div
                className={`my-2 flex items-center gap-3 rounded-xl bg-marigold-soft p-3" ${
                  over ? "bg-over/10" : "bg-marigold-soft"
                }`}
              >
                <BudgetRing used={used} limit={limit} size={44} />
                <div>
                  <p className="font-semibold">{label} left</p>
                  <p className="text-[13px] text-muted">
                    of {formatINR(limit)} budget
                  </p>
                </div>
              </div>
              <Link
                to="/wishlist"
                onClick={() => setOpen(false)}
                className="block py-3 font-medium"
              >
                Wishlist ({wishCount})
              </Link>
              <Link
                to="/compare"
                onClick={() => setOpen(false)}
                className="block border-t border-line py-3 font-medium"
              >
                Compare{compareCount > 0 && ` (${compareCount})`}
              </Link>

              <button
                type="button"
                onClick={toggle}
                className="block w-full border-t border-line py-3 text-left font-medium"
              >
                {dark ? "Light mode" : "Dark mode"}
              </button>
            </Container>
          </nav>
        )}

        {/* category row */}
        <Container>
          <div className="relative">
            <nav
              aria-label="Categories"
              className="flex gap-7 overflow-x-auto whitespace-nowrap pb-3 text-sm font-medium"
            >
              {CATEGORIES.map((c) => (
                <NavLink
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className={topLink}
                >
                  {c.label}
                </NavLink>
              ))}
              <NavLink to="/category/deals" className="font-bold text-deal">
                Deals
              </NavLink>
            </nav>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-panel to-transparent md:hidden"
            />
          </div>
        </Container>
      </header>
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
};

export default Navbar;
