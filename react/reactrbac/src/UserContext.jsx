import { createContext,useState } from "react"
const UserContext = createContext()

export const UserContextProvider = ({children})=>{
  const [currentUser,setCurrentUser] = useState('')
  const [canApply,setCanApply] =  useState(false)
  const [viewScheme,setViewScheme] =  useState(false)
  const [currentScheme,setCurrentScheme] =  useState(null)


  const schemes = [
    {id:1,name:'Jan Kalyan Bima Yojana',description:'A scheme aimed at providing life insurance cover for the people',eligibility:'Income should be less than 5lakh'},
    {id:2,name:'Jan Kalyan Awas Yojana',description:'A scheme aimed at providing house for the people',eligibility:'Income should be less than 5 lakh'},
    {id:3,name:'Jan Kalyan Kaushal Yojana',description:'A scheme aimed at providing skill training for the youth',eligibility:'Age between 18 to 30 years and income should be 0' },
    {id:4,name:'Jan Kalyan Arogya Yojana',description:'A scheme aimed at providing health cover for the people',eligibility:'Should not be enrolled in other heath schemes'},
    {id:5,name:'Jan Kalyan Ujjwala Yojana',description:'A scheme aimed at providing cylinder at subsidied price for the people',eligibility:'Income should be  less than 5 lakh'}
    
  ]
  
    
    return(
        <UserContext.Provider value={{currentUser,setCurrentUser,canApply,setCanApply,schemes,viewScheme,setViewScheme,currentScheme,setCurrentScheme}}>
         {children}
        </UserContext.Provider>
    )
}

export default UserContext