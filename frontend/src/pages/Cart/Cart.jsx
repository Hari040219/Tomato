import React from 'react'
import './Cart.css'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext'

export const Cart = () => {

  const{cartItems,food_list,removeFromCart,getTotalCartAmount,url} = useContext(StoreContext)

  const navigate = useNavigate();

  return (
    <div className='cart' >
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
         // Fixed image URL and added null checks
{food_list.map((item,index)=>{
  if(cartItems[item._id] > 0) {
    return (
      <div key={item._id}>
        <div className="cart-items-title cart-items-item">
          <img src={`${url}/images/${item.image}`} alt={item.name} />
          <p>{item.name}</p>
          <p>${item.price?.toFixed(2)}</p>
          <p>{cartItems[item._id]}</p>
          <p>${(item.price * cartItems[item._id])?.toFixed(2)}</p>
          <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
        </div>
        <hr />
      </div>
    )
  }
  return null;
})}
      </div>
          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Cart Totals</h2>
              <div>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>${getTotalCartAmount()}</p>
                </div>
                <div className="cart-total-details">
                  <p>Delivery Fee</p> 
                  <p>${getTotalCartAmount()===0?0:10}</p>

                </div>
                <div className="cart-total-details">
                  <b>Total</b>
                  <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+10}</b>
                </div>
                <button onClick={()=>navigate('/order')}>PROCEED TO CHECK OUT</button>
              </div>
            </div>
          </div>
    </div>
  )
}
