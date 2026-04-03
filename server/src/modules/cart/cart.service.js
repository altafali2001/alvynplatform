import Cart from "./cart.model.js";
import ApiError from "../../common/utils/api-error.js";

// Create / Add to cart
const addToCart = async (userId, productData) => {
  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    // Create new cart
    cart = await Cart.create({ user: userId, products: [productData] });
  } else {
    // Check if product already exists
    const index = cart.products.findIndex(p => p.product.toString() === productData.product);
    if (index > -1) {
      cart.products[index].quantity += productData.quantity;
    } else {
      cart.products.push(productData);
    }
    await cart.save();
  }

  return cart;
};

// Get user cart
const getCartByUser = async (userId) => {
  const cart = await Cart.findOne({ user: userId }).populate("products.product");
  if (!cart) throw ApiError.notFound("Cart not found");
  return cart;
};

// Update product quantity in cart
const updateCartProduct = async (userId, productId, quantity) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw ApiError.notFound("Cart not found");

  const index = cart.products.findIndex(p => p.product.toString() === productId);
  if (index === -1) throw ApiError.notFound("Product not found in cart");

  cart.products[index].quantity = quantity;
  await cart.save();
  return cart;
};

// Remove product from cart
const removeCartProduct = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw ApiError.notFound("Cart not found");

  cart.products = cart.products.filter(p => p.product.toString() !== productId);
  await cart.save();
  return cart;
};

// Clear cart
const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw ApiError.notFound("Cart not found");

  cart.products = [];
  await cart.save();
  return cart;
};

export {
  addToCart,
  getCartByUser,
  updateCartProduct,
  removeCartProduct,
  clearCart
};