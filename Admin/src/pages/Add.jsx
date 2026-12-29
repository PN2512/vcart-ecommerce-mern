
import React, { useContext, useState } from "react";
import axios from "axios";
import "./Add.css";
import { AuthDataContext } from "../context/Authcontext";
import Swal from "sweetalert2";

import uploadLogo from "../assets/upload2.jpg";

const Add = () => {

  const {serverUrl} = useContext(AuthDataContext)

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    subCategory: "",
    sizes: [],
    bestseller: false,
     stock: ""  
  });

  const [images, setImages] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null
  });

  // handle text input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let updatedProduct = {
      ...product,
      [name]: type === "checkbox" ? checked : value
    };

    if(name === "category"){
      const allowed =
        value === "Kids"
          ? ["S","M","L"]
          : ["S","M","L","XL","XXL"];

      updatedProduct.sizes = product.sizes.filter(size =>
        allowed.includes(size)
      );
    }

    setProduct(updatedProduct);
  };

  // image handler
  const handleImage = (e) => {
    setImages({
      ...images,
      [e.target.name]: e.target.files[0]
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("stock", product.stock);
      formData.append("category", product.category);
      formData.append("subCategory", product.subCategory);
      formData.append("sizes", JSON.stringify(product.sizes));
      formData.append("bestseller", product.bestseller);

      

      if (images.image1) formData.append("image1", images.image1);
      if (images.image2) formData.append("image2", images.image2);
      if (images.image3) formData.append("image3", images.image3);
      if (images.image4) formData.append("image4", images.image4);

      const res = await axios.post(`${serverUrl}/api/product/add`, formData);

      if (res.data.success) {

        Swal.fire({
          icon: 'success',
          title: 'Product Added Successfully',
          showConfirmButton: false,
          timer: 2000
        }).then(() => {

          setProduct({
            name: "",
            description: "",
            price: "",
            category: "",
            subCategory: "",
            sizes: [],
            bestseller: false,
              stock: ""  
          });

          setImages({
            image1: null,
            image2: null,
            image3: null,
            image4: null
          });

        });

      } else {

        Swal.fire({
          icon: 'error',
          title: res.data.message,
          showConfirmButton: true
        });

      }

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: 'error',
        title: 'Error Adding Product',
        showConfirmButton: true
      });

    }

  };

  const toggleSize = (size) => {

    let updatedSizes;

    if(product.sizes.includes(size)){
      updatedSizes = product.sizes.filter(s => s !== size)
    }else{
      updatedSizes = [...product.sizes, size]
    }

    setProduct({
      ...product,
      sizes: updatedSizes
    });

  };

  const availableSizes =
    product.category === "Kids"
      ? ["S","M","L"]
      : ["S","M","L","XL","XXL"];

  return (

    <div className="add-container">

      <h2>Add Product</h2>

      <form onSubmit={handleSubmit} className="add-form">

        {/* PRODUCT NAME */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
          value={product.name}
          required
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Product Description"
          onChange={handleChange}
          value={product.description}
          required
        />

        {/* PRICE */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          value={product.price}
          required
        />

       {/* STOCK */}
<input
  type="number"
  name="stock"
  placeholder="Product Stock Quantity"
  onChange={handleChange}
  value={product.stock}
  required
/>
        

        {/* CATEGORY */}
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option disabled value="">Select Category</option>
          <option value="Women">Women</option>
          <option value="Men">Men</option>
          <option value="Kids">Kids</option>
        </select>

        {/* SUB CATEGORY */}
        <select
          name="subCategory"
          value={product.subCategory}
          onChange={handleChange}
          required
        >
          <option disabled value="">Select Sub Category</option>
          <option value="Topwear">Topwear</option>
          <option value="Bottomwear">Bottomwear</option>
          <option value="Winterwear">Winterwear</option>
          <option value="Summerwear">Summerwear</option>
          <option value="Rainy wear">Rainy wear</option>
        </select>

        {/* SIZE BUTTONS */}
        <div className="size-container">
          {availableSizes.map((size)=>(  
            <button
              type="button"
              key={size}
              className={`size-btn ${product.sizes.includes(size) ? "active" : ""}`}
              onClick={()=>toggleSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        {/* BESTSELLER */}
        <label>
          Add to BestSeller
          <input
            type="checkbox"
            name="bestseller"
            onChange={handleChange}
            checked={product.bestseller}
          />
        </label>

        <div className="image-row">

          {["image1","image2","image3","image4"].map((img,index)=>(
            <div className="image-upload" key={index}>
              <label htmlFor={img}>
                {images[img]
                  ? <img src={URL.createObjectURL(images[img])} alt="Preview" className="img-preview"/>
                  : <img src={uploadLogo} alt="Upload" className="upload-icon"/>
                }
              </label>
              <input
                type="file"
                name={img}
                id={img}
                onChange={handleImage}
                style={{display:"none"}}
              />
            </div>
          ))}

        </div>

        <button type="submit">Add Product</button>

      </form>

    </div>

  );

};

export default Add;