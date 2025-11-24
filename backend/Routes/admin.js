import express from "express"
import { add,  addproduct,  allproducts,  alluproducts,  allusers, deleted,  deleteproduct,  edit,  editproduct,  login, userlogin } from "../controller/admincontroller.js"


const router=express()
router.post("/add", add);
router.get("/allusers", allusers);

router.post ("/login",login)
router.post ("/edit",edit)
router.post ("/deleted",deleted)
router.post ("/addproduct",addproduct)
router.get ("/allproducts",allproducts)
router.post("/editproduct",editproduct)
router.post("/deleteproduct",deleteproduct)
router.post("/userlogin",userlogin)
router.post("/allproducts", alluproducts);







export default router