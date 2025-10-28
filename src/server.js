import express from "express";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import productsRouter from './routers/products.router.js';


const startServer = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());


  app.use("/", productsRouter);



app.use(errorHandler);
app.use(notFoundHandler);

const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`Server running on ${port} port`));
}


export default startServer;