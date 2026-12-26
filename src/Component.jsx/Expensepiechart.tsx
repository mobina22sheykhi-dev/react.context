import { TransactionContext } from "./Context"
import { useContext } from "react"
import type {transactions} from "./types/types.transactions"
import { PieChart,Pie,Tooltip,Legend, ResponsiveContainer,CartesianGrid,LabelList} from "recharts"



const Pichart=()=>{
  const{transactions}=useContext(TransactionContext)
  const lasTransaction=transactions.slice(-1)
  const data =lasTransaction.map((item:transactions)=>(
    {
        category:item.category,
        amount:item.amount
    }
  )
  )
    
  
    return(
<>

<div className="
 divpiechart
 absolute top-[130px] left-[60px]  ">
<div className="piechart
hover:scale-110
transition-transform duration-500
">
<ResponsiveContainer  width={300} height={200} >
  {transactions.lenght > 0 &&(
    <Pichart transactions={transactions.slice(-1)}/>
  )}
<PieChart>
<Pie data={data}
dataKey="amount"
nameKey="category"
cx="50%"
cy="50%"
fill="#1e3ea7d7"
outerRadius={70}
startAngle={0}
endAngle={360}>
<LabelList fill="black"/>
</Pie>
  
<Tooltip/>
<Legend
layout="vertical" 

wrapperStyle={{
    right:"60%",
    top:"65%",
    transform:"translateY(30%)"
}}
/>
<CartesianGrid stroke="none"/>
</PieChart>
  

</ResponsiveContainer>
</div>
</div>
   </>
     
    )
}












export default Pichart