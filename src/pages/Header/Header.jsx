import { Link, NavLink } from 'react-router';
import brandLogo from '../../assets/navLogo.png'
const Header = () => {

    const navLinks = <>
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/updates">Update Profile</NavLink></li>
                    <li><NavLink to="/sell-with-us">Sell with Us</NavLink></li>
                    <li><NavLink to="/profile">User Profile</NavLink></li>
                    <li><Link to='/contact' >Contact</Link></li>

    </>
    return (
        <div className="navbar bg-base-100 shadow-sm max-w-7xl mx-auto md:px-5 text-textBrand font-medium">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLinks}
                     
                    </ul>
                </div>
                
                <img src={brandLogo} alt="" className='max-w-16 md:max-w-24 w-auto' />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end">
                <Link className="btn bg-btnLogin px-7 text-white" to="/login">Login</Link>
            </div>
        </div>
    );
};

export default Header;