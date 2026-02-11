import React, {useState} from 'react'

const Counter = () => {
  const[value,setvalue]=useState(0);
  // return (
  //   <div className='bg-gray-400 h-screen w-screen text-2xl flex justify-center items-center'>
  //     <div className='h-[70%] w-[50%] mx-auto bg-white'>
  //         <div className='w-full h-20 mx-auto flex justify-center items-center text-3xl'>
  //         <h1>Counter App</h1>
  //         </div>
  //         <div className='w-full h-40 flex justify-center items-center'>
  //         <h1>{value}</h1>
  //         </div>
  //         <div className='w-full h-90 flex justify-center gap-x-10'>
  //         <button onClick={()=>setvalue(value+1)} className='h-16 px-2 w-30 bg-gray-400 text-xl'>Increment</button>
  //         <button onClick={()=>setvalue(value-1)} className='h-16 px-2 w-40 bg-gray-400 text-xl'>Decrement</button>
  //         <button onClick={()=>setvalue(0)} className='h-16 px-2 w-30 bg-gray-400 text-xl'>Clear</button>
  //         </div>
  //     </div>
        
  //   </div>
  // )
}

export default Counter;