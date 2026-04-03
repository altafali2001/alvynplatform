import { Router } from "express";
import * as controller from "./cart.controller.js";

const router = Router();

router.post("/", controller.addToCart);
router.get("/:userId", controller.getCart);
router.put("/", controller.updateCart);
router.delete("/product", controller.removeCart);
router.delete("/clear/:userId", controller.clearUserCart);

export default router;