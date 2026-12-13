
import { useState } from "react";
import "./App.css";

import Navbarr from "./component/Navbarr";
import Category from "./component/Category";
import Product from "./component/Product";
import Shoppingcart from "./component/Shoppingcart";
import Search from "./component/Search";

import wallet from "./assets/book.jpg";
import jacket from "./assets/cloth.jpg";
import dress from "./assets/dress.jpg";
import shirt from "./assets/shirt.jpg";

function App() {

  // READ: Initial products
const [products, setProducts] = useState([
  {
    id: 1,
    name: "Wallet",
    price: 100,
    category: "Man",
    img: wallet
  },
  {
    id: 2,
    name: "Jacket",
    price: 1000,
    category: "Man",
    img: jacket
  },
  {
    id: 3,
    name: "Dress",
    price: 3000,
    category: "Women",
    img: dress
  },
  {
    id: 4,
    name: "Shirt",
    price: 3000,
    category: "Man",
    img: shirt
  }
]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState("Man");

  const [cart, setCart] = useState([]);
  const [editId, setEditId] = useState(null);

  // ADD TO CART
  function addToCart(product) {
    setCart([...cart, product]);
  }

  // CREATE AND UPDATE
  function saveProduct(e) {
    e.preventDefault();

    if (name.trim() === "" || price === "" || Number(price) <= 0) {
      alert("Please enter valid details");
      return;
    }

    if (editId !== null) {

      // UPDATE
      setProducts(products.map((p) =>
        p.id === editId
          ? { ...p, name: name, price: Number(price), category: cat }
          : p
      ));

      setEditId(null);

    } else {

      // CREATE
      const newProduct = {
        id: Date.now(),
        name: name,
        price: Number(price),
        category: cat,
        img: ""
      };

      setProducts([...products, newProduct]);
    }

    setName("");
    setPrice("");
    setCat("Books");
  }

  // DELETE
  function deleteProduct(id) {
    setProducts(products.filter((p) => p.id !== id));
  }

  // EDIT
  function editProduct(p) {
    setName(p.name);
    setPrice(p.price);
    setCat(p.category);
    setEditId(p.id);
  }

  // SEARCH AND CATEGORY FILTER
  const filteredProducts = products.filter((p) =>
    p.category.toLowerCase().includes(category.toLowerCase()) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
        <h1>Welcome to our Clothing Store  </h1>
        <br></br>

      <Navbarr />

      <Category selectcat={setCategory} />

      <Search
        search={search}
        setSearch={setSearch}
      />

      {/* CREATE / UPDATE FORM */}

      <h2>
        {editId !== null ? "Update Product" : "Add New Product"}
      </h2>

      <form onSubmit={saveProduct}>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

       <select
  value={cat}
  onChange={(e) => setCat(e.target.value)}
>
  <option value="Men">Men</option>
  <option value="Women">Women</option>
</select>

        <button type="submit">
          {editId !== null ? "Update Product" : "Add Product"}
        </button>

      </form>

      {/* READ PRODUCTS */}

      <h2 id="products-heading">Products</h2>

      <div className="products-container">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((p) => (

            <div className="product-wrapper" key={p.id}>

              <Product
                img={p.img}
                name={p.name}
                price={"Rs." + p.price}
                category={p.category}
                handleclick={() => addToCart(p)}
              />

              <div className="product-actions">

                <button onClick={() => editProduct(p)}>
                  Edit
                </button>

                <button onClick={() => deleteProduct(p.id)}>
                  Delete
                </button>

              </div>

            </div>

          ))

        ) : (

          <p>Nothing found!</p>

        )}

      </div>

      <Shoppingcart cart={cart} />

    </div>
  );
}

export default App;
