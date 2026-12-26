import { useState } from 'react'


function Header() {


  return (
    <>

    <div className="header">
      <div><p>Get 15% off your first purchase</p></div>

      <div><p>Free shipping on orders above $75</p></div>
    </div>

    <div className="middle">
      <div className="anchor" style={{"display": "flex", "justifyContent": 
      "space-between"}}>
        <ul>
          <li><a href="">Plants</a></li>
          <li><a href="">Pots</a></li>
          <li><a href="">Sale</a></li>
          <li><a href="">Subscription</a></li>
        </ul>

        <ul style={{"marginRight":"50px",
            "marginTop":"20px",
            "color": "white",
            "cursor": "pointer"}}
        >
          <li><span id="demo"> Cart</span></li>
        </ul>
      </div>
<div className="center">
        <h1>
          Is There Such a Thing as <br />
          Too Many Plants?
        </h1>
        <p>Discover the latest addition to your growing plant collection</p>
      </div>
     </div> 

      
    </>
  )
}

export default Header;
