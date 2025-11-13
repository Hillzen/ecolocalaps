
require("dotenv").config();
const axios = require("axios");

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

exports.buscarPontos = async (req, res) => {
  const { endereco } = req.query;

  if (!endereco) {
    return res.status(400).json({ erro: "Endereço é obrigatório." });
  }

  try {

    const geoURL = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      endereco
    )}&key=${GOOGLE_API_KEY}`;

    const geoResponse = await axios.get(geoURL);
    const location = geoResponse.data.results[0]?.geometry.location;

    if (!location) {
      return res.status(404).json({ erro: "Endereço não encontrado." });
    }

    const { lat, lng } = location;

   
    // palavras-chave 
const keyword = "ponto de reciclagem|reciclagem|coleta de lixo|descarte de residuos";


const placesURL = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&keyword=${encodeURIComponent(keyword)}&key=${GOOGLE_API_KEY}`;

    const placesResponse = await axios.get(placesURL);

    const pontos = placesResponse.data.results.map((ponto) => ({
      nome: ponto.name,
      endereco: ponto.vicinity,
      localizacao: ponto.geometry.location,
    }));

    res.json({
      enderecoPesquisado: endereco,
      coordenadas: { lat, lng },
      pontos,
    });
  } catch (erro) {
    console.error("Erro ao buscar pontos:", erro.message);
    res.status(500).json({ erro: "Erro ao buscar pontos de coleta." });
  }
};
