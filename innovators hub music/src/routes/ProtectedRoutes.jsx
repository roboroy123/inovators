import React, { useContext } from 'react'
import { AuthContextAPI } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = (props) => {
    let {authuser}=useContext(AuthContextAPI)

    if(authuser){
        return props.children
    }else{
        return <Navigate to="/auth/login"/>
    }
}
export default ProtectedRoutes

   
       
