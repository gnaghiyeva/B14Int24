import React from 'react'
import productCSS from '../styles/components/product.module.css'

const Product = () => {
  return (
    <div className={productCSS.card_container}>
      <h1>Iphone 13</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem magni quas ex numquam, maxime minus quam molestias corporis quod, ea minima accusamus.</p>
      <span>More info</span>
    </div>
  )
}

export default Product
