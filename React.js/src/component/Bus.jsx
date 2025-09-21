import React, { useEffect, useState } from "react";
import axios from "axios";
import './Bus.css'

const BASE_URL = "http://localhost:8080/api/database";

export default function Bus() {
  const [Users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", emailId: "",username:"", mobileNo: "", password:"" });
  const [editingId, setEditingId] = useState(null);

  const loadUsers = async () => {
    try {
      const url = `${BASE_URL}/users`;
      const res = await axios.get(url);
      setUsers(res.data);
    } catch (e) {
      console.error("Fail...", e);
    }
  };

  useEffect(() => {
    loadUsers();

  }, []);



  const saveUsers = async (e) => {
    e.preventDefault();
    try {
      if (editingId == null) {
        const res = await axios.post(`${BASE_URL}/users`, form);
        setUsers([res.data, ...Users]);
        

       
      } else {
        const res = await axios.put(`${BASE_URL}/users/${editingId}`, form);
        setUsers(Users.map((b) => (b.id === editingId ? res.data : b)));
         console.log(await axios.put(`${BASE_URL}/users/${editingId}`, form));
      }
      setForm({ name:"", emailId:"",username:"", mobileNo: "", password:""});
      setEditingId(null);
       
    } catch (e) {
      console.error("Save failed", e);
    }
  };

  const editBook = (users) => {
    setEditingId(users.id);
    setForm({ name: users.name, emailId: users.emailId,username:users.username, mobileNo:users.mobileNo, password:users.password });
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`${BASE_URL}/users/${id}`);
      setUsers(Users.filter((b) => b.id !== id));
    } catch (e) {
      console.error("Delete failed", e);
    }
  };

  const deletebookall=async(usres)=>{
    if(!window.confirm("Delete All Users")) return;
    try{
      await axios.delete(`${BASE_URL}/users`);
      setUsers(Users.filter((users)=>users.users));
    }
    catch(e){
      console.error("Delete failed",e);
    }
  };

    const getById = async () => {
    const id = prompt("Enter the user ID:");
    if (!id) return;
    try {
      const res = await axios.get(`${BASE_URL}/users/${id}`);
      setUsers([res.data])
     
    } catch (e) {
      console.error("Fetch by ID failed", e);
      alert("No user found with that ID.");
    }
  };

  

  return (
    <>






    
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>User Data</h1>

      <form onSubmit={saveUsers} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Email-Id"
          value={form.emailId}
          onChange={(e) => setForm({ ...form, emailId: e.target.value })}
        />
        <input
          type="text"
          maxLength={10}
          placeholder="Mobile-no"
          value={form.mobileNo}
          onChange={(e) => setForm({ ...form, mobileNo: e.target.value })}
        />
         <input
          type="text"
          placeholder="username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit">{editingId == null ? "Add" : "Update"}</button>
        {editingId != null && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ name: "", emailId: "",username:"", mobileNo:"", password:"" }); }}>
            Cancel
          </button>
        )}
      </form>
      <div className="button">
    <button onClick={() => deletebookall(Users)}>Deleteall</button>
    <button onClick={() =>getById()}>GetById</button>
    <button onClick={loadUsers}>Load All users</button>
    
    
    </div>

      <table border="1" cellPadding="6" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th><th>Nmae</th><th>Email-Id</th><th>Mobile-No</th><th>username</th><th>Password</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Users != [] && Users.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.name}</td>
              <td>{b.emailId}</td>
              <td>{b.mobileNo}</td>
              <td>{b.username}</td>
              <td>{b.password}</td>
              <td>
                <button onClick={() => editBook(b)}>Edit</button>
                <button onClick={() => deleteBook(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </div>
    
    </>
  );
}