import { Col, Image, Rate, Row } from 'antd'
import React, { useEffect, useState } from 'react'
import imageProductSmall from  '../../assets/image/imagesmall.png'
import {
   WrapperAddressProduct, 
   WrapperInputNumber,
   WrapperPriceProduct, 
   WrapperPriceTextProduct, 
   WrapperQualityProduct, 
   WrapperStyleColImage, 
   WrapperStyleImageSmall, 
   WrapperStyleNameProduct, 
   WrapperStyleTextSell } from './style'
import {
   StarFilled, 
   PlusOutlined,
   MinusOutlined,
} from '@ant-design/icons';
import ButtonComponent from '../ButtonComponent/ButtonComponent'
import * as ProductService from "../../services/ProductService"
import { useQuery } from '@tanstack/react-query'
import Loading from '../LoadingComponent/Loading'
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { addOrderProduct } from '../../redux/slides/oderSlide';
import { convertPrice, initFacebookSDK } from '../../utils';
import LikeButton from '../LikeButton/LikeButton';
import Comment from '../Comment/Comment';

const ProductDetailsComponent = ({idProduct}) => {
  const [numProduct, setNumProduct] = useState(1)
  const user = useSelector((state) => state.user)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const onChange = (value) => { 
    setNumProduct(Number(value))
  }
  const fetchGetDetailsProduct = async (context) => {
    const id = context?.queryKey[1] && context?.queryKey[1]
    if(id) {
      const res = await ProductService.getDetailProduct(id);
      return res.data
    };
  }

  useEffect(() => {
    initFacebookSDK()
  }, [])

  const renderStar = (num) => {
    for(const i = 0; i < num; i++) {
      return(
        <StarFilled style={{fontSize: '12px', color: 'yellow'}}/>
      )
    }
  }

  const handleChangeCount = (type) => {
    if(type === 'increase'){
      setNumProduct(numProduct + 1)
    }else{
      setNumProduct(numProduct - 1)
    }
  }
  
  const { isLoading, data: productDetail } = useQuery({
    queryKey: ['products-details', idProduct], 
    queryFn: fetchGetDetailsProduct, enabled: !!idProduct});

  const handleAddOrderProduct = () => {
    if(!user?.id) {
      navigate('/sign-in', {state: location?.pathname})
    }else{
      dispatch(addOrderProduct({
        orderItem: {
            name: productDetail?.name,
            amount: numProduct,
            image: productDetail?.image,
            price: productDetail?.price,
            product: productDetail?._id,
            discount: productDetail?.discount,
        }
      }))
    }
  }

  return (
    <Loading isLoading={isLoading}>
      <Row style={{padding:'16px', background:'#fff', borderRadius:'4px'}}>
          <Col span={10} style={{borderRight:'1px solid #e5e5e5', paddingRight:'8px' }}>
              <Image src={productDetail?.image} alt='image Product' preview={false} />
          </Col>
          <Col span={14} style={{ paddingLeft:'10px'}}>
              <WrapperStyleNameProduct>{productDetail?.name}</WrapperStyleNameProduct>
              <div>
                  {renderStar(productDetail?.rating)}
                  <Rate allowHalf defaultValue={productDetail?.rating} value={productDetail?.rating}/>
                  
                  <WrapperStyleTextSell> | Da ban 1000+</WrapperStyleTextSell>
                  <WrapperPriceProduct>
                      <WrapperPriceTextProduct>{convertPrice(productDetail?.price)}</WrapperPriceTextProduct>
                  </WrapperPriceProduct>
                  <WrapperAddressProduct>
                      <span> Giao đến </span>
                      <span className='address'>{user?.address}</span> 
                      <span className='change-address'></span>
                  </WrapperAddressProduct>
                  <LikeButton dataHref={"https://developers.facebook.com/docs/plugins/"}/>
                  <div style={{margin:'10px 0 20px', padding:'10px 0', borderTop:'1px solid #e5e5e5', borderBottom:'1px solid ##e5e5e5'}}>
                      <div style={{marginBottom:'10px'}}> Số lượng </div>
                      <WrapperQualityProduct>
                          <button style={{border:'none', background:'transparent', cursor: 'pointer' }} onClick={() => handleChangeCount('decrease')}>
                            <MinusOutlined style={{color: '#000', fontSize:'20px' }} />
                          </button>
                          <WrapperInputNumber onChange={onChange} defaultValue={1} value={numProduct} size='small' />
                          <button style={{border:'none', background:'transparent', cursor: 'pointer' }} onClick={() => handleChangeCount('increase')}>
                            <PlusOutlined style={{color: '#000', fontSize:'20px' }}/>
                          </button>
                      </WrapperQualityProduct>
                  </div>
                  <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                    <ButtonComponent
                      size={40} 
                      styleButton={{  
                        background: 'rgb(255,57,69) ',
                        height: '48px',
                        width: '220px',
                        border: 'none',
                        borderRadius: '4px'
                      }}
                      onClick={handleAddOrderProduct}                    
                      textButton={'Thêm vào giỏ hàng'}
                      styleTextButton={{color: '#fff', fontSize:'15px', fontWeight:'700'}}/>
                  </div>
              </div>
          </Col>
          <Comment dataHref={"https://developers.facebook.com/docs/plugins/comments#configurator"} width='1270'/>
      </Row>
    </Loading>
  )
}

export default ProductDetailsComponent