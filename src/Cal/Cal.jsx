import React, {useState} from 'react'

const Cal = () => {
    const[value,setvalue]=useState("");
    const[preview,setPreview]=useState("");

  return (
    <div className='bg-white h-screen w-screen text-3xl flex justify-center items-center text-white'>
        <div className='h-[70%] w-[25%] mx-auto bg-black rounded-2xl'>
            <div className='h-30 m-5 flex flex-col justify-center items-end bg-gray-800 rounded-3xl mb-4 px-3'>
            <span className='text-sm text-gray-400 '>{preview}</span>
                <h1>{value || "0"}</h1>
            </div>
            <div className='grid grid-cols-4 gap-4 mt-6 p-3'>
                <button onClick={()=>{setvalue("");setPreview("");}} className='h-12 col-span-2 bg-gray-600 text-xl rounded-lg'>AC</button>
                <button onClick={()=>setvalue(prev=>prev.length>1?prev.slice(0,-1):"0")} className='h-12 bg-gray-600 text-xl rounded-lg'>DEL</button>
                <button onClick={()=>setvalue(value+"/")} className='h-12 bg-amber-600 text-xl rounded-lg'>÷</button>

                <button onClick={()=>setvalue(value+"7")} className='h-12 bg-gray-600 text-xl rounded-lg'>7</button>
                <button onClick={()=>setvalue(value+"8")} className='h-12 bg-gray-600 text-xl rounded-lg'>8</button>
                <button onClick={()=>setvalue(value+"9")} className='h-12 bg-gray-600 text-xl rounded-lg'>9</button>
                <button onClick={()=>setvalue(value+"*")} className='h-12 bg-amber-600 text-xl rounded-lg'>×</button>

                <button onClick={()=>setvalue(value+"4")} className='h-12 bg-gray-600 text-xl rounded-lg'>4</button>
                <button onClick={()=>setvalue(value+"5")} className='h-12 bg-gray-600 text-xl rounded-lg'>5</button>
                <button onClick={()=>setvalue(value+"6")} className='h-12 bg-gray-600 text-xl rounded-lg'>6</button>
                <button onClick={()=>setvalue(value+"-")} className='h-12 bg-amber-600 text-xl rounded-lg'>-</button>

                <button onClick={()=>setvalue(value+"1")} className='h-12 bg-gray-600 text-xl rounded-lg'>1</button>
                <button onClick={()=>setvalue(value+"2")} className='h-12 bg-gray-600 text-xl rounded-lg'>2</button>
                <button onClick={()=>setvalue(value+"3")} className='h-12 bg-gray-600 text-xl rounded-lg'>3</button>
                <button onClick={()=>setvalue(value+"+")} className='h-12 bg-amber-600 text-xl rounded-lg'>+</button>

                <button onClick={()=>setvalue(value+"0")} className='h-12 col-span-2 bg-gray-600 text-xl rounded-lg'>0</button>
                <button onClick={()=>setvalue(value+".")} className='h-12 bg-gray-600 text-xl rounded-lg'>.</button>
                <button onClick={()=>{
                    try{
                        setPreview(value);
                        setvalue(eval(value).toString());
                    } catch{
                        setvalue("Error");
                    }
                }}
                className='h-12 bg-amber-600 text-xl rounded-lg'>=</button>
            </div>
        </div>
    </div>
  )
}

export default Cal;