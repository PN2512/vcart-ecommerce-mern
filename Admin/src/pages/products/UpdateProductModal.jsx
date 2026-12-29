// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { useContext } from "react";
// import { AuthDataContext } from "../../context/Authcontext";
// import './UpdateProductModal.css';
// const UpdateProductModal = ({ product, close, refresh }) => {

//   const [form, setForm] = useState({
//     ...product,
//     images: [], // for new uploads
//   });

//   const [preview, setPreview] = useState(product.image || []);

//   const {serverUrl}=useContext(AuthDataContext)

//   // Handle multiple image uploads
//   const handleImages = (e) => {
//     const files = Array.from(e.target.files).slice(0, 4); // max 4
//     setForm({ ...form, images: files });

//     const previews = files.map((file) => URL.createObjectURL(file));
//     setPreview(previews);
//   };

//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   const formData = new FormData(); // <-- Use same variable as you send

//   if (form.name) formData.append("name", form.name);
//   if (form.price) formData.append("price", form.price);
//   if (form.category) formData.append("category", form.category);
//   if (form.subCategory) formData.append("subCategory", form.subCategory);
//   if (form.sizes) formData.append("sizes", JSON.stringify(form.sizes));
//   formData.append("bestseller", form.bestseller);
//   if (form.stock !== undefined) formData.append("stock", form.stock);

//   // Append new images if selected
//   form.images?.forEach((file, index) => {
//     formData.append(`image${index + 1}`, file);
//   });

//   try {
//     const res = await axios.patch(
//       `${serverUrl}/api/product/pUpdate/${product._id}`, // <-- use product._id
//       formData,
//       {
//         withCredentials: true,
//         headers: { "Content-Type": "multipart/form-data" },
//       }
//     );

//     Swal.fire("Success", res.data.message, "success");
//     close();
//     refresh();
//   } catch (error) {
//     console.error(error);
//     Swal.fire(
//       "Error",
//       error.response?.data?.message || "Update failed",
//       "error"
//     );
//   }
// };

//   // Initialize sizes if stored as string
//   useEffect(() => {
//     if (typeof form.sizes === "string") {
//       setForm({ ...form, sizes: form.sizes.split(",") });
//     }
//   }, []);

//   return (
//     <div className="modal show fade d-block">
//       <div className="modal-dialog modal-lg">
//         <div className="modal-content">
//           <div className="modal-header bg-dark text-white">
//             <h5>Update Product</h5>
//             <button className="btn-close btn-close-white" onClick={close} />
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div className="modal-body">
//               <div className="row">

//                 {/* Name */}
//                 <div className="col-md-6 mb-3">
//                   <label>Name</label>
//                   <input
//                     className="form-control"
//                     value={form.name}
//                     onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   />
//                 </div>

//                 {/* Price */}
//                 <div className="col-md-6 mb-3">
//                   <label>Price</label>
//                   <input
//                     type="number"
//                     className="form-control"
//                     value={form.price}
//                     onChange={(e) => setForm({ ...form, price: e.target.value })}
//                   />
//                 </div>

//                 {/* Category */}
//                 <div className="col-md-6 mb-3">
//                   <label>Category</label>
//                   <input
//                     className="form-control"
//                     value={form.category}
//                     onChange={(e) => setForm({ ...form, category: e.target.value })}
//                   />
//                 </div>

//                 {/* Subcategory */}
//                 <div className="col-md-6 mb-3">
//                   <label>SubCategory</label>
//                   <input
//                     className="form-control"
//                     value={form.subCategory}
//                     onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
//                   />
//                 </div>

//                 {/* Stock */}
//                 <div className="col-md-6 mb-3">
//                   <label>Stock</label>
//                   <input
//                     type="number"
//                     className="form-control"
//                     value={form.stock}
//                     onChange={(e) => setForm({ ...form, stock: e.target.value })}
//                   />
//                 </div>

//                 {/* Bestseller */}
//                 <div className="col-md-6 mb-3">
//                   <label>Bestseller</label>
//                   <input
//                     type="checkbox"
//                     checked={form.bestseller}
//                     onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
//                   />
//                 </div>

//                 {/* Sizes */}
//                 <div className="col-md-6 mb-3">
//                   <label>Sizes (comma separated)</label>
//                   <input
//                     className="form-control"
//                     value={form.sizes?.join(",") || ""}
//                     onChange={(e) =>
//                       setForm({ ...form, sizes: e.target.value.split(",") })
//                     }
//                   />
//                 </div>

//                 {/* Images */}
//                 <div className="col-md-12 mb-3">
//                   <label>Product Images (max 4)</label>
//                   <input
//                     type="file"
//                     className="form-control"
//                     multiple
//                     onChange={handleImages}
//                   />

