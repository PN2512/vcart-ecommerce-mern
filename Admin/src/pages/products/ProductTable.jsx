// import React from "react";
// import Skeleton from "react-loading-skeleton";
// import {
//   useReactTable,
//   getCoreRowModel,
//   flexRender
// } from "@tanstack/react-table";
// import './ProductTable.css';
// const ProductTable = ({ products, loading, onDelete, onEdit }) => {

//   const columns = [

//     {
//       header: "#",
//       cell: (info) => info.row.index + 1
//     },

//     {
//       header: "Image",
//       cell: (info) => (
//         <div style={{ display: "flex", gap: "5px" }}>
//           {Array.isArray(info.row.original.image) && info.row.original.image.length > 0
//             ? info.row.original.image.map((imgUrl, index) => (
//                 <img
//                   key={index}
//                   src={imgUrl || "/placeholder.jpg"}
//                   className="product-img"
//                   alt={`${info.row.original.name} ${index + 1}`}
//                   style={{
//                     width: "50px",
//                     height: "50px",
//                     objectFit: "cover",
//                     borderRadius: "4px",
//                     border: "1px solid #ddd",
//                   }}
//                 />
//               ))
//             : (
//               <img
//                 src="/placeholder.jpg"
//                 className="product-img"
//                 alt="placeholder"
//                 style={{
//                   width: "50px",
//                   height: "50px",
//                   objectFit: "cover",
//                   borderRadius: "4px",
//                   border: "1px solid #ddd",
//                 }}
//               />
//             )
//           }
//         </div>
//       )
//     },

//     {
//       header: "Name",
//       accessorKey: "name"
//     },

//     {
//       header: "Price",
//       accessorKey: "price"
//     },

//     {
//       header: "Category",
//       accessorKey: "category"
//     },

//     {
//       header: "Stock",
//       accessorKey: "stock"
//     },

//     {
//       header: "Actions",
//       cell: (info) => (
//         <>
//           <button
//             className="btn btn-sm btn-primary me-2"
//             onClick={() => onEdit(info.row.original)}
//           >
//             Update
//           </button>

//           <button
//             className="btn btn-sm btn-danger"
//             onClick={() => onDelete(info.row.original._id)}
//           >
//             Delete
//           </button>
//         </>
//       )
//     }

//   ];

//   const table = useReactTable({
//     data: products,
//     columns,
//     getCoreRowModel: getCoreRowModel()
//   });

//   return (
//     <table className="table table-hover">
//       <thead className="table-dark">
//         {table.getHeaderGroups().map((headerGroup) => (
//           <tr key={headerGroup.id}>
//             {headerGroup.headers.map((header) => (
//               <th key={header.id}>
//                 {flexRender(
//                   header.column.columnDef.header,
//                   header.getContext()
//                 )}
//               </th>
//             ))}
//           </tr>
//         ))}
//       </thead>

//       <tbody>
//         {loading
//           ? Array(6).fill().map((_, i) => (
//               <tr key={i}>
//                 <td colSpan="7">
//                   <Skeleton height={40} />
//                 </td>
//               </tr>
//             ))
//           : table.getRowModel().rows.map((row) => (
//               <tr key={row.id}>
//                 {row.getVisibleCells().map((cell) => (
//                   <td key={cell.id}>
//                     {flexRender(
//                       cell.column.columnDef.cell,
//                       cell.getContext()
//                     )}
//                   </td>
//                 ))}
//               </tr>
//             ))
//         }
//       </tbody>
//     </table>
//   );
// };

// export default ProductTable;




import React from "react";
import Skeleton from "react-loading-skeleton";
import {
  useReactTable,
  getCoreRowModel,
  flexRender
} from "@tanstack/react-table";
import "./ProductTable.css";

const ProductTable = ({ products, loading, onDelete, onEdit }) => {

  const columns = [

    {
      header: "#",
      cell: (info) => info.row.index + 1
    },

    {
      header: "Image",
      cell: (info) => (
        <div style={{ display: "flex", gap: "5px" }}>
          {Array.isArray(info.row.original.image) && info.row.original.image.length > 0
            ? info.row.original.image.map((imgUrl, index) => (
                <img
                  key={index}
                  src={imgUrl || "/placeholder.jpg"}
                  className="product-img"
                  alt={`${info.row.original.name} ${index + 1}`}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    border: "1px solid #ddd",
                  }}
                />
              ))
            : (
              <img
                src="/placeholder.jpg"
                className="product-img"
                alt="placeholder"
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  border: "1px solid #ddd",
                }}
              />
            )
          }
        </div>
      )
    },

    {
      header: "Name",
      accessorKey: "name"
    },

    {
      header: "Price",
      accessorKey: "price"
    },

    {
      header: "Category",
      accessorKey: "category"
    },

    {
      header: "Stock",
      accessorKey: "stock"
    },

    
    {
      header: "Actions",
      cell: (info) => (
        <>
          <button
            className="btn btn-sm btn-primary me-2"
            onClick={() => onEdit(info.row.original)}
          >
            Update
          </button>

          <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(info.row.original._id)}
          >
            Delete
          </button>
        </>
      )
    }

  ];

  const table = useReactTable({
    data: products,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <table className="table table-hover">

      <thead className="table-dark">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      <tbody>

        {loading
          ? Array(6).fill().map((_, i) => (
              <tr key={i}>
                <td colSpan="8">
                  <Skeleton height={40} />
                </td>
              </tr>
            ))
          : table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))
        }

      </tbody>

    </table>
  );
};

export default ProductTable;