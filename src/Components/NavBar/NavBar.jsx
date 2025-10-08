import React from 'react';
import Installation from './../../Pages/Installation/Installation';
import githubLogo from '../../assets/githubicon.png'
import logo from '../../assets/logo.png'
import { Link, NavLink } from 'react-router';

const NavBar = () => {

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                    >
                        <li>
                            <NavLink to="/home" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/apps" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                                Apps
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/installation" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                                Installation
                            </NavLink>
                        </li>
                    </ul>

                </div>
                <Link to={"/home"}><div className="btn btn-ghost text-xl flex justify-center items-center gap-3"><img src={logo} className='h-12 w-12 rounded-full'></img><span>HeroApp</span></div></Link>
            </div>
            <div className="navbar-center hidden md:flex">
                <ul className="menu menu-horizontal px-1 gap-4 flex justify-center items-center list-none text-lg font-bolds">
                    <li>
                        <NavLink to="/home" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/apps" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                            Apps
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/installation" className={({ isActive }) => (isActive ? "underline text-blue-600" : "")}>
                            Installation
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div className="navbar-end">
                <a href='https://github.com/HasibulHRony' target="_blank"><button className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-xl text-white flex justify-center items-center gap-4"><img href={githubLogo} className='w-8 h-8 rounded-full'></img>Contribute</button></a>
            </div>
        </div>
    );
};

export default NavBar;