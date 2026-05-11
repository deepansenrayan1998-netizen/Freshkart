import { Carousel } from 'react-bootstrap';
import Slider from 'react-slick'
import sliderImg1 from '../Asset/slide-1.jpg';
import sliderImg2 from '../Asset/slide-2.jpg';
import sliderImage1 from '../Asset/category/item1.png';
import sliderImage2 from '../Asset/category/item2.png';
import sliderImage3 from '../Asset/category/item3.png';
import sliderImage4 from '../Asset/category/item4.jpg';
import sliderImage5 from '../Asset/category/item5.jpg';
import sliderImage6 from '../Asset/category/item6.jpg';
import sliderImage7 from '../Asset/category/item7.jpg';
import sliderImage8 from '../Asset/category/item8.jpg';
import sliderImage9 from '../Asset/category/item9.jpg';
import sliderImage10 from '../Asset/category/item10.jpg';
import sliderImage11 from '../Asset/category/item11.jpg';
import sliderImage12 from '../Asset/category/item12.jpg';
import sliderImage13 from '../Asset/category/item13.jpg';
import sliderImage14 from '../Asset/category/item14.jpg';
import sliderImage15 from '../Asset/category/item15.jpg';
import sliderImage16 from '../Asset/category/item16.png';
import sliderImage17 from '../Asset/category/item17.png';
import sliderImage18 from '../Asset/category/item18.png';
import sliderImage19 from '../Asset/category/item19.png';
import sliderImage20 from '../Asset/category/item20.png';
import sliderImage21 from '../Asset/category/item21.png';
import sliderImage22 from '../Asset/category/item22.png';
import sliderImage23 from '../Asset/category/item23.png';
import sliderImage24 from '../Asset/category/item24.png';
import LandingImage from '../Asset/GroceryBanner/grocery-banner.png'
import LandingImage1 from '../Asset/GroceryBanner/grocery-banner-2.jpg'

// Popular Product Images
import popularProductImage1 from '../Asset/Products/product-img-1.jpg'
import popularProductImage2 from '../Asset/Products/product-img-2.jpg'
import popularProductImage3 from '../Asset/Products/product-img-3.jpg'
import popularProductImage4 from '../Asset/Products/product-img-4.jpg'
import popularProductImage5 from '../Asset/Products/product-img-5.jpg'
import popularProductImage6 from '../Asset/Products/product-img-6.jpg'
import popularProductImage7 from '../Asset/Products/product-img-7.jpg'
import popularProductImage8 from '../Asset/Products/product-img-8.jpg'

// Feature Image

import feaImage1 from '../Asset/banner-deal.jpg'
import feaImage2 from '../Asset/Products/product-img-11.jpg'
import feaImage3 from '../Asset/Products/product-img-12.jpg'
import feaImage4 from '../Asset/Products/product-img-13.jpg'
import { useContext } from 'react';
import { cartContext } from './CartContext';

// Feature Icons
import feaIcons1 from "../Asset/featuresImage/clock.svg"
import feaIcons2 from "../Asset/featuresImage/gift.svg"
import feaIcons3 from "../Asset/featuresImage/package.svg"
import feaIcons4 from "../Asset/featuresImage/refresh-cw.svg"

const bannerProduct  =[
  {id:1, image:sliderImage1, name:"Atta",},
  {id:2, image:sliderImage2, name:"Pampers",},
  {id:3, image:sliderImage3, name:"Oreo",},
  {id:4, image:sliderImage4, name:"Atta",},
  {id:5, image:sliderImage5, name:"Diaper",},
  {id:6, image:sliderImage6, name:"Buiscuits",},
  {id:7, image:sliderImage7, name:"Meats",},
  {id:8, image:sliderImage8, name:"Wasing Items",},
  {id:9, image:sliderImage9, name:"Cool Drinks",},
  {id:10, image:sliderImage10, name:"Snacks",},
  {id:11, image:sliderImage11, name:"Fruits",},
  {id:12, image:sliderImage12, name:"Kellogs",},
  {id:13, image:sliderImage13, name:"Pedigree",},
  {id:14, image:sliderImage14, name:"lays",},
  {id:15, image:sliderImage15, name:"Bourn Vita",},
  {id:16, image:sliderImage16, name:"Fish Meat",},
  {id:17, image:sliderImage17, name:"Surfexcel",},
  {id:18, image:sliderImage18, name:"Sodas",},
  {id:19, image:sliderImage19, name:"Snacks",},
  {id:20, image:sliderImage20, name:"Fruits",},
  {id:21, image:sliderImage21, name:"Kellogs",},
  {id:22, image:sliderImage22, name:"Pedigree",},
  {id:23, image:sliderImage23, name:"Lays",},
  {id:24, image:sliderImage24, name:"Bourn Vita",},
]
const popularProducts =[
  {id:1, images:popularProductImage1, name:'Snacks', price:20},
  {id:2, images:popularProductImage2, name:'Biscuits', price:25},
  {id:3, images:popularProductImage3, name:'5 Star', price:10},
  {id:4, images:popularProductImage4, name:'Lays', price:50},
  {id:5, images:popularProductImage5, name:'PopCorn', price:20},
  {id:6, images:popularProductImage6, name:'Yocurd', price:40},
  {id:7, images:popularProductImage7, name:'Cheese', price:75},
  {id:8, images:popularProductImage8, name:'Corn Flakes', price:145},
]

