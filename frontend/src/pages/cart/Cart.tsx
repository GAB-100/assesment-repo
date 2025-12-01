import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCart, updateCartItem, removeFromCart, clearCart } from "@/api/cart";
import { useCartStore } from "@/store/useCartStore";
import { getErrorMessage } from "@/lib/error-utils";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { CartItem } from "@/components/cart/CartItem";
import { Loading } from "@/components/Loading";
import { ErrorDisplay } from "@/components/Error";

export function CartPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    items,
    subtotal,
    itemCount,
    setCart,
    updateItem,
    removeItem,
    clearCart: clearCartStore,
  } = useCartStore();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  useEffect(() => {
    if (data?.success && data.data) {
      setCart(data.data);
    }
  }, [data, setCart]);

  const updateMutation = useMutation({
    mutationFn: ({
      productId,
      quantity,
    }: {
      productId: string;
      quantity: number;
    }) => updateCartItem(productId, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => removeFromCart(productId),
    onSuccess: (_, productId) => {
      removeItem(productId);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      clearCartStore();
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeMutation.mutate(productId);
    } else {
      updateMutation.mutate({ productId, quantity: newQuantity });
      updateItem(productId, newQuantity);
    }
  };

  const handleRemove = (productId: string) => {
    removeMutation.mutate(productId);
  };

  const handleClearCart = () => {
    clearCartMutation.mutate();
  };

  if (isLoading) {
    return <Loading text="Loading cart..." />;
  }

  if (isError) {
    const errorMessage = getErrorMessage(error);
    return (
      <ErrorDisplay
        title="Error loading cart"
        description={
          errorMessage || "An error occurred while loading your cart"
        }
      />
    );
  }

  if (itemCount === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground text-lg mb-4">
            Your cart is empty
          </p>
          <Button onClick={() => navigate("/")}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        {itemCount > 0 && (
          <Button
            variant="outline"
            onClick={handleClearCart}
            disabled={clearCartMutation.isPending}
          >
            {clearCartMutation.isPending ? "Clearing..." : "Clear Cart"}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemove}
              isUpdating={updateMutation.isPending}
              isRemoving={removeMutation.isPending}
            />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="border rounded-lg p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Items ({itemCount})
                </span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t pt-4 mb-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <Button className="w-full" size="lg">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
