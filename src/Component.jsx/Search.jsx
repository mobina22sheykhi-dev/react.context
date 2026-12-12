import {useDispatch,useSelector} from "react-redux"
import {setsearch} from "./Redux/FilterSlice.jsx"
import History from "./Pages/History"
import{Search} from "lucide-react"
import styles from "./Style/History.module.css"

const Searchuser=()=>{
   
  const dispatch=useDispatch()
  const search=useSelector((state)=>state.filters.search)
    
    return(<> 
    
<div className={styles.divhistoryinput}>

    <div className={`{styles.historyinput}$
    relative left-[360px] top-[40px] `}>
 

   <Search  size={17}className="absolute left-[220px] mt-[10px]"
   color="#9cA3AF"/>

<input  className={`p-[8px] rounded-lg w-[250px] $
{styles.input1} `}

type="text" placeholder="Search... "
value={search} onChange={(e)=>dispatch(setsearch(e.target.value))}/>
</div>
</div>






</>

    )
}



export default Searchuser