import { ArrowLeft } from "lucide-react";
import React from "react"
type MenuItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
}
const Sidebar: React.FC<{menuItems: MenuItem[]}> = ({menuItems}) => {
  return (
   <nav className="sidebar-menu text-white flex flex-col align-items space-between gap-8 p-4">
    <h1 className="text-5xl font-bold mb-6 "><span>f</span>inance</h1>
    <ul>
 {menuItems.map((item: MenuItem,index:number) => (
  <li key={index} className="isActive ? 'active' : ''">
    {item.icon}
    <a href={item.path}className="ml-3">{item.label}</a>
  </li>
 ))}
    </ul>
    <div className="flex flex-row flex-start items-center gap-2 ">
      <ArrowLeft /> <p>Minimize Menu</p>
    </div>
    
   </nav>
  )
}

export default Sidebar