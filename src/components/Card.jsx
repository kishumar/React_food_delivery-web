import React from 'react'
import { GiChickenOven } from 'react-icons/gi'
import { LuLeafyGreen } from 'react-icons/lu'
import { useDispatch } from 'react-redux'
import { AddItem } from '../redux/cartSlice'
import { toast } from 'react-toastify'


const Card = ({name ,image , type , price, id}) => {
  let dispatch = useDispatch()
  return (
    <>
    <div className='w-[300px] h-[400px]   hover:border-[3px] border-[#024a20]  bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg'>

<div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
  <img src={image} alt='' className='object-cover'>
  </img>

</div>
<div className='text-2xl font-semibold'>
  {name}
</div>

<div className='w-full flex justify-between items-center'>
  <div className='text-lg font-bold text-[#024a20]'>₹ {price}/-</div>
  <div className='flex justify-center items-center gap-2 text-[#024a20] font-semibold'>
    {type==="veg" ? <LuLeafyGreen/> : <GiChickenOven/>}
  </div>

</div>

<button className='w-full text-[18px]  p-3 rounded-lg bg-[#024a20] font-semibold text-gray-300 hover:bg-[#024a2096] transition-all'
onClick={()=>{dispatch(AddItem({id:id, name:name, price:price, image:image ,qty:1})) ; toast.success("item Added")}}>Add to dish</button>
    
    </div> 
    </>
  )
}

export default Card