import HistoryPichart from "./HistoryExpensepiechart"
import styles from "../Style/History.module.css"
import History from "./History"




const Historycountent=()=>{

    return(<>

         <div className= {`{styles.divexpensepiechart}
         flex justify-end` }>
            <div className={`relative top-[190px] left-[60px] mr-[40px]
            {styles.expensepiechart}`}>
              
            <HistoryPichart />
        
          </div>
        
        <History/>
            



</div>
</>
    )
}




export default Historycountent