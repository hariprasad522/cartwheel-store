import { useState } from "react";
import { Link } from "react-router";
import Badge from "../Badge";
import Button from "../Button";
import Container from "../Container";
import ProductCard from "../ProductCard";
import ProductCardSkeleton from "../ProductCardSkeleton";
import StateMessage from "../StateMessage";
import FilterPanel from "./FilterPanel";
import FilterSheet from "./FilterSheet";
import SortSelect from "./SortSelect";
import { useBudget } from "../../lib/useBudget";
import { useListingFilters } from "../../lib/useListingFilters";
import { CATEGORIES } from "../../lib/categories";
import { PAGE_SIZE, applyFilters, countActive } from "../../lib/filters";
import { formatINR } from "../../lib/format";

const ProductListing = ({
  title,
  crumbs,
  products,
  loading,
  category = null,
  showCategories = true,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { filters, update, clear } = useListingFilters();
  const { left } = useBudget();

  // On category pages the path already picks the category, so ignore ?category=
  const effective = showCategories ? filters : { ...filters, categories: [] };
  const results = applyFilters(products, effective, left);
  const visible = results.slice(0, filters.show);
  const active = countActive(effective);

  const pills = [];
  if (filters.q) {
    pills.push({ key: "q", label: `Search: “${filters.q}”`, remove: () => update({ q: "" }) });
  }
  if (showCategories) {
    filters.categories.forEach((slug) => {
      const label = CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
      pills.push({
        key: slug,
        label,
        remove: () => update({ categories: filters.categories.filter((s) => s !== slug) }),
      });
    });
  }
  if (filters.max) {
    pills.push({ key: "max", label: `Under ${formatINR(filters.max)}`, remove: () => update({ max: null }) });
  }
  if (filters.fits) {
    pills.push({ key: "fits", label: "Fits my budget", remove: () => update({ fits: false }) });
  }

  const noMatch = !loading && results.length === 0;

  return (
    <Container className="pt-7">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        {crumbs.map((c, i) => (
          <span key={c.label}>
            {i > 0 && " / "}
            {c.to ? (
              <Link to={c.to} className="hover:text-ink">{c.label}</Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </span>
        ))}
      </nav>

      <h1 className="mb-6 mt-2 font-display text-4xl font-bold tracking-tight md:text-[44px]">
        {title}
      </h1>

      <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
        <aside
          aria-label="Filters"
          className="hidden self-start rounded-xl border border-line bg-panel p-5 shadow-card lg:block"
        >
          <FilterPanel showCategories={showCategories} />
          <p className="mb-2 mt-6 font-semibold">Sort by</p>
          <SortSelect className="w-full" />
          {active > 0 && (
            <Button variant="outline" className="mt-5 w-full" onClick={clear}>
              Clear filters
            </Button>
          )}
        </aside>

        <section aria-label="Results">
          <div className="mb-4 flex items-center gap-3 lg:hidden">
            <Button variant="outline" onClick={() => setFiltersOpen(true)}>
              Filters{active > 0 ? ` (${active})` : ""}
            </Button>
            <SortSelect className="ml-auto" />
          </div>

          {(category || pills.length > 0) && (
            <ul aria-label="Active filters" className="mb-4 flex flex-wrap items-center gap-2">
              {category && (
                <li>
                  <Badge className="gap-1.5">
                    {category.label}
                    <Link
                      to="/products"
                      aria-label={`Remove ${category.label} filter`}
                      className="grid size-6 place-items-center rounded-full hover:bg-ink/10"
                    >
                      ×
                    </Link>
                  </Badge>
                </li>
              )}
              {pills.map((p) => (
                <li key={p.key}>
                  <Badge className="gap-1.5">
                    {p.label}
                    <button
                      type="button"
                      onClick={p.remove}
                      aria-label={`Remove filter: ${p.label}`}
                      className="grid size-6 place-items-center rounded-full hover:bg-ink/10"
                    >
                      ×
                    </button>
                  </Badge>
                </li>
              ))}
              {pills.length > 1 && (
                <li>
                  <button type="button" onClick={clear} className="text-sm underline">
                    Clear all
                  </button>
                </li>
              )}
            </ul>
          )}

          <p className="mb-4 text-muted" aria-live="polite">
            {loading ? "Loading products…" : `Showing ${visible.length} of ${results.length} products`}
          </p>

          {noMatch ? (
            active > 0 ? (
              <StateMessage
                as="h2"
                title={filters.q ? `No results for “${filters.q}”` : "No products match"}
                text="Check the spelling or clear your filters."
                action={{ label: "Clear filters", onClick: clear }}
              />
            ) : (
              <StateMessage
                as="h2"
                title="No products found"
                text="Try another category."
                action={{ label: "Browse all products", to: "/products" }}
              />
            )
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4" aria-busy={loading}>
                {loading
                  ? Array.from({ length: 6 }, (_, i) => <ProductCardSkeleton key={i} />)
                  : visible.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>

              {!loading && visible.length < results.length && (
                <div className="mt-6 text-center">
                  <Button variant="outline" onClick={() => update({ show: filters.show + PAGE_SIZE })}>
                    Show more
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {filtersOpen && (
        <FilterSheet
          onClose={() => setFiltersOpen(false)}
          count={results.length}
          showCategories={showCategories}
        />
      )}
    </Container>
  );
};

export default ProductListing;