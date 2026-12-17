import { categoryOf } from "./categories";
import { formatINR } from "./format";

const USD_TO_INR = 83;

export const normalizeProduct = (p) => {
  const category = categoryOf(p.category);
  if (!category) return null;
  const price = Math.round(p.price * USD_TO_INR);
  const mrp = Math.round(price / (1 - p.discountPercentage / 100));
  const rating = Math.round(Number(p.rating) * 10) / 10;
  
  const thumbnail = p.thumbnail;
  const discount = Math.round((1 - price / mrp) * 100);
  return {
    id: p.id,
    category: category.slug,
    title: p.title,
    price,
    mrp,
    rating,
    thumbnail,
    discount,
    warranty: p.warrantyInformation ?? "",
    shipping: p.shippingInformation ?? "",
    returnPolicy: p.returnPolicy ?? "",
    images: p.images ?? [],

    
    description: p.description,
    brand: p.brand ?? "",
    
    reviewCount: p.reviews?.length ?? 0,
    inStock: p.stock > 0,
    lowStock: p.stock > 0 && p.stock <= 10,
    
    
    
  };
};
