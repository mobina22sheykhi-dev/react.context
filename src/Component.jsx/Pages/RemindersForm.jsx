
import { use, useState } from "react";
import { useContext } from "react"
import { TransactionContext } from "../Context"
import Notification from "./Notification";

import "../Style/Reminder.style.css"
const Reminder=()=>{
  const{Reminder,Setreminder}=useContext(TransactionContext)
    const [Title,SetTitle]=useState("")
    const [Amount,SetAmount]=useState("")
    const [data,SetDate]=useState("")
    const [frequency,Setfrequency]=useState("هفتگی")
   
    const today=new Date().toISOString().split("T")[0]
    const reminders=Reminder.filter((item)=>{
        return item.data <=today && item.paid===false
    })
const handsubmit=(e)=>{
    e.preventDefault()

         const newReminder={
            id:Date.now(),
            Title,
        Amount,
        data,
        frequency,
        paid:false

         }

         Setreminder((prev)=>[...prev,newReminder])

        SetTitle("");
            SetAmount("");
             SetDate("");
             Setfrequency("")
        
        }
          
        
    
    return(
        <>
       <Notification/>
    
        <form onSubmit={handsubmit}>
            <div className="divreminder">
     <h2 className="h1reminder">یادآوری پرداخت</h2>
     <input className="inputtitlereminder"
      value={Title} type="text" placeholder="عنوان پرداخت"
     onChange={(e)=>SetTitle(e.target.value)}/>

     <input className="inputamountereminder"
      type="number" placeholder="مبلغ" value={Amount}
     onChange={(e)=>SetAmount(e.target.value)}/>


     <input className="inputdatereminder"
      type="date" value={data} onChange={(e)=>SetDate(e.target.value)}
     />
     <select className="selectreminder"
     value={frequency} onChange={(e)=>Setfrequency(e.target.value)}>
        <option value="هفتگی">
            هفتگی
        </option>

        <option value="ماهانه">ماهانه</option>
     </select>
     <button className="buttonreminder"
      type="submit">ثبت یادآوری</button>
</div>
</form>
   



   
         
           


     </>

    )
}
    export default Reminder

