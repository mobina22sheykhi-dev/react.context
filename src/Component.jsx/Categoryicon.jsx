import { Utensils,Bus,ShoppingCart,Gamepad2,Wallet, Receipt } from "lucide-react";
const categoryicon={
   "غذا":Utensils,
    "حمل و نقل":Bus,
   "قبوض":Receipt,
   "تفریح": Gamepad2,
}
const Categoryi=({Category})=>{
   console.log(Category)
    const Icon=
categoryicon[Category]||Wallet
    return(
        <>
<Icon   size={25} color="#a72626"/>

</>
    )
}
export default Categoryi