import { useProducts } from "../lib/useProducts";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import StateMessage from "../components/StateMessage";
import CompareTable from "../components/compare/CompareTable";

const Compare = () => {
  const { products, loading, error } = useProducts();

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  // Design phase: pretend the first 3 products were picked for comparison.
  const picked = products.slice(0, 3);
  const isEmpty = !loading && picked.length === 0;

  return (
    <Container className="pt-7">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-[44px]">
        Compare products
      </h1>
      <p className="mt-2 text-muted">
        Up to 3 products. Best value is marked with text, not colour alone.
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
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-panel shadow-card">
          {loading ? (
            <div className="h-72 animate-pulse bg-line" />
          ) : (
            <CompareTable products={picked} />
          )}
        </div>
      )}
    </Container>
  );
};

export default Compare;