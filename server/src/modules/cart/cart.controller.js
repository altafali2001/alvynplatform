import * as cartService from "./cart.service.js";
import ApiResponse from "../../common/utils/api-response.js";

const addToCart = async (req, res, next) => {
  try {
    const cart = await cartService.addToCart(req.body.user, req.body.product);
    ApiResponse.ok(res, "Product added to cart", cart);
  } catch (err) {
    next(err);
  }
};

const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCartByUser(req.params.userId);
    ApiResponse.ok(res, "User cart", cart);
  } catch (err) {
    next(err);
  }
};

const updateCart = async (req, res, next) => {
  try {
    const cart = await cartService.updateCartProduct(
      req.body.user,
      req.body.productId,
      req.body.quantity
    );
    ApiResponse.ok(res, "Cart updated", cart);
  } catch (err) {
    next(err);
  }
};

const removeCart = async (req, res, next) => {
  try {
    const cart = await cartService.removeCartProduct(req.body.user, req.body.productId);
    ApiResponse.ok(res, "Product removed from cart", cart);
  } catch (err) {
    next(err);
  }
};

const clearUserCart = async (req, res, next) => {
  try {
    const cart = await cartService.clearCart(req.params.userId);
    ApiResponse.ok(res, "Cart cleared", cart);
  } catch (err) {
    next(err);
  }
};

export {
  addToCart,
  getCart,
  updateCart,
  removeCart,
  clearUserCart
};