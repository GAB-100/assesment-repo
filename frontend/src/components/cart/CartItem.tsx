import type { CartItem as CartItemType } from "@/types/cart";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  isUpdating?: boolean;
  isRemoving?: boolean;
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  isUpdating = false,
  isRemoving = false,
}: CartItemProps) {
  const handleDecrease = () => {
    if (item.quantity === 1) {
      onRemove(item.productId);
    } else {
      onUpdateQuantity(item.productId, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    onUpdateQuantity(item.productId, item.quantity + 1);
  };

  return (
    <div className="border rounded-lg p-4 flex gap-4">
      {item.product?.images && item.product.images.length > 0 && (
        <img
          src={item.product.images[0]}
          alt={item.product.name}
          className="w-24 h-24 object-cover rounded"
        />
      )}
      <div className="flex-1">
        <h3 className="font-semibold text-lg mb-1">{item.product?.name}</h3>
        <p className="text-muted-foreground mb-2">${item.product?.price}</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrease}
              disabled={isUpdating || isRemoving || item.quantity <= 1}
              className="rounded-r-none"
            >
              -
            </Button>
            <span className="px-4 py-2 min-w-12 text-center">
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrease}
              disabled={
                isUpdating || (item.product?.stock || 0) < item.quantity + 1
              }
              className="rounded-l-none"
            >
              +
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onRemove(item.productId)}
            disabled={isRemoving || isUpdating}
          >
            Remove
          </Button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg">
          ${((item.product?.price || 0) * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  );
}
