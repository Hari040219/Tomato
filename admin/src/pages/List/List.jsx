import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const List = ({url}) => {
  
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
   

      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Failed to fetch food items 😢");
      }
    } catch (err) {
      console.error("Server error:", err);
      toast.error("Server not responding 💥");
    }
  };

  const removeFood = async(foodId)=>{
    const response = await axios.post(`${url}/api/food/remove`,{id:foodId})
    await fetchList();
    if(response.data.success){
      toast.success(response.data.message)
    }
    else{
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className='list add flex-col'>
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {list.length > 0 ? (
          list.map((item, index) => (
            <div className="list-table-format" key={item._id || index}>
              <img src={`${url}/images/${item.image}`} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <p  onClick={()=>removeFood(item._id)}  style={{ color: 'red', cursor: 'pointer' }}>❌</p>
            </div>
          ))
        ) : (
          <p style={{ padding: '20px', color: '#888' }}>No items found </p>
        )}
      </div>
    </div>
  );
};

export default List;
