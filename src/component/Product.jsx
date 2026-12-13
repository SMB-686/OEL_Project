import React from 'react';
function Product(props) {
  return (
    <div className="product-card">
      {props.img && (
        <img src={props.img} alt={props.name} />
      )}
      <h3>{props.name}</h3>
      <p>{props.price}</p>
      <p>{props.category}</p>
      <button onClick={props.handleclick}>
        Add to Cart
      </button>
    </div>
  );
}
export default Product;