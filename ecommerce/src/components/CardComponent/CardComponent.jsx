import React from 'react'
import { StyleNameProduct, WrapperCardStyle, WrapperDiscountText, WrapperPriceText, WrapperReportText, WrapperStyleTextSell } from './style'
import {
   StarOutlined, 
} from '@ant-design/icons';
import logo from '../../assets/image/logo.png'
import { useNavigate } from 'react-router-dom';
import { convertPrice } from '../../utils';

const CardComponent = (props) => {
  const {countInStock, description, image, name, price, rating, type, discount, seller, id } = props
  const navigate = useNavigate()
  const handleDetailProduct = (id) => {
    navigate(`/product-details/${id}`)
  }
  return (
     <WrapperCardStyle
       hoverable
       headStyle= {{ width: '200px', height: '200px'}}
       style={{ width: 200 }}
       bodyStyle={{padding: '10px', }}
       cover={<img draggable={false} alt="example" src={image}/>}
       onClick={() => countInStock !== 0 && handleDetailProduct(id)}
       disabled={countInStock === 0}
  >
    <img 
       src={logo} 
       style={{
           width: '68px', 
           height: '14px', 
           position: 'absolute', 
           top: -1, 
           left: -1, 
           borderTopLeftRadius: '3px' 
        }} 
      />
    <StyleNameProduct>{name}</StyleNameProduct>
    <WrapperReportText>
       <span style={{ marginRight: '4px' }}>
        <span>{rating}</span><StarOutlined style={{fontSize: '12px', color: 'yellow'}} />
       </span>
       <WrapperStyleTextSell> | Da ban {seller || 1000 }+</WrapperStyleTextSell>
    </WrapperReportText>
    <WrapperPriceText>
        <span style={{marginRight:'8px' }}>{convertPrice(price)}</span>
        <WrapperDiscountText>
            - {discount || 5 } %
        </WrapperDiscountText>
    </WrapperPriceText>
    </WrapperCardStyle>
  )
}

export default CardComponent