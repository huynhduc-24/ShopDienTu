import React from 'react';
import { Input } from 'antd';

const InputComponent = ({ size, placeholder, bordered, style, value, onChange, ...rest }) => {
  return (
    <Input
      size={size}
      placeholder={placeholder}
      bordered={bordered}
      style={style}
      value={value}
      onChange={onChange}
      {...rest}
    />
  );
};

export default InputComponent;
