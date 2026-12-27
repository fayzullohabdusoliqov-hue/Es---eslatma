import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import "./DraftingDetail.css"

function DraftingDetail() {
  const [loading, setLoading] = useState(false)
  const [draftings, setDarftings] = useState({})
  const [drafting, setDrafting] = useState({})
  const params = useParams()
  const navigate = useNavigate()

  async function getDrafting(){
    try{
      setLoading(true)
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings.json`)
      const json = await res.json()
      const data = Object.entries(json).map(([key, value]) => ({firebaseKey: key, ...value}))
      const find = data.find((element) => element.name == params.name)
      setDarftings(find)
      setDrafting(find.draftings[Number(params.index)])
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
  }
  async function changeDays(days){
    try{
      setLoading(true)
      const new_data = {
        ...drafting,
        post_message_days: days
      }
      const filter = draftings?.draftings?.map((element) => element.drafting == drafting.drafting ? new_data : element)
      
      const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/draftings/${draftings.firebaseKey}.json`,{
        method: "PATCH",
        body: JSON.stringify({
          draftings: filter,
          name: params.name
        })
      })
      const data = await res.json()

      if(data){
        getDrafting()
      }
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    }
-days  }
  useEffect(() => {
    getDrafting()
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
    <section className="drafting__detail">
      <button className="detail_back" onClick={() => navigate("/layout/drafting")}>← Orqaga</button>
      <div className="detail__head">
        <h1 className="detail_title">{params.name}</h1>
        <p className="detail_text">{drafting.comment}</p>
      </div>
      <div className="detail__body">
        {
          drafting?.image && <img src={drafting.image} alt="" className="detail_img" />
        }
        {
          drafting?.drafting && <p className="detail_drafting">{drafting.drafting}</p>
        }
      </div>
      {
        drafting.date && <div className="detail__foot">
          <div className="detail__days">
            <button className={drafting.post_message_days === 1 ? "active-days" : "detail_btn-days"} onClick={(evt) => {
              evt.preventDefault()
              changeDays(1)
            }}>1 kun</button>
            <button className={drafting.post_message_days === 7 ? "active-days" : "detail_btn-days"} onClick={(evt) => {
              evt.preventDefault()
              changeDays(7)
            }}>7 kun</button>
            <button className={drafting.post_message_days === 30 ? "active-days" : "detail_btn-days"} onClick={(evt) => {
              evt.preventDefault()
              changeDays(30)
            }}>30 kun</button>
          </div>
          <strong className="detail_strong">{drafting.date}</strong>
      </div>
      }
    </section>
  </main>)
}

export default DraftingDetail
