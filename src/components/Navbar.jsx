import React, { useContext, useEffect, useState } from 'react'
import { IoSearch} from 'react-icons/io5';
import { MdFastfood } from "react-icons/md";
import { LuShoppingBag} from "react-icons/lu";
import { food_items } from '../food';
import { dataContext } from '../context/UserContext';
import { useSelector } from 'react-redux';

const Navbar = () => {

  let {input ,cate,setCate, toggle, setToggle, setInput} = useContext(dataContext)
  
useEffect(()=>{
  let newList = food_items.filter((items)=>items.food_name.includes(input) || items.food_name.toLowerCase().includes(input) )
  setCate(newList)
},[input])

let items = useSelector(state=>state.cart)
  console.log(items)
  return (
    <div className='   w-full h-[100px] flex justify-between items-center px-8   max-sm:gap-5'>
        <div className='w-[130px] h-[60px] bg-white flex gap-2 justify-center i items-center rounded-md 
        shadow-xl'>
            <h3 className='text-xl flex font-bold  text-[#024a20]'>Meal  <br/>Mitra</h3>
            <MdFastfood className='w-[30px] h-[30px]  text-[#024a20] '/>
        </div>

        <form
        onSubmit={(e)=>e.preventDefault()}
        className='w-[60%] h-[60%] bg-white flex items-center px-5 gap-5 rounded-xl '>
            <IoSearch className='text-[#024a20] w-[20px]  font-bold h-[20px] max-sm:w-[30px] max-sm:h-[30px]'/>
<input type='text'
value={input}
onChange={(e)=>setInput(e.target.value)}

className='w-[100%]  outline-none text-xl max-md:' placeholder='Search Items...'>
</input>
        </form>

        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md
         shadow-xl relative' onClick={()=> {setToggle(true)}}>
            <span className='absolute top-0 right-2 text-[#024a20] font-bold text-[18px]' >{items.length}</span>
            <LuShoppingBag className='w-[30px] h-[30px] text-[#024a20]'/>

        </div>

    </div>
  )
}

export default Navbar