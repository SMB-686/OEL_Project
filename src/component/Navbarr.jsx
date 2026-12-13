import React from "react";

import reactlogo from "../assets/react.svg";
import Category from "./Category";
import Shoppingcart from "./Shoppingcart";

function Navbarr(){
    return(
        <nav id="navi">

           <span>
         <img src={reactlogo} alt="React Logo" width="40"/>
           </span>

        <span>
            <a href="#category">Category</a>
        </span>
        <span>
            <a href="#cart">Shoppingcart</a>
        </span>
        </nav>
    );

}
    export default Navbarr;