import Joi from "joi";

export const createBulkOrderSchema = Joi.object({
  user: Joi.string().required(),
  orders: Joi.array()
    .items(
      Joi.object({
        product: Joi.string().required(),
        quantity: Joi.number().required(),
        price: Joi.number().required(),
      })
    )
    .min(1)
    .required(),
  totalPrice: Joi.number().required(),
  address: Joi.string().optional(),
});