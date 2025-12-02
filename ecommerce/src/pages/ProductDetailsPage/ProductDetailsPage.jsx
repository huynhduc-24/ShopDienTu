import React from 'react'
import ProductDetailsComponent from '../../components/Product/ProductDetailsComponent'
import { useNavigate, useParams } from 'react-router-dom'


const ProductDetailsPage = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  return (
    <div style={{ width: '100%', background:'#efefef' }}>
      <div style={{width: '1270px', height: '100%', margin: '0 auto'}}>
        <h5 style={{fontSize:'16px'}}><span style={{cursor: 'pointer', fontWeight: 'bold'}} onClick={() => {navigate('/')}}>Trang chủ</span> - chi tiết sản phẩm</h5>
          <ProductDetailsComponent idProduct={id}/>
      </div>
    </div>
  )
}

export default ProductDetailsPage