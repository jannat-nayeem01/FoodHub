import express, { Request, Response } from "express";
import initDB from "./config/db";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import menuRoutes from "./modules/menus/menu.routes";
import providerRoutes from "./modules/providers/provider.routes";
import orderRoutes from "./modules/orders/order.routes";
const app = express();
initDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const API_BASE_PATH = "/api";
app.use(`${API_BASE_PATH}/auth`, authRoutes);
app.use(`${API_BASE_PATH}/users`, userRoutes);
app.use(`${API_BASE_PATH}/menus`, menuRoutes);
app.use(`${API_BASE_PATH}/providers`, providerRoutes);
app.use(`${API_BASE_PATH}/orders`, orderRoutes);
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is running 🚀",
  });
});
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
