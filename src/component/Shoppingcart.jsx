
import React from "react";

function Shoppingcart(props) {
  return (
    <div id="cart">

      <h2>Shopping Cart</h2>

      {props.cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        props.cart.map((p, index) => (
          <div key={index}>
            <h3>{p.name}</h3>
            <p>Price: Rs.{p.price}</p>
          </div>
        ))
      )}

      <h3>
        Total Items: {props.cart.length}
      </h3>

      <h3>
        Total Bill: Rs.
        {props.cart.reduce((total, p) => total + Number(p.price), 0)}
      </h3>

    </div>
  );
}

export default Shoppingcart;
