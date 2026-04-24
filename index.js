const express = require("express");
const app = express();

// Puerto (Render lo asigna automáticamente)
const PORT = process.env.PORT || 3000;

// Ruta principal
app.get("/", (req, res) => {
    const hora = new Date().toLocaleString();
    const ip = req.ip;

    res.send(`
        <h1>Hola Mundo en la Nube ☁️</h1>
        <h1>CRISTIAN PERALTA ☁️</h1>
        <p><b>Hora del servidor:</b> ${hora}</p>
        <p><b>Tu IP:</b> ${ip}</p>
    `);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});