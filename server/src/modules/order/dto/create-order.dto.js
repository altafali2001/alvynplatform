import Joi from "joi";

export const createOrderSchema = Joi.object({
  user: Joi.string().required(),
  products: Joi.array().items(
    Joi.object({
      product: Joi.string().required(),
      quantity: Joi.number().min(1).default(1),
    })
  ).required(),
  paymentMethod: Joi.string().valid("cod", "card", "online").required(),
});