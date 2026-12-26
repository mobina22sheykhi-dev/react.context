import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import "../Font/Vazirmatn-Regular-normal.js"
import { FileDown } from "lucide-react"
import { useContext } from "react"
import {TransactionContext} from "../Context"

import "../Style/pdf.css"
const Transactionpdf=()=>{
    const {transactions}=useContext(TransactionContext)
    const document=new jsPDF()
    document.setFont("Vazirmatn-Regular")
    autoTable(document,{
        head:[["title","amount","date","category"]],
        body:transactions.map((item)=>[
            item.title,
            item.amount,
            item.date,
            item.category
        ]
            ),
      
   styles:{
    font:"Vazirmatn-Regular"
} })
 
   document.save("transactions.pdf") 
    return(
        <div className="divpdf">
<button onClick={Transactionpdf}>
<FileDown className="countentpdf" size={25}/>
<span className="text-xs">pdf</span>
</button>
</div>
    )
}
export default Transactionpdf