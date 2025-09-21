import { useState, useEffect } from "react";


function Local(){
    const [name,setNmae]= useState("") ;
    const [value,setValue]= useState("");
    const save =() =>{

        if (name){
            localStorage.setItem("username",name);
        }
        const saveName =localStorage.getItem("username");
        if(saveName){
            setValue(saveName);
        }
        
        
    };
    return(
        <div>
            <h2>use state Nmae: {name}</h2>
            <input type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setNmae(e.target.value)}  />
            <br />
            <button onClick={save}>save and view </button>
            <h2>Stored value: {value}</h2>
        </div>
    );

}

export default Local;