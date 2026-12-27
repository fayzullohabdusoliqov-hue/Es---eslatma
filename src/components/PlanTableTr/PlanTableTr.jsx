import React from 'react'

function PlanTableTr({element, index, getPlans}) {

  async function deletePlan(firebaseKey){
    try{
        const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/plan/${firebaseKey}.json`,{
            method: "DELETE"
        })
        getPlans()
    }catch(err){
        console.log(err.message)
    }
  }
  async function changeIsDo(firebaseKey, is_do){
    try{
        const res = await fetch(`https://es-eslatma-default-rtdb.firebaseio.com/plan/${firebaseKey}.json`, {
            method: "PATCH",
            body: JSON.stringify({
                ...element,
                is_do: !is_do
            })
        })
        const data = await res.json()

        if(data){
            getPlans()
        }
    }catch(err){
        console.log(err.message)
    }
  }

  return (<tr>
    <td>{index + 1}</td>
    <td>{element.plan}</td>
    <td>
        <button className='is_do-btn' onClick={(evt) => {
            evt.preventDefault()
            changeIsDo(element.firebaseKey, element.is_do)
        }}>{element.is_do ? "+" : "-"}</button>
        <button className='table_delete' onClick={(evt) => {
            evt.preventDefault()
            deletePlan(element.firebaseKey)
        }}>O'chirish</button>
    </td>
  </tr>)
}

export default PlanTableTr
