import React, { Children, createContext, useState } from 'react'
import { food_items } from '../food'
export const dataContext = createContext()


const UserContext = ({children}) => {
const[input, setInput] = useState("")
const [cate ,setCate] = useState(food_items)
const [toggle, setToggle] = useState(false)
let data = {
    input,
    setInput,
    cate,
    setCate,
    toggle,
    setToggle
}

  return (
    <div>
        <dataContext.Provider value={data}>
            {children}
            </dataContext.Provider>
    </div>
  )
}

export default UserContext