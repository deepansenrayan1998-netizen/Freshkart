import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <section className='footer my-5'>
      <div className='container'>
        <div className='row'>
          <div className='col-12 col-sm-7 col-md-6 col-lg-3'>
            <h6 className='footheading px-5 py-4'>Catagories</h6>
            <ul className='links px-5'>
              <li className='mb-2'><Link className='footlinks'>Vegtables & Fruits</Link></li>
              <li className='mb-2'><Link className='footlinks'>Break Fast & Instant Foods</Link></li>
              <li className='mb-2'><Link className='footlinks'>Bakery & Bisuits</Link></li>
              <li className='mb-2'><Link className='footlinks'>Atta, Rice & Dal</Link></li>
              <li className='mb-2'><Link className='footlinks'>Sauces & Spreads</Link></li>
              <li className='mb-2'><Link className='footlinks'>Gourmet & Organic</Link></li>
              <li className='mb-2'><Link className='footlinks'>Baby Care</Link></li>
              <li className='mb-2'><Link className='footlinks'>Personal Care</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Footer