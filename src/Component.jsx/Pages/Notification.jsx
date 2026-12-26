import {Bell} from "lucide-react"
import "../Style/Reminder.style.css"
import { useContext, useState } from "react"
import { TransactionContext } from "../Context"

const Notification=()=>{
 const{Reminder,Setreminder}=useContext(TransactionContext)
 const [shownotification,setshownotification]=useState(false)
     const today=new Date().toISOString().split("T")[0]
    const reminders=Reminder.filter((item)=>{
        return item.data <=today && item.paid===false})
        const notification=reminders.length
    return(
        <div className="ml-[50px] mt-[20px] relative">
         
        <button  onClick={()=>setshownotification(!shownotification)}>
      <div className="divbell">
            <Bell className="bell" />
            </div>
        {notification >0 && (
            <span className="notificationnumber
            absolute bottom-[12px] left-[9px]  text-red-700
          text-[11px]  font-bold">
                {notification}
            </span>
        )}

        </button>
        {shownotification &&(
            <div className="divbordernotification
            bg-gray-200 w-[200px] h-[200px] fixed 
     rounded-lg h-auto ">
                <h2 className="text-center mt-[10px] text-gray-600
               border border- border-gray-400 w-[110px] h-[30px]
               m-auto  rounded-lg text-sm bg-red-300">اعلان های پرداخت</h2>
               
        {reminders.map((item)=>
        <div className="text-right mr-[20px] mt-[20px] ">
        <div key={item.id}>
            <p>{item.Title}</p>
            <p>{item.Amount}:مبلغ</p>
            <p>{item.data}:تاریخ پرداخت</p>
        
        </div>
        </div>
        )}
         {reminders.length ===0 &&(
            <p className="text-center mt-[50px] text-green-700">اعلان پرداختی ندارید</p>
         )}
      </div>
     
        )}
        
        </div>

        
    )
}
export default Notification