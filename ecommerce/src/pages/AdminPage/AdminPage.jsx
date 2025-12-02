import { Menu } from 'antd'
import React, { useState } from 'react'
import { getItem } from '../../utils';
import { UserOutlined, AppstoreOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import HeaderComponent from '../../components/HeaderCompoent/HeaderComponent';
import AdminUser from '../../components/AdminUser/adminUser';
import AdminProduct from '../../components/AdminProduct/AdminProduct';
import AdminOrder from '../../components/AdminOrder/adminOrder';

const AdminPage = () => {
    const items = [
        getItem('Người dùng', 'user', <UserOutlined />),
        getItem('Sản phẩm', 'product', <AppstoreOutlined/>),
        getItem('Đơn hàng', 'order', <ShoppingCartOutlined/>),
    ];

    const [keySelected, setKeySelected] = useState('');

    const renderPage = (key) => {
        switch (key) {
            case 'user':
                return (
                    <AdminUser />
                )
            case 'product':
                return (
                    <AdminProduct />
                )
            case 'order':
                return (
                    <AdminOrder />
                )
            default: 
                return <></>
        }
    }

    const handleOnClick = ({ key }) => {
    setKeySelected(key);
  }
    return (
        <>
            <HeaderComponent isHiddenSearch isHiddenCart/>
                <div style={{display:'flex', overflow:'hidden'}}>
                    <Menu
                        mode="inline"
                        style={{ 
                            width: '256px',
                            boxShadow: '1px 1px 2px #ccc',
                            height: '150vh',
                        }}
                        items={items}
                        onClick={handleOnClick}
                />
                <div style={{flex: 1, padding: '15px 0 15px 15px'}}>
                    {renderPage(keySelected)}
                </div>
                </div>
        </>
    )
}

export default AdminPage