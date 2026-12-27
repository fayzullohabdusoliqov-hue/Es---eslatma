import React from 'react'
import "./Sidebar.css"
import { NavLink } from 'react-router-dom'
import home from "../../../public/icon/home.svg"
import weather from "../../../public/icon/weather.svg"
import plan from "../../../public/icon/plan.svg"
import drafting from "../../../public/icon/drafting.svg"
import statistics from "../../../public/icon/statistics.svg"
import settings from "../../../public/icon/settings.svg"

function Sidebar({isOpenSidebar}) {
  return (<aside className={isOpenSidebar? 'site__sidebar-open' : "site__sidebar-close"}>
    <ul className="sidebar__list">
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Uy qism" to={"/layout/home"}><img width={25} src={home} alt="" className="sidebar_icon" /> <p className="sidebar_text">Uy qism</p></NavLink></li>
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Ob-havo qism" to={"/layout/weather"}><img width={25} src={weather} alt="" className="sidebar_icon" /> <p className="sidebar_text">Ob-havo qism</p></NavLink></li>
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Eslatma qism" to={"/layout/drafting"}><img width={25} src={drafting} alt="" className="sidebar_icon" /> <p className="sidebar_text">Eslatma qism</p></NavLink></li>
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Maqsad qism" to={"/layout/plan"}><img width={25} src={plan} alt="" className="sidebar_icon" /> <p className="sidebar_text">Maqsad qism</p></NavLink></li>
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Statistika qism" to={"/layout/statistics"}><img width={25} src={statistics} alt="" className="sidebar_icon" /> <p className="sidebar_text">Statistika qism</p></NavLink></li>
      <li className="sidebar_item"><NavLink className={"sidebar_link"} title="Sozlamalar qism" to={"/layout/settings"}><img width={25} src={settings} alt="" className="sidebar_icon" /> <p className="sidebar_text">Sozlamalar qism</p></NavLink></li>
    </ul>
  </aside>)
}

export default Sidebar