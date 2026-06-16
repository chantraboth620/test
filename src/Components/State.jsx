import React, { useState } from 'react'

function state() {
    const [count, setCount] = useState(0);

    const Decrement = () => {
        setCount(count - 1);
    }
    const Increment = () => {
        setCount(count + 1);
    }
  
  
    return (
    <div className='h-screen w-screen flex justify-content-center items-center'>
        <div className='flex gap-10 items-center'>
            <button onClick={Decrement}className='py-1 px-5 bg bg-amber-300'>-</button>
            <p>{count}</p>
            <button onClick={Increment} className='py-1 px-5 bg-green-300'>+</button>
        </div>    
    </div>
  )
}

export default state 