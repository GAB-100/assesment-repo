import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/api/products";
import { getErrorMessage } from "@/lib/error-utils";
import { ProductCard } from "@/components/products/ProductCard";
import { Loading } from "@/components/Loading";
import { ErrorDisplay } from "@/components/Error";

export function ProductPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) {
    return <Loading text="Loading products..." />;
  }

  if (isError) {
    const errorMessage = getErrorMessage(error);
    return (
      <ErrorDisplay
        title="Error loading products"
        description={errorMessage || "An error occurred while loading products"}
      />
    );
  }

  if (!data?.data?.products || data.data.products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground text-center">No products found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
