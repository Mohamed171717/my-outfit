
import { Router } from "express";
import cartsService from "./carts.service";
import authService from "../auth/auth.service";

const cartsRouter: Router = Router();

cartsRouter.use( authService.protectedRoutes, authService.checkActive, authService.allowedTo('user'))

cartsRouter.route('/')
    .get(cartsService.getCart)
    .post(cartsService.addToCart)
    .delete(cartsService.clearCart)

cartsRouter.route('/:itemId')
    .put(cartsService.updateQuantity)
    .delete(cartsService.removeFromCart)

cartsRouter.put('/apply-coupon', cartsService.applyCoupon)

export default cartsRouter;

