import React from 'react'
import { WrapperCountOrder, WrapperInfo, WrapperItemOrder, WrapperItemOrderInfo, WrapperLeft, WrapperValue } from './style';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { orderContent } from '../../content';
import { convertPrice } from '../../utils';

  const OrderSuccess = () => {
    const order = useSelector((state) => state.order)
    const location = useLocation();
    const { state } = location;
    const navigate = useNavigate()

    const handleDetail = (id) => {
      navigate(`/product-details/${id}`)
    }

    return (
      <div style={{background: '#f5f5fa', width: '100%', height: '100vh'}}>
      {/* <Loading isLoading={isLoadingAddOrder}> */}
          <div style={{height:'100%', width: '1270px', margin: '0 auto'}}>
           <h3>Đơn hàng đã đặng thành công</h3>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <WrapperLeft>
                <WrapperInfo>
                  <div>
                    <label>Phương thức thanh toán</label>
                      <WrapperValue>
                        <span style={{color:'#ea8500', fontWeight:'bold'}}>{orderContent.delivery[state?.delivery]}</span> Giao hàng tiết kiệm
                      </WrapperValue>
                  </div>
                </WrapperInfo>
                <WrapperInfo>
                  <div>
                    <label>Phương thức thanh toán</label>
                    <WrapperValue>
                      {orderContent.payment[state?.payment]}
                    </WrapperValue>
                  </div>
                </WrapperInfo>
                <WrapperItemOrderInfo>
                {state.orders?.map((order) => {
                  return (
                    <WrapperItemOrder>
                    <div style={{width:'500px', display:'flex', alignItems: 'center', gap: 4}}>
                      <img 
                        src={order?.image} 
                        style={{width: '77px', heigh:'79px', objectFit: 'cover' }} 
                        onClick={() => handleDetail(order?.product)} />
                      <div style={{
                        width: 260,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>{order?.name}</div>
                    </div>
                    <div style={{flex: 1, display: 'flex', alignItems:'center', gap: '150px'}}>
                      <span>
                        <span style={{fontSize: '13px', color:'#242424'}}>Giá Tiền: {convertPrice(order?.price)}</span>
                      </span>
                      <span>
                        <span style={{fontSize: '13px', color:'#242424'}}>Số Lượng: {order?.amount}</span>
                      </span>
                    </div>
                  </WrapperItemOrder>
                  )
                })} 
                </WrapperItemOrderInfo>
                <div>
                  <span style={{fontSize: '16px', color:'red'}}>Tổng Tiền: {convertPrice(state?.totalPriceMemo)}</span>
                </div>
              </WrapperLeft>
            </div>
          </div>
      {/* </Loading> */}
      </div>
    )
  }

  export default OrderSuccess