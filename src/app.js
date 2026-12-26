import express from "express";


// application entry point
const app = express();

// json parser middleware
app.use(express.json());

// in-memory storage
const products = [];

let nextId = 1;

// create a product
app.post("/create-product", (req, res) => {

    const { name, price } = req.body ?? {};

    // guard clause
    if (typeof name !== 'string' || !name.trim() || typeof price !== 'number' || price < 0) {
        return res.status(400).json(
            { error: 'name and a valid price are required' }
        );
    }

    const product = { id: nextId++, name, price };

    products.push(product);

    res.status(201).json(product);

});

// get a product by ID
app.get("/product/:id", (req, res) => {

    const product = products.find((p) => p.id === Number(req.params.id));

    if (!product) return res.status(404).json({ error: 'Product not found' });

    res.json(product);

});

// get all products
app.get("/products", (req, res) => {

    res.json(products);

});

// update a product
app.patch("/product/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) return res.status(404).json({ error: "Product not found" });

    const { name = product.name, price = product.price } = req.body ?? {};

    if (typeof name !== "string" || !name.trim() || typeof price !== "number" || price < 0) {
        return res.status(400).json({ error: "Invalid name or price" });
    }

    product.name = name;

    product.price = price;

    res.json(product);
});

// delete a product
app.delete("/product/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ error: "Product not found" });

    products.splice(index, 1);
    
    res.sendStatus(204);
});

export default app;