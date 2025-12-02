const express = require("express");
const router = express.Router();
const OrderController = require("../controllers/OrderController");
const { authUserMiddleWare, authMiddleWare } = require("../middleware/authMiddleware");

router.post("/create", authUserMiddleWare, OrderController.createOrder);
router.get("/get-order-detail/:id", OrderController.getDetailsOrder);
router.delete("/cancel-order/:id", OrderController.cancelOrderDetail);
router.get("/get-all-order",authMiddleWare, OrderController.getAllOrder);





module.exports = router;
