const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT ||3000

app.use(cors());
app.use(express.json())

// middleware

// const uri = "mongodb+srv://simpleDBUser:<db_password>@cluster0.lnfp781.mongodb.net/?appName=Cluster0";
const uri = "mongodb+srv://smartdbUser:PgoGMM4EhdUTea8Y@cluster0.lnfp781.mongodb.net/?appName=Cluster0";


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    await client.connect();


    const db = client.db("smart_db");
    const productscollection = db.collection("products");


    //post
    app.post('/products', async(req,res) => {
        const newProduct = req.body;
        const result = await productscollection.insertOne(newProduct)
        res.send(result);

    })

    // Patch
    app.patch('/products/:id', async(req,res) =>{
        const id = req.params.id;
        const updatedProducts = req.body;
        const query = { _id: new ObjectId(id) }
        
        const update = {
            $set : {
                name: updatedProducts.name,
                price: updatedProducts.price,
            }
        }
        
        const result = await productscollection.updateOne(query,update)

        res.send(result);
    })

    // Get
    app.get('/products/:id', async (req,res) =>{
        const id = req.params.id;
        const query = { _id: new ObjectId(id)}
        const result = await productscollection.findOne(query)
        res.send(result);
    })


    // find
    app.get('/products', async (req, res) =>{
        const cursor = productscollection.find();
        const result = await cursor .toArray();
        res.send(result);
    })

    // Delete
    app.delete('/products/:id', async(req,res) => {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) }
        const result = await productscollection.deleteOne(query)
        res.send(result);
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);






app.get('/', (req, res) => {
  res.send('Smart Server is Running')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
