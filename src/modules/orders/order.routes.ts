import { Router } from "express";
import { orderController } from "./order.controller";

const router = Router();

router.post("/", orderController.createOrder);
router.get("/", orderController.getAllOrders);
router.get("/:id", orderController.getOrderById);
// router.put("/:id",orderController.updateOrder);
// router.delete("/:id",orderController.deleteOrder);

const orderRoutes = router;
export default orderRoutes;
