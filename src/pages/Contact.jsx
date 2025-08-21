import React from 'react'
import { products } from '../data/Product'
import { Link } from 'react-router-dom'
function Contact() {

  return (
    <div className='produc'>
      {
        products.map((item) => (
          <Link className='link' to={`/info2/${item.id}`} key={item.id}>
            <h2>{item.title}</h2>
            <img src={item.image} width="250px" alt="" />
            <p>{item.price}</p>
          </Link>
        ))
      }
    </div>
  )
}

export default Contact
