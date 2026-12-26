import { useState } from "react";
import axios from 'axios';
import { useEffect } from "react";
 function Product(){

const [products,setproducts] = useState([])

    useEffect(()=>{
      get_product()
    },[])


    const get_product = async()=>{
        try {
  const response = await axios.get('http://localhost:3000/api/products');
  console.log(response);
  setproducts(response.data);
} catch (error) {
  console.error(error);
}
    }


    return(
        <>

        {products.map((pro,key)=>{
            return(
                <>
                     <div class="div1">
                <img src={pro.image}
                 alt="" />
                 <div>
                    <h2>{pro.product_name}</h2>
                    <button class="btn cart_add">Add to cart</button>
                    <button class="bttn">Buy now</button>
                </div>
            </div>
                </>
            )
        })}
      <div className="div1">
                <img src="https://static.wixstatic.com/media/c837a6_e6d84a70753e488a8d83f5fe399111af~mv2.png/v1/fill/w_284,h_378,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_e6d84a70753e488a8d83f5fe399111af~mv2.png"
                 alt="" />
                 <div>
                    <button class="btn cart_add">Add to cart</button>
                    <button class="bttn">Buy now</button>
                </div>
            </div>
            <div className="div2">
                <img src="https://static.wixstatic.com/media/c837a6_843114c3413143ba96b82c284c890e88~mv2.png/v1/fill/w_284,h_378,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_843114c3413143ba96b82c284c890e88~mv2.png"
                 alt="" />
                 <div>
                    <button class="btn cart_add">Add to cart</button>
                    <button class="bttn">Buy Now</button>
                </div>
            </div>
            <div class="div3">
                <img src="https://static.wixstatic.com/media/c837a6_a0d7e9a5d39d48b89544bc24a575a478~mv2.png/v1/fill/w_284,h_378,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_a0d7e9a5d39d48b89544bc24a575a478~mv2.png"
                 alt="" />
                 <div>
                    <button class="btn cart_add">Add to cart</button>
                    <button class="bttn">Buy Now</button>
                </div>
            </div>
            <div class="div4">
                <img src="https://static.wixstatic.com/media/c837a6_3abb95037c1e4ea4b3b9cac018b94a5d~mv2.png/v1/fill/w_284,h_378,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_3abb95037c1e4ea4b3b9cac018b94a5d~mv2.png"
                 alt="" />
                <div>
                    <button class="btn cart_add">Add to cart</button>
                    <button class="bttn">Buy Now</button>
                </div>
            </div> 
            </>
            )
        }
export default Product;