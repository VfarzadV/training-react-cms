import React from "react";
import { AiOutlineHome } from "react-icons/ai";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";
import { FiUsers } from "react-icons/fi";
import { BsBagCheck, BsCurrencyDollar } from "react-icons/bs";
import { IoBarChartSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";

import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h1 className="sidebar-title">wellcome to my cms</h1>
      <ul className="sidebar-links">
        <NavLink to="/Dashboard">
          Dashboard
          <AiOutlineHome className="icon" />
        </NavLink>
        <NavLink to="/products">
          Products
          <MdProductionQuantityLimits className="icon" />
        </NavLink>
        <NavLink to="/comments">
          Comments
          <BiCommentDetail className="icon" />
        </NavLink>
        <NavLink to="/users">
          Users
          <FiUsers className="icon" />
        </NavLink>
        <NavLink to="/Charts">
          Charts
          <IoBarChartSharp className="icon" />
        </NavLink>
        <NavLink to="/orders">
          Orders
          <BsBagCheck className="icon" />
        </NavLink>
        <NavLink to="/offs">
          Offs
          <BsCurrencyDollar className="icon" />
        </NavLink>
      </ul>
    </div>
  );
}
