import Joi from "joi";

export const stockTransactionSchema = Joi.object({
    product_id : Joi.number().required(),
    type : Joi.string().max(3).required(),
    quantity : Joi.number().optional()
});