import { Router } from "express";
import * as controller from "./product.controller.js";
import CreateProductDto from "./dto/create-product.dto.js";
import UpdateProductDto from "./dto/update-product.dto.js";
 import validate from "../../common/middleware/validate.middleware.js";

const router = Router();

router.post("/", controller.createProduct);
router.get("/", controller.getAllProducts);
router.get("/:id", controller.getSingleProduct);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

router.post("/", validate(CreateProductDto), controller.createProduct);

router.put("/:id", validate(UpdateProductDto), controller.updateProduct);


export default router;