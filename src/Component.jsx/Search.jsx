import { useState } from "react"
import { useContext } from "react"
import { TransactionContext } from "./Context"
import{Search} from "lucide-react"
const Searchuser=()=>{
    const {transactions}=useContext(TransactionContext)


    const[search,setsearch]=useState("")

    const searching=transactions.filter((item)=>
    item.title.toLowerCase().includes(search.toLowerCase()
||item.amount.toString().includes(search)))
    return(<>
  


</>

    )
}



export default Searchuser