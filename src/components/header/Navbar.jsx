import React, { useState } from "react";
import { NavLink } from "react-router";
import { RiMenu3Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";


import './nav.css'
const items = [
    { path: "/", label: "Home" },
    {
        path: "/shop", label: "Shop",

        children: [
            { path: "/shop/men", label: "Men" },
            { path: "/shop/women", label: "Women" },
            { path: "/shop/kids", label: "Kids" },
        ],
    },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
];

const Navitems = () => {
    return (
        <>
            {items.map((item, index) => (
                <li key={index} className="relative group">
                    <NavLink to={item.path}>{item.label}</NavLink>

                    {
                        item.children && (
                            <ul className="absolute bg-white w-[150px] shadow-lg left-0 top-full translate-y-4 duration-300 opacity-0 invisible group-hover:opacity-100  group-hover:visible group-hover:translate-y-0 group-hover:block">
                                {
                                    item.children.map((child, i) => {
                                        return (
                                            <li kay={i} className="p-2 hover:bg-amber-300 ">
                                                <NavLink to={child.path}

                                                > {child.label} </NavLink>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        )
                    }
                </li>
            ))}
        </>
    );
};


const Navbar = () => {
    const [toggle, setToggle] = useState(false);

    const toggleHandler = () => {
        setToggle(prev => !prev);
        console.log(toggle);

    }


    return (
        <div>
            <nav className="bg-green-200 shadow max-w-screen-2xl mx-auto flex items-center justify-between p-4">
                {/* LOGO */}
                <NavLink to="/">
                    <img src="/logo.png" alt="Logo" />
                </NavLink>

                {/* MENUS */}
                <ul className="lg:flex space-x-4 hidden">
                    <Navitems />
                </ul>

                <span onClick={toggleHandler} className="lg:hidden cursor-pointer z-50">
                    {toggle ? <IoClose size={24} /> : <RiMenu3Line size={24} />}
                </span>

                <div
                    className={`lg:hidden fixed top-0 left-0 h-screen w-[80%] bg-black text-white flex flex-col items-center justify-center
               duration-500 ease-in-out 
              ${toggle ? "translate-x-0" : "-translate-x-full"}`}
                >
                    <Navitems />
                </div>



                {/* CART */}
                <div className="hidden lg:block">🛒</div>
            </nav>
        </div>
    );
};

export default Navbar;
