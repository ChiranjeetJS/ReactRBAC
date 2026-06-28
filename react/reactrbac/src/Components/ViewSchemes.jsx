import { useContext, useState } from "react"
import UserContext from "../UserContext"

export default function ViewSchemes(){
    const {canApply,setCanApply} = useContext(UserContext)
    const {schemes,setCurrentScheme} = useContext(UserContext)
    const [viewStatus,setViewStatus] = useState(false)
    const apply = (scheme) => {
      setCurrentScheme(scheme)
      setCanApply(true)
      setViewStatus(false)
    }
    const view = () =>{
        setCanApply(false)
        setViewStatus(true)
    }
    return(
        <div>
        <div className="view-scheme">
          {
            schemes.map((scheme) => <div className="schemes-div">
                <h5>{scheme.name}</h5>
                <p>{scheme.description}</p>
                <p>{scheme.eligibility}</p>
                <button onClick={() => apply(scheme)}>Apply</button>
                <button onClick= {() => view()}>View Status</button>
                
            </div>)
          }
        </div>
        {viewStatus && <div className="view-status">
            <h2>Application Status</h2>
            <h3> Application is currently under review/.Please check your mail for further communication!</h3>
        </div>}
        </div>

    )
}