import { useProducts } from "../lib/useProducts";
import { useWishlist } from "../lib/useWishlist";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import StateMessage from "../components/StateMessage";
import { useFocusOnShrink } from "../lib/useFocusOnShrink";

const Wishlist = () => {
  const { loading, error } = useProducts();
  const { saved } = useWishlist();
  useFocusOnShrink(saved.length);

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  if (!loading && saved.length === 0) {
    return (
      <Container className="py-12">
        <StateMessage
          title="Nothing saved yet"
          text="Tap the heart on any product to keep it here."
          action={{ label: "Browse products", to: "/products" }}
        />
      </Container>
    );
  }

  return (
    <Container className="pt-7">
      <h1
  id="page-heading"
  tabIndex={-1}
  className="font-display text-4xl font-bold tracking-tight outline-none md:text-[44px]"
>
        Wishlist
        {!loading && (
          <span className="ml-3 font-sans text-xl font-normal tracking-normal text-muted">
            {saved.length} saved
          </span>
        )}
      </h1>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-busy={loading}>
        {loading
          ? Array.from({ length: 4 }, (_, i) => <ProductCardSkeleton key={i} />)
          : saved.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </Container>
  );
};

export default Wishlist;