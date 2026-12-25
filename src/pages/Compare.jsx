import { useProducts } from "../lib/useProducts";
import { useCompare } from "../lib/useCompare";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import StateMessage from "../components/StateMessage";
import CompareTable from "../components/compare/CompareTable";
import { useFocusOnShrink } from "../lib/useFocusOnShrink";

const Compare = () => {
  const { loading, error } = useProducts();
  const { items, remove } = useCompare();
  useFocusOnShrink(items.length);

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  const isEmpty = !loading && items.length === 0;

  return (
    <Container className="pt-7">
      <h1
  id="page-heading"
  tabIndex={-1}
  className="font-display text-4xl font-bold tracking-tight outline-none md:text-[44px]"
>
  Compare products
</h1>
      <p className="mt-2 text-muted">
        Up to 3 products. Best value is marked with text, not colour alone: it means the
        highest rating per rupee among products rated 3.5 or more.
      </p>

      {isEmpty ? (
        <div className="mt-6">
          <StateMessage
            as="h2"
            title="Nothing to compare yet"
            text="Pick up to three products and see price, rating and stock side by side."
            action={{ label: "Browse products", to: "/products" }}
          />
        </div>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-panel shadow-card">
            {loading ? (
              <div className="h-72 animate-pulse bg-line" />
            ) : (
              <CompareTable products={items} onRemove={remove} />
            )}
          </div>

          {!loading && items.length === 1 && (
            <p className="mt-3 text-muted">Add at least one more product to see which is best.</p>
          )}
        </>
      )}
    </Container>
  );
};

export default Compare;