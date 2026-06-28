import {HashRouter as Router,Routes,Route} from 'react-router-dom';
import { Link } from 'react-router-dom';
export default function NavBar(){
return(

    <div className="navbar-div">
        
        <ul>
            <li><Link className='link' to={'/'}>Home</Link></li>
            <li><Link className='link' to={'/about'}>About</Link></li>
            <li><Link className='link' to={'/more'}>MoreInfo</Link></li>
        </ul>
    </div>
)
}