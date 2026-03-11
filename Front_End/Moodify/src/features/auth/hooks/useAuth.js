import{Link,Register,getMe,Logout} from "../services/auth.api"
import { useContext } from "react"
import { Authcontext } from "../../authContext"
import { useEffect} from "react"

export const useAuth=()=>{
    const context = useContext(Authcontext)
    const{user,setuser,loading,setloading} = context
    async function handleRegister({username,email,password}){
        setloading(true) //how are we really using setuser here??
        const data = await Register({username,email,password})
        setuser(data.newUser)
        setloading(false)

    }
    async function handleLogin({username,email,password}){
        setloading(true)
        const data = await Login({username,email,password})
        setuser(data.isUserValid)
        setloading(false)
    }
    async function handleLogout(){
        setloading(true)
        const data = await Logout()
        setuser(null)
        setloading(false)
    }
    async function handlegetMe(){
        setloading(true)
        const data = await handlegetMe()
        setuser(data.user)
        setloading(false)
    }
    return({
        user , loading , handleLogin , handleLogout , handleRegister , handlegetMe
    })
 }