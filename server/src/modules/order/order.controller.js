import * as orderService from "./order.service.js";
import ApiResponse from "../../common/utils/api-response.js";

const createOrder = async (req, res) => {
  const order = await orderService.createOrder(req.body);
  ApiResponse.created(res, "Order created", order);
};

const getAllOrders = async (req, res) => {
  const orders = await orderService.getAllOrders();
  ApiResponse.ok(res, "All orders", orders);
};

const getSingleOrder = async (req, res) => {
  const order = await orderService.getSingleOrder(req.params.id);
  ApiResponse.ok(res, "Single order", order);
};

const updateOrder = async (req, res) => {
  const order = await orderService.updateOrder(req.params.id, req.body);
  ApiResponse.ok(res, "Order updated", order);
};

const deleteOrder = async (req, res) => {
  await orderService.deleteOrder(req.params.id);
  ApiResponse.ok(res, "Order deleted");
};

export {
  createOrder,
  getAllOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
};