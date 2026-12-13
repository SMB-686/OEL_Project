import React from "react";
import "./Category.css";

function Category(props) {
  return (
    <div id="category">

      <h2>Shop By Category</h2>

      <button onClick={() => props.selectcat("")}>
        All Products
      </button>

      <button onClick={() => props.selectcat("Man")}>
        Men
      </button>

      <button onClick={() => props.selectcat("Women")}>
        Women
      </button>

    </div>
  );
}

export default Category;