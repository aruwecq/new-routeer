import React from 'react'
import { users } from '../data'
import { Link } from 'react-router-dom'
function About() {

  return (
    <div>
      {
        users.map((item) => (
          <Link to={`/info/${item.id}`} key={item.id}>
            <h2>{item.title}</h2>
            <img src={item.image} width="200px" alt="" />
            <p>{item.price}</p>
          </Link>
        ))
      }
    </div>
  )
}

export default About
