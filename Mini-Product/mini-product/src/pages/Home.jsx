import React, {  useEffect, useState } from 'react'
import axios from 'axios'

let heading = {textAlign: 'center', paddingBottom: '30px'}

const Home = () => {
    let url = 'https://fakestoreapi.com/Products';
    const [products, setproducts] = useState([])
    const [loading, setloading] = useState(true)

    const fetchProducts=() => {
        axios.get(url)
        .then((response)=> {
            console.log(response);
            setloading(false)
            setproducts(response.data)
        })
        .catch((err)=> {
            console.log(err)
        })
    }

    useEffect(() => {
      fetchProducts()
    }, [])
    

  return (
                <div className="col-md-3 mb-4" key={products.id}>
                  <div className="card h-100">
                    <img src={product.image} alt="" style={{width: "100%", height: "150px", objectFit: "contain", marginTop: "20px"}}/>
    <div style={{padding: '20px'}}>
      <h2 style={heading}>View Product Here</h2>
      {loading ? ( 
        <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    ) : (
        <div>
          <div className="row">
            {products.map((product, index) => (
                    <div className="card-body text-center">
                    <h5 className="card-title">{product.title}</h5>
                    <p>${product.price}</p>
                    <hr />
                    <button style={{backgroundColor: "Red"}}>GET</button>
                    </div>
                  </div>
                </div>
            ))} 
          </div>
        </div>
        )}
    </div>   
  )
};

export default Home