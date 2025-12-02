import React from 'react'

const Comment = (props) => {
  const {dataHref, width} = props
  return (
    <div style={{margin:'-10px -17px 0'}}>
        <div class="fb-comments" 
        data-href={dataHref} data-width={width} data-numposts="5"></div>
    </div>
  )
}

export default Comment