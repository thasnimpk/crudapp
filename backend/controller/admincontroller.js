import userModel from "../models/users.js";
import productModel from "../models/productModel.js";

const lemail = "liya@gmail.com";
const eepass = "liya123";




const login = (req, res) => {
  const { email, password } = req.body;
  if (email === lemail && password === eepass) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
};
// const userlogin = (req, res) => {
//   const { uemail, upassword } = req.body;
//   if (uemail=== ) {
//     res.json({ success: true });
//   } else {
//     res.json({ success: false });
//   }
// };


const userlogin = async (req, res) => {
  const { uemail, upassword } = req.body;
  console.log(uemail,upassword);
  
  const users = await userModel.findOne({email:uemail,password:upassword});
  if(users){
    res.json({success:true});
  }else{
       res.json({success:false});

  }
};


const add = (req, res) => {
  const { name, email, password } = req.body;
  const user = new userModel({ name, email,password });
  user.save()
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error adding user:", err);
      res.json({ success: false });
    });
};

const allusers = async (req, res) => {
  const users = await userModel.find({});
  res.json({ user: users });
};

const edit = (req, res) => {
  const { ename, eemail, sEmail,epassword } = req.body;
  userModel
    .updateOne({ email: sEmail }, { $set: { name: ename, email: eemail,password:epassword } })
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error editing user:", err);
      res.json({ success: false });
    });
};

const deleted = (req, res) => {
  const { email } = req.body;
  userModel
    .deleteOne({ email })
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error deleting user:", err);
      res.json({ success: false });
    });
};



const addproduct = (req, res) => {
  const { name, category, price, discription,image } = req.body;

  const product = new productModel({ name, category, price, discription,image });
  product.save()
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error adding product:", err);
      res.json({ success: false });
    });
};

const allproducts = async (req, res) => {
  const products = await productModel.find({});
  res.json({ products });
};
const alluproducts = async (req, res) => {
  const{category}=req.body
  let products=[]
  if(category=="all"){
     products = await productModel.find({});
  }else{
     products = await productModel.find({category:category});
  }
 
  res.json({ products });
};


// ✅ Fixed editproduct controller
const editproduct = async (req, res) => {
  try {
    const { id, name, category, price, description, sProduct } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Product ID is required" });
    }

    const result = await productModel.updateOne(
      { name: sProduct },
      { $set: { name, category, price, description } }
    );

    if (result.modifiedCount === 0) {
      return res.json({ success: false, message: "No product found or no changes made" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Error editing product:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteproduct = (req, res) => {
  const { id } = req.body;
  productModel
    .deleteOne({ _id: id })
    .then(() => res.json({ success: true }))
    .catch((err) => {
      console.error("Error deleting product:", err);
      res.json({ success: false });
    });
};


export {
  login,
  add,
  allusers,
  edit,
  deleted,
  addproduct,
  allproducts,
  alluproducts,
  editproduct,
  deleteproduct,
  userlogin
};
