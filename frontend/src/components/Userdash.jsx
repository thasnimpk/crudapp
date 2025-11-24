import React, { useEffect, useState } from "react";
import axios from "axios";

function Userdash() {
  const [products, setProducts] = useState([]); 
  const [error, setError] = useState("");
  const [category,setcategory]=useState("all")

  useEffect(() => {
    // ✅ Use GET instead of POST for fetching
    axios
      .post("http://localhost:5000/Admin/allproducts",{category:category})
      .then((response) => {
        console.log("Fetched products:", response.data);
        setProducts(response.data.products || []); // ✅ Safely handle undefined
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please check backend connection.");
      });
  }, [category]);

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* ✅ Header */}
      <div className="h-[60px] w-full bg-slate-600 flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <h1 className="text-3xl font-bold text-white">Liora</h1>
          <ul className="flex items-center gap-8">
            <li onClick={()=>setcategory("Women")} className="text-white hover:text-gray-200 cursor-pointer">Women</li>
            <li onClick={()=>setcategory("men")}  className="text-white hover:text-gray-200 cursor-pointer">Men</li>
            <li onClick={()=>setcategory("child")}  className="text-white hover:text-gray-200 cursor-pointer">Child</li>
          </ul>
        </div>

        <div className="flex items-center">
          <input
            type="search"
            placeholder="Search..."
            className="px-4 py-1 rounded border border-gray-300"
          />
        </div>
      </div>

      {/* ✅ Products Section */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {error && (
          <p className="col-span-full text-center text-red-500 font-semibold">
            {error}
          </p>
        )}

        {products.length === 0 && !error && (
          <p className="col-span-full text-center text-gray-500">
            No products available.
          </p>
        )}

        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center hover:shadow-lg transition-all"
          >
            <img
              src={product.image || "https://via.placeholder.com/150"}
              alt={product.name}
              className="w-40 h-40 object-cover rounded-lg"
            />
            <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
            <p className="text-gray-600">{product.category}</p>
            <p className="text-teal-600 font-bold">₹{product.price}</p>
            <p className="text-sm text-gray-500 mt-1 text-center">
              {product.discription}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Userdash;
