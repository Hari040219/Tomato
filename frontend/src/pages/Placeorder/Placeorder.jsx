import React, { useContext,  useState } from 'react'
import './Placeorder.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'


export const Placeorder = () => {

  const {getTotalCartAmount,token,food_list,cartItems,url} = useContext(StoreContext)

  const [data,setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onChangeHandler = (event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }
   



const placeOrder = async (event) => {
  event.preventDefault();
  let orderItems = [];

  // Debug logs
  console.log("cartItems:", cartItems);
  console.log("food_list:", food_list);

  food_list.forEach((item) => {
    if (item?._id && cartItems?.[item._id] > 0) {
      orderItems.push({
        ...item,
        quantity: cartItems[item._id]
      });
    }
  });

  if (orderItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let orderData = {
    address: data,
    items: orderItems,
    amount: getTotalCartAmount() + 2,
    
  };

  try {
    let response = await axios.post(url + "/api/order/place", orderData, { 
      headers: { token } 
    });
    if (response.data.success) {
      window.location.replace(response.data.session_url);
    } else {
      alert("Failed to place order: " + response.data.message);
    }
  } catch (error) {
    console.error("Order error:", error);
    alert("Error placing order. Check console for details.");
  }
};

  return (
    <form onSubmit={placeOrder} action="" className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text"  placeholder='First name'/>
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text"  placeholder='Last name'/>
        </div>
        <input required name='email' onChange={onChangeHandler}  value={data.email} type="email" placeholder='Email address' />
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text"  placeholder='Sreet'/>
        <div className="multi-fields">
          <input  name='city'  onChange={onChangeHandler}  value={data.city} type="text"  placeholder='City'/>
          <input  required name='state' onChange={onChangeHandler} value={data.state} type="text"  placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler}  value={data.zipcode} type="text"  placeholder='Zip code'/>
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text"  placeholder='Country'/>
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
      </div>
      <div className="place-order-right">
         <div className="cart-total">
              <h2>Cart Totals</h2>
              <div>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>${getTotalCartAmount()}</p>
                </div>
                <div className="cart-total-details">
                  <p>Delivery Fee</p>
                  <p>${10}</p>

                </div>
                <div className="cart-total-details">
                  <b>Total</b>
                  <b>${getTotalCartAmount()+10}</b>
                </div>
                <button type='submit'>PROCEED TO PAYMENT</button>
              </div>
            </div>
      </div>
    </form>
  )
}
