import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { addToCart, updateCartItem, removeFromCart } from "@/api/cart";
import { useCartStore } from "@/store/useCartStore";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { items, addItem, updateItem, removeItem } = useCartStore();

  const cartItem = items.find((item) => item.productId === product.id);
  const isInCart = !!cartItem;

  const addToCartMutation = useMutation({
    mutationFn: () => addToCart({ productId: product.id, quantity: 1 }),
    onSuccess: (response) => {
      if (response.success && response.data) {
        addItem(response.data);
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      }
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: (quantity: number) => updateCartItem(product.id, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeCartMutation = useMutation({
    mutationFn: () => removeFromCart(product.id),
    onSuccess: () => {
      removeItem(product.id);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCartMutation.mutate();
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartItem) {
      if (cartItem.quantity === 1) {
        removeCartMutation.mutate();
      } else {
        const newQuantity = cartItem.quantity - 1;
        updateCartMutation.mutate(newQuantity);
        updateItem(product.id, newQuantity);
      }
    }
  };

  const handleIncrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartItem) {
      const newQuantity = cartItem.quantity + 1;
      if (product.stock >= newQuantity) {
        updateCartMutation.mutate(newQuantity);
        updateItem(product.id, newQuantity);
      }
    }
  };

  return (
    <div
      className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {product.images && product.images.length > 0 && (
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xl font-bold">${product.price}</p>
            {product.compareAtPrice && (
              <p className="text-sm text-muted-foreground line-through">
                ${product.compareAtPrice}
              </p>
            )}
          </div>
          {product.rating > 0 && (
            <div className="text-sm">
              <span className="font-medium">{product.rating}</span>
              <span className="text-muted-foreground">
                {" "}
                ({product.reviewCount})
              </span>
            </div>
          )}
        </div>
        {isInCart ? (
          <div className="flex items-center gap-2 w-full">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrease}
              disabled={
                updateCartMutation.isPending || removeCartMutation.isPending
              }
              className="rounded-r-none flex-1"
            >
              -
            </Button>
            <span className="px-4 py-2 text-center flex-1 font-medium">
              {cartItem?.quantity || 0}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrease}
              disabled={
                updateCartMutation.isPending ||
                product.stock < (cartItem?.quantity || 0) + 1
              }
              className="rounded-l-none flex-1"
            >
              +
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleAddToCart}
            disabled={addToCartMutation.isPending || product.stock === 0}
            className="w-full"
            size="sm"
          >
            {addToCartMutation.isPending
              ? "Adding..."
              : product.stock === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </Button>
        )}
      </div>
    </div>
  );
}
