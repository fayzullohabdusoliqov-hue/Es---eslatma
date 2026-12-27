import React, { useEffect, useRef, useState } from 'react'
import PlanDashboardBox from '../../components/PlanDashboardBox/PlanDashboardBox'
import "./Plan.css"
import PlanTableTr from '../../components/PlanTableTr/PlanTableTr'

function Plan(){
  const [loading, setLoading] = useState(false)
  const [prayer, setPrayer] = useState({})
  const [plans, setPlans] = useState([])
  const [isOpenModal, setIsOpenModal] = useState(false)
  const plan = useRef(null)

  async function getPrayers(){
    try{
      setLoading(true)
      const date = new Date()
      const today = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`

      const res = await fetch(`https://api.aladhan.com/v1/timings/${today}?latitude=41.311081&longitude=69.240562&method=3&shafaq=general&tune=5%2C3%2C5%2C7%2C9%2C-1%2C0%2C8%2C-6&school=1&midnightMode=0&timezonestring=Asia/Tashkent&latitudeAdjustmentMethod=1&calendarMethod=UAQ&adjustment=1&iso8601=false`)
      const data = await res.json()
      setPrayer(data.data.timings)
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function getPlans(){
    try{
      const res = await fetch("https://es-eslatma-default-rtdb.firebaseio.com/plan.json")
      const json = await res.json()
      
      if(json){
        const data = Object.entries(json).map(([key, value]) => ({firebaseKey: key, ...value}))
        setPlans(data)
      }else{
        setPlans([])
      }
    }catch(err){
      console.log(err.message)
    }
  }
  async function postPlan(){
    try{
      setLoading(true)
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/plan.json`, {
        method: "POST",
        body: JSON.stringify({
          plan: plan.current.value,
          is_do: false
        })
      })
      const data = await res.json()

      if(data){
        getPlans()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function deletePlans(){
    try{
      setLoading(true)
      const res = await fetch("https://es-eslatma-default-rtdb.firebaseio.com/plan.json",{
        method: "PUT",
        body: JSON.stringify([])
      })
      const data = await res.json()

      if(data){
        getPlans()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  useEffect(() => {
    getPrayers()
    getPlans()
  },[])

  if(loading){
    return <main className='site__main loading__main'>
      <section className="loading">
        <div className="loading__content"></div>
        <h2 className="loading_title">Yuklanvoti...</h2>
      </section>
    </main>
  }

  return (<main className='site__main'>
    <section className="hero">
      <h1 className="hero_title">Namoz vaqtlari</h1>
      <div className="hero__content">
        <PlanDashboardBox name={'Bomdod'} time={prayer.Fajr}/>
        <PlanDashboardBox name={'Quyosh chiqishi'} time={prayer.Sunrise}/>
        <PlanDashboardBox name={'Peshin'} time={prayer.Dhuhr}/>
        <PlanDashboardBox name={'Asr'} time={prayer.Asr}/>
        <PlanDashboardBox name={'Shom'} time={prayer.Maghrib}/>
        <PlanDashboardBox name={'Xufton'} time={prayer.Isha}/>
      </div>
    </section>
    <section className="plan">
      <div className="plan__head">
        <h2 className="plan_title">Rejalar</h2>
        <button className="plan_btn" onClick={(evt) => {
          evt.preventDefault()
          setIsOpenModal(true)
        }}>+ Reja qo'shish</button>
      </div>
      <table className="plan__table">
        <thead className='table__head'>
          <tr>
            <th>No'</th>
            <th>Reja</th>
            <th>Belgilang</th>
          </tr>
        </thead>
        <tbody className="table__body">
          {
            plans && 
              plans.map((element, index) => (
                <PlanTableTr 
                  element={element} 
                  index={index} 
                  key={index}
                  getPlans={getPlans}
                />
              ))
          }
        </tbody>
        <tfoot className="table__foot">
          <tr>
            <td colSpan={2}>Bugungi rejani o'chirish</td>
            <td><button className='table_delete' onClick={(evt) => {
              evt.preventDefault()
              deletePlans()
            }}>O'chirish</button></td>
          </tr>
        </tfoot>
      </table>
    </section>
    {
      isOpenModal && <section className="forms">
      <form className='plan__form' onSubmit={(evt) => {
        evt.preventDefault()
        postPlan()
        setIsOpenModal(false)
      }}>
        <div className="form__head">
          <h2 className="form_title">Reja qo'shing</h2>
          <button className="form_close" onClick={(evt) => {
            evt.preventDefault()
            setIsOpenModal(false)
          }}>&times;</button>
        </div>
        <div className="form__body">
          <label htmlFor="plan" className="form_label">Rejangizni kiriting:</label>
          <input id='plan' type="text" ref={plan} className="form_input" autoFocus/>
        </div>
        <button className="submit_btn">Jo'natish</button>
      </form>
     </section>
    }
  </main>)
}

export default Plan
