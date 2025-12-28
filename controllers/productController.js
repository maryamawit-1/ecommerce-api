const Product = require('../models/productModel');
const getProducts = async(req, res)=>{
    try {
        const products= await Product.getAll();
        res.status(200).json({
            status:"success",
            message: "Fetched All Products",
            data: products,
            statusCode: 200,
        });
    } catch (error) {
        console.error("Get All Product Error: ", error);
        res.status(500).json({status : "error",
                message: "Internal Server Error",
                error: error.message,
                statusCode: 500}

        ) }
}

const getProduct= async(req, res)=>{
    try {
        const product= await Product.getById(req.params.id);
        if(!product){
            return res.status(404).json({
                status: "error",
                message: "Product ID not Found",
                statusCode: 404,
            })
        }
        res.status(200).json({
            status:"success",
            message: "Fetched By ID Product",
            data: product,
            statusCode: 200,
        });
    } catch (error) {
        console.error("Get Product Error: ", error);
        res.status(500).json({status : "error",
                message: "Internal Server Error",
                error: error.message,
                statusCode: 500}
        )
    }
}

const createProduct= async(req, res)=>{
        try {
            const{name, price, description, stock}= req.body;

            const product= await Product.create(name, price, description, stock);
            res.status(200).json({
            status:"success",
            message: "Product Added Successfully!..",
            data: product,
            statusCode: 200,
        });
        } catch (error) {
           console.error("Create Product Error: ", error);
            res.status(500).json({status : "error",
                message: "Internal Server Error",
                error: error.message,
                statusCode: 500}
        )
        }
}

const updateProduct= async(req, res)=>{
    try {
         const{name, price, description, stock}= req.body;

            const product= await Product.update(req.params.id, name, price, description, stock);
            res.status(200).json({
            status:"success",
            message: "Product Updated Successfully!..",
            data: product,
            statusCode: 200,
        });
    } catch (error) {
         console.error("Update Product Error: ", error);
            res.status(500).json({status : "error",
                message: "Internal Server Error",
                error: error.message,
                statusCode: 500}
        )
    }
}

const deleteProduct= async(req, res)=>{
    try {
        const product= await Product.remove(req.params.id);
        res.status(200).json({
            status:"success",
            message: "Product Deleted Successfully!..",
            data: product,
            statusCode: 200,
        });
    } catch (error) {
        console.error("Delete Product Error: ", error);
            res.status(500).json({status : "error",
                message: "Internal Server Error",
                error: error.message,
                statusCode: 500}
        )
    }
}
module.exports= {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}
