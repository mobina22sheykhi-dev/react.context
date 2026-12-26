import {createBrowserRouter} from "react-router-dom"

import Wallet from "./Wallets.jsx"
import App from "../../App"
import Historycountent from "./Historycountent.jsx"
import Reminder from "./RemindersForm.jsx"

 const router=createBrowserRouter([
    {path:"/",
      element:<App/>},

    {path:"/history",
      element:<Historycountent/>
    },
    {path:"/reminder",
      element:< Reminder/>
    },
    {path:"/wallets",
      element:<Wallet/>
    }
  ])





  export default router