//                   <div className="d-flex flex-wrap mt-2">
//                     {preview?.map((img, i) => (
//                       <img
//                         key={i}
//                         src={img}
//                         alt={`preview-${i}`}
//                         style={{
//                           width: "120px",
//                           marginRight: "10px",
//                           marginTop: "10px",
//                           borderRadius: "8px"
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </div>

//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" onClick={close}>
//                 Cancel
//               </button>
//               <button className="btn btn-success" type="submit">
//                 Update Product
//               </button>
//             </div>
//           </form>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default UpdateProductModal;


import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthDataContext } from "../../context/Authcontext";
import "./UpdateProductModal.css";

const UpdateProductModal = ({ product, close, refresh }) => {

  const [form, setForm] = useState({
    ...product,
    images: []
  });

  const [preview, setPreview] = useState(product.image || []);

  const { serverUrl } = useContext(AuthDataContext);

  // Handle multiple image uploads
  const handleImages = (e) => {

    const files = Array.from(e.target.files).slice(0, 4);

    setForm({ ...form, images: files });

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreview(previews);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    if (form.name) formData.append("name", form.name);
    if (form.price) formData.append("price", form.price);
    if (form.category) formData.append("category", form.category);
    if (form.subCategory) formData.append("subCategory", form.subCategory);
    if (form.sizes) formData.append("sizes", JSON.stringify(form.sizes));
    if (form.stock !== undefined) formData.append("stock", form.stock);

    formData.append("bestseller", form.bestseller);

    

    form.images?.forEach((file, index) => {
      formData.append(`image${index + 1}`, file);
    });

    try {

      const res = await axios.patch(
        `${serverUrl}/api/product/pUpdate/${product._id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      Swal.fire("Success", res.data.message, "success");

      close();
      refresh();
      

    } catch (error) {

      console.error(error);

      Swal.fire(
        "Error",
        error.response?.data?.message || "Update failed",
        "error"
      );

    }
  };

  useEffect(() => {

    if (typeof form.sizes === "string") {
      setForm({ ...form, sizes: form.sizes.split(",") });
    }

  }, []);

  return (
    <div className="modal show fade d-block">

      <div className="modal-dialog modal-lg">

        <div className="modal-content">

          <div className="modal-header bg-dark text-white">
            <h5>Update Product</h5>
            <button className="btn-close btn-close-white" onClick={close} />
          </div>

          <form onSubmit={handleSubmit}>

            <div className="modal-body">

              <div className="row">

                {/* Name */}
                <div className="col-md-6 mb-3">
                  <label>Name</label>
                  <input
                    className="form-control"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                </div>

                {/* Price */}
                <div className="col-md-6 mb-3">
                  <label>Price</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                  />
                </div>

               

                {/* Category */}
                <div className="col-md-6 mb-3">
                  <label>Category</label>
                  <input
                    className="form-control"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  />
                </div>

                {/* Subcategory */}
                <div className="col-md-6 mb-3">
                  <label>SubCategory</label>
                  <input
                    className="form-control"
                    value={form.subCategory}
                    onChange={(e) =>
                      setForm({ ...form, subCategory: e.target.value })
                    }
                  />
                </div>

                {/* Stock */}
                <div className="col-md-6 mb-3">
                  <label>Stock</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                  />
                </div>

                {/* Bestseller */}
                <div className="col-md-6 mb-3">
                  <label>Bestseller</label>
                  <input
                    type="checkbox"
                    checked={form.bestseller}
                    onChange={(e) =>
                      setForm({ ...form, bestseller: e.target.checked })
                    }
                  />
                </div>

                {/* Sizes */}
                <div className="col-md-6 mb-3">
                  <label>Sizes (comma separated)</label>
                  <input
                    className="form-control"
                    value={form.sizes?.join(",") || ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        sizes: e.target.value.split(","),
                      })
                    }
                  />
                </div>

                {/* Images */}
                <div className="col-md-12 mb-3">

                  <label>Product Images (max 4)</label>

                  <input
                    type="file"
                    className="form-control"
                    multiple
                    onChange={handleImages}
                  />

                  <div className="d-flex flex-wrap mt-2">

                    {preview?.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`preview-${i}`}
                        style={{
                          width: "120px",
                          marginRight: "10px",
                          marginTop: "10px",
                          borderRadius: "8px"
                        }}
                      />
                    ))}

                  </div>

                </div>

              </div>

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={close}
              >
                Cancel
              </button>

              <button className="btn btn-success" type="submit">
                Update Product
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
};

export default UpdateProductModal;