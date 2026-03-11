const axios = require("axios")

const api = axios.create({
    baseUrl:"http://localhost:3000/api/auth",
    withCredentials:true
})

 export async function Register({email,username,password}){
    const response = api.post("/register",{
        email,username,password
    })
    return response.data 
 }
 export async function Login({email,username,password}){
    const response = api.post("/login",{
        email,username,password
    })
    return response.data
 }
 export async function Logout(){
    const response = api.post('/logout')
    return response.data
 }
 export async function getMe(){
    const response = api.post('/getme')
    return response.data
 }