const Home = () => {
  const settings = {
    slidesToShow: 6,
    infinite: true,
    speed: 500,

    responsive: [
          {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
          {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ]
  }

  const {addToCart} = useContext(cartContext)

  return (
    <>
      <section className='header'>
          <div className='container'>
            <div className='row'>
              <Carousel className='carosels my-3 mx-auto'>
                <Carousel.Item>
                  <img src={sliderImg1} alt='Header-Slider-img' className='d-flex w-100' />
                  <Carousel.Caption className='col-lg-6 carousel-caption text-start'>
                  <h3 className='carousel-heading px-5 py-2'>Free Shipping on <br/> orders over ₹1000</h3>
                  <p className='carousel-subtitle px-5 py-2'>Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam.</p>
                  <button className='btn btn-success mx-5 my-2'>Shop Now!</button>
                  </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={sliderImg2} alt='Header-Slider-img' className='d-flex w-100' />
                  <Carousel.Caption className='col-lg-6 carousel-caption text-start'>
                  <h3 className='carousel-heading px-5 py-2'>Super Market for <br/>  Fresh Groceries</h3>
                  <p className='carousel-subtitle px-5 py-2'>Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam.</p>
                  <button className='btn btn-success mx-5 my-2'>Shop Now!</button>
                  </Carousel.Caption>
                </Carousel.Item>
              </Carousel>
            </div>
          </div>
      </section>
      
      <section className='banner py-5'>
        <div className='container'>
          <div className='row'>
            <h2>Featured Categories</h2>

            <Slider {...settings}>
                {bannerProduct.map((item)=>(
                    <div className='fea-card my-5 mx-5' key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <h4 className='text-success text-center py-3'>{item.name}</h4>
                  </div>
                 
                ))}
            </Slider>
               <div className='row'>
            <div className='col-lg-6 my-3'>
              <img src={LandingImage} alt="LandingImage" width="100%" />
            </div>
            <div className='col-lg-6 my-3'>
              <img src={LandingImage1} alt="LandingImage"  width="100%" />
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className='landing'>
        <div className='container'>
          <h2>Popular Products</h2>
          <div className='row mx-auto'>
            {popularProducts.map((product)=>(
              <div className='land-card col-12 col-sm-6 col-md-4 col-lg-3 my-5 mx-2' key={product.id}>
                <div></div>
                <img className='mx-auto' src={product.images} alt="" />
                <h5>{product.name}</h5>
                <i className='icons bi bi-star-fill'></i>
                <i className='icons bi bi-star-fill'></i>
                <i className='icons bi bi-star-fill'></i>
                <i className='icons bi bi-star-fill'></i>
                <i className='icons bi bi-star-half'></i>
                  <p className=''>₹: {product.price}</p>
                  <div className='d-flex justify-content-center'>
                    <button className='btn btn-success' onClick={()=>addToCart(product)}>+Add</button>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='features'>
        <div className='container'>
          <div className='row mx-auto'>
            <h2>Daily Best Sells</h2>
            <div className='col-12 col-sm-7 col-md-6 col-lg-3 my-5 my-2'>
              <img src={feaImage1} className='imageFea' alt="BeanImage" width='300'/>
            </div>
            <div className='card-fea col-12 col-sm-7 col-md-6 col-lg-3 my-5 mx-2'>
              <img src={feaImage2} alt=""/>
              <p>Tea & Coffee Drinks</p>
              <h6>Rousted Ground Coffee</h6>
            </div>
            <div className='card-fea col-12 col-sm-7 col-md-6 col-lg-3 my-5 mx-2'>
              <img src={feaImage3} alt=""/>
              <p>Fruits & Veg tables</p>
              <h6>Crushed Tomotoes</h6>
            </div>
            <div className='card-fea col-12 col-sm-7 col-md-6 col-lg-3 my-5 mx-2'>
              <img src={feaImage4} alt=""/>
              <p>Fruits & Veg tables</p>
              <h6>Pine Apple</h6>
            </div>
          </div>
          <div className='row my-5'>
            <div className='col-12 col-sm-7 col-md-6 col-lg-3'>
              <img src={feaIcons1} alt="feaIcons" />
              <h5>10 Mins Grocery Now</h5>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi quibusdam expedita, aliquam illum dicta aut?</p>
            </div>
            <div className='col-12 col-sm-7 col-md-6 col-lg-3'>
              <img src={feaIcons2} alt="feaIcons" />
              <h5>10 Mins Grocery Now</h5>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi quibusdam expedita, aliquam illum dicta aut?</p>
            </div>
            <div className='col-12 col-sm-7 col-md-6 col-lg-3'>
              <img src={feaIcons3} alt="feaIcons" />
              <h5>10 Mins Grocery Now</h5>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi quibusdam expedita, aliquam illum dicta aut?</p>
            </div>
            <div className='col-12 col-sm-7 col-md-6 col-lg-3'>
              <img src={feaIcons4} alt="feaIcons" />
              <h5>10 Mins Grocery Now</h5>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi quibusdam expedita, aliquam illum dicta aut?</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
