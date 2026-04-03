import Product from "./product.model.js";
import ApiError from "../../common/utils/api-error.js";

const createProduct = async (data) => {
  const product = await Product.create(data);
  return product;
};

const getAllProducts = async () => {
  return await Product.find();
};

const getSingleProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw ApiError.notFound("Product not found");
  return product;
};

const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
  });

  if (!product) throw ApiError.notFound("Product not found");
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw ApiError.notFound("Product not found");
};

export {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};