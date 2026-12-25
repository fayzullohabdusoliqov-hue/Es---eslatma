import React from 'react'
import "./Header.css"
import logo from "../../../public/icon/logo.png"
import sidebar from "../../../public/icon/sidebar.svg"

function Header({isOpenSidebar, setIsOpenSidebar}) {
  return (<header className='site__header'>
    <div className="header__wrapper">
      <div className="header__content">
        <img width={20} src={logo} alt="" className="header_logo" />
        <div className="header__info">
          <h2 className="header_title">Eslatma</h2>
          <p className="header_text">havolalar:</p>
        </div>
      </div>
      <button className="header_btn" onClick={() => {
        setIsOpenSidebar(!isOpenSidebar)
      }}><img width={25} src={sidebar} alt="" /></button>
    </div>
  </header>)
}

export default Header
