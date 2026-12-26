import "./Style/Stylemediatransaction.css"
import "./Style/Styletransactionlist.css"
import Categoryi from "./Categoryicon.jsx"
import { TransactionContext } from "./Context.jsx"
import type {transactions} from "./types/types.transactions"
import { useContext } from "react"
import {  useState } from "react"





const Managemant=()=>{
 
const{add}=useContext(TransactionContext)
   const{transactions,setTransactions}=useContext(TransactionContext)
    const transactionlength=transactions[transactions.length-1]

   const [title,setTitle]=useState("")

    const [amount,setAmount]=useState("")

    const [date,setDate]=useState("")

    const [categories,setCategories]=useState([])

    const[category,setcategory]=useState("")

    const[selectcategory,setSelectcategory]=useState("")

  const [type,setType]=useState("هزینه")

  

  const submit=(e)=>{
    e.preventDefault()
    

  const newtransaction :transactions={
    title:title,

    amount:Number(amount),

    category:selectcategory,

    date:date,

  type:"expense"
}

add(newtransaction)

   
  }

   
  const addcategory=(e)=>{

    e.preventDefault()

    const newcategory=

    category.trim()

    if(newcategory==="")return

    setCategories((previ)=>[...previ,newcategory])

    setcategory("")
  }

    return(
  
         
       <>
   {transactionlength &&(
    
       <div className="elements">
    <div className="countent">
    
      <div className="count">
      <div className="divtitle">
         
       
      <p className="title">{transactionlength.title}</p>
      <div className="categoryi">
       <div className="categori">
      <Categoryi Category={transactionlength.category}/>

      </div>
      </div>
       <p className="category">{transactionlength.category}</p>
      
      </div>
   
      <div className="divtype">
       <p className="type">{transactionlength.type==="expense"?"درآمد":"هزینه"}</p>
         
       </div>
    <div className="divdate">
      < p className="amount">{Number((transactionlength.amount)/10).toLocaleString("fa-IR")}تومان</p>
       
        
       <p className="date">{transactionlength.date}</p>
      </div>
      </div>
    
      </div>
         
         </div>
         
  
   )}
    
  
       <div className="divform 
       border border-solid w-[400px] h-[480px] rounded-2xl 
       ml-[30px] mt-[20px]  bg-gray-300 shadow-xl
 absolute left-[360px] top-[10px] " >

           <h1 className="h1form

           mt-[30px] ml-[20px] 
           font-bold text-blue-900 font-sana text-lg
   mt-[3px] rounded-full p-[10px] text-center ">مدیریت هزینه و درآمد</h1>
    
   
   
<form onSubmit={submit}
className="form

flex flex-col  gap-[15px] border border-solid  w-[325px] h-[398px]

pt-[20px] pl-[90px] mt-[10px] ml-[40px] border-gray-100 rounded-2xl border-[2px]

bg-gradient-to-r from-blue-200 to-gray-400 shadow-xl transition-transform duration-500
ease-in-out hover:scale-[1.02] hover:border-blue-800 transition-colors duration-300
 mt-[0] absolute bottom-[30px] "
 >


 <div className="divinput
  mt-[10px] flex flex-col gap-[10px]">
<input  className="border border-black rounded-lg w-[150px]
pb-[5px] text-center bg-blue-100 mt-[10px] border-blue-300"


 onChange={(e)=>setTitle(e.target.value)}value={title} type="text" placeholder="عنوان "/>

<input className="border border-black rounded-full w-[150px]

 pb-[5px]  text-center bg-red-200 border-blue-300"

  type="date" value={date} onChange={(e)=>setDate(e.target.value)}/>

<input  className="border border-black rounded-full w-[150px]
 pb-[5px]  text-center bg-blue-100 border-blue-300" 

  placeholder="تومان"  value={amount} onChange={(e)=>setAmount(e.target.value)} /> 

<select value={setSelectcategory}   onChange={ (e)=>setSelectcategory(e.target.value)}

 className="border border-black rounded-full w-[150px] bg-gray-300
 pb-[5px] " 
 >

<option className="text-center ">دسته بندی</option>
    <option >غذا</option>
    <option>حمل و نقل</option>
    <option>قبوض</option>
     <option>تفریح</option>
     {categories.map((item)=>(
      <option key={item} value={item}>{item}</option>
     )
    )}
</select>

<select  className="border border-black rounded-full w-[150px] bg-gray-300

 pb-[5px] " value={type} onChange={(e)=>setType(e.target.value) }>

    <option value={"هزینه"} className="text-center">هزینه</option>

    <option  value={"درآمد"}className="text-center">درآمد</option>

</select>
<div>
<p>افزودن دسته بندی سفارشی</p>
<input className="border border-blue-300 border-dotted rounded-xl
mt-[10px] focus:bg-orange-200 border-2 "
  type="text" value={category} onChange={(e)=>setcategory(e.target.value)}
 />


<button onClick= {addcategory}
  

 className=" border border-solid border-red-400 w-[21px] h-[20px] 

 rounded-md leading-none ml-[10px] border-[2px] bg-gray-400"> + </button>

</div>

<button className="m-auto ml-[30px] border border-dashed border-black
mt-[10px]
rounded-lg p-[10px] bg-blue-400 border-rose-600 border-2 ">ثبت تراکنش</button>

</div>
</form>



</div>




</>

    )
}







export default  Managemant