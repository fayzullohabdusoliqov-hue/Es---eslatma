import { useEffect, useState } from 'react'
import "./Weather.css"

function getWeatherInfo(code, isDay = 1) {
  if (code === 0) return { icon: isDay ? "☀️" : "🌙", title: "Ochiq havo" }
  if (code === 1) return { icon: isDay ? "🌤️" : "🌙", title: "Asosan ochiq" }
  if (code === 2) return { icon: "⛅", title: "Qisman bulutli" }
  if (code === 3) return { icon: "☁️", title: "Bulutli" }
  if ([45, 48].includes(code)) return { icon: "🌫️", title: "Tuman" }
  if ([51, 53, 55, 56, 57].includes(code)) return { icon: "🌦️", title: "Mayda yomg'ir" }
  if ([61, 63, 65, 66, 67].includes(code)) return { icon: "🌧️", title: "Yomg'ir" }
  if ([71, 73, 75, 77].includes(code)) return { icon: "❄️", title: "Qor" }
  if ([80, 81, 82].includes(code)) return { icon: "🌧️", title: "Jala" }
  if ([85, 86].includes(code)) return { icon: "🌨️", title: "Qor yog'ishi" }
  if ([95, 96, 99].includes(code)) return { icon: "⛈️", title: "Momaqaldiroq" }

  return { icon: "🌤️", title: "Noma'lum" }
}

const DAYS = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"]
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"]

// Sana va vaqtni brauzer tiliga bog'liq bo'lmagan holda o'zbekcha chiqaradi
function formatDay(date) {
  return DAYS[new Date(date).getDay()]
}
function formatDate(date) {
  const d = new Date(date)
  return `${d.getDate()}-${MONTHS[d.getMonth()]}`
}
function formatHour(date) {
  return `${String(new Date(date).getHours()).padStart(2, "0")}:00`
}

