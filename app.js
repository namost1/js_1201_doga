import express from "express"
import * as db from "./data/db.js"

const app = express()
app.use(express.json())

app.get("/api/products", (req,res) => {
    const product = db.getAllProduct()
    return res.status(200).json(product)
})

app.post("/api/products", (req,res) => {
    const {name, price, amount} = req.body
    if(!name || !price || !amount){
        return res.status(400).json("adjon meg minden adatot")
    }
    db.createProduct(name, price, amount)
    return res.status(201).json("termek sikeresen hozzaadva")
})

app.put("/api/products", (req,res) => {
    const id = +req.params.id
    const product = db.getProductById(id)
    if(!product){
        return res.status(404).json("nincs ilyen termek")
    }
    const {name, price, amount} = req.body
    if(!name || !price || !amount){
        return res.status(400).json("adjon meg minden adatot")
    }
    db.updateProduct(name, price, amount, id)
    return res.status(200).json("termek sikeresen frissitve")
})

app.listen(3311, () => {
    console.log("server runs on port 3311")
})

export default app