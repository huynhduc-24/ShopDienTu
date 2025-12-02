import React, { useEffect } from 'react'
import { WrapperContentProfile, WrapperInput, WrapperLabel, WrapperTextHeader, WrapperUploadFile } from './style'
import InputForm from '../../components/InputForm/InputForm'
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent'
import { useDispatch, useSelector } from 'react-redux'
import * as UserService from '../../services/UserService'
import { useMutationHooks } from '../../hooks/useMutationHooks'
import * as message from '../../components/Message/Message';
import { updateUser } from '../../redux/slides/userSlide';
import { Button} from 'antd'
import { UploadOutlined } from '@ant-design/icons';
import { getBase64 } from '../../utils'

const ProfilePage = () => { 
    const user = useSelector((state) => state.user)
    const [email, setEmail] = React.useState('')
    const [name, setName] = React.useState('')
    const [phone, setPhone] = React.useState('')
    const [address, setAddress] = React.useState('')
    const [avatar, setAvatar] = React.useState('')
    const mutation = useMutationHooks(
        (data) => {
            const { id, access_token, ...rests } = data
            return UserService.updateUser(id, rests, access_token)
        })
    const dispatch = useDispatch()
    const { data, isLoading, isSuccess, isError } = mutation

    useEffect(() => {
        setEmail(user?.email)
        setName(user?.name)
        setPhone(user?.phone)
        setAddress(user?.address)
        setAvatar(user?.avatar)
    }, [user])

    useEffect (() => {
        if (isSuccess) {
            message.success()
            handleGetDetailUser(user?.id, user?.access_token) 
        }else if (isError) {
            message.error()
        }
    }, [isSuccess, isError])

    const handleGetDetailUser = async (id, token) => {
        const res = await UserService.getDetailUser(id, token)
        dispatch(updateUser({ ...res.data, access_token: token }))
      }
    
    const handleOnchangeEmail = (value) => {
        setEmail(value)
    }
    const handleOnchangeName = (value) => {
        setName(value) 
    }
    const handleOnchangePhone = (value) => {
        setPhone(value)
    }  
    const handleOnchangeAddress = (value) => {
        setAddress(value)
    }
    const handleOnchangeAvatar = async ({fileList}) => {
        const file = fileList[0]
        if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj);
        }
        setAvatar(file.preview)
    }   
        
    const handleUpdate = () => {
        mutation.mutate({ id: user?.id, name, email, phone, address, avatar, access_token: user?.access_token })
}

    return (
    <div style={{width: '1270px', margin: '0 auto', height: '500px'}}>
        <WrapperTextHeader>Thông tin người dùng</WrapperTextHeader>
        <isLoading isLoading={isLoading}>
            <WrapperContentProfile>
            <WrapperInput>
                <WrapperLabel htmlFor="name">Name</WrapperLabel>
                <InputForm style={{width: '300px'}} id="name" value={name} onChange={handleOnchangeName} />
                <ButtonComponent
                    onClick={handleUpdate}
                    size={40}
                    styleButton={{
                        height: '30px',
                        width: 'fit-content',
                        borderRadius: '4px',
                        padding: '2px 6px 6px'
                     }}
            textButton={'Cập nhật'}
            styleTextButton={{ color: 'rgba(245, 65, 53, 1)', fontSize: '15px', fontWeight: '700' }}>
            </ButtonComponent>
            </WrapperInput>
            <WrapperInput>
                <WrapperLabel htmlFor="email">Email</WrapperLabel>
                <InputForm style={{width: '300px'}} id="email" value={email} onChange={handleOnchangeEmail} />
                <ButtonComponent
                    onClick={handleUpdate}
                    size={40}
                    styleButton={{
                        height: '30px',
                        width: 'fit-content',
                        borderRadius: '4px',
                        padding: '2px 6px 6px'
                     }}
            textButton={'Cập nhật'}
            styleTextButton={{ color: 'rgba(245, 65, 53, 1)', fontSize: '15px', fontWeight: '700' }}>
            </ButtonComponent>
            </WrapperInput>
            <WrapperInput>
                <WrapperLabel htmlFor="phone">Phone</WrapperLabel>
                <InputForm style={{width: '300px'}} id="phone" value={phone} onChange={handleOnchangePhone} />
                <ButtonComponent
                    onClick={handleUpdate}
                    size={40}
                    styleButton={{
                        height: '30px',
                        width: 'fit-content',
                        borderRadius: '4px',
                        padding: '2px 6px 6px'
                     }}
            textButton={'Cập nhật'}
            styleTextButton={{ color: 'rgba(245, 65, 53, 1)', fontSize: '15px', fontWeight: '700' }}>
            </ButtonComponent>
            </WrapperInput>
            <WrapperInput>
                <WrapperLabel htmlFor="address">Address</WrapperLabel>
                <InputForm style={{width: '300px'}} id="address" value={address} onChange={handleOnchangeAddress} />
                <ButtonComponent
                    onClick={handleUpdate}
                    size={40}
                    styleButton={{
                        height: '30px',
                        width: 'fit-content',
                        borderRadius: '4px',
                        padding: '2px 6px 6px'
                     }}
            textButton={'Cập nhật'}
            styleTextButton={{ color: 'rgba(245, 65, 53, 1)', fontSize: '15px', fontWeight: '700' }}>
            </ButtonComponent>
            </WrapperInput>
            <WrapperInput>
                <WrapperLabel htmlFor="avatar">Avatar</WrapperLabel>
                <WrapperUploadFile onChange={handleOnchangeAvatar} maxCount={1}>
                    <Button icon={<UploadOutlined/>}>Select File</Button>
                </WrapperUploadFile>
                {avatar && (
                    <img src={avatar}  
                    style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit:'cover' }}
                    alt="avatar"/>
                    )}
                {/*<InputForm style={{width: '300px'}} id="avatar" value={avatar} onChange={handleOnchangeAvatar} />*/}
                <ButtonComponent
                    onClick={handleUpdate}
                    size={40}
                    styleButton={{
                        height: '30px',
                        width: 'fit-content',
                        borderRadius: '4px',
                        padding: '2px 6px 6px'
                     }}
            textButton={'Cập nhật'}
            styleTextButton={{ color: 'rgba(245, 65, 53, 1)', fontSize: '15px', fontWeight: '700' }}>
            </ButtonComponent>
            </WrapperInput>   
            </WrapperContentProfile>
        </isLoading>
    </div>
  )
}

export default ProfilePage