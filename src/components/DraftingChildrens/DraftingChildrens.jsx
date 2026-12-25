import React, { useEffect, useState } from 'react'
import "./DraftingChildrens.css"
import { useNavigate } from 'react-router-dom'

function DraftingChildrens({firebaseKey}) {
  const [draftings, setDraftings] = useState({})
  const [loading, setLoading] = useState(false)
  const [isOpenModal, setIsOpenModal] = useState(false)
  const [draftingsName, setDraftingsName] = useState("")
  const [newDrafting, setNewDrafting] = useState({})
  const [patchObject, setPatchObject] = useState({})
  const [isTelegram, setIsTelegram] = useState(false)
  const [isOpenPatchModal, setIsOpenPatchModal] = useState(false)
  const navigate = useNavigate("")

  async function getDrafting(){
    try{
      setLoading(true)
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`)
      const data = await res.json()
      setDraftings(data)
      setDraftingsName(data?.name)
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function deleteDraftings(){
    try{
      setLoading(true)
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`,{
        method: "DELETE"
      })
      const data = await res.json()
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function patchDraftings(){
    try{
      setLoading(true)
      const old_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`)
      const old_data = await old_res.json()

      const new_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`,{
        method: "PATCH",
        body: JSON.stringify({
          draftings: old_data?.draftings,
          name: draftingsName
        })
      })
      const new_data = await new_res.json()

      if(new_data){
        window.location.reload()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function deleteDrafting(deleteObject){
    try{
      setLoading(true)
      const old_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`)
      const old_data = await old_res.json()
      const filter = old_data?.draftings?.filter((element) => 
        element.draftings != deleteObject.draftings ||
        element.comment != deleteObject.comment
      )

      const new_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`,{
        method: "PATCH",
        body: JSON.stringify({
          draftings: filter,
          name: old_data?.name
        })
      })
      const new_data = await new_res.json()

      if(new_data){
        window.location.reload()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function patchDrafting(){
    try{
      setLoading(true)
      const old_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`)
      const old_data = await old_res.json()
      const filter = old_data?.draftings?.map((element) => 
        element.drafting === patchObject.drafting || element.comment === patchObject.comment? 
          newDrafting : element
      )

      const new_res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${firebaseKey}.json`, {
        method: "PATCH",
        body: JSON.stringify({
          draftings: filter,
          name: old_data?.name
        })
      })
      const new_data = await new_res.json()

      if(new_data){
        window.location.reload()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  useEffect(() => {
    getDrafting()
  },[firebaseKey]) 

  if(loading){
    return <main className='loading__main'>
      <section className="loading">
        <div className="loading__content"></div>
        <h2 className="loading_title">Yuklanvoti...</h2>
      </section>
    </main>
  }
  
  return (<>
    <div className="drafting__detail">
      {draftings?.draftings?.map((element, index) => (
      <div className="drafting__item" key={index}>
        <div className="detail__content">
          <span className="detail_index">{index + 1}</span>
          {
            element.date && <strong className="detail_strong">{element.date}</strong>
          }
          <h3 className="detail_subtitle">{element.comment}</h3>
        </div>
        <div className="detail__btns">
          <button className="detail_btn" onClick={(evt) => {
            evt.preventDefault()
            navigate(`/layout/drafting/${draftingsName}/${index}`)
          }}>To'liq</button>
          <button className="detail_btn" onClick={(evt) => {
            evt.preventDefault()
            setIsOpenModal(true)
            setPatchObject(element)
            setNewDrafting(element)
            setIsOpenPatchModal(true)
          }}>O'zgartirish</button>
          <button className="detail_btn" onClick={(evt) => {
            evt.preventDefault()
            deleteDrafting(element)
          }}>O'chirish</button>
        </div>
      </div>
      ))}
      {
        firebaseKey != "" ? 
          <div className="detail__btn">
            <button className="drafting_patch-page" onClick={(evt) => {
              evt.preventDefault()
              setIsOpenModal(true)
            }}>{draftings?.name} o'zgartirish</button>
            <button className="drafting_delete-page" onClick={(evt) => {
              evt.preventDefault()
              deleteDraftings()
            }}>{draftings?.name} o'chirish</button>
          </div>
        : <></>
      }
    </div>
    {
      isOpenModal && <div className="forms">
        {
         isOpenPatchModal ? 
         <form className="drafting__form" onSubmit={(evt) => {
          evt.preventDefault()
          patchDrafting()
          setIsOpenModal(false)
          setIsTelegram(false)
          setNewDrafting({})
         }}>
         <div className="form__head">
          <h2 className="form_title">Eslatma o'zgartirish</h2>
          <button className="form_close" onClick={(evt) => {
            evt.preventDefault()
            setIsOpenModal(false)
            setPatchObject({})
            setIsOpenPatchModal(false)
          }}>&times;</button>
         </div>
         <div className="form_body">
           <div className="form__content">
            <label htmlFor="drafting" className="form_label">Eslatmani kiriting:</label>
            <textarea id="drafting" className="form_textarea" rows="6" onChange={(evt) => {
              setNewDrafting({
                ...newDrafting,
                drafting: evt.target.value
              })
            }} defaultValue={patchObject.drafting}/>
           </div>
           <div className="form__content">
            <label htmlFor="comment" className="form_label">Qo'shimcha ma'lumot kiriting:</label>
            <input id='comment' type="text" className="form_input" onChange={(evt) => {
              setNewDrafting({
                ...newDrafting,
                comment: evt.target.value
              })
            }} defaultValue={patchObject.comment}/>
           </div>
           <div className="form__content form__flex">
            <p className="form_label">Telegram orqali elatilsinmi:</p>
            <button className={isTelegram ? "form_btn-active" : "form_btn"} onClick={(evt) => {
              evt.preventDefault()
              setIsTelegram(!isTelegram)
            }}>{isTelegram? "Eslatilsin" : "Eslatilmasin"}</button>
           </div>
           {
            patchObject.date || isTelegram ? 
              <div className="form__content">
                <label htmlFor="date" className="form_label">Har qaysi sanadaligini kiriting:</label>
                <input id='date' type="date" className="form_input" onChange={(evt) => {
                  setNewDrafting({
                    ...newDrafting,
                    date: evt.target.value
                  })
                }} defaultValue={patchObject.date}/>
              </div>:
            <></>
           }
          </div>
          <button className="form_submit">Jo'natish</button>
         </form> 
         : 
         <form className="drafting__form" onSubmit={(evt) => {
          evt.preventDefault()
          patchDraftings()
          setIsOpenModal(false)
          setDraftingsName("")
         }}>
          <div className="form__head">
            <h2 className="form_title">Eslatmalar nomini o'zgartirish:</h2>
            <button className="form_close" onClick={(evt) => {
              evt.preventDefault()
              setIsOpenModal(false)
            }}>&times;</button>
          </div>
          <div className="form__body">
            <input type="text" className="form_input" onChange={(evt) => {
              setDraftingsName(evt.target.value)
            }} defaultValue={draftingsName}/>
          </div>
          <button className="form_submit">Jo'natish</button>
         </form>
        }
      </div>
    }
  </>)
}

export default DraftingChildrens