import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/login/Login";
import { ProductPage } from "./pages/product/Product";
import { ProductDetailPage } from "./pages/product/ProductDetail";
import { CartPage } from "./pages/cart/Cart";
import { AppLayout } from "./layout/AppLayout";
import { authLoader, loginLoader } from "./loaders/authloader";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
    loader: loginLoader,
  },
  {
    path: "/",
    element: <AppLayout />,
    loader: authLoader,
    children: [
      {
        index: true,
        element: <ProductPage />,
      },
      {
        path: "products/:id",
        element: <ProductDetailPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
    ],
  },
]);

export default router;
