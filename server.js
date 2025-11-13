const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pontosRoutes = require("./src/routes/pontosRoutes");
app.use("/pontos", pontosRoutes);

const PORT = process.env.PORT || 3060;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
