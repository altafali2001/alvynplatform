import Joi from "joi";

export const updateOrderSchema = Joi.object({
  status: Joi.string().valid("pending", "paid", "shipped", "delivered", "cancelled"),
  paymentMethod: Joi.string().valid("cod", "card", "online"),
});