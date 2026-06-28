import { useContext, useState } from "react"
import UserContext from "../UserContext"

export default function AppForm(){
    const[errorMessage,setErrorMessage] = useState(null)
    const[successMesssage,setSuccessMessage] = useState(null)
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [age, Age] = useState(0)
    const [income, setIncome] = useState(0)
    const {currentUser,currentScheme} = useContext(UserContext)
     const apply = () => {
        if(age < 0 || age > 100){
         alert('Invalid Age')
        }
    }
        
     
    return (
        <div>
            <div className="apply-form">
                <h2>Applying For</h2>
                <input type="texr" value={currentScheme?.name} disabled = "true"/>
                <input type="text" placeholder="Enter first name" value={currentUser?.firstName}></input>
                <input type="text" placeholder="Enter last name" value={currentUser?.lastName} ></input>
                <input type="text" placeholder="Enter phone number" value={currentUser?.phone}></input>
                <input type="email" placeholder="Enter email" value={currentUser?.emaill}></input>
                <input type="number" placeholder="Enter Age " onChange={(e) => setAge(e.target.value)}></input>
                <input type="number" placeholder="Enter Annual Income " onChange={(e) => setIncome(e.target.value)}></input>
                <button onClick={() => apply()}>Apply</button>
            </div>
        </div>
    )
}