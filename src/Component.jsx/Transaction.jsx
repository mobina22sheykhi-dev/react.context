import "./Style/Style.css"
import { TransactionContext } from "./Context"
import { useContext } from "react"
import { use, useState } from "react"




const Managemant=()=>{
const{add}=useContext(TransactionContext)
   const{transactions,setTransactions}=useContext(TransactionContext)

   const [title,setTitle]=useState("")

    const [amount,setAmount]=useState("")

    const [date,setDate]=useState("")

    const [categories,setCategories]=useState([])

    const[category,setcategory]=useState("")

    const[selectcategory,setSelectcategory]=useState("")

  const [type,setType]=useState("هزینه")

   

  const submit=(e)=>{
    e.preventDefault()

  const newtransaction={
    title:title,

    amount:Number(amount),

    category:selectcategory,

    date:date,

  type:type}

add(newtransaction)

    setTransactions([newtransaction])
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
    
              {transactions.map((item)=>(
              
    <div className="flex justify-end  max-h-[0]  h-auto relative">
<div className=" 
flex   justify-center items-center text-right p-[20px] 
 rounded-lg absolute top-[80px]"> 

<div className="divlist">
   <div className="divmap  w-[300px] h-[300px] 
   hover:font-bold
   
   grid grid-cols-2  border border-gray-400 border-solid w-[430px]
   h-[380px] p-[30px] rounded-xl border-8 border-double bg-gray-200
   text-lg font-mono 
  "> 
      <h1 className="h1
      text-green-700 font-bold text-center mb-[30px] text-2xl
      ml-[80px] font-sans text-3xl">
      {item.type}</h1>


   <p className=" break-words mt-[60px] dir-rtl "></p>{item.title}<span>:عنوان</span>
    
        <p className=" break-words">{item.date}</p><span>:تاریخ</span>
        <p className=" break-words">{item.amount}</p><span>:مبلغ</span> 
        <p className=" break-words"> {item.category}</p><span>:دسته بندی</span> 
        </div>
         </div>
        
        
   </div>
  </div>
    ))}
    
  
       <div className="divform 
       border border-solid w-[400px] h-[480px] rounded-2xl
       ml-[30px] mt-[20px] border-gray-300 bg-gray-100 shadow-xl
 absolute left-[370px] top-[10px] " >
           <h1 className="h1form
           mt-[30px] ml-[20px] 
           font-bold text-gray-500 font-sana text-lg
   mt-[3px] rounded-full p-[10px] text-center">مدیریت هزینه و درآمد</h1>
    
   
   
<form onSubmit={submit}
className="form

flex flex-col  gap-[15px] border border-solid  w-[325px] h-[398px]
pt-[20px] pl-[90px] mt-[10px] ml-[40px] border-gray-100 rounded-2xl
bg-gradient-to-r from-red-300 to-green-200 shadow-xl transition-transform duration-500
ease-in-out hover:scale-[1.02] hover:border-yellow-600 transition-colors duration-300
 mt-[0] absolute bottom-[30px] "
 >
 <div className="input mt-[10px] flex flex-col gap-[10px]">
<input  className="border border-black rounded-lg w-[150px]
pb-[5px] text-center bg-orange-100  mt-[10px] border-blue-300"


 onChange={(e)=>setTitle(e.target.value)}value={title} type="text" placeholder="*عنوان تراکنش"/>

<input className="border border-black rounded-full w-[150px]

 pb-[5px]  text-center bg-red-200 border-blue-300"

  type="date" value={date} onChange={(e)=>setDate(e.target.value)}/>

<input  className="border border-black rounded-full w-[150px]
 pb-[5px]  text-center bg-orange-100 border-blue-300" 

  placeholder="$مبلغ "type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} /> 

<select value={setSelectcategory}   onChange={ (e)=>setSelectcategory(e.target.value)}

 className="border border-black rounded-full w-[150px]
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

<select  className="border border-black rounded-full w-[150px]

 pb-[5px] " value={type} onChange={(e)=>setType(e.target.value) }>

    <option value={"هزینه"} className="text-center">هزینه</option>

    <option  value={"درآمد"}className="text-center">درآمد</option>

</select>
<div>
<p>افزودن دسته بندی سفارشی</p>
<input className="border border-blue-300 border-dotted rounded-xl
mt-[10px] focus:bg-orange-200 border-2"
  type="text" value={category} onChange={(e)=>setcategory(e.target.value)}
/>


<button onClick= {addcategory}
  

 className=" border border-solid border-black w-[21px] h-[20px]

 rounded-md leading-none ml-[10px] border-[2px] bg-green-300"> + </button>

</div>

<button className="m-auto ml-[30px] border border-dashed border-black
mb-[20px]
rounded-lg p-[10px] bg-lime-200 border-rose-600 border-2 ">ثبت تراکنش</button>

</div>
</form>



</div>




</>

    )
}







export default  Managemant