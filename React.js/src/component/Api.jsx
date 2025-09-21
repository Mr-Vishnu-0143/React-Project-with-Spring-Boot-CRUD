import { useState, useEffect } from "react";
// import load from "../assets/load.gif";
import axios from "axios";

function Apiinteg(){

    const[users, setUsers] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
            axios.get("http://localhost:8080/api/books")
            .then(response => {
                console.log(response);
                
                setUsers(response.data);
                
            })
            .catch(error => {
                console.error("Error value "+error);
                
            })
    });
useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/books");
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleDeleteById = async () => {
    const id = prompt("Enter the ID you want to delete:");
    if (!id) return; 

    try {
      await axios.delete(`http://localhost:8080/api/books/${id}`);
      
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== parseInt(id)));
      alert("Deleted successfully!");
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete!");
    }
  };


  const handleUpdateById = async () => {
    const id = prompt("Enter the ID you want to update:");
    if (!id) return;

    const newAuthor = prompt("Enter New Author Name:");
    const newTitle = prompt("Enter New Title:");
    const newPrice=prompt("Enter The Price:")
    const newPub=prompt("Enter New Publication Year")
    if (!newAuthor || !newTitle ||!newPrice ||!newPub) {
      alert("Both fields are required!");
      return;
    }

    try {
      const response = await axios.put(`http://localhost:8080/api/books/${id}`, {
        id: parseInt(id),   
        author: newAuthor,
        title: newTitle,
        price:newPrice,
        publicationYear:newPub,

      });

      
      setUsers((prev) =>
        prev.map((user) =>
          user.id === parseInt(id)
            ? { ...user, author: newAuthor, title: newTitle ,price:newPrice,publicationYear:newPub }
            : user
        )
      );

      alert("Updated successfully!");
      console.log("Updated:", response.data);
    } catch (error) {
      console.error("Error updating:", error);
      alert("Failed to update!");
    }
  };

    // if(loading){
    //     return(
    //         <img src={load} alt="" />
    //     )
    // }

    return(
        <>
            <div>
                {
                    users.map(user =>(
                        
                        <li>
                            <p>ID:{user.id} <br />
                            Title:{user.title} <br />
                             Author:{user.author} <br />
                             
                             Price:{user.price} <br />
                              Publication-Year:{user.publicationYear} </p> 
                              <hr />

                            
                            
                        </li>
                        
                        
                    ))
                }
               
                <p> <button onClick={() => handleUpdateById()}>Update</button>
                    <button onClick={() => handleDeleteById()}>Delete</button></p>
               
            </div>
        </>
    )
}

export default Apiinteg;