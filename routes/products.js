const express= require('express')
const router= express.Router();

const{getProducts, getProduct, createProduct, updateProduct, deleteProduct}= require('../controllers/productController')

router.get('/get-products', getProducts)
router.get('/get-product/:id', getProduct)
router.post('/add-product', createProduct);
router.put('/update-product/:id', updateProduct);
router.delete('/delete-product/:id', deleteProduct);
module.exports= router