import React, { use } from 'react'
import { users } from '../data'
import { useParams } from 'react-router-dom'
function Info() {
  const {id} = useParams()

  const findUser = users.find((x)=> x.id == id)
  return (
    <div>
    
      Info{id}
      <p>{findUser.title}</p>
    <img src={findUser.image} alt="" width="200px" />
    </div>
  )
}

export default Info
