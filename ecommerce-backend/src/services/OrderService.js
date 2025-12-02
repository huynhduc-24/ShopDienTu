const User = require("../models/UserModel");
const bcrypt = require("bcrypt");
const Order = require("../models/OrderProduct");
const Product = require("../models/ProductModel");

const createOrder = (newOrder) => {
  return new Promise(async (resolve, reject) => {
    const {
      orderItems,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
      fullName,
      address,
      city,
      phone,
      user
    } = newOrder;

    try {
      for (let item of orderItems) {
        const productData = await Product.findOneAndUpdate(
          {
            _id: item.product,
            countInStock: { $gte: item.amount }
          },
          {
            $inc: {
              countInStock: -item.amount,
              seller: +item.amount
            }
          },
          { new: true }
        );

        if (!productData) {
          return resolve({
            status: "ERR",
            message: `Sản phẩm với id ${item.product} không đủ hàng`
          });
        }
      }
      const createdOrder = await Order.create({
        orderItems,
        shippingAddress: {
          fullName,
          address,
          city,
          phone
        },
        paymentMethod,
        itemsPrice,
        shippingPrice,
        totalPrice,
        user
      });

      if (createdOrder) {
        return resolve({
          status: "OK",
          message: "SUCCESS",
          data: createdOrder
        });
      }

    } catch (e) {
      reject(e);
    }
  });
};
// const deleteManyProduct = (ids) => {
//   return new Promise(async (resolve, reject) => {
//     try {
//       await Product.deleteMany({ _id: ids });
//       resolve({
//         status: "OK",
//         message: "Delete Product is success",
//       });
//     } catch (e) {
//       reject(e);
//     }
//   });
// };
const getOrderDetails = (id) => {
  return new Promise(async (resolve, reject) => {
    try {
      const order = await Order.find({
        user: id,
      });
      if (order === null) {
        resolve({
          status: "OK",
          message: "The order is not defined",
        });
      }
      resolve({
        status: "OK",
        message: "Success",
        data: order,
      });
    } catch (e) {
      reject(e);
    }
  });
};
const cancelOrderDetail = (id) => {
  return new Promise(async (resolve, reject) => {
    try {
      const order = await Order.findById(id);

      if (!order) {
        return resolve({
          status: "ERR",
          message: "Order not found",
        });
      }
      for (let item of order.orderItems) {
        await Product.findByIdAndUpdate(
          item.product,
          {
            $inc: {
              countInStock: item.amount,
              seller: -item.amount
            }
          }
        );
      }
      await Order.findByIdAndDelete(id);
      resolve({
        status: "OK",
        message: "Order cancelled successfully",
      });

    } catch (e) {
      reject(e);
    }
  });
};
const getAllOrder = () => {
  return new Promise(async (resolve, reject) => {
    try {
      const allOrder = await Order.find();
      resolve({
        status: "OK",
        message: "Success",
        data: allOrder,
      });
    } catch (e) {
      reject(e);
    }
  });
};

module.exports = {
  createOrder,
  getOrderDetails,
  cancelOrderDetail,
  getAllOrder
};
