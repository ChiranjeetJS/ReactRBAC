import { useContext, useEffect, useState } from "react"
import UserContext from "../UserContext"

export default function NavComp(){
    const {canApply,setCanApply} =  useContext(UserContext)
    const {viewScheme,setViewScheme} =  useContext(UserContext)

    const {currentUser,setCurrentUser,setCurrentScheme} = useContext(UserContext)
    const [isLogOut,setLogOut] = useState(false)
   
    const apply = () => {
        if(!currentUser){
            alert('User must login first to apply for the schemes')
            setCanApply(false)
            setViewScheme(false)
            setCurrentScheme(null)
            return;
        }
        setCanApply(true)
    }
    const viewSchemeData = () =>{
           if(!currentUser){
            alert('User must login first to view the schemes')
            setCanApply(false)
            setViewScheme(true)
            return;
        }
        setCanApply(false)
        setViewScheme(true)
    }
    const logOut = () =>{
     console.log('Logout called')
     alert('User successfully logged Out!')
     setCurrentUser(null)
     setLogOut(true)
    }
    return(
        <div>
            <nav>
                <div className="nav-div">
                <li><button onClick={() => apply()}>Apply</button></li>
                <li><button onClick={() => viewSchemeData()}>View Application</button></li>
                <li><button>Review Application</button></li>
                <li><button onClick={() => logOut()}>Logout</button></li>
                </div>
            </nav>
        </div>
    )
}