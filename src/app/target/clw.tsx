"use client"

import { FormEvent, useState, useEffect } from "react";
// import { set } from "react-hook-form";

export const Clw = () => {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [age, setAge] = useState<number>(0);
    const [email, setEmail] = useState<string>("");
    const [info, setInfo] = useState<any>({});

   const clw = JSON.parse(localStorage.getItem("clw") || "{}");

    const handleValidation = (e: FormEvent) => {
        e.preventDefault();

        if (!/^[a-zA-Z]{3,100}$/.test(firstName)) {
            alert("Boss, put in a real name!");
            return;
        }
        if(!/^[a-zA-Z]{3,100}$/.test(lastName)){
            alert("Boss, put in a real last name!");
            return;
        }
        if(age < 18){
            alert("Boss, you must be at least 18 years old!");
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Boss, put in a real email!");
            return;
        }

        localStorage.setItem("clw", JSON.stringify({
            firstName,
            lastName,
            age,
            email
        }));

        setFirstName("");
        setLastName("");
        setAge(0);
        setEmail("");
    }

    return (
        <form action="" onSubmit={handleValidation}>
            <input 
                className="border-white border my-2 p-2 rounded-lg block w-full"
                type="text" 
                value={firstName} 
                name="firstname" 
                placeholder="First Name"
                required
                onChange={e => setFirstName(e.target.value)}
            />
            <input 
                className="border-white border my-2 p-2 rounded-lg block w-full"
                type="text" 
                value={lastName} 
                name="lastname" 
                placeholder="Last Name"
                required
                onChange={e => setLastName(e.target.value)}
            />
            <input 
                className="border-white border my-2 p-2 rounded-lg block w-full"
                type="number" 
                value={age} 
                name="age" 
                placeholder="Age"
                required
                onChange={e => setAge(Number(e.target.value))}
            />
            <input 
                className="border-white border my-2 p-2 rounded-lg block w-full"
                type="text" 
                value={email} 
                name="email" 
                placeholder="Email"
                required
                onChange={e => setEmail(e.target.value)}
            />

            <button type="submit" className="px-6 py-2 text-2xl border-2 border-black bg-white text-black hover:bg-gray-600 hover:text-white hover:cursor-pointer transition-all duration-300 active:scale-95 font-semibold rounded-2xl mt-4">Submit</button>
            <p>{clw.firstName}</p>
        </form>
    )   
}


export default Clw;