import { useContext } from "react"
import { TransactionContext } from "./Context"
import type {transactions} from "./types/types.transactions"
import { LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,Legend,ResponsiveContainer } from "recharts"



const Linchart=()=>{
     const{transactions}=useContext(TransactionContext)
     const transactionline=transactions.slice(-1)
    const data=transactionline.map((item:transactions)=>
    (
        {data: item.data,
           income:item.type==="درآمد"?Number(item.amount):0,
            expense:item.type==="هزینه"?Number(item.amount):0,
        }
    )
)
    return(
        <div className="divlinchart
        relative w-full ">
       <div className="linchart

       absolute top-[130px] right-[57%] h-[300px] w-[40%]
   min-h-[300px]  ">
<ResponsiveContainer width="55%" height="80%"  >
    
    {transactions.lenght > 0 &&(
    <Linchart transactions={transactions}/>
  )}
    <LineChart data={data} >
    
        <CartesianGrid setrokeDashrray="33"/>
        <XAxis dataKey="data"/>
        <YAxis/>
<Tooltip/>
<Legend/>
<Line type="monotone"
dataKey="income" stroke="green " name="درآمد"
/>
<Line type="monotone" dataKey="expense" stroke="red" name="هزینه"/>
    </LineChart >



</ResponsiveContainer>
</div>
</div>
    )
}



export default Linchart