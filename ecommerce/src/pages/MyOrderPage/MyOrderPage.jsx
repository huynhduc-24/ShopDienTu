import { useQuery } from '@tanstack/react-query';
import React from 'react';
import * as OrderServices from "../../services/OrderServices";
import Loading from '../../components/LoadingComponent/Loading';
import { useSelector } from 'react-redux';
import { useMutationHooks } from '../../hooks/useMutationHooks';
import { message } from 'antd';

const MyOrderPage = () => {
  const user = useSelector((state) => state.user);

  const fetchMyOrder = async () => {
    const res = await OrderServices.getOrderbyUserId(
      user?.id,
      user?.access_token
    );
    return res.data;  
  };

  const queryOrder = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: fetchMyOrder,
    enabled: !!user?.id && !!user?.access_token,
  });

  const { isLoading, data } = queryOrder;

  const mutation = useMutationHooks((data) => {
      const { id, token, orderItems } = data;
      return OrderServices.cancelOrder(id, token, orderItems);
  });

  const handleCancelOrder = async (order) => {
    mutation.mutate(
      { id: order._id, token: user?.access_token, orderItems: order.orderItems },
      {
        onSuccess: (res) => {
          if (res?.status === "OK") {
            message.success("Xóa sản phẩm thành công");
            queryOrder.refetch();
          }
        },
      }
    );
  };

  return (
    <Loading isLoading={isLoading}>
      <div style={{width: '1270px', margin: '0 auto', minHeight: '500px'}}>
        <h2>Đơn hàng của tôi</h2>

        {!data || data.length === 0 ? (
          <p>Không có đơn hàng.</p>
        ) : (
          data.map((order, orderIndex) => (
            <div
              key={orderIndex}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "20px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              <p><b>Trạng thái đơn #{orderIndex + 1}</b></p>

              <p style={{ color: "red" }}>
                Giao hàng: {order?.isDelivered ? "Đã giao" : "Chưa giao hàng"}
              </p>

              <p style={{ color: order?.isPaid || order?.paymentMethod === "paypal" ? "green" : "red" }}>
                Thanh toán: {order?.isPaid || order?.paymentMethod === "paypal" ? "Đã thanh toán" : "Chưa thanh toán"}
              </p>

              {Array.isArray(order?.orderItems) && order.orderItems.length > 0 ? (
                order.orderItems.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginTop: "15px",
                      borderTop: "1px solid #eee",
                      paddingTop: "10px"
                    }}
                  >
                    <img
                      src={item?.image}
                      alt={item?.name}
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "6px",
                        marginRight: "15px"
                      }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <p>{item?.name}</p>
                      <p>{item?.amount} x {item?.price?.toLocaleString()} VND</p>
                    </div>
                    <b>{(item?.amount * item?.price)?.toLocaleString()} VND</b>
                  </div>
                ))
              ) : (
                <p>Không có sản phẩm trong đơn.</p>
              )}

              <div style={{ marginTop: "20px", textAlign: "right" }}>
                <p style={{ fontSize: "18px" }}>
                  Tổng tiền:{" "}
                  <b style={{ color: "red" }}>
                    {order?.totalPrice?.toLocaleString()} VND
                  </b>
                </p>

                {/* Nếu đơn chưa thanh toán và không phải PayPal thì hiện nút Hủy */}
                {!order?.isPaid && order?.paymentMethod !== "paypal" && (
                  <button
                    onClick={() => handleCancelOrder(order)}
                    style={{
                      marginTop: "10px",
                      padding: "8px 15px",
                      backgroundColor: "red",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Hủy đơn hàng
                  </button>
                )}

                {/* Nếu đơn thanh toán bằng PayPal */}
                {order?.paymentMethod === "paypal" && (
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    Đã thanh toán qua PayPal
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </Loading>
  );
};

export default MyOrderPage;
