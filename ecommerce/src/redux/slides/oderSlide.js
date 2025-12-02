import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  orderItems: [],
  selectedItemsOrder: [],
    shippingAddress: {
        
    },
    paymentMethod: '',
    itemsPrice: 0,
    shippingPrice: 0,
    taxPrice: 0,
    totalPrice: 0,
    user: '',
    isPaid: false,
    paidAt: '',
    isDelivered: false,
    deliveredAt: '',
}

export const orderSlide = createSlice({
  name: 'order',
  initialState,
  reducers: {
    addOrderProduct: (state, action) => {
        const {orderItem} = action.payload
        const itemsOder = state?.orderItems?.find((item) => item?.product === orderItem.product)
        if(itemsOder){
            itemsOder.amount += orderItem?.amount
        }else{
            state.orderItems.push(orderItem)
        }
    },
    increaseAmount: (state, action) => {
        const {idProduct} = action.payload
        const itemsOder = state?.orderItems?.find((item) => item?.product === idProduct)
        const itemsOderSelected = state?.selectedItemsOrder?.find((item) => item?.product === idProduct)
        itemsOder.amount ++
        if(itemsOderSelected){
            itemsOderSelected.amount ++
        }
    },
    decreaseAmount: (state, action) => {
        const {idProduct} = action.payload
        const itemsOder = state?.orderItems?.find((item) => item?.product === idProduct)
        const itemsOderSelected = state?.selectedItemsOrder?.find((item) => item?.product === idProduct)
        itemsOder.amount --
        if(itemsOderSelected){
            itemsOderSelected.amount --
        }   
    },
    removeOrderProduct: (state, action) => {
        const {idProduct} = action.payload
        const itemsOder = state?.orderItems?.filter((item) => item?.product !== idProduct)
        const itemsOderSelected = state?.selectedItemsOrder?.filter((item) => item?.product !== idProduct)
        state.orderItems = itemsOder
        state.selectedItemsOrder = itemsOderSelected
    },
    removeAllOrderProduct: (state, action) => {
        const {listChecked} = action.payload
        const itemsOrders = state?.orderItems?.filter((item) => !listChecked.includes(item.product))
        const itemsOderSelected = state?.orderItems?.filter((item) => !listChecked.includes(item.product))
        state.orderItems = itemsOrders
        state.selectedItemsOrder = itemsOderSelected
    },
    selectedOrder: (state, action) => {
        const {listChecked} = action.payload
        const orderSelected = []
        state.orderItems.forEach((order) => {
            if(listChecked.includes(order.product)) {
                orderSelected.push(order)
            }
        })
        state.selectedItemsOrder = orderSelected
        console.log("selected", state, action)
    }
  },
})

export const { addOrderProduct, increaseAmount, decreaseAmount, removeOrderProduct, removeAllOrderProduct, selectedOrder } = orderSlide.actions

export default orderSlide.reducer