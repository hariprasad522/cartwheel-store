import { useParams } from "react-router";
import { useProducts } from "../lib/useProducts";
import Container from "../components/Container";
import ErrorState from "../components/ErrorState";
import StateMessage from "../components/StateMessage";
import ProductListing from "../components/listing/ProductListing";
import { CATEGORIES } from "../lib/categories";

const Category = () => {
  const { slug } = useParams();
  const { products, loading, error } = useProducts();

  if (error) {
    return (
      <Container className="py-12">
        <ErrorState />
      </Container>
    );
  }

  const category = CATEGORIES.find((c) => c.slug === slug) ?? null;
  const isDeals = slug === "deals";

  if (!category && !isDeals) {
    return (
      <Container className="py-12">
        <StateMessage
          title="Category not found"
          text="We could not find that category."
          action={{ label: "Browse products", to: "/products" }}
        />
      </Container>
    );
  }

  const title = isDeals ? "Today’s deals" : category.label;
  const list = isDeals
    ? products.filter((p) => p.discount >= 15)
    : products.filter((p) => p.category === slug);

  return (
    <ProductListing
      key={slug}
      title={title}
      crumbs={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: title }]}
      products={list}
      loading={loading}
      category={category}
    />
  );
};

export default Category;