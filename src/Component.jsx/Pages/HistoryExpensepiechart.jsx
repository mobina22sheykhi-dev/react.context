import { TransactionContext } from "../Context"
import { useContext } from "react"

import { PieChart,Pie,Tooltip,Legend, ResponsiveContainer,CartesianGrid,LabelList} from "recharts"



const HistoryPichart=()=>{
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



<ResponsiveContainer  width={300} height={300} >

  {transactions.lenght > 0 &&(
    
    <HistoryPichart transactions={transactions}/>
  )}


<PieChart>
   
<Pie data={data}
dataKey="amount"
nameKey="category"
cx="50%"
cy="50%"
fill="#ae1736"
outerRadius={130}
startAngle={0}
endAngle={360}>
<LabelList content={({x,y,index})=>(
    <text x={x} y={y} fill="black" textAnchor="middle" fontSize={12}
    > <tspan x={x} y={y-40}>{data[index].category}</tspan>
    <tspan x={x} y={y+40}> {data [index].amount}</tspan>
    </text>
)} position="outside" offset={1}/>

</Pie>
  
<Tooltip/>

<CartesianGrid stroke="none"/>
</PieChart>


</ResponsiveContainer>

   </>
     
    )
}


export default HistoryPichart







