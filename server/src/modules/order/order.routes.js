import { Router } from "express";
import * as controller from "./order.controller.js";

const router = Router();

router.post("/", controller.createOrder);
router.get("/", controller.getAllOrders);
router.get("/:id", controller.getSingleOrder);
router.put("/:id", controller.updateOrder);
router.delete("/:id", controller.deleteOrder);

export default router;