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

const ProductListing = ({ title, crumbs, products, loading, category = null }) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const shown = products.slice(0, 12); // design phase: no paging yet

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
          <FilterPanel selected={category?.slug} />
          <p className="mb-2 mt-6 font-semibold">Sort by</p>
          <SortSelect className="w-full" />
        </aside>

        <section aria-label="Results">
          <div className="mb-4 flex items-center gap-3 lg:hidden">
            <Button variant="outline" onClick={() => setFiltersOpen(true)}>
              Filters{category ? " (1)" : ""}
            </Button>
            <SortSelect className="ml-auto" />
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-muted" aria-live="polite">
              Showing {shown.length} of {products.length} products
            </p>
            {category && (
              <Badge className="gap-1.5">
                {category.label}
                <button type="button" aria-label={`Remove ${category.label} filter`}>×</button>
              </Badge>
            )}
          </div>

          {!loading && shown.length === 0 ? (
            <StateMessage
              as="h2"
              title="No products found"
              text="Try another category or clear your filters."
              action={{ label: "Browse all products", to: "/products" }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4" aria-busy={loading}>
              {loading
                ? Array.from({ length: 6 }, (_, i) => <ProductCardSkeleton key={i} />)
                : shown.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      </div>

      {filtersOpen && (
        <FilterSheet
          onClose={() => setFiltersOpen(false)}
          count={shown.length}
          selected={category?.slug}
        />
      )}
    </Container>
  );
};

export default ProductListing;