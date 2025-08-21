import React, { use } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/Product'
function Info2() {
  const {id} = useParams()

  const findPro = products.find((x)=> x.id == id)
  return (
    <div className='in'>
    
      Info{id}
          <p>{findPro.id}</p>
      <p>{findPro.title}</p>
    <img src={findPro.image} alt="" width="250px" />
    <h2>{findPro.dis}</h2>
    <h3>{findPro.sale}</h3>

    </div>
  )
}

export default Info2
