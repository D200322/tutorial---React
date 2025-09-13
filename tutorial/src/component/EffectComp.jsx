import { useEffect } from "react";

function EffectComp(){
    const[value, setValue]=useState(0);
    const[count, setCount]=useState(0);
    useEffect(()=>{
        document.title='$(value)';
    });

    useEffect(()=>{
        setTimeout(()=>{
            setCount(COUNT + 1);
        },500);
    });
    return(
        <div>
            <h1>Value:{value}</h1>
            <button onClick={()=>setValue(value + 1)}>increment</button> <br />
            <button onClick={()=>setValue(value - 1)}>decrement</button>
        </div>
    )
        
    }
    export default EffectComp;
