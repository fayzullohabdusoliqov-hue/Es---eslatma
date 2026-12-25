import "./Layout.css"
import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar/Sidebar'
import Header from '../components/Header/Header'

function Layout() {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false)

  return (<div className={isOpenSidebar? 'site__layout-open': "site__layout-close"}>
    <Sidebar isOpenSidebar={isOpenSidebar}/>
    <Header isOpenSidebar={isOpenSidebar} setIsOpenSidebar={setIsOpenSidebar}/>
    <Outlet/>
  </div>)
}

export default Layout