function Weather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [hourly, setHourly] = useState([])
  const [moment, setMoment] = useState({})
  const [week, setWeek] = useState([])
  const time = new Date()

  async function getWeather() {
    try{
      setLoading(true)
      const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.31&longitude=69.24&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,snowfall,weather_code,wind_speed_10m&hourly=precipitation_probability,rain_probability,snowfall_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,rain_sum,snowfall_sum&timezone=Asia%2FTashkent&forecast_days=7")
      const data = await res.json()
      setWeather(data)

      comunicateTimeRain(data?.hourly?.time, data?.hourly?.precipitation_probability)
      comunicateWeek(data?.daily?.time, data?.daily?.weather_code, data?.daily?.temperature_2m_max, data?.daily?.temperature_2m_min, data?.daily?.precipitation_probability_max, data?.daily?.rain_sum, data?.daily?.snowfall_sum)
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  function comunicateTimeRain(times, rains){
    let hours = []
    for(let i = 0; i < times.length; i++){
      hours = [...hours, {time: times[i], rain: rains[i]}]
    }
    setHourly(hours)

    hours.forEach((el) => {
      const hour = new Date(el.time)

      if(
        hour.getHours() == time.getHours() &&
        hour.getMonth() == time.getMonth() &&
        hour.getFullYear() == time.getFullYear() &&
        hour.getDate() == time.getDate()){
        setMoment(el)
      }
    })
  }
  function comunicateWeek(time, weather_code, temperature_2m_max, temperature_2m_min, precipitation_probability_max, rain_sum, snowfall_sum){
    let weekWeather = []
    time.forEach((hour, index) => {
      weekWeather = [
        ...weekWeather,
        {
          date: hour,
          weather_code: weather_code[index],
          temperature_2m_max: temperature_2m_max[index],
          temperature_2m_min: temperature_2m_min[index],
          precipitation_probability_max: precipitation_probability_max[index],
          rain_sum: rain_sum[index],
          snowfall_sum: snowfall_sum[index]
        }
      ]
    })
    setWeek(weekWeather)
  }
  useEffect(() => {
    getWeather()
  },[])

  if(loading){
    return <main className='site__main loading__main'>
      <section className="loading">
        <div className="loading__content"></div>
        <h2 className="loading_title">Yuklanvoti...</h2>
      </section>
    </main>
  }
  if (!weather) {
    return (
      <main className="site__main">
        <div className="weather__error">
          <span>⚠️</span>
          <h2>Ob-havo ma'lumotlarini yuklab bo'lmadi</h2>
          <button onClick={getWeather}>Qayta yuklash</button>
        </div>
      </main>
    )
  }

  const current = weather.current
  const currentInfo = getWeatherInfo(current.weather_code, current.is_day)
  const nextHours = hourly.filter(el => new Date(el.time) >= new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours())).slice(0, 24)
  const today = `${formatDate(time)}, ${formatDay(time).toLowerCase()}`
  const todayWeather = week[0]

  return (<main className="site__main weather__main">
      <section className="weather__header">
        <div className='weather__info'>
          <span className="weather__subtitle">OB-HAVO MA'LUMOTLARI</span>
          <h1 className='weather_title'>Ob-havo</h1>
          <p className='weather_text'>Toshkent, O'zbekiston</p>
        </div>
        <div className="weather__date">
          <span className='weather_date-icon'>📅</span>
          <div>
            <strong className='weather_date'>{today}</strong>
            <small className='weather__small'>Bugungi ob-havo</small>
          </div>
        </div>
      </section>
      <section className="weather__hero">
        <div className="weather__hero-left">
          <span className="weather__label">HOZIRGI OB-HAVO</span>
          <strong className="weather__temperature">{Math.round(current.temperature_2m)}°</strong>
          <h2 className='weather__condition'>{currentInfo.title}</h2>
          <p className='weather__feels'>His qilinishi: {Math.round(current.apparent_temperature)}°C</p>
        </div>

        <div className="weather__hero-icon">
          {currentInfo.icon}
        </div>

        <div className="weather__hero-stats">
          <div className="weather__rain">
            <span>🌧️</span>
            <div>
              <strong>{moment.rain ?? 0}%</strong>
              <small>Yog'ingarchilik ehtimoli</small>
            </div>
          </div>
          {
            todayWeather && <div className="weather__rain">
              <span>🌡️</span>
              <div>
                <strong>{Math.round(todayWeather.temperature_2m_max)}° / {Math.round(todayWeather.temperature_2m_min)}°</strong>
                <small>Bugun eng yuqori / past</small>
              </div>
            </div>
          }
        </div>
      </section>
      <section className="weather__details">
        <div className="weather__section-title">
          <h2>Ob-havo ko'rsatkichlari</h2>
          <p>Hozirgi vaqtdagi ma'lumotlar</p>
        </div>
        <div className="weather__details-grid">
          <div className="weather__detail-card">
            <div className="detail__icon">💧</div>
            <span>Namlik</span>
            <strong>{current.relative_humidity_2m}%</strong>
            <small>Havodagi namlik</small>
          </div>
          <div className="weather__detail-card">
            <div className="detail__icon">🌬️</div>
            <span>Shamol tezligi</span>
            <strong>{current.wind_speed_10m} <small>km/h</small></strong>
            <small>Shamol harakati</small>
          </div>
          <div className="weather__detail-card">
            <div className="detail__icon">🌡️</div>
            <span>His qilinadigan</span>
            <strong>{Math.round(current.apparent_temperature)}°C</strong>
            <small>Sezilayotgan harorat</small>
          </div>
          <div className="weather__detail-card">
            <div className="detail__icon">🌧️</div>
            <span>Yog'ingarchilik</span>
            <strong>{current.precipitation} <small>mm</small></strong>
            <small>Hozirgi yog'ingarchilik</small>
          </div>
        </div>
      </section>
      <section className="weather__hourly">
        <div className="weather__section-title">
          <h2>Soatlik prognoz</h2>
          <p>Keyingi 24 soat uchun yog'ingarchilik ehtimoli</p>
        </div>
        <div className="hourly__container">
          {nextHours.map((el, index) => (
            <div className={`hourly__card ${index === 0 ? "hourly__active" : ""}`} key={el.time}>

              <span className="hourly__time">
                {index === 0 ? "Hozir" : formatHour(el.time)}
              </span>

              <div className="hourly__progress">
                <div style={{ height: `${el.rain}%` }}></div>
              </div>

              <strong>{el.rain}%</strong>

            </div>
          ))}
        </div>
      </section>
      <section className="weather__week">
        <div className="weather__section-title">
          <h2>7 kunlik prognoz</h2>
          <p>Haftalik ob-havo ma'lumotlari</p>
        </div>
        <div className="week__container">
          {week.map((el, index) => {
            const info = getWeatherInfo(el.weather_code)
            const day = `${el.date}T00:00`

            return (
              <div className="week__card" key={el.date}>

                <div className="week__day">
                  <strong>
                    {index === 0 ? "Bugun" : formatDay(day)}
                  </strong>

                  <small>
                    {formatDate(day)}
                  </small>
                </div>

                <div className="week__weather">
                  <span>{info.icon}</span>
                  <small>{info.title}</small>
                </div>

                <div className="week__temperature">
                  <strong>{Math.round(el.temperature_2m_max)}°</strong>
                  <span>{Math.round(el.temperature_2m_min)}°</span>
                </div>

                <div className="week__rain">
                  <span>💧</span>
                  <strong>{el.precipitation_probability_max ?? 0}%</strong>
                </div>

                <div className="week__extra">
                  <span>🌧️ {el.rain_sum} mm</span>
                  <span>❄️ {el.snowfall_sum} mm</span>
                </div>

              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default Weather
