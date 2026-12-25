import { Link } from "react-router";
import Badge from "../Badge";
import Button from "../Button";
import Container from "../Container";
import { useAddToCart } from "../../lib/useAddToCart";
import { formatINR } from "../../lib/format";

const DealOfTheDay = ({ product }) => {
  const addToCart = useAddToCart(); // hooks first, then the early return
  if (!product) return null;

  return (
    <Container className="mt-14">
      <div className="grid overflow-hidden rounded-xl border border-line bg-marigold-soft shadow-card md:grid-cols-2">
        <div className="p-8 md:p-10">
          <Badge tone="ink">Best deal right now · {product.discount}% off</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-[40px]">
            {product.title}
          </h2>
          <p className="mt-2 text-3xl font-bold tabular-nums">
            {formatINR(product.price)}{" "}
            <span className="text-[13px] font-normal text-muted line-through">
              {formatINR(product.mrp)}
            </span>
          </p>
          <p className="mt-2 line-clamp-2 text-muted">{product.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button onClick={() => addToCart(product)}>Grab the deal</Button>
            <Link to={`/product/${product.id}`} className="font-semibold underline">
              See details
            </Link>
          </div>
        </div>
        <div className="p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="aspect-square w-full rounded-lg bg-tile object-cover"
          />
        </div>
      </div>
    </Container>
  );
};

export default DealOfTheDay;