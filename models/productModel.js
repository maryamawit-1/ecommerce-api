const pool = require('../db/dbConfig');

const Product={
    getAll: async()=>{
        const[rows]= await pool.query("SELECT * FROM Products");
        return rows
    },

    getById: async(id)=>{
        const[rows]= await pool.query("SELECT * FROM Products WHERE ID=?", [id]);
        return rows[0];
    },

    create: async(name, price,description ,stock )=>{
        const[result]= await pool.query("INSERT INTO Products(name, price, description, stock) VALUES(?, ?, ?, ?)" ,[name, price, description, stock]);
        return {id: result.insertId, name, price, description, stock};
    },

    update: async(id, name, price, description, stock)=>{
        await pool.query("UPDATE Products SET name=?, price=?, description=?, stock=? WHERE id=?", [name, price, description, stock, id])
        return {id, name, price, description, stock};
    },

    remove: async(id)=>{
        await pool.query("DELETE FROM Products WHERE id=?", [id]);
        return {message : "Product Deleted Successfully!..."}
    }

};

module.exports= Product