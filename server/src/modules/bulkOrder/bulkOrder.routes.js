import { Router } from "express";
import * as controller from "./bulkOrder.controller.js";

const router = Router();

router.post("/", controller.createBulkOrder);
router.get("/", controller.getAllBulkOrders);
router.get("/:id", controller.getSingleBulkOrder);

export default router;