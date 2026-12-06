import { TransactionContext } from "./Context"
import { useContext } from "react"

import { PieChart,Pie,Tooltip,Legend, ResponsiveContainer,CartesianGrid} from "recharts"



const Pichart=()=>{
  const{transactions}=useContext(TransactionContext)
  const data=transactions.map(item=>(
    {
        category:item.category,
        amount:item.amount
    }
  ))
    
  console.log(data)
    return(
<>

<div className=" divpiechart
 absolute top-[130px] left-[80px]  ">
<div className="piechart
hover:scale-110
transition-transform duration-500
">
<ResponsiveContainer  width={300} height={200} >
  {transactions.lenght > 0 &&(
    <Pichart transactions={transactions}/>
  )}
<PieChart>
<Pie data={data}
dataKey="amount"
nameKey="category"
cx="50%"
cy="50%"
fill="red"
outerRadius={50}
startAngle={0}
endAngle={360}

/>
  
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