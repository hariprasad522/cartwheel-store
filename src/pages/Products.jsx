import { useProducts } from "../lib/useProducts";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import ProductListing from "../components/listing/ProductListing";

const Products = () => {
  const { products, loading, error } = useProducts();

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  return (
    <ProductListing
      title="All products"
      crumbs={[{ label: "Home", to: "/" }, { label: "Products" }]}
      products={products}
      loading={loading}
    />
  );
};

export default Products;