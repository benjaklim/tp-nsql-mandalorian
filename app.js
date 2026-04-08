const express = require('express');
const Redis = require('ioredis');
const path = require('path');

const app = express(); 
const redis = new Redis();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 1. LISTAR CAPÍTULOS
app.get('/capitulos', async (req, res) => {
    try {
        let lista = [];
        for (let i = 1; i <= 24; i++) {
            const info = await redis.hgetall(`info:capitulo:${i}`);
            const estado = await redis.get(`estado:capitulo:${i}`);
            lista.push({
                id: i,
                titulo: info.titulo || `Capítulo ${i}`,
                estado: estado || 'disponible'
            });
        }
        res.json(lista);
    } catch (err) {
        res.status(500).send("Error en Redis");
    }
});

// 2. RESERVAR
app.post('/reservar/:id', async (req, res) => {
    const id = req.params.id;
    await redis.set(`estado:capitulo:${id}`, 'reservado', 'EX', 240);
    res.send("Reservado");
});

// 3. PAGAR
app.post('/pagar', async (req, res) => {
    const { numero } = req.body;
    await redis.set(`estado:capitulo:${numero}`, 'alquilado', 'EX', 86400);
    res.json({ mensaje: "Pagado" });
});

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});