import React from 'react'
import './PlanDashboardBox.css'

function PlanDashboardBox({name, time}) {
  return (<div className='hero__box'>
    <h3 className="hero_subtitle">{name}:</h3>
    <strong className="hero_strong">{time}</strong>
  </div>)
}

export default PlanDashboardBox