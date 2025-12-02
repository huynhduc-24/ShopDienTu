import React from 'react'
import {
  SearchOutlined,
} from '@ant-design/icons';
import InputComponent from '../InputComponent/InputComponent';
import ButtonComponent from '../ButtonComponent/ButtonComponent';

const ButtonInputSearch = (props) => {
  const { size, 
          placeholder, 
          textButton, 
          bordered, 
          backgroundColorInput = '#fff', 
          backgroundColorButton = 'rgb(13,92,182)' ,
          colorButton = '#fff'
        } = props   
  return (
    <div style={{ display: 'flex' }}>
        <InputComponent 
           size={size} 
           placeholder={placeholder} 
           bordered={bordered} 
           style={{ 
              backgroundColor: backgroundColorInput,
              borderRadius: '0px',                 
              borderTopRightRadius: '0px',         
              borderBottomRightRadius: '0px'
           }}
           {...props}
        />

        <ButtonComponent 
           size={size} 
           styleButton={{ 
              background: backgroundColorButton, 
              border: !bordered && 'none',
              borderRadius: '0px',                
              borderTopLeftRadius: '0px',         
              borderBottomLeftRadius: '0px'
           }} 
           icon={<SearchOutlined style={{color: '#fff' }} />}
           textButton={textButton}
           styleTextButton={{color: colorButton}}
        />
    </div>
  )
}

export default ButtonInputSearch
