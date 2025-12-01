import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { getCart } from "@/api/cart";

export function Navbar() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuthStore();
  const { itemCount, setCart } = useCartStore();

  const { data } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (data?.success && data.data) {
      setCart(data.data);
    }
  }, [data, setCart]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <h1
              className="text-xl font-bold cursor-pointer"
              onClick={() => navigate("/")}
            >
              Marketplace
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated && (
              <Button
                variant="ghost"
                onClick={() => navigate("/cart")}
                className="relative"
              >
                Cart
                {itemCount > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs font-bold">
                    {itemCount}
                  </span>
                )}
              </Button>
            )}
            {isAuthenticated && user && (
              <span className="text-sm text-muted-foreground">
                {user.firstName} {user.lastName}
              </span>
            )}
            {isAuthenticated && (
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
