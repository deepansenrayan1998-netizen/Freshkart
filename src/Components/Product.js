import React, { useContext } from 'react'
import { useSearch } from './SearchContext'
import productimages1 from "../Asset/Products/deal-img.jpg";
import productimages2 from "../Asset/Products/product-img-1.jpg"
import productimages3 from "../Asset/Products/product-img-2.jpg"
import productimages4 from "../Asset/Products/product-img-3.jpg"
import productimages5 from "../Asset/Products/product-img-4.jpg"
import productimages6 from "../Asset/Products/product-img-5.jpg"
import productimages7 from "../Asset/Products/product-img-6.jpg"
import productimages8 from "../Asset/Products/product-img-7.jpg"
import productimages9 from "../Asset/Products/product-img-8.jpg"
import productimages10 from "../Asset/Products/product-img-9.jpg"
import productimages11 from "../Asset/Products/product-img-10.jpg"
import productimages12 from "../Asset/Products/product-img-11.jpg"
import productimages13 from "../Asset/Products/product-img-12.jpg"
import productimages14 from "../Asset/Products/product-img-13.jpg"
import productimages15 from "../Asset/Products/product-img-15.jpg"
import productimages16 from "../Asset/Products/product-img-15.jpg"
import productimages17 from "../Asset/Products/product-img-16.jpg"
import productimages18 from "../Asset/Products/product-img-17.jpg"
import productimages19 from "../Asset/Products/product-img-18.jpg"
import productimages20 from "../Asset/Products/product-img-19.jpg"
import { cartContext } from './CartContext';



const Product = () => {
  const allProducts = [
    {id:1, name:"Biscuits", catagory:"",images:productimages1},
    {id:2, name:"Sev", catagory:"",images:productimages2},
    {id:3, name:"Nutri Choice", catagory:"",images:productimages3},
    {id:4, name:"Lays", catagory:"",images:productimages4},
    {id:5, name:"Pop Corn", catagory:"",images:productimages5},
    {id:6, name:"YoCurds", catagory:"",images:productimages6},
    {id:7, name:"Cheese", catagory:"",images:productimages7},
    {id:8, name:"Corn Flakes", catagory:"",images:productimages8},
    {id:9, name:"PanCake", catagory:"",images:productimages9},
    {id:10, name:"Butter", catagory:"",images:productimages10},
    {id:11, name:"StarBugs", catagory:"",images:productimages11},
    {id:12, name:"Cento", catagory:"",images:productimages12},
    {id:13, name:"Pine Apple", catagory:"",images:productimages13},
    {id:14, name:"Apple", catagory:"",images:productimages14},
    {id:15, name:"PineApple", catagory:"",images:productimages15},
    {id:16, name:"Awagedo", catagory:"",images:productimages16},
    {id:17, name:"Banana", catagory:"",images:productimages17},
    {id:18, name:"Beetroot", catagory:"",images:productimages18},
    {id:19, name:"", catagory:"",images:productimages19},
    {id:20, name:"", catagory:"",images:productimages20},
];
  const {search} = useSearch();

  const {addToCart} = useContext(cartContext)

  const filtered = allProducts.filter((item)=> item.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
      <section className='product'>
        <div className='container'>
          <div className='row'><h2>Searh Result for: "{search}"</h2>
              {filtered.length > 0 ? (filtered.map((item)=>(
                <div className='product-card col-12 col-sm-6 col-md-6 col-lg-3 my-5 mx-auto' key={item.id}>
                  <img src={item.images} alt={item.name} />
                  <button className='btn btn-primary' onClick={()=>addToCart(item)}>Add To Cart</button>
                </div>
              ))
            ) : (<p>No Result Found</p>) 
              }
          </div>
        </div>
      </section>
    </>
  )
}

export default Product
