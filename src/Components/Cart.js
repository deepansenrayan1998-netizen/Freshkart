import React, { useContext } from 'react'
import { cartContext } from './CartContext'

const Cart = () => {
  const {cartItems} = useContext(cartContext)
  return (
    <>
    <div className='container'>
      <h1>Cart Page</h1>
      <div className='row'>
        {cartItems.length === 0 ? (<p>No Cart Items</p>) : (
          cartItems.map((item,index) => (
            <div className='card col-md-4' key={index}>
              <img src={item.images} alt={item.name} />
            </div>
          ))
        ) }
      </div>
    </div>
    </>
  )
}




export default Cart
