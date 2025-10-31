import React from 'react'
import { CiHeart } from "react-icons/ci";
import { IoBagHandleSharp } from 'react-icons/io5';
import css from "../styles/Navbar.module.scss"
const Nav = () => {
    return (
        <nav className={css.navbar}>

            <div className={`${css.container_parent} container`}>
                <div className={css.logo}><img src="/nikeLogo.svg" alt="" /></div>
                <div className={css.menu}>
                    <ul>
                        <li>Men</li>
                        <li>Women</li>
                        <li>Kids</li>
                        <li>Jordan</li>
                        <li>NikeSKIMS</li>
                        <li>Sport</li>
                        <li>Sale</li>
                    </ul>
                </div>
                <div className={css.functionality_sec}>
                    <div className="input"><input type="text" placeholder='Search' /></div>
                    <div className={css.icons}>
                        <div className={`${css.wishlist} ${css.icon}`}><CiHeart size={28} /></div>
                        <div className={`${css.cart_icon} ${css.icon}`}><IoBagHandleSharp size={28} /></div>
                    </div>
                </div>
            </div>

        </nav>
    )
}

export default Nav
