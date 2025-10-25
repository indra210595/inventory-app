import Joi from "joi";

export const productSchema = Joi.object({
    name : Joi.string().min(3).required(),
    category_id : Joi.number().required(),
    supplier_id : Joi.number().required(),
    stock : Joi.number().required(),
    price : Joi.number().required()
});