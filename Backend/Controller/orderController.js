import mongoose from "mongoose";
import Order from "../model/orderModel.js";
import productModel from "../model/productModel.js";
import User from "../model/usermodel.js";

export const placeOrder = async (req, res) => {

  try {

    const { items, amount, address } = req.body;
    const userId = req.userId;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one item"
      });
    }

    // 🔹 CHECK AND UPDATE PRODUCT STOCK
    for (let item of items) {
      const qty = Number(item.quantity);
      if (!Number.isInteger(qty) || qty <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid item quantity"
        });
      }

      const product = await productModel.findById(item._id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      if (product.stock < qty) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`
        });
      }

      // reduce stock
      product.stock -= qty;
      await product.save();
    }

    // 🔹 CREATE ORDER
    const orderData = {
      items,
      amount,
      userId,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now()
    };

    const newOrder = new Order(orderData);

    await newOrder.save();

    // 🔹 CLEAR USER CART
    await User.findByIdAndUpdate(userId, { cartData: {} });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Order place error"
    });

  }

};


export const userorder = async (req, res) => {
  try {

    const userId = req.userId;

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    console.log(orders);

    return res.status(200).json({
      success: true,
      orders: orders
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Users Order error"
    });

  }
};


export const trackOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (String(order.userId) !== String(req.userId)) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this order",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });

  }catch(error){

    console.log(error)

    res.status(500).json({
      success:false,
      message:"Track order error"
    })

  }
}


export const updateOrderStatus = async (req,res)=>{
  try{

    const {orderId,status} = req.body

    await Order.findByIdAndUpdate(orderId,{status})

    res.json({
      success:true,
      message:"Order status updated"
    })

  }catch(error){

    console.log(error)

    res.json({
      success:false,
      message:"Update failed"
    })

  }
}

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch orders" });
  }
};