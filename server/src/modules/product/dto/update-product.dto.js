import joi from "joi";

class UpdateProductDto {
  static schema = joi.object({
    title: joi.string().min(3).max(100).optional(),

    description: joi.string().allow("").optional(),

    price: joi.number().positive().optional(),

    stock: joi.number().integer().min(0).optional(),

    category: joi.string().optional(),

    images: joi.array().items(joi.string().uri()).optional(),
  });

  static validate(data) {
    return this.schema.validate(data, { abortEarly: false });
  }
}

export default UpdateProductDto;