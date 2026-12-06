import { useState } from 'react'
import {Provider} from './Component.jsx/Context'
import Managemant from './Component.jsx/Transaction'
import Pichart from './Component.jsx/Expensepiechart'
import Linchart from './Component.jsx/Linechart'
import Searchuser from './Component.jsx/Search'

import './App.css'







function App() {
  
  return(
    <>
    <div className="relative top-[30px] left-[10%]">
<h1 className="text-xl text-gray-500 font-mono border 
border-solid border-gray-400 border-2 w-[130px] h-[30px] text-center
rounded-lg  bg-yellow-100">Transaction</h1>
</div>
<Provider>
<Searchuser/>

<div className="relative">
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
  