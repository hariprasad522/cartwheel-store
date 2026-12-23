import { useToast } from "./useToast";
import { useWishlist } from "./useWishlist";

export const useWishlistToggle = () => {
  const { toggle, save, unsave } = useWishlist();
  const { show } = useToast();

  return (product) => {
    const id = product.id;

    if (toggle(id) === "added") {
      show({
        key: "wishlist",
        icon: "♥",
        message: "Saved to wishlist",
        action: { label: "Undo", onClick: () => unsave(id) },
      });
    } else {
      show({
        key: "wishlist",
        icon: "♥",
        message: "Removed from wishlist",
        action: { label: "Undo", onClick: () => save(id) },
      });
    }
  };
};