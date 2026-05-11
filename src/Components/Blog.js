import React from 'react'
import { Image } from 'react-bootstrap'
import ImageBlog from '../Asset/banner-deal.jpg'

const Blog = () => {
  return (
    <>
      <section>
        <Image src={ImageBlog} alt='image'/>
         <div style={styles.heading}>
      Deepan
    </div>
    <h1 style={styles.heading}>Naga</h1>
      </section>
    </>
  )
}

const styles = {
  heading: {
    textAlign: 'center',
    fontSize: "60px",
    color:"blue",
  }
}

export default Blog
