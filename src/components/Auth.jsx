import { useState } from "react"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { auth } from "../../src/firebase"
import { useAuth } from "../contexts/useAuth";

export default function Auth () {
    const { user } = useAuth();
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")

    const handleSignUp = async () => {
        try {
           await createUserWithEmailAndPassword(auth, email, pass) 
        } catch (error) {
            console.log(error)
        }
    }
    
    const handleSignIn = async () => {
        try {
           await signInWithEmailAndPassword(auth, email, pass) 
        } catch (error) {
            console.log(error)
        }
    }

    const handleSignOut = async () => {
        try {
            await signOut(auth)
        } catch (error) {
            console.log(error)
        }
    }

    console.log(user)
    return (
        <>
            <input type="email" onChange={(e) => {setEmail(e.target.value)}}/>
            <input type="password" onChange={(e)=>{setPass(e.target.value)}}/>

            
            {
                user ? <button onClick={handleSignOut} type="submit">Sign Out</button> : 
                (
                    <>
                    <button onClick={handleSignUp} type="submit">Sign Up</button> 
                    <button onClick={handleSignIn} type="submit">Sign In</button>
                    </>
                )
            }
        </>
    )
}