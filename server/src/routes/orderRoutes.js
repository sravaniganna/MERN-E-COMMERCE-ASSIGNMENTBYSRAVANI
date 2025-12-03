import express from "express";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import { authMiddleware } from "../middleware/auth.js";
import { sendOrderEmail } from "../utils/email.js";

const router = express.Router();

router.use(authMiddleware);

// Get my orders
router.get("/my", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Checkout (create order from cart)
router.post("/checkout", async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const items = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      size: item.size,
      quantity: item.quantity
    }));

    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    // Send email (best-effort)
    try {
      const orderDate = order.orderDate.toLocaleString();
      const itemsHtml = items
        .map(
          (i) =>
            `<li>${i.name} (Size: ${i.size}) x ${i.quantity} - $${i.price.toFixed(2)}</li>`
        )
        .join("");

      const html = `
        <h2>Order Confirmation</h2>
        <p>Thank you for your purchase!</p>
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Order Date:</strong> ${orderDate}</p>
        <p><strong>Total:</strong> $${totalPrice.toFixed(2)}</p>
        <h3>Items:</h3>
        <ul>${itemsHtml}</ul>
      `;

      await sendOrderEmail({
        to: req.user.email,
        subject: "Your Clothing Store Order Confirmation",
        html
      });
    } catch (emailErr) {
      console.error("Failed to send email:", emailErr.message);
      // don't fail the request because of email
    }

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
