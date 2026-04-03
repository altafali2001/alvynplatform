import * as bulkOrderService from "./bulkOrder.service.js";
import ApiResponse from "../../common/utils/api-response.js";
import { createBulkOrderSchema } from "./dto/bulk-order.dto.js";
import validate from "../../common/middleware/validate.middleware.js";

const createBulkOrder = async (req, res, next) => {
  try {
    await validate(createBulkOrderSchema)(req, res, async () => {
      const bulkOrder = await bulkOrderService.createBulkOrder(req.body);
      ApiResponse.created(res, "Bulk order created", bulkOrder);
    });
  } catch (err) {
    next(err);
  }
};

const getAllBulkOrders = async (req, res) => {
  const orders = await bulkOrderService.getAllBulkOrders();
  ApiResponse.ok(res, "All bulk orders", orders);
};

const getSingleBulkOrder = async (req, res) => {
  const order = await bulkOrderService.getSingleBulkOrder(req.params.id);
  ApiResponse.ok(res, "Single bulk order", order);
};

export { createBulkOrder, getAllBulkOrders, getSingleBulkOrder };