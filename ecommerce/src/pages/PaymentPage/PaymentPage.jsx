import { Form, message, Radio } from 'antd'
import React, { useEffect, useMemo, useState } from 'react'
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent'
import { WrapperInfo, WrapperLeft, WrapperRadio, WrapperRight, WrapperTotal } from './style';
import { useDispatch, useSelector } from 'react-redux';
import { removeAllOrderProduct } from '../../redux/slides/oderSlide';
import { convertPrice } from '../../utils';
import ModalComponent from '../../components/ModalComponent/ModalComponent';
import InputComponent from '../../components/InputComponent/InputComponent';
import { useMutationHooks } from '../../hooks/useMutationHooks';
import * as UserService from "../../services/UserService";
import * as OrderServices from "../../services/OrderServices";
import { updateUser } from '../../redux/slides/userSlide';
import { useNavigate } from 'react-router-dom';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import * as PaymentServices from "../../services/PaymentServices";


  const PaymentPage = () => {
    const order = useSelector((state) => state.order)
    const user = useSelector((state) => state.user)
    const [payment, setPayment] = useState("fast");
    const [delivery, setDelivery] = useState("later_money");
    const navigate = useNavigate();
    const [sdkReady, setSdkReady] = useState(false)

    const [listChecked, setListChecked] = useState([])
    const [isOpenModalUpdateInfo, setIsOpenModalUpdateInfo] = useState(false)

    const [stateUserDetail, setStateUserDetail] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
    });
    const [form] = Form.useForm();

    const dispatch = useDispatch()

    useEffect(() => {
        form.setFieldsValue(stateUserDetail);
      }, [form, stateUserDetail]);

    useEffect(() => {
      if(isOpenModalUpdateInfo) {
        setStateUserDetail({
          name: user?.name,
          phone: user?.phone,
          address: user?.address,
          city: user?.city,
        })
      }
    }, [isOpenModalUpdateInfo])  

    const handleChangeAddress = () => {
      setIsOpenModalUpdateInfo(true)
    }

    const priceMemo = useMemo(() => {
      const result = order?.selectedItemsOrder?.reduce((total, cur) => {
        return total + ((cur.price * cur.amount))
      },0)  
      return result
    },[order])

    const priceDiscountMemo = useMemo(() => {
      const result = order?.selectedItemsOrder?.reduce((total, cur) => {
        return total + ((cur.discount * cur.amount))
      },0)  
      if(Number(result)){
        return result
      }
      return 0
    },[order])

    const deliveryPriceMemo = useMemo(() => {
      if(priceMemo > 200000) {
        return 10000
      }else if (priceMemo === 0) {
        return 0
      }else{
        return 20000
      }
    },[priceMemo])

    const totalPriceMemo = useMemo(() => {
      return Number(priceMemo) - Number(priceDiscountMemo) + Number(deliveryPriceMemo)
    },[priceMemo, priceDiscountMemo, deliveryPriceMemo])

    const handleRemoveAllOrder = () => {
      if(listChecked?.length > 1) {
      dispatch(removeAllOrderProduct({listChecked}))
      }
    }

    const handleAddOrder = () => {
      if(user?.access_token && order?.selectedItemsOrder && user?.name 
        && user?.address && user?.city && user?.phone && priceMemo && user?.id) {
          // eslint-disable-next-line no-unused-expressions
          mutationAddOrder.mutate(
          { 
            token: user?.access_token, 
            orderItems: order?.selectedItemsOrder, 
            fullName: user?.name,
            address: user?.address,
            city: user?.city,
            phone: user?.phone,
            paymentMethod: payment,
            itemsPrice: priceMemo,
            shippingPrice: deliveryPriceMemo,
            totalPrice: totalPriceMemo,
            user: user?.id, 
          },)
        }    
    }

    const mutationUpdate = useMutationHooks((data) => {
        const { id, token, ...rests } = data;
        const res = UserService.updateUser(id, { ...rests }, token);
        return res;
    });
    const mutationAddOrder = useMutationHooks((data) => {
        const { token, ...rests } = data;
        const res = OrderServices.createOrder({ ...rests }, token);
          return res;
      });

    const {data} = mutationUpdate
    const { data: dataAll, isLoading: isLoadingAddOrder, isSuccess, isError} = mutationAddOrder

    useEffect(() => {
        if (isSuccess && dataAll?.status === "OK") {
          const arrayOrdered = [] 
          order?.selectedItemsOrder?.forEach((element) => {
            arrayOrdered.push(element.product)
          })
          dispatch(removeAllOrderProduct({listChecked: arrayOrdered}))
          message.success('Đặt hàng thành công')
          navigate('/orderSuccess', {
            state: {
              delivery,
              payment,
              orders: order?.selectedItemsOrder,
              totalPriceMemo: totalPriceMemo
            }
          })
        } else if (isError) {
          message.error();
        }
      }, [isSuccess, isError]);
  
    const handleCancelUpdate = () => {
      setStateUserDetail({
        name: "",
        email: "",
        phone: "",
        isAdmin: false,
      });
      form.resetFields();
      setIsOpenModalUpdateInfo(false)
    }
    
    const handleUpdateInfoUser = () => {
      const { name, phone, address, city } = stateUserDetail
      if(name && phone && address && city) {
        mutationUpdate.mutate(
          { id: user?.id,  token: user?.access_token, ...stateUserDetail }, {
            onSuccess: () => {
              dispatch(updateUser({ name, phone, address, city }))
              setIsOpenModalUpdateInfo(false)
            }
        });
      }
    }

    const handleOnchangeDetail = (e) => {
    console.log("check", e.target.name, e.target.value);
    setStateUserDetail({
      ...stateUserDetail,
      [e.target.name]: e.target.value,
      });
    };

    const handlePayment = (e) => {
      setPayment(e.target.value);
    }

    const handleDelivery = (e) => {
      setDelivery(e.target.value);
    }

    const addPaypalScript = async () => {
      const {data} = await PaymentServices.getConfig()
      const script = document.createElement('script')
      script.type = 'text/javascript'
      script.src = `"https://www.paypal.com/sdk/js?client-id=${data}`
      script.async = true;
      script.onload = () => {
        setSdkReady(true)
      }
      document.body.appendChild(script)
    }

    useEffect(() => {
      if(!window.paypal) {
        addPaypalScript()
      }else{
        setSdkReady(true)
      }
    }, [])

    return (
      <div style={{background: '#f5f5fa', width: '100%', height: '100vh'}}>
      {/* <Loading isLoading={isLoadingAddOrder}> */}
          <div style={{height:'100%', width: '1270px', margin: '0 auto'}}>
           <h3>Thanh toán</h3>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <WrapperLeft>
                <WrapperInfo>
                  <div>
                    <label>Chọn Phương thức thanh toán</label>
                    <WrapperRadio>
                    <Radio.Group onChange={handleDelivery} value={delivery}>
                      <Radio value='fast'>
                        <span style={{color:'#ea8500', fontWeight:'bold'}}>Fast</span> Giao hàng tiết kiệm
                      </Radio>
                      <Radio value='gojek'>
                        <span style={{color:'#ea8500', fontWeight:'bold'}}>Go_Jek</span> Giao hàng tiết kiệm
                      </Radio>
                    </Radio.Group>
                  </WrapperRadio>
                  </div>
                </WrapperInfo>
                <WrapperInfo>
                  <div>
                    <label>Chọn phương thức thanh toán</label>
                    <WrapperRadio>
                      <Radio.Group onChange={handlePayment} value={payment}>
                        <Radio value='later_money'>Thanh toán tiền mặt khi nhận hàng</Radio>
                        <Radio value='paypal'>Thanh toán bằng Paypal</Radio>
                      </Radio.Group>
                    </WrapperRadio>
                  </div>
                </WrapperInfo>
              </WrapperLeft>
              <WrapperRight>
                <div style={{width:'100%'}}>
                  <WrapperInfo>
                    <div>
                      <span>Địa chỉ nhận hàng: </span>
                      <span style={{color: 'blue', fontWeight:'bold'}}>{`${user?.address} - ${user?.city} `}</span>
                      <span onClick={handleChangeAddress} style={{color: 'blue', cursor:'pointer'}}>Thay đổi</span>

                    </div>
                  </WrapperInfo>
                  <WrapperInfo>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span>Tam tinh</span>
                    <span style={{color:'#000', fontSize:'14px', fontWeight:'bold'}}>{convertPrice(priceMemo)}</span>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span>Giảm giá</span>
                    <span style={{color:'#000', fontSize:'14px', fontWeight:'bold'}}>{`${priceDiscountMemo} %`}</span>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span>Phí giao hàng</span>
                    <span style={{color:'#000', fontSize:'14px', fontWeight:'bold'}}>{convertPrice(deliveryPriceMemo)}</span>
                  </div>
                  </WrapperInfo>
                  <WrapperTotal>
                    <span>Tổng tiền</span>
                    <span style={{display:'flex', flexDirection:'column'}}>
                      <span style={{color:'rgb(254,56,52)', fontSize:'24px', fontWeight:'bold'}}>{convertPrice(totalPriceMemo)}</span>
                      <span style={{color:'#000', fontSize:'11px'}}>(Đã bao gồm VAT nếu có)</span>
                    </span>
                  </WrapperTotal>
                </div>
                <PayPalScriptProvider>
                  {payment === "paypal" ? (
                    <div style={{width: '320px'}}>
                      <PayPalButtons
                        style={{ layout: "vertical" }}
                        createOrder={(data, actions) => {
                          return actions.order.create({
                            purchase_units: [{ amount: { value: totalPriceMemo } }],
                          });
                        }}
                        onApprove={(data, actions) => {
                          return actions.order.capture().then(details => {
                            alert("Transaction completed by " + details.payer.name.given_name);
                            handleAddOrder()
                          });
                        }}
                        onError={() => {
                          alert('Error')
                        }}
                    />
                    </div>
                  ) : (
                    <ButtonComponent
                      onClick={() => handleAddOrder()}
                      styleButton={{  
                        background: 'rgb(255,57,69)',
                        height: '48px',
                        width: '100%',
                        border: 'none',
                        borderRadius: '4px',
                        margin: '16px 0 10px'
                      }}
                    textButton={'Đặt hàng'}
                    styleTextButton={{ color: '#fff', fontSize: '15px', fontWeight: '700' }}/> 
                  )}
                </PayPalScriptProvider>
              </WrapperRight>
            </div>
          </div>
          <ModalComponent
            forceRender
            title="Cập nhật thông tin giao hàng"
            open={isOpenModalUpdateInfo}
            onCancel={handleCancelUpdate}
            onOk={handleUpdateInfoUser}
        >
          <Form
            name="basic"
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 18 }}
            style={{ maxWidth: 600 }}
            // onFinish={onUpdateUser}
            autoComplete="on"
            form={form}
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please input your name!" }]}
            >
              <InputComponent
                value={stateUserDetail.name}
                onChange={handleOnchangeDetail}
                name="name"
              />
            </Form.Item>
            <Form.Item
              label="City"
              name="city"
              rules={[{ required: true, message: "Please input your city!" }]}
            >
              <InputComponent
                value={stateUserDetail.city}
                onChange={handleOnchangeDetail}
                name="city"
              />
            </Form.Item>
            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true, message: "Please input your phone!" }]}
            >
              <InputComponent
                value={stateUserDetail.phone}
                onChange={handleOnchangeDetail}
                name="phone"
              />
            </Form.Item>
            <Form.Item
              label="Address"
              name="address"
              rules={[{ required: true, message: "Please input your address!" }]}
            >
              <InputComponent
                value={stateUserDetail.address}
                onChange={handleOnchangeDetail}
                name="address"
              />
            </Form.Item>
          </Form>
        </ModalComponent>
      {/* </Loading> */}
      </div>
    )
  }

  export default PaymentPage