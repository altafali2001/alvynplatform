import cookieParser from "cookie-parser";
import express from "express";
import authRoute from "./modules/auth/auth.routes.js";
import orderRoutes from "./modules/order/order.routes.js";
import productRoutes from "./modules/product/product.routes.js"
import cartRoutes from "./modules/cart/cart.routes.js";
import bulkOrderRoutes from "./modules/bulkOrder/bulkOrder.routes.js";



const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/orders", orderRoutes);
app.use("/product", productRoutes)
app.use("/cart", cartRoutes);
app.use("/bulkOrders", bulkOrderRoutes);
// Catch-all for undefined routes
app.all("{*path}", (req, res) => {
  throw ApiError.notFound(`Route ${req.originalUrl} not found`);
});
export default app;
