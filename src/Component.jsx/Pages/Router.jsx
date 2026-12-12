import {createBrowserRouter} from "react-router-dom"
import History  from "./History.jsx"
import App from "../../App"
import Historycountent from "./Historycountent.jsx"
 const router=createBrowserRouter([
    {path:"/",
      element:<App/>},

    {path:"/history",
      element:<Historycountent/>
    }
  ])





  export default router