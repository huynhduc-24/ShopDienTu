import React, { useEffect, useState } from 'react';
import { EyeFilled, EyeInvisibleFilled } from '@ant-design/icons';
import { WrapperContainerLeft, WrapperContainerRight, WrapperTextLight } from './style';
import InputForm from '../../components/InputForm/InputForm';
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent';
import imageLogo from '../../assets/image/logo-login.png';
import { Image } from 'antd';
import { useNavigate } from 'react-router-dom';
import * as UserService from '../../services/UserService'
import { useMutationHooks } from '../../hooks/useMutationHooks';
import Loading from '../../components/LoadingComponent/Loading';
import * as message from '../../components/Message/Message';


const SignUpPage = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const mutation = useMutationHooks(
      data => UserService.signupUser(data)
    )

  const {data, isLoading, isSuccess, isError } = mutation

  useEffect (() => {
    if (isSuccess) {
      message.success('Đăng ký thành công')
      handleNavigateSignIn()
    }else if (isError) {
      message.error('Đăng ký thất bại')
    }
  }, [isSuccess, isError])

  const handleOnchangeEmail = (value) => {
    setEmail(value)
  }

  const handleOnchangePassword = (value) => {
    setPassword(value)
  }

  const handleOnchangeConfirmPassword = (value) => {
    setConfirmPassword(value)
  }

  const navigate = useNavigate()
  
  const handleNavigateSignIn = () => {
      navigate('/sign-in')
    }

  const handleSignUp = () => {
  mutation.mutate({ email, password, confirmPassword });
};

  return (
    <div 
      style={{
        display:'flex', 
        alignItems:'center', 
        justifyContent:'center', 
        background:'rgba(0,0,0,0.53)', 
        height:'100vh'
      }}
    >
      <div 
        style={{
          width:'800px', 
          height:'445px', 
          borderRadius:'6px', 
          background:'#fff', 
          display:'flex'
        }}
      >
        <WrapperContainerLeft>
          <h1>Welcome</h1>
          <p>Tạo tài khoản mới</p>
          
          {/* Email */}
          <InputForm style={{marginBottom: '10px'}} placeholder='abc@gmail.com' 
              value={email} onChange={handleOnchangeEmail}/>

          {/* Password */}
          <div style={{ position:'relative', marginBottom:'10px' }}>
            <span
              onClick={() => setIsShowPassword(!isShowPassword)}
              style={{
                zIndex: 10,
                position: 'absolute',
                top: '4px',
                right: '8px',
                cursor: 'pointer'
              }}
            >
              {isShowPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
            </span>
            <InputForm 
              placeholder='password' type={isShowPassword ? 'text' : 'password'}
              value={password} onChange={handleOnchangePassword}
            />
          </div>

          {/* Confirm Password */}
          <div style={{ position:'relative' }}>
            <span
              onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
              style={{
                zIndex: 10,
                position: 'absolute',
                top: '4px',
                right: '8px',
                cursor: 'pointer'
              }}
            >
              {isShowConfirmPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
            </span>
            <InputForm 
              placeholder='confirm password' 
              type={isShowConfirmPassword ? 'text' : 'password'} 
              value={confirmPassword} onChange={handleOnchangeConfirmPassword}
            />
          </div>

          {/* Button */}
          {data?.status ==='ERR' && <span style={{color:'red'}}>{data?.message}</span>}
          <Loading isLoading={mutation.isPending}>
          <ButtonComponent
            disabled={!email.length || !password.length || !confirmPassword.length}
            onClick={handleSignUp}
            size={40} 
            styleButton={{  
              background: 'rgb(255,57,69)',
              height: '48px',
              width: '100%',
              border: 'none',
              borderRadius: '4px',
              margin: '26px 0 10px',
            }}                    
            textButton={'Đăng ký'}
            styleTextButton={{color: '#fff', fontSize:'15px', fontWeight:'700'}}
          />
          </Loading>
          <p>Bạn đã có tài khoản? <WrapperTextLight onClick={handleNavigateSignIn}>Đăng nhập</WrapperTextLight></p>
        </WrapperContainerLeft>

        <WrapperContainerRight>
          <Image src={imageLogo} preview={false} alt='image-logo' height={203} width={350} />
          <h4>Mua sắm tại đây</h4>
        </WrapperContainerRight>
      </div>
    </div>
  )
}

export default SignUpPage;
