import React, { useEffect, useState } from 'react'

function Plan(){
  const [loading, setLoading] = useState(false)
  const [prayer, setPrayer] = useState({})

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
  useEffect(() => {
    getPrayers()
  },[])

  

  return (<main className='site__main'>
    <section className="plans"></section>
    <section className="history"></section>
  </main>)
}

export default Plan
