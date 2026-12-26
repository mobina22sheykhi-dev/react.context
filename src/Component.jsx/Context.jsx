import { createContext,useState,useEffect, } from "react";

export const TransactionContext=createContext()

export const Provider=({children})=>{
  
  const [Reminder,Setreminder]=useState([])
    const[transactions,setTransactions]=useState(()=>{
        const save =localStorage.getItem("transactions")
        return save ? JSON.parse(save): []
    })

    useEffect(()=>{
      
        localStorage.setItem("transactions",JSON.stringify(transactions))
          
    },[transactions])
   
function add(transactions){setTransactions((prev)=>[...prev,transactions])}
  
    return(
        <>
       

    
        <TransactionContext.Provider
    
      value={{transactions,setTransactions,add ,Reminder,Setreminder}}  >
        
{children}
        </TransactionContext.Provider>
      </>
    )
}
