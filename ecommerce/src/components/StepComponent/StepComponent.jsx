import { Steps } from 'antd'
import React from 'react'

const StepComponent = ({current = 0, items = []}) => {
  const { Step } = Steps;
  return (
    <Steps current={current}>
    {items.map((items) => {
      return (
        <Step key={items.title} title = {items.title} description={items.description} />
      )
    })}
    </Steps>
  )
}

export default StepComponent