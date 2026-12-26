import { useContext } from "react"
import {TransactionContext} from "../Context"
import { useState } from "react"
import styles from "../Style/History.module.css"
import Filter from "./Filterlist"
import { useSelector } from "react-redux"
import Searchuser from "../Search"


const History=(

)=>{
    const search=useSelector((state)=>state.filters.search)
  const selectcategory=useSelector((state)=>state.filters.selectcategory)
 
    const startdate=useSelector((state)=>state.filters.startdate)
const enddate=useSelector((state)=>state.filters.enddate)
      const{transactions}=useContext(TransactionContext)
     
  
 const searching=transactions.filter((item)=>
    
    item.title.toLowerCase().includes(search.toLowerCase())
||item.amount.toString().includes(search))
    
    const filter=searching.filter((item)=>{
     

        const categorylist=selectcategory===""|| item.category===selectcategory
        const start= startdate===""|| item.date>=startdate
        const end=enddate===""||item.date <=enddate
        return categorylist && start && end&&searching})


const display =filter.length>0? filter:transactions




  
    return(<>
    
    <Filter />
   
         <Searchuser />
        
  <div className={styles.divcontent}>
         {search.trim()!==""&& display.length=== 0 &&(<p>نتیجه ای یافت نشد</p>)}
     
       
        {display.map((item)=>(
      
          <div  className={styles.countt}>
    
             <div className={styles.titlecategory}>
             <div className={styles.element}>
            
<p className={styles.itemtitle}>{item.title}</p>
<p className={styles.itemcategory}>{item.category}</p>
 </div>
</div>
<div className={styles.divtype}>
   <div className={styles.itemtype}>
     <p className={styles.type}>{item.type}</p>
     </div>
     <div className={styles.itemdate}>
<div className={styles.amountdate}>
<p className={styles.amount}>{Number((item.amount)/10).toLocaleString("fa-IR")}تومان</p>

<p className={styles.data}>{item.date}</p>

</div>
   </div>
     </div>
  
</div>
 
              )  
)}   
 
        </div>
       
         </>   
      
    )
}




export default History