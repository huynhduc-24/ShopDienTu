import React from 'react'
import { WrapperContent, WrapperLabelText, WrapperTextPrice, WrapperTextValue } from './style'
import { Checkbox, Rate} from 'antd'
import { useParams } from 'react-router-dom'

const NavbarComponent = () => {
    const onChange = () => { }
    const renderContent = (type, options) => {
        switch(type) {
            case 'text':
                return options.map((option) => {
                    return (
                        <WrapperTextValue>{option}</WrapperTextValue>
                    )
                })  
            case'checkbox':
                return(
                  <Checkbox.Group style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }} onChange={onChange}>
                      {options.map((option) => {
                        return(
                            <Checkbox style={{marginLeft: 0}} value={option.value}>{option.label}</Checkbox>
                        )
                      })}         
                  </Checkbox.Group>
                )
            case'star':
                return options.map((option) => {
                    return(
                        <div style={{display: 'flex', gap: '4px'}}>
                            <Rate style={{fontSize: '12px'}} disabled defaultValue={option} />
                            <span> {`tu ${option} sao`}</span>
                        </div>
                        )
                    }) 
            case'price':
                return options.map((option) => {
                    return(
                            <WrapperTextPrice>{option}</WrapperTextPrice>
                        )
                    })               
            default:
                return {}
        }
    }

    const { type } = useParams();

    const formatLabel = (str) => {
    return str
  };
  return (
    <div>
        <WrapperLabelText>{formatLabel(type)}</WrapperLabelText>
         <WrapperContent>
                {renderContent('text', [])}
            </WrapperContent>
    </div>
  )
}

export default NavbarComponent