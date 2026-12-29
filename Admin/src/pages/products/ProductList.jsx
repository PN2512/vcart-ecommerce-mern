// import React, { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import ProductTable from "./ProductTable";
// import UpdateProductModal from "./UpdateProductModal";
// import { SearchContext } from "../../context/SearchContext";
// import './ProductList.css';
// import { AuthDataContext } from "../../context/Authcontext";

// const ProductList = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editProduct, setEditProduct] = useState(null);

//   const { search } = useContext(SearchContext); // Navbar search
//   const {serverUrl}=useContext(AuthDataContext)

//   // Fetch products
//  const fetchProducts = async () => {
//   try {
//     setLoading(true);
//     const res = await axios.get(`${serverUrl}/api/product/getP`, {
//       withCredentials: true, // <--- this ensures cookies are sent
//     });

//     const safeProducts = res.data.map((p) => ({
//       ...p,
//       stock: p.stock ?? 0,
//       bestseller: p.bestseller ?? false,
//       sizes: p.sizes || [],
//       image: p.image || [],
//     }));

//     setProducts(safeProducts);
//     setLoading(false);
//   } catch (error) {
//     setLoading(false);
//     Swal.fire("Error", "Failed to load products", "error");
//     console.error(error);
//   }
// };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Delete product
//   const handleDelete = async (id) => {
//   const confirm = await Swal.fire({
//     title: "Delete Product?",
//     text: "This action cannot be undone",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonText: "Delete",
//     confirmButtonColor: "#d33",
//   });

//   if (!confirm.isConfirmed) return;

//   try {
//     const res = await axios.delete(
//       `${serverUrl}/api/product/deleteP/${id}`, // <-- include /api/product
//       { withCredentials: true } // send admin auth cookie
//     );

//     Swal.fire("Deleted", res.data.message, "success");
//     fetchProducts(); // refresh list

//   } catch (error) {
//     Swal.fire(
//       "Error",
//       error.response?.data?.message || "Delete failed",
//       "error"
//     );
//   }
// };

//   // Filter products using navbar search
//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search?.toLowerCase() || "")
//   );

//   return (
//     <div className="container-fluid product-page">
//       <div className="card shadow">
//         <div className="card-header bg-dark text-white">
//           <h4>Product Management</h4>
//         </div>

//         <div className="card-body">
//           <ProductTable
//             products={filteredProducts}
//             loading={loading}
//             onDelete={handleDelete}
//             onEdit={setEditProduct}
//           />
//         </div>
//       </div>

//       {editProduct && (
//         <UpdateProductModal
//           product={editProduct}
//           close={() => setEditProduct(null)}
//           refresh={fetchProducts}
//         />
//       )}
//     </div>
//   );
// };

// export default ProductList;





import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import ProductTable from "./ProductTable";
import UpdateProductModal from "./UpdateProductModal";
import { SearchContext } from "../../context/SearchContext";
import "./ProductList.css";
import { AuthDataContext } from "../../context/Authcontext";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);

  const { search } = useContext(SearchContext);
  const { serverUrl } = useContext(AuthDataContext);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${serverUrl}/api/product/getP`, {
        withCredentials: true,
      });

      const safeProducts = res.data.map((p) => ({
        ...p,
        stock: p.stock ?? 0,
        bestseller: p.bestseller ?? false,
        rating: p.rating ?? 4, // ⭐ ADDED (default rating)
        sizes: p.sizes || [],
        image: p.image || [],
      }));

      setProducts(safeProducts);
      setLoading(false);

    } catch (error) {

      setLoading(false);
      Swal.fire("Error", "Failed to load products", "error");
      console.error(error);

    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  
  // Delete product
  const handleDelete = async (id) => {

    const confirm = await Swal.fire({
      title: "Delete Product?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#d33",
    });

    if (!confirm.isConfirmed) return;

    try {

      const res = await axios.delete(
        `${serverUrl}/api/product/deleteP/${id}`,
        { withCredentials: true }
      );

      Swal.fire("Deleted", res.data.message, "success");
      fetchProducts();

    } catch (error) {

      Swal.fire(
        "Error",
        error.response?.data?.message || "Delete failed",
        "error"
      );

    }
  };

  // Navbar search filter
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search?.toLowerCase() || "")
  );

  return (
    <div className="container-fluid product-page">

      <div className="card shadow">

        <div className="card-header bg-dark text-white">
          <h4>Product Management</h4>
        </div>

        <div className="card-body">

          <ProductTable
            products={filteredProducts}
            loading={loading}
            onDelete={handleDelete}
            onEdit={setEditProduct}
          />

        </div>

      </div>

      {editProduct && (
        <UpdateProductModal
          product={editProduct}
          close={() => setEditProduct(null)}
          refresh={fetchProducts}
        />
      )}

    </div>
  );
};

export default ProductList;