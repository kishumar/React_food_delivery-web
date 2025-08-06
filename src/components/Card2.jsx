import React from 'react'
import { food_items } from '../food'
// import image1 from "../assets/image1.avif";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';



const Card2 = ({name,id,image,price,qty}) => {
    let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] bg-red-50 p-2 shadow-lg flex justify-between ' >
<div className='w-[60%] h-full bg-slate-200 flex gap-5'>
    <div className='w-[60%] h-full overflow-hidden rounded-lg  '>
        <img src={image} alt='' className='object-cover'></img>
    </div>
    <div className='w-[40%] h-full flex flex-col gap-5 '>
<div className='text-lg text-gray-600 font-semibold '>{name}</div>

<div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg 
font-semibold border-2 border-[#024a20] text-xl max-md:w-[60px] '>
    <button className='w-[30%] h-full bg-white flex justify-center items-center text-[#024a20] hover:bg-gray-200'
    onClick={()=>{qty>1?dispatch(DecrementQty(id)) :qty}} >-</button>
    <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center text-[#024a20]'>{qty}</span>
    <button className='w-[30%] h-full bg-white flex justify-center items-center text-[#024a20]
    hover:bg-gray-200'
     onClick={()=>{dispatch(IncrementQty(id))}}
     >+</button>
</div>
    </div>
</div>

<div className='flex flex-col justify-start items-end gap-6'>
    <span className='text-xl text-[#024a20] font-semibold '>₹ {price}/-</span>
    <RiDeleteBin6Line   className='w-[30px] h-[30px] cursor-pointer text-green-400' onClick={()=>{dispatch(RemoveItem(id))}}/>

   <div className=''>

        </div>
</div>

    </div>
  )
}

export default Card2