import { useContext } from "react"
import {TransactionContext} from "../Context"
import {useDispatch,useSelector} from "react-redux"
import styles from "../Style/History.module.css"
import {setselectcategory} from "../Redux/FilterSlice.jsx"


const Filter=()=>{
        const dispatch=useDispatch()
  const setcategory=useSelector((state)=>state.filters.setcategory)
    
     
    return(
        <div className={`styles.divselector}
        relative`}>
          
<select  className={`styles.selector}$
w-[240px] h-[70px] absolute top-[50px] border 
left-[3px]
border-solid  border-[3px] rounded-2xl bg-blue-200 border-blue-300`}

 onChange={(e)=>dispatch(setselectcategory(e.target.value))}  >

    <option  className="text-center"
    value="" >دسته بندی ها
    </option>
    <option  className="text-center" value="غذا">غذا</option>
    <option className="text-center" value="قبوض">قبوض</option>
 <option  className="text-center"  value="حمل , نقل">حمل و نقل</option>
     <option className="text-center" value="تفریح">تفریح</option>
</select>
</div>
    )
}














export default Filter