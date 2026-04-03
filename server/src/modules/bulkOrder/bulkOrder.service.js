import BulkOrder from "./bulkOrder.model.js";
import ApiError from "../../common/utils/api-error.js";

const createBulkOrder = async (data) => {
  const bulkOrder = await BulkOrder.create(data);
  return bulkOrder;
};

const getAllBulkOrders = async () => {
  return await BulkOrder.find().populate("orders.product").populate("user");
};

const getSingleBulkOrder = async (id) => {
  const bulkOrder = await BulkOrder.findById(id).populate("orders.product").populate("user");
  if (!bulkOrder) throw ApiError.notFound("Bulk order not found");
  return bulkOrder;
};

export { createBulkOrder, getAllBulkOrders, getSingleBulkOrder };