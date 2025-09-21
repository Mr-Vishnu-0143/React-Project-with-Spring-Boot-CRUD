
import { useState } from "react";

function Stcomp(){
    const [value, setvalue]=useState(0);


    return(
        <>
        <div onClick={() => setvalue(100)}>+ (Plus)</div>
        <div> {value}</div>
        <div onClick={() => setvalue(200)}>-(Minus)</div>
            



        </>
    )
}

export default Stcomp;