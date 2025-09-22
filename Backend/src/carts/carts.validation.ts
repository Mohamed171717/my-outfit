import { body, param } from "express-validator";
import cartsSchema  from "./carts.schema";
import validatorMiddleware from "../middlewares/validator.middleware";


class CartsValidation {

    createOne = [
        body('name').notEmpty().withMessage((val, {req}) => req.__('validation_field'))
            .isLength({min: 2, max: 50}).withMessage((val, {req}) => req.__('validation_length_short'))
            .custom(async (val: string, {req}) => {
                const carts = await cartsSchema.findOne({name: val});
                if (carts) throw new Error(`${req.__('validation_value')}`);
                return true;
            }),
        validatorMiddleware
    ]
    updateOne = [
        param('id').isMongoId().withMessage((val, {req}) => req.__('invalid_id')),
        body('name').optional()
            .isLength({min: 2, max: 50}).withMessage((val, {req}) => req.__('validation_length_short'))
            .custom(async (val: string, {req}) => {
                const carts = await cartsSchema.findOne({name: val});
                if (carts && carts._id!.toString() !== req.params?.id.toString()) throw new Error(`${req.__('validation_value')}`);
                return true;
            }),
        validatorMiddleware
    ]
    getOne = [
        param('id').isMongoId().withMessage((val, {req}) => req.__('invalid_id')),
        validatorMiddleware
    ]

    removeOne = [
        param("id").isMongoId().withMessage((val, {req}) => req.__('invalid_id')),
        validatorMiddleware
    ]


}

const cartsValidation = new CartsValidation();

export default cartsValidation