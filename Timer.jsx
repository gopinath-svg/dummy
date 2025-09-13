import React, { useEffect, useState } from 'react'
import './timer.css'

function Timer() {
    const [count,setCount] = useState(new Date())
    let a = new Date()
    //console.log(a);
    
    useEffect(() => {

        
    
        let ti = setInterval(() => {
            setCount(new Date())
        }, 1000);

        return (() =>
        clearInterval(ti)
        )
    })
  return (
<>
<p className='btns'>Time : {count.toLocaleTimeString()}</p>
</>
  )
}

export default Timer