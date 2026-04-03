import joi from "joi";

class CreateProductDto {
  static schema = joi.object({
    title: joi.string().min(3).max(100).required(),

    description: joi.string().allow("").optional(),

    price: joi.number().positive().required(),

    stock: joi.number().integer().min(0).default(0),

    category: joi.string().optional(),

    images: joi.array().items(joi.string().uri()).optional(),
  });

  static validate(data) {
    return this.schema.validate(data, { abortEarly: false });
  }
}

export default CreateProductDto;