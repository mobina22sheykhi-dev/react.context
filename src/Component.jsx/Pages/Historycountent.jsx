import HistoryPichart from "./HistoryExpensepiechart"
import styles from "../Style/History.module.css"
import History from "./History"
import Csvtransaction from "./Transaction.Csv"
import Transactionpdf from "./Transaction.Pdf"


const Historycountent=()=>{

    return(<>

         <div className= {`{styles.divexpensepiechart}
         flex justify-end` }>
            <div className={`relative top-[120px] left-[60px] mr-[40px]
            {styles.expensepiechart}`}>
            
               <Csvtransaction/> 
               <Transactionpdf/>
       
            <HistoryPichart />
        
          </div>
        
        <History/>
            



</div>
</>
    )
}




export default Historycountent