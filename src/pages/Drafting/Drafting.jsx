import React, { useEffect, useState } from 'react'
import DraftingButton from '../../components/DraftingButton/DraftingButton'
import DraftingChildrens from '../../components/DraftingChildrens/DraftingChildrens'
import "./Drafting.css"

function Drafting(){
  const [draftings, setDraftings] = useState([])
  const [drafting, setDrafting] = useState({})
  const [firebaseKey, setFirebaseKey] = useState("")
  const [loading, setLoading] = useState(false)
  const [isNewDraftingPage, setIsNewDraftingPage] = useState(false)
  const [isOpenModal, setIsOpenModal] = useState(false)
  const [isTelegram, setIsTelegram] = useState(false)
  
  async function getDraftings(){
    try{
      setLoading(true)
      const res = await fetch("https://es-eslatma-default-rtdb.firebaseio.com/draftings.json")
      const json = await res.json()
      const data = Object.entries(json).map(([firebaseKey, value]) => ({firebaseKey, ...value}))
      const page_firebaseKey = localStorage.getItem('page_firebaseKey')
      localStorage.clear('page_firebaseKey')
      watchDates(data)
      setDraftings(data)
      setFirebaseKey(firebaseKey === "" ? 
                      page_firebaseKey ? page_firebaseKey : data[0].firebaseKey :
                      firebaseKey
                    )
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function postDrafting(){
    try{
      if(isNewDraftingPage){
        const image = drafting.image ? await stringifyImage(drafting.image) : ""
        const res = await fetch("https://es-eslatma-default-rtdb.firebaseio.com/draftings.json", {
          method: "POST",
          body: JSON.stringify({
            draftings: [
              {
                image: image,
                drafting: drafting.drafting,
                comment: drafting.comment,
                date: drafting.date,
                post_message_days: 1
              }
            ],
            name: drafting.name
          })
        })
        const data = await res.json()

        if(data){
          getDraftings()
        }
      }else{
        const old_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${drafting.name}.json`)
        const old_data = await old_res.json()
        const image = drafting.image ? await stringifyImage(drafting.image) : ""
        
        if(old_data?.draftings){
          const new_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${drafting.name}.json`,{
            method: "PATCH",
            body: JSON.stringify({
              draftings: [
                ...old_data?.draftings,
                {
                  image: image,
                  drafting: drafting.drafting,
                  comment: drafting.comment,
                  date: drafting.date,
                  post_message_days: 1
                }
              ],
              name: old_data?.name
            })
          })
          const new_data = await new_res.json()
  
          if(new_data){
            getDraftings()
          }
        }else{
          const new_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${drafting.name}.json`,{
            method: "PATCH",
            body: JSON.stringify({
              draftings: [
                {
                  image: image,
                  drafting: drafting.drafting,
                  comment: drafting.comment,
                  date: drafting.date,
                  post_message_days: drafting.date ? 1 : 0
                }
              ],
              name: old_data?.name
            })
          })
          const new_data = await new_res.json()
  
          if(new_data){
            getDraftings()
          }
        }
      }
    }catch(err){
      console.log(err.message)
    }
  }
  function stringifyImage(file){
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)

      reader.onload = () => {
        resolve(reader.result)
      }
      reader.onerror = () => {
        reject(reader.error)
      }
    })
  }
  function watchDates(data){
    data.forEach((child) => {
      if(child.draftings){
        child.draftings.forEach((element) => {
          const today = new Date()
          const date = new Date(element.date)

          if(
            today.getFullYear() == date.getFullYear() &&
            today.getMonth() == date.getMonth() &&
            today.getDate() == date.getDate()
          ){
            postMessageTelegram(element, child.name)
            changeDate(child, element)
          }
        })
      }
    })
  }
  async function postMessageTelegram(data, name){
    const TOKEN = "9078550653:AAEYLFkhOToWJSI_LQnuAfoNGodbTM1pQ-8"
    const CHAT_ID = "8590775462"

    try{
      if(data.image){
        const formData = new FormData()
        const blob = await fetch(data.image).then((res) => res.blob())
  
        formData.append("chat_id", CHAT_ID)
        formData.append("photo", blob)
        formData.append("caption", data.drafting)

        const res_title = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: `${name}: ${data.comment}`
          })
        })
        const res_drafting = await fetch(`https://api.telegram.org/bot${TOKEN}/sendPhoto`,{
          method: "POST",
          body: formData
        })
      }else{
        const res_title = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: `${name}: ${data.comment}
${data.drafting}`
          })
        })
      }
    }catch(err){
      console.log(err.message)
    }
  }
  async function changeDate(array, data){
    const key = array.firebaseKey
    const oldDate = new Date(data.date).getDate()
    const timeNewDate = new Date(data.date).setDate(oldDate + data.post_message_days)
    const newDate = new Date(timeNewDate)
    const date = `${newDate.getFullYear()}-${newDate.getMonth() + 1}-${newDate.getDate()}`
    
    const filter = array.draftings.map((element) => 
      element.drafting == data.drafting && 
      element.comment == data.comment && 
      element.post_message_days == data.post_message_days ? 
      {
        ...data,
        date: date
      } :
      element
    )

    try{
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${key}.json`,{
        method: "PATCH",
        body: JSON.stringify({
          draftings: filter,
          name: array.name
        })
      })
    }catch(err){
      console.log(err.message)
    }
  }
  useEffect(() => {
    getDraftings()
  },[]) 

  if(loading){
    return <main className='site__main loading__main'>
      <section className="loading">
        <div className="loading__content"></div>
        <h2 className="loading_title">Yuklanvoti...</h2>
      </section>
    </main>
  }

  return (<main className="site__main">
    <section className="drafting">
      <div className="drafting__tabs">
        <div className="drafting__buttons">
          {draftings?.map((element) => (
            <DraftingButton
              key={element.firebaseKey}
              setFirebaseKey={setFirebaseKey}
              firebaseKey={element.firebaseKey}
              name={element.name}
              active={firebaseKey === element.firebaseKey}
            />
          ))}
        </div>
        <button className="drafting__add" aria-label="Eslatma qo'shish" onClick={(evt) => {
          evt.preventDefault()
          setIsOpenModal(true)
        }}><span className="drafting__add-plus">+</span><span className="drafting__add-text">Eslatma qo'shish</span></button>
      </div>
      <div className="drafting__body">
        <DraftingChildrens firebaseKey={firebaseKey} getDraftings={getDraftings}/>
      </div>
    </section>
    {
      isOpenModal && <section className="forms">
       <form className="drafting__form" onSubmit={(evt) => {
        evt.preventDefault()
        postDrafting()
        setIsNewDraftingPage(false)
        setIsOpenModal(false)
        setIsTelegram(false)
        setDrafting({})
       }}>
        <div className="form__head">
          <h2 className="form_title">Eslatma qo'shish</h2>
          <button className="form_close" onClick={(evt) => {
            evt.preventDefault()
            setIsOpenModal(false)
          }}>&times;</button>
        </div>
        <div className="form_body">
          <div className="form__content">
            <label htmlFor="name" className="form_label">Eslatma qayerga qo'shilishini tanlang</label>
            {
             !isNewDraftingPage && <select className="form_select" onChange={(evt) => {
              setDrafting({
                ...drafting,
                name: evt.target.value
               })
              }}>
              <option defaultValue={"no"}>Bo'limni tanlang</option>
              {
                draftings?.map((element, index) => (
                  <option className='form_option' key={index} value={element.firebaseKey}>{element.name}</option>
                ))
              }
             </select>
            }
            <button className={isNewDraftingPage ? "form_btn-active" : "form_btn"} onClick={(evt) => {
              evt.preventDefault()
              setIsNewDraftingPage(!isNewDraftingPage)
            }}>Yangi yaratish</button>
          </div>
          {
            isNewDraftingPage ? 
              <div className="form__content">
                <label htmlFor="name" className="form_label">Yangi bo'limning ismni kiriting:</label>
                <input id='name' type="text" className="form_input" onChange={(evt) => {
                  setDrafting({
                    ...drafting,
                    name: evt.target.value
                  })
                }}/>
              </div>:
              <></>
          }
          <div className="form__content form__flex">
            <label htmlFor="img" className="form_label">Rasim kiriting:</label>
            <input id='img' type="file" className='form_btn' onChange={(evt) => {
              setDrafting(
                {
                  ...drafting, 
                  image: evt.target.files[0]
                }
              )
            }}/>
          </div>
          <div className="form__content">
            <label htmlFor="drafting" className="form_label">Eslatmani kiriting:</label>
            <textarea id="drafting" className="form_textarea" rows="6" onChange={(evt) => {
              setDrafting({
                ...drafting,
                drafting: evt.target.value
              })
            }}/>
          </div>
          <div className="form__content">
            <label htmlFor="comment" className="form_label">Qo'shimcha ma'lumot kiriting:</label>
            <input id='comment' type="text" className="form_input" onChange={(evt) => {
              setDrafting({
                ...drafting,
                comment: evt.target.value
              })
            }}/>
          </div>
          <div className="form__content form__flex">
            <p className="form_label">Telegram orqali elatilsinmi:</p>
            <button className={isTelegram ? "form_btn-active" : "form_btn"} onClick={(evt) => {
              evt.preventDefault()
              setIsTelegram(!isTelegram)
            }}>{isTelegram? "Eslatilsin" : "Eslatilmasin"}</button>
          </div>
          {
            isTelegram ? 
              <div className="form__content">
                <label htmlFor="date" className="form_label">Har qaysi sanadaligini kiriting:</label>
                <input id='date' type="date" className="form_input" onChange={(evt) => {
                  setDrafting({
                    ...drafting,
                    date: evt.target.value
                  })
                }}/>
              </div>:
            <></>
          }
        </div>
        <button className="form_submit">Jo'natish</button>
       </form>
      </section>
    }
  </main>)

}

export default Drafting