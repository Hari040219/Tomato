import { createContext , useEffect, useState } from 'react';

import axios from 'axios';

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

  const [cartItems, setCartItems] = useState({});
   const [food_list, setFoodList] = useState([]); 
  const url = "http://localhost:3000";
  const [token, setToken] = useState("");

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }

    if (token) {
      try {
        await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
      } catch (err) {
        console.error("Failed to add to cart:", err);
      }
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));

    if (token) {
      try {
        await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
      } catch (err) {
        console.error("Failed to remove from cart:", err);
      }
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const fetchFoodList = async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      setFoodList(response.data.data); 
    } catch (err) {
      console.error("Failed to fetch food list:", err);
    }
  };

  useEffect(()=>{
    async function loadData() {
      await fetchFoodList();
      if(localStorage.getItem("token"));{
      setToken(localStorage.getItem("token"))
      }
    }
    loadData();
  },[])

// Fixed issues:
// 1. Corrected loadCartData API call syntax
// 2. Fixed useEffect dependency array
// 3. Added proper error handling

const loadCartData = async (token) => {
  try {
    const response = await axios.get(url + "/api/cart/get", { 
      headers: { token } 
    });
    setCartItems(response.data.cartData || {});
  } catch (err) {
    console.error("Failed to load cart data:", err);
    setCartItems({}); // Reset to empty object if error
  }
};

useEffect(() => {
  async function loadData() {
    await fetchFoodList();
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
      await loadCartData(token);
    }
  }
  loadData();
}, [token]); // Added token to dependency array

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
