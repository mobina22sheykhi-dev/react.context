import { useState } from "react";
import   "../Style/Wallets.css"
import { ArrowLeftRight } from "lucide-react";

const Wallet=()=>{
    const[showtransfer,setshowtransfer]=useState(false)
    const[fromwallet,setfromwallet]=useState("")
    const [towallet,settowallet]=useState("")
    const [Amountwallet,setAmountwallet]=useState("")
const [wallet,setwallet]=useState([{
    id:1,
    name:"حساب بانکی",
    blance:5000000,},

    {id:2,
        name:"کیف پول نقدی",
        blance:3000000,
    },

    {id:3, 
        name:"کارت اعتباری",
        blance:9000000,

    },

])

const handel=()=>{
const amount=Number(Amountwallet)
console.log("fromwallet:",fromwallet)
console.log("towallet:",towallet)
console.log("Amount:",Amountwallet)
if(!fromwallet ||!towallet||!amount){
    alert("لطفا تمام فیلد ها را پرکنید")
return
}
if(fromwallet===towallet){
    alert("مبد ومقصد نمی توانند یکسان باشند")
    return
}
const countwallet=wallet.find((wallets)=>wallets.id=== Number(fromwallet))
if(amount<=0){
    alert("مبلغ باید بیشتر از صفر باشد")
    return
}

if(amount > countwallet.blance){
    alert("موجودی کیف پول کافی نیست")
    return
}
setwallet((prevwallet)=>prevwallet.map((wallet)=>{
    if(wallet.id===Number(fromwallet)){
        return{
            ...wallet,blance:wallet.blance -amount
        }
    }
    if(wallet.id===Number(towallet)){
        return{
            ...wallet,blance:wallet.blance +amount
        }
    }
    return wallet
})
)
alert("انتقال با موفقیت انجام شد")
setfromwallet("");
    settowallet("");
    setAmountwallet("")
}


    return(
        <div className="divwallet">
{wallet.map((item)=>  

<div key={item.id}>
<div  className="h2wallet">
<h2 className="font-bold mb-[10px]">{item.name}</h2> موجودی:

{item.blance.toLocaleString("en-US")}ریال

    </div>
</div>
)}
<div className="divArrow">
    <div className="divArrow2">
    {!showtransfer &&(
<button onClick={() =>setshowtransfer(true)}>
    <ArrowLeftRight  size={20}/>انتقال وجه
</button>
)}
</div>
</div>
    
{showtransfer &&(
  
    <div className="divshowtransfer">
    <h1 className="
    hedershowtransfer
    font-bold text-lg 
    ">انتقال وجه</h1>
    <p  className="font-bold">مبدا</p>
    <select className="selectshowtransfer"
    value={fromwallet} onChange={(e)=>setfromwallet(e.target.value)}> 
        <option value="" selected disabled >
       کیف پول مبدا
           
        </option>
        <option value="1">حساب بانکی</option>
          <option value="2">کیف پول نقدی</option>
             <option value="3">کارت اعتباری</option>
    </select>
    <p  className="font-bold">مقصد</p>
    <select className="selectshowtransfer2"
     value={towallet} onChange={(e)=>settowallet(e.target.value)}>
        <option  value="" selected disabled>
کیف پول مقصد
        </option>
        <option value="1">حساب بانکی</option>
          <option value="2">کیف پول نقدی</option>
            <option value="3">کارت اعتباری</option>
    </select>
    <input className="inputshowtransfer
    text-center "
     value={Amountwallet} onChange={(e)=>setAmountwallet(e.target.value)}
    type="number" placeholder="مبلغ انتقال"/>
    <button onClick={handel}
     className="buttonshowtransfer
     ">تایید</button>
   
    </div>
   
)}

</div>
    )
}




export default Wallet