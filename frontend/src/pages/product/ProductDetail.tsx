import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router";
import { getProduct } from "@/api/products";
import { getErrorMessage } from "@/lib/error-utils";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart, updateCartItem, removeFromCart } from "@/api/cart";
import { useCartStore } from "@/store/useCartStore";
import { Loading } from "@/components/Loading";
import { ErrorDisplay } from "@/components/Error";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { items, addItem, updateItem, removeItem } = useCartStore();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id!),
    enabled: !!id,
  });

  const cartItem = items.find((item) => item.productId === id);
  const isInCart = !!cartItem;

  const addToCartMutation = useMutation({
    mutationFn: (quantity: number) => addToCart({ productId: id!, quantity }),
    onSuccess: (response) => {
      if (response.success && response.data) {
        addItem(response.data);
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      }
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: (quantity: number) => updateCartItem(id!, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeCartMutation = useMutation({
    mutationFn: () => removeFromCart(id!),
    onSuccess: () => {
      removeItem(id!);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const handleDecrease = () => {
    if (cartItem) {
      if (cartItem.quantity === 1) {
        removeCartMutation.mutate();
      } else {
        const newQuantity = cartItem.quantity - 1;
        updateCartMutation.mutate(newQuantity);
        updateItem(id!, newQuantity);
      }
    }
  };

  const handleIncrease = () => {
    if (cartItem && data?.data) {
      const newQuantity = cartItem.quantity + 1;
      if (data.data.stock >= newQuantity) {
        updateCartMutation.mutate(newQuantity);
        updateItem(id!, newQuantity);
      }
    }
  };

  if (isLoading) {
    return <Loading text="Loading product..." />;
  }

  if (isError) {
    const errorMessage = getErrorMessage(error);
    return (
      <ErrorDisplay
        title="Error loading product"
        description={
          errorMessage || "An error occurred while loading the product"
        }
      />
    );
  }

  if (!data?.data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground text-center">Product not found</p>
      </div>
    );
  }

  const product = data.data;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="outline" onClick={() => navigate(-1)} className="mb-6">
        ← Back
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          {product.images && product.images.length > 0 && (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full rounded-lg object-cover"
            />
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <p className="text-3xl font-bold">${product.price}</p>
              {product.compareAtPrice && (
                <p className="text-xl text-muted-foreground line-through">
                  ${product.compareAtPrice}
                </p>
              )}
            </div>
            {product.rating > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          {product.specifications &&
            Object.keys(product.specifications).length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-2">Specifications</h2>
                <ul className="space-y-2">
                  {Object.entries(product.specifications).map(
                    ([key, value]) => (
                      <li key={key} className="flex">
                        <span className="font-medium w-32">{key}:</span>
                        <span className="text-muted-foreground">{value}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}

          <div className="flex items-center gap-4">
            {isInCart ? (
              <div className="flex items-center gap-2 flex-1">
                <Button
                  variant="outline"
                  onClick={handleDecrease}
                  disabled={
                    updateCartMutation.isPending || removeCartMutation.isPending
                  }
                  className="rounded-r-none flex-1"
                >
                  -
                </Button>
                <span className="px-6 py-2 text-center flex-1 font-medium text-lg">
                  {cartItem?.quantity || 0}
                </span>
                <Button
                  variant="outline"
                  onClick={handleIncrease}
                  disabled={
                    updateCartMutation.isPending ||
                    (data?.data?.stock || 0) < (cartItem?.quantity || 0) + 1
                  }
                  className="rounded-l-none flex-1"
                >
                  +
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => addToCartMutation.mutate(1)}
                disabled={addToCartMutation.isPending || product.stock === 0}
                className="flex-1"
              >
                {addToCartMutation.isPending
                  ? "Adding..."
                  : product.stock === 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </Button>
            )}
          </div>

          {product.stock > 0 && (
            <p className="text-sm text-muted-foreground">
              {product.stock} in stock
            </p>
          )}
        </div>
      </div>

      {product.reviews && product.reviews.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review) => (
              <div key={review.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      Rating: {review.rating}/5
                    </span>
                    {review.verifiedPurchase && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                </div>
                {review.title && (
                  <h3 className="font-semibold mb-1">{review.title}</h3>
                )}
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
