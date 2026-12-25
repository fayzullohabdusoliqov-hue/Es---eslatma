import React from 'react'
import "./DraftingButton.css"
function DraftingButton({setFirebaseKey, firebaseKey, name, active}){
  return (
    <button className={`drafting__tab ${active ? "active" : ""}`} onClick={() => 
      setFirebaseKey(firebaseKey)
    }>
      {name}
    </button>
  )
}

export default DraftingButton