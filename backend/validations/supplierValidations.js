import Joi from "joi";

export const SupplierSchema = Joi.object({
    name : Joi.string().min(3).required(),
    contact : Joi.string().min(6).required(),
    address : Joi.string().optional()
});