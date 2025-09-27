// React Functional Component, a function that returns JSK and export it.
import React, { useState } from 'react'
import Navbar from './components/Navbar';
import Banner from './components/Banner';

const App = () => {
  
  // Mini ludo - roll the dice, to give random numbers between 1 and 6 , replace with pictures
  // const [first, setfirst] = useState(second)
  // const [nameOfVariable, nameOfFunctionToChangeTheState] = useState(initialValueOfTheState)

  // const [myAge, setmyAge] = useState(9); 
  // let myName = 'Morgan' 111
  // // let myAge = "9"
  
  // const increaseAge = (num) => {
  //   // setmyAge(myAge+1)
  //   // console.log(myAge)

  //   // myAge++
  //   // console.log(myAge);
  //   // // console.log(num)
  // }

  const [productName, setproductName] = useState("")
  const [productPrice, setproductPrice] = useState("")
  const [productBrand, setproductBrand] = useState("")
  const [productCategory, setproductCategory] = useState("")
  const [productImage, setproductImage] = useState("")
  const [allProducts, setallProducts] = useState([]);
  const [editedIndex, seteditedIndex] = useState(0)
  
  


  const addProducts = () => {
    let products = {productName, productBrand, productPrice, productCategory, productImage}
    setallProducts([...allProducts,products])
    // Spread Operator
    // let copyOfProducts = {...products}
    // console.log(copyOfProducts)
  }
  
  // let gender ="female"

  const deleteProduct = (index) => {
    // console.log(index)
    let newAllproducts = [...allProducts]
    newAllproducts.splice(index, 1)
    setallProducts(newAllproducts)
  }

  const editProduct = () => {
    seteditedIndex(index)
  }

  // if(gender ==="male") {
  //   return "this is a man"
  // }else if {
  //   return "the gender is a female"
  // } else {
  //   return "i dont understand dis gender"
  // }


  return (
    <div>
      {/* <h1>{gender ==="male" ? "This is a man" : "The gender is female"}</h1> */}
      <h1>Add product page</h1>
      <input type="text" placeholder='Product name' onChange={(e)=>setproductName(e.target.value)}/>
      <input type="text" placeholder='Product price' onChange={(e)=>setproductPrice(e.target.value)}/>
      <input type="text" placeholder='Product brand' onChange={(e)=>setproductBrand(e.target.value)}/>
      <input type="text" placeholder='Product category'onChange={(e)=>setproductCategory(e.target.value)}/>
      <input type="text" placeholder='Product Image'onChange={(e)=>setproductImage(e.target.value)}/>

      <button onClick={addProducts}>Add Product</button>

      <hr />
      <h1>List of product</h1>

        {/* tenary operators */}
        {allProducts.length === 0 ? (
          <div>No products yet</div>
        ) : 
        allProducts.map((product, index)=> (
          <div key={index}>
            <h1>{index}</h1>
            <h1>{product.productName}</h1>
            <h1>{product.productBrand}</h1>
            <h1>{product.productPrice}</h1>
            <h1>{product.productCategory}</h1>
            <img src={product.productImage} alt="" />
            <button onClick={()=>deleteProduct(index)}>Delete Product</button>
            <button onClick={()=>editProduct()}>Edit Product</button>
          </div>
        ))}






        {/* <h2>Dice 1: </h2>
        <h2>Dice 2: </h2>
        <button>Roll Dice</button> */}

      {/* <h1>My name is {myName}</h1>
      <h2>{Math.random()}</h2>
      <h3>I am {myAge} years old</h3>
      <button onClick={()=>setmyAge(myAge+1)}>Increase age</button> */}


      {/* <Navbar />
      <Banner /> */}
    </div>
  )
}


export default App;
// rafc, rfce
// Interpolation - {} - anything you type inside of it is recognized as dynamic