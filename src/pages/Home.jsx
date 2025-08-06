import React, { useContext, useState } from 'react'
import Navbar from '../components/Navbar'
import categories from '../Category.jsx'
import Card from '../components/Card.jsx'
import { food_items } from '../food.js'
import { dataContext } from '../context/UserContext.jsx'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2.jsx'
import { useSelector } from 'react-redux'

const Home = () => {

  let {cate ,input ,setCate ,toggle, setToggle} = useContext(dataContext)

  function filter(category){
if(category=== "All"){
  setCate(food_items)
}else{
 let newList =   food_items.filter((item)=>item.food_category===category)
 setCate(newList)
}
  }

  // let items = useSelector(state=>state.cart)
  // console.log(cate)

function showSideBar ()  {
if(toggle=== false){
  setToggle(()=>{})
}
} 

let items = useSelector(state=>state.cart)

let subtotal = items.reduce((total,item)=>total+item.qty*item.price,0)
let deliveryFee =20;
let taxes = subtotal*5/100;
let total = Math.floor(subtotal+deliveryFee+taxes)


  return (

    
    <div className='bg-[#C5D3E8] w-full h-screen '> 
        <Navbar/>
        {!input &&
        <div className='flex flex-wrap justify-center  items-center mt-6 gap-5 w-[100%]'
         >
            {categories.map((items,id)=>{
               return  <div key={id}  onClick={()=> filter(items.name)}
               
               className='w-[140px] h-[150px] bg-white flex flex-col items-center
                 gap-5 p-5 justify-start text-xl font-semibold text-[#024a20] rounded-lg shadow-xl
                 hover:bg-[#024a2074]   cursor-pointer transition-all'>

                  {items.image}   
                  {items.name}
                 </div>
            })}

        </div>} 

  <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8'>
          {cate.length>1 ?cate.map((items)=>(
            
 <Card  name={items.food_name}  image={items.food_image} price={items.price} id={items.id}
 type={items.food_type}/>
          )
          ): <div>No Dish Found</div>}
          </div>
           
        
        {/* Cart Phase */}

<div className={`w-[40vw] h-[100%] top-0 fixed right-0 bg-white  transition-all duration-700 shadow-2xl p-6 
max-md:w-[100%] flex flex-col items-center overflow-auto
${toggle ? "translate-x-0" : "translate-x-full"}`


}>

<header className='w-[100%] flex justify-between items-center '>
  <span className=' text-[#024a20] text-[18px] font-semibold cursor-pointer hover:text-gray-400'>Order items</span>
  <RxCross2 className='w-[30px] h-[30px] text-[#024a20] text-[18px] font-semibold cursor-pointer
  hover:text-gray-600 ' onClick={()=>{setToggle(!toggle)}}/>
</header>

 
{items.length>0 ?
<>
<div className='w-full mt-9 flex flex-col gap-8'>

  {items.map((item)=> {    
    return  <Card2  name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}/> 
   })} 

</div>

<div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-4 p-8'>

<div className='w-full flex justify-between items-center'>
  <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>

  <span className='text-[#4ac97f] font-semibold text-lg'>₹{subtotal}/-</span>

</div>

<div className='w-full flex justify-between items-center'>
  <span className='text-lg text-gray-600 font-semibold'>Delivery Fees</span>

  <span className='text-[#3bb46d] font-semibold text-lg'>₹{deliveryFee}/-</span>

</div>

<div className='w-full flex justify-between items-center'>
  <span className='text-lg text-gray-600 font-semibold'>Taxes</span>

  <span className='text-[#27a25a] font-semibold text-lg'>₹{taxes}/-</span>

</div>

</div>

<div className='w-full flex justify-between items-center mt-5'>
  <span className='text-2xl text-gray-600 font-semibold'>Total</span>

  <span className='text-[#32b067] font-semibold text-2xl'>₹{total}/-</span>

</div>

<button className='w-[80%] p-3 rounded-lg mt-7 hover:bg-[#27a25a]  bg-[#024a20] text-white transition-all'>Place Order</button>
</> : 
<h1 className='text-center text-3xl text-[#024a20] font-bold mt-10'> Cart is Empty</h1>}
</div> 
 


   
    </div>
    )
        
  
}

export default Home