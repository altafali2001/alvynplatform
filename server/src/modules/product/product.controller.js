import * as productService from "./product.service.js";
import ApiResponse from "../../common/utils/api-response.js";

const createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);
  ApiResponse.created(res, "Product created", product);
};

const getAllProducts = async (req, res) => {
  const products = await productService.getAllProducts();
  ApiResponse.ok(res, "All products", products);
};

const getSingleProduct = async (req, res) => {
  const product = await productService.getSingleProduct(req.params.id);
  ApiResponse.ok(res, "Single product", product);
};

const updateProduct = async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  ApiResponse.ok(res, "Product updated", product);
};

const deleteProduct = async (req, res) => {
  await productService.deleteProduct(req.params.id);
  ApiResponse.ok(res, "Product deleted");
};

export {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};