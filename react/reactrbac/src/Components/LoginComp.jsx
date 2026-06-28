import { useContext, useEffect, useState } from "react"
import UserContext from "../UserContext"

export default function LoginComp() {
    const [isLogin, setLogin] = useState(false)
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPass, setConffirmPass] = useState('')
    const [userName, setUserName] = useState('')
    const [successMesssage, setSuccess] = useState(null)
    const [errorMessage, setError] = useState(null)
    const [logUname, setLogUName] = useState('')
    const [logPass, setLogPass] = useState('')
    const {currentUser,setCurrentUser} = useContext(UserContext)
    const [isClicked,setIsClicked] = useState(false)

    useEffect(() => {
        if (errorMessage || successMesssage) {
            const time = setTimeout(() => {
                setError(null)
                setSuccess(null)
            }, 3000)
        return () => clearTimeout(time)

        }

    })

    const registerUser = () => {
        if (confirmPass !== password) {
            setError('Password and Confirm Password does not match, please enter password again')
            setConffirmPass('')
            setPassword('')
            return;
        }
        const uName = firstName.substring(0, 3) + lastName.substring(0, 2) + phone.substring(0, 4);
        const user = {
            'firstName': firstName,
            'lastName': lastName,
            'emaill': email,
            'password': password,
            'userName': uName,
            'phone': phone
        }
        console.log(user)
        if (localStorage.getItem(uName) !== null) {
            setError('User already exists with userId ' + uName);
            console.log('user already exists')
            return;
        }
        localStorage.setItem(uName, JSON.stringify(user));
        setUserName(uName)
        console.log('User registered successfully!')
        setSuccess('User successfully registered with userId ' + uName)
        setError(null)
        return;

    }
    const logInUser = () => {

        const user = JSON.parse(localStorage.getItem(logUname))
        console.log(user)
        if (user === null) {
            setError('User does not exist! Please Register')
            return;
        }
        const pass = user.password
        if (pass !== logPass) {
            setError('Incorrect Password!')
            return;
        }
        if (pass === logPass) {
            setSuccess('Welcome ' + user.firstName)
            setCurrentUser(user)
            setError(null)
            return
        }

    }
    return (
        <div className="form-comp">
            {currentUser &&<h2>Welcome {currentUser.firstName}</h2>}
            {successMesssage || errorMessage &&
                <div className={`toast-dialog ${errorMessage ? 'error' : 'success'}`}>
                    {errorMessage || successMesssage}
                </div>}
           <div className="login-option">
                <button onClick={() => setLogin(!isLogin)}>Login</button>
                <button onClick={() => setLogin(!isLogin)}>Register</button>
            </div>
            {isLogin && <div className="login-comp">
                <h2 style={{ color: errorMessage ? 'red' : successMesssage ? 'green' : 'white' }}>{errorMessage != null ? errorMessage : successMesssage !== null ? successMesssage : null}</h2>
                <input type="text" placeholder="Enter username" onChange={(e) => setLogUName(e.target.value)} value={logUname}></input>
                <input type="password" placeholder="Enter password" onChange={(e) => setLogPass(e.target.value)} value={logPass}></input>
                <button onClick={() => logInUser()}>Login</button>
            </div>}
            {!isLogin && <div className="register-comp">
                <h2 style={{ color: errorMessage ? 'red' : successMesssage ? 'green' : 'white' }}>{errorMessage != null ? errorMessage : successMesssage !== null ? successMesssage : null}</h2>
                <input type="text" placeholder="Enter first name" onChange={(e) => setFirstName(e.target.value)} value={firstName}></input>
                <input type="text" placeholder="Enter last name" onChange={(e) => setLastName(e.target.value)} value={lastName} ></input>
                <input type="text" placeholder="Enter phone number" onChange={(e) => setPhone(e.target.value)} value={phone}></input>
                <input type="email" placeholder="Enter email" onChange={(e) => setEmail(e.target.value)} value={email}></input>
                <input type="password" placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} value={password}></input>
                <input type="password" placeholder="Enter password again" onChange={(e) => setConffirmPass(e.target.value)} value={confirmPass}></input>
                <button onClick={() => registerUser()}>Register</button>
            </div>}
        </div>
    )
}