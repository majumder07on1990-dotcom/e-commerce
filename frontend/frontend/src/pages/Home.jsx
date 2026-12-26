import { useState } from 'react'
import Product from '../component/product';


function Home() {


  return (
    <>

   

    <div className="middleup">
      <div className="shop">
        <h3>New Arrivals</h3>
        <button>Shop all</button>
      </div>

      <div className="plant" id="plants">
<Product />
      </div>
    </div>

    <div className="middle-down" style={{"backgroundColor":"black", "width":"100%", "height":"800px"}}>

     <div className="shop-cat">
      <h5 style={{"fontSize": "30px", "color": "white",
      "textAlign": "center","paddingTop": "50px"}}>
        Shop by Category</h5>
      <h1 style={{"fontSize": "150px", "color": "white", "textAlign": "center", "margin": "0"}}>Discover Sprout</h1>
     </div>

     <div className="spt">

    <div className="sprout-pic" style={{"display":"flex",
    "justifyContent": "space-between", "margin": "50px"}}>
      <div className="img1">
        <img autoPlay src="https://static.wixstatic.com/media/c837a6_f3844080494548fcb8a5d4849b62aa21~mv2.jpeg/v1/fill/w_380,h_318,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Plants.jpeg" alt="" />
        <span style={{"fontSize": "20px", "color": "white","cursor": "pointer"}}>
        <p>Plants</p></span>
      </div>
       <div>
        <img src="https://static.wixstatic.com/media/c837a6_032b8f5e91894796a6ac189241b2a4a1~mv2.jpeg/v1/fill/w_380,h_318,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pots.jpeg" alt="" />
        <span style={{"fontSize": "20px", "color": "white", "cursor": "pointer"}}>
      <p>Pots</p></span>
      </div>
       <div><img src="https://static.wixstatic.com/media/c837a6_31bbdeb0d1b44dc39b21d7a7ab6317ef~mv2.jpeg/v1/fill/w_380,h_318,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Subscriptions.jpeg" alt="" />
        <span style={{" fontSize": "20px", "color": "white", "cursor": "pointer"}}>
      <p>Subscriptions</p></span>
      </div>
     </div>

     </div>


     <div className="footer_up">

      <p style={{"fontSize": "50px", "color": "white", "textAlign": "center",
       "paddingTop": "100px"}}>
        Everything You Need to Know <br />
        About Plants and More. No Spam, <br />We Promise.</p>
        <p style={{"fontSize": "20px", "color": "white", 
        "textAlign": "center"}}>Subscribe now and get 15% off your first purchase </p>

        <form action="">
           <label style={{"fontSize": "20px", "color": "white",
           "display": "block", "marginLeft": "385px", "padding": "20px" ,
           "for":"gname"}}>Enter your email here</label>
           <input style={{"width": "40%", "padding": "12px", "marginLeft": "400px",
            "type":"text" ,"id":"gname", "name":"gname" }}/>
        </form>

        <button style={{"backgroundColor": "orange",
       "padding": "15px 30px", "marginLeft": "900px", "marginTop": "90px"}}>Subscribe</button>
     </div>

   

    
     

    <div
      className="cart hidden"
      style={{
        "maxWidth":"318px",
        "height":"100vh",
        "backgroundColor":"beige",
        "position":"fixed",
        "right":"0",
        "zIndex":"9",
        "top":"1%",
        "padding":"20px",
        "boxShadow":"3px 9px 11px 3px #bfbfbf",
        "top":"0"
      }}>
      
      <header style={{"display":"flex", "justifyContent":"spaceBetween"}}>
        <p><strong>Your Cart</strong></p>
        <button style={{"cursor":"pointer"}}>✖</button>
      </header>

      <hr style={{"border":"none", "height": "1px", "backgroundColor":" #333", "width": "100%"}}
      />

      <div id="empty"></div>

      <div id="cart_data_show"></div>
    </div>

  
    <div id="result"></div>
    
</div>

    </>
  )
}

export default Home;
