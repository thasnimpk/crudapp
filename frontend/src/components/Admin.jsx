import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

import imag2 from "../assets/icons8-user-30.png";
import imag3 from "../assets/icons8-cardboard-box-50.png";
import imag4 from "../assets/icons8-logout-64.png";
import { useEffect } from "react";
import axios from "axios";

function Admin({ option }) {
  const [user, setUser] = useState(false);
  const [edit, setedit] = useState(false);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [users, setusers] = useState([]);
  const [ename, setename] = useState("");
  const [eemail, seteemail] = useState("");
  const [epassword, setepassword] = useState("");
  const [selected, setselected] = useState([]);
  const [deleted, setdeleted] = useState(0);
  const [sidebar, setsidebar] = useState(0);
  const [products, setProducts] = useState([]);
const [addProduct, setAddProduct] = useState(false);
const [productName, setProductName] = useState("");
const [productDesc, setProductDesc] = useState("");
const [productprice, setProductprice] = useState("");
const [productcat, setProductcat] = useState("");
const [deletepro, setdeletepro] = useState(0);
const [editProduct, setEditProduct] = useState(false);
const [selectedProduct, setSelectedProduct] = useState([]);
const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef();

  const handleInputClick = () => {
    // Trigger hidden file input click
    fileInputRef.current.click();
  };


  useEffect(() => {
    axios
      .get("http://localhost:5000/Admin/allusers")
      .then((response) => {
        setusers(response.data.user);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [user, edit, deleted]);


useEffect(() => {
  axios.get("http://localhost:5000/Admin/allproducts")
    .then((response) => setProducts(response.data.products))
    .catch((err) => console.log(err));
}, [addProduct, editProduct, deletepro]);



  const handleclick = async () => {
    
    const response = await axios.post("http://localhost:5000/Admin/add", {
      name,
      email,
      password
    });
    if (response.data.success == true) {
      setUser(false);
    }
  };

  const handleedit = async () => {
    const sEmail = selected.email;
    const response = await axios.post("http://localhost:5000/Admin/edit", {
      ename,
      eemail,
      epassword,
      sEmail,
    });
    if (response.data.success == true) {
      setedit(false);
    }
  };

  const handledelete = async (useremail) => {
    const response = await axios.post("http://localhost:5000/Admin/deleted", {
      email: useremail,
    });
    if (response.data.success == true) {
      setdeleted(deleted + 1);
    }
  };



  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "newimage"); // unsigned preset
    data.append("cloud_name", "dkiyuvube");

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/dkiyuvube/image/upload`,
        {
          method: "POST",
          body: data,
        }
      );

      const json = await res.json();
      console.log("Uploaded:", json);
      setImageUrl(json.secure_url);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };



 const handleaddpro = async () => {
  const response = await axios.post("http://localhost:5000/Admin/addproduct", {
    name: productName,
    price: productprice,
    category:productcat,
    discription:productDesc,
    image:imageUrl
  });
  if (response.data.success) {
    setAddProduct(false);
  }
};


const handleEditProduct = async () => {
  try {
    if (!selectedProduct?._id) {
      alert("No product selected to edit!");
      return;
    }

    const sProduct = selectedProduct?.name || ""; // ✅ Safe access
    console.log(sProduct);
    

    const response = await axios.post("http://localhost:5000/Admin/editproduct", {
      id: selectedProduct._id,
      name: productName,
      price: productprice,
      category: productcat,
      description: productDesc,
      sProduct
    });

    if (response.data.success) {
      alert("Product updated successfully!");
      setEditProduct(false);
    } else {
      alert(response.data.message || "Failed to update product.");
    }
  } catch (error) {
    console.error("Error updating product:", error);
    alert("Something went wrong while updating the product.");
  }
};


const handleDeleteProduct = async (id) => {
  const response = await axios.post("http://localhost:5000/Admin/deleteproduct", { id });
  if (response.data.success) {
    setdeletepro(deletepro + 1);
  }
};


  return (
    <>
      <div className="h-screen w-full bg-linear-to-br from-teal-100 via-slate-200 to-gray-200 flex font-sans">
        <div className="w-[10%] h-full bg-linear-to-b from-teal-700 via-slate-800 to-gray-900 flex flex-col justify-center items-center space-y-12 shadow-xl">
          <img
            onClick={() => setsidebar(0)}
            src={imag2}
            alt="User Icon"
            className="w-10 h-10 hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <img
            onClick={() => setsidebar(1)}
            src={imag3}
            alt="Box Icon"
            className="w-10 h-10 hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <Link to="/">
            <img
              src={imag4}
              alt="Logout Icon"
              className="w-10 h-10 hover:scale-110 transition-transform duration-300 cursor-pointer"
            />
          </Link>
        </div>

 {sidebar==0?(
                  <div className="flex-1 flex flex-col p-10 space-y-8">
          <div className="flex justify-between items-center">
            <button
              onClick={() => setUser(true)}
              className="px-5 py-2 bg-linear-to-r from-teal-600 to-slate-700 text-white rounded-lg shadow-  hover:scale-105 transition-transform duration-300"
            >
              + Add User
            </button>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-5">
            <table className="w-full border-collapse text-center text-gray-700">
              <thead>
                <tr className="bg-slate-300 text-slate-900 h-12">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Password</th>
                  <th className="px-7 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((users, index) => (
                  <tr
                    key={index}
                    className="h-[60px] hover:bg-gray-400 text-black"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{users.name}</td>
                    <td className="px-4 py-2">{users.email}</td>
                    <td className="px-4 py-2">{users.password}</td>
                    <td className="px-4 py-2">
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => {
                            setedit(true);
                            setselected(users);
                            setename(users.name);
                            seteemail(users.email);
                            setepassword(users.password);
                          }}
                          className="bg-blue-600 text-white rounded px-4 py-2 text-sm hover:bg-blue-700 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handledelete(users.email)}
                          className="bg-red-600 text-white rounded px-4 py-2 text-sm hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        ):(
      
                  <div className="flex-1 flex flex-col p-10 space-y-8">
          <div className="flex justify-between items-center">
            <button
            onClick={()=>setAddProduct(true)}
            
              className="px-5 py-2 bg-linear-to-r from-teal-600 to-slate-700 text-white rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
            >
              + Add products
            </button>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-5">
            <table className="w-full border-collapse text-center text-gray-700">
              <thead>
                <tr className="bg-slate-300 text-slate-900 h-12">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">product</th>
                  <th className="px-4 py-2">price</th>
                  <th className="px-4 py-2">category</th>
                 
                  <th className="px-7 py-2">Discription</th>
                  <th className="px-7 py-2">Action</th>
                  <th className="px-7 py-2">Image</th>
                </tr>
              </thead>
              <tbody>
                {
                  products.map((product,index)=>(
                  <tr key={index}
                 
                    className="h-[60px] hover:bg-gray-400 text-black w-full"
                  >
                    <td className="px-4 py-2">{index+1}</td>
                    <td className="px-4 py-2">{product.name}</td>
                    <td className="px-4 py-2">{product.price}</td>
                    <td className="px-4 py-2">{product.category}</td>
                    <td className="px-4 py-2">{product.discription}</td>
                    <td className="px-4 py-2">
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => {
    setEditProduct(true);
    setSelectedProduct(product);
    setProductName(product.name);
    setProductprice(product.price);
    setProductcat(product.category);
    setProductDesc(product.discription);
  }}
                           
                          
                          className="bg-blue-600 text-white rounded px-4 py-2 text-sm hover:bg-blue-700 transition"
                        >
                          Edit
                        </button>
                        <button
                               onClick={() => handleDeleteProduct(product._id)}
                          className="bg-red-600 text-white rounded px-4 py-2 text-sm hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                    <td>
                      <img src={product.image} alt="" />
                    </td>
                  </tr>
                  ))
                }
                

               
              </tbody>
            </table>
          </div>
        </div>
        )}


      </div>

      {user && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl p-6 relative">
            <button
              onClick={() => setUser(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
              Create User
            </h3>

            <div className="flex flex-col items-center gap-4">
              <input
                onChange={(e) => setname(e.target.value)}
                type="text"
                placeholder="Enter name"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
              <input
                onChange={(e) => setemail(e.target.value)}
                type="email"
                placeholder="Enter Email"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
              <input
                onChange={(e) => setpassword(e.target.value)}
                type="password"
                placeholder="password"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
            </div>

            <div className="flex justify-center mt-6">
              <button
                onClick={handleclick}
                className="h-[50px] w-[70%] bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {edit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl p-6 relative">
            <button
              onClick={() => setedit(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
              {" "}
              Create User{" "}
            </h3>

            <div className="flex flex-col items-center gap-4">
              <input
                value={ename}
                onChange={(e) => setename(e.target.value)}
                type="text"
                placeholder="Enter Username"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
              <input
                value={eemail}
                onChange={(e) => seteemail(e.target.value)}
                type="email"
                placeholder="Enter Email"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
              <input
                value={epassword}
                onChange={(e) => password(e.target.value)}
                type="password"
                placeholder="Enter password"
                className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
              />
            </div>

            <div className="flex justify-center mt-6">
              <button
                onClick={handleedit}
                className="h-[50px] w-[70%] bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      




     {addProduct && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl p-6 relative">
      <button
        onClick={() => setAddProduct(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
        aria-label="Close"
      >
        ✕
      </button>

      <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
        Add Product
      </h3>

      <div className="flex flex-col items-center gap-4">
        <input
          onChange={(e) => setProductName(e.target.value)}
          type="text"
          placeholder="Product name"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          onChange={(e)=>setProductprice(e.target.value)}
          type="text"
          placeholder="Price"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          onChange={(e)=>setProductcat(e.target.value)}
          type="text"
          placeholder="category"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          onChange={(e) => setProductDesc(e.target.value)}
          type="text"
          placeholder="Description"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
<div className="flex flex-col items-center gap-3">
      {/* Text input (clickable) */}
      <input
        type="text"
        placeholder="Click to upload image"
        value={imageUrl}
        readOnly
        onClick={handleInputClick}
        className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500 cursor-pointer"
      />

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Image preview */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Uploaded"
          className="w-32 h-32 object-cover rounded-lg mt-2"
        />
      )}
    </div>

        <div className="flex justify-center mt-6 w-full">
          <button
          onClick={handleaddpro}
            className="h-[50px] w-[70%] bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition-all"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
)}
{editProduct && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl p-6 relative">
      <button
        onClick={() => setEditProduct(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
        aria-label="Close"
      >
        ✕
      </button>

      <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
        Edit Product
      </h3>

      <div className="flex flex-col items-center gap-4">
        <input
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          type="text"
          placeholder="Product name"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          value={productprice}
          onChange={(e) => setProductprice(e.target.value)}
          type="text"
          placeholder="Price"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          value={productcat}
          onChange={(e) => setProductcat(e.target.value)}
          type="text"
          placeholder="Category"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />
        <input
          value={productDesc}
          onChange={(e) => setProductDesc(e.target.value)}
          type="text"
          placeholder="Description"
          className="w-[80%] h-[45px] border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-gray-500"
        />

        <div className="flex justify-center mt-6 w-full">
          <button
            onClick={handleEditProduct}
            className="h-[50px] w-[70%] bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition-all"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  </div>
)}


    </>
  );
}

export default Admin;
