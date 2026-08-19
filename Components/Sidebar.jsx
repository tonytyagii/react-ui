import React from 'react'
import { FaHome } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";
import { FaShoppingBag } from "react-icons/fa";
import { IoMdText } from "react-icons/io";
import { FaWallet } from "react-icons/fa6";
import { MdSubscriptions } from "react-icons/md";
import { FaRegUserCircle } from "react-icons/fa";
import { RiLogoutBoxLine } from "react-icons/ri";

const Sidebar = ({bgColor, color}) => {
  return (
   <>
    <div className="sidebar-content" style={{backgroundColor: `${bgColor}`, color:`${color}`}}>
        <div className="top-content">
            <div className="items"><FaHome /> Home</div>
            <div className="items"><IoIosNotifications /> Notifications</div>
            <div className="items"><FaShoppingBag /> Shop</div>
            <div className="items"><IoMdText /> Conversions</div>
            <div className="items"><FaWallet /> Wallet</div>
            <div className="items"><MdSubscriptions /> Subscription</div>
            <div className="items"><FaRegUserCircle /> My Profile</div>
        </div>

        <div className="bottom-content">
            <div className="item"><RiLogoutBoxLine /> Log Out</div>
        </div>
    </div>
   </>
  )
}

export default Sidebar