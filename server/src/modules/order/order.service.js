import Order from "./order.model.js";
import ApiError from "../../common/utils/api-error.js";

const createOrder = async (data) => {
  const order = await Order.create(data);
  return order;
};

const getAllOrders = async () => {
  return await Order.find().populate("user").populate("products.product");
};

const getSingleOrder = async (id) => {
  const order = await Order.findById(id).populate("user").populate("products.product");
  if (!order) throw ApiError.notFound("Order not found");
  return order;
};

const updateOrder = async (id, data) => {
  const order = await Order.findByIdAndUpdate(id, data, { new: true });
  if (!order) throw ApiError.notFound("Order not found");
  return order;
};

const deleteOrder = async (id) => {
  const order = await Order.findByIdAndDelete(id);
  if (!order) throw ApiError.notFound("Order not found");
};

export {
  createOrder,
  getAllOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
};