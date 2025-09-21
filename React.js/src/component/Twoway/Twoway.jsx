import { useEffect, useState } from "react";
import './Style.css';

function Twoway(){

    const[name, setName] = useState("");
    const[id, setId] = useState("");
    const[phone, setPhone] = useState("");
    const[url, setUrl] = useState("");
    const[email, setEmail] = useState("");
    const[address, setAddress] = useState("");
    const [image, setImage]=useState("")



      const Image = (e) => {
 if (e.target.files && e.target.files[0]) {
   setImage(URL.createObjectURL(e.target.files[0]));
 }
}

   
   
    

    return(
        <>
 
        
            <div id="body">

      
        
         
        <div className="class">

            <div className="cls" >
            <center><h1>Company</h1></center>
            <div className="first">

             <div >
               
              
                 
                     
            <label htmlFor="name">Name  </label>  <input 
            id="name"
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={ (e) => setName(e.target.value)}
                style={{}}
                
            /> 
             
            </div>

            
             <div> 
                 
            <label htmlFor="id">Id  </label>
              <input
            id="id"
                type="text"
                placeholder="Enter Id"
                value={id}
                onChange={ (e) => setId(e.target.value)}
                
            /> 
             
            </div>
<div>

            <label htmlFor="phone">phone  </label><input
            id="phone"
                type="text"
                placeholder="Enter Phone"
                value={phone}
                onChange={ (e) => setPhone(e.target.value)}
            />
            </div>
            <div>
            <label htmlFor="url">Url  </label><input
            id="url"
                type="text"
                placeholder="Enter Url"
                value={url}
                onChange={ (e) => setUrl(e.target.value)}
            />
            </div>
            <div>
            <label htmlFor="email">E-mail  </label><input
            id="email"
                type="text"
                placeholder="Enter E-mail"
                value={email}
                onChange={ (e) => setEmail(e.target.value)}
            />
            </div>
            <div>
            <label htmlFor="adress">Address  </label><input
            id="address"
                type="text"
                placeholder="Enter Address"
                value={address}
                onChange={ (e) => setAddress(e.target.value)}
            />
            </div>
            <div>
            <label htmlFor="file">Image  </label>
            
             <input id="file" type="file" onChange={Image} className="filetype" />
             </div>
             </div>
    
            </div>

            </div>
             
            <div className="class">
                <div className="cls">
                    <h1 id="idcard">Id Card</h1>
                <img alt="preview image" src={image} id="image" />
            <h2> {name? name:"name"}</h2>
            <h2>Id: {id}</h2>
            <h2>Phone: {phone}</h2>
            <h2>E-mail  {email}</h2>
            
            <h2>Address: {address}</h2>
            
            <h2 className="footer">URL: {url}</h2>
            </div>
            
            </div>
            </div>
            
        </>
    )
}

export default Twoway;