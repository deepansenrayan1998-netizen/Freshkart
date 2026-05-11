import { createContext, useState } from "react";

export const cartContext = createContext()

export const CartContext = ({children}) =>{
    const [cartItems, setCartItems] = useState("")
    

    const addToCart =(item)=>{
        setCartItems([...cartItems, item])
    }
  

    return(
        <cartContext.Provider value={{addToCart, cartItems}}>
            {children}
        </cartContext.Provider>
    )
}