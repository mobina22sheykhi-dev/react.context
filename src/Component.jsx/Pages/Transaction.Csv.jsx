import { FileSpreadsheet, Spool } from "lucide-react";
import { useContext } from "react"
import "../Style/Csv.css"
import { TransactionContext } from "../Context"

const Csvtransaction=()=>{
   
    const {transactions}=useContext(TransactionContext)

const exportcsv=()=>{

const headers=[
   , "عنوان"
  , "مبلغ"
  ,"تاریخ"
 ,"دسته بندی"
 ,"نوع"
];

const rows=transactions.map((item)=>[
    item.title,
    item.amount,
    item.date,
    item.category,
    item.type
])

const csvcountent=[headers,...rows
    .map((row)=>row.join(",")).join("/n")
]
const blob=new Blob(["/uFEFF"+csvcountent],{type:"text/csv;charset=utf-8;",})
const url=URL.createObjectURL(blob)
const link=document.createElement("a")
link.href=url
link.download="transactions.csv"
link.click()
URL.revokeObjectURL(url)
}




    return(
         <div className="divcsv">
        <button onClick={exportcsv}>
           
            <FileSpreadsheet className="countentcsv" size={25}/>
            <span className="text-xs">svc</span>
         
        </button>
           </div>
    )

}
export default Csvtransaction