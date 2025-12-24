import express from 'express';
import dotenv from 'dotenv';
import userRoutes from "./routes/userRoutes.js";
import categoriesRoute from "./routes/categoriesRoute.js";
import productsRoute from "./routes/productsRoute.js";


dotenv.config();

const app = express();
app.use(express.json());


app.use('/users', userRoutes);
app.use("/categories", categoriesRoute);
app.use("/products", productsRoute);


app.listen(process.env.port, () => {
    console.log(`Server berjalan di http://localhost:${process.env.port}`);
});