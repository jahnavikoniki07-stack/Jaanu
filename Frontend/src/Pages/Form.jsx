import { useState } from "react";

function Form() {
    const[name, setName]=useState("");

    return (
        <>
        <input type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
        />
        <hr />
        <input type="password" placeholder="Enter Number" />
        <hr />
        <input type="email" placeholder="Enter Email" />
        <hr />
        <input type="Number" placeholder="Enter Number" />
        <hr />
        <input type="Address" placeholder="Enter address" />
        <p>Your Name: </p>      
        </>
    );
}
export default Form;