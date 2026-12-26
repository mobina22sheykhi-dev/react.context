import { useState } from 'react'
import {Provider} from './Component.jsx/Context'
import Managemant from './Component.jsx/Transaction'
import Pichart from './Component.jsx/Expensepiechart'
import Linchart from './Component.jsx/Linechart'
import Searchuser from './Component.jsx/Search'
import {Sidebar}  from './Component.jsx/Sidebar'



import './App.css'



function App() {
  
  return(
    <>
    <div className="divtransactions
    relative top-[40px] left-[10%]">
<h1 className="text-md text-gray-500 font-mono border 
border-solid border-gray-400 border-2 w-[110px] h-[30px] text-center
rounded-lg  bg-blue-100 ">Transaction</h1>
</div>

<Provider>

<div className="relative">
   <Sidebar/>
<Managemant/>
</div>
<div>
  <Pichart/>
</div>
<Linchart/>


</Provider>

    </>
)}

export default App
  