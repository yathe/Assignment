import React from "react";
import { NavLink } from "react-router-dom";
import {assets} from "../../assets/assets";

const SideBar = () => {
  const menuItems = [
    { name: "Add Product", path: "/admin/AddProduct", icon: assets.add_icon },
  { name: "Product List", path: "/admin/ProductList", icon: assets.product_list_icon },
  { name: "Orders", path: "/admin/Orders", icon: assets.order_icon },
  { name: "FeedBack", path: "/admin/Feedback", icon: assets.order_icon },
  { name: "Analytics", path: "/admin/Analytics", icon: assets.analytics_icon },
    
  ];

  return (
    <div className="md:w-64 max-md:hidden w-16 border-r min-h-screen text-base border-gray-300 py-2 flex flex-col">
      {menuItems.map((item) => (
        <NavLink
          to={item.path}
          key={item.name}
          className={({ isActive }) =>
            `flex items-center py-3 px-4 gap-3 ${
              isActive
                ? "border-r-4 md:border-r-[6px] bg-orange-600/10 border-orange-500/90"
                : "hover:bg-gray-100/90 border-white"
            }`
          }
        >
          <img
            src={item.icon}
            alt={`${item.name}_icon`}
            className="w-7 h-7"
          />
          <p className="md:block hidden text-center">{item.name}</p>
        </NavLink>
      ))}
    </div>
  );
};

export default SideBar;
