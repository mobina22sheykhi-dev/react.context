import {store} from "./Component.jsx/Redux/Store.jsx"
import { Provider as ReduxProvider } from "react-redux"
import { Provider } from './Component.jsx/Context.jsx'

import {RouterProvider} from "react-router-dom"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './Component.jsx/Pages/Router.jsx'



import 'next-persian-fonts/css/vazirmatn-variable.css'
 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <  ReduxProvider store={store}>
    <Provider>
<RouterProvider router={router}/>
</Provider>
</ ReduxProvider>
  </StrictMode>
)
