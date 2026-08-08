require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Ticket = require('./models/Ticket');

const app = express();
app.use(cors());
app.use(express.json()); 

// Configuración de la Base de Datos
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a la base de datos MongoDB Atlas en la Nube'))
    .catch(err => console.error('Error conectando a MongoDB Atlas:', err));

// Endpoints (API REST)

// 1. GET /tickets: Para listar todos los incidentes
app.get('/tickets', async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los tickets', error });
    }
});

// 2. GET /tickets/:id: Para buscar un ticket específico
app.get('/tickets/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) return res.status(404).json({ mensaje: 'Ticket no encontrado' });
        res.status(200).json(ticket);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar el ticket', error });
    }
});

// 3. POST /tickets: Para registrar un nuevo incidente
app.post('/tickets', async (req, res) => {
    try {
        const nuevoTicket = new Ticket(req.body);
        const ticketGuardado = await nuevoTicket.save();
        res.status(201).json(ticketGuardado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear el ticket', error });
    }
});

// 4. PUT /tickets/:id: Para actualizar el estado o detalles
app.put('/tickets/:id', async (req, res) => {
    try {
        const ticketActualizado = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!ticketActualizado) return res.status(404).json({ mensaje: 'Ticket no encontrado' });
        res.status(200).json(ticketActualizado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar el ticket', error });
    }
});

// 5. DELETE /tickets/:id: Para eliminar un registro
app.delete('/tickets/:id', async (req, res) => {
    try {
        const ticketEliminado = await Ticket.findByIdAndDelete(req.params.id);
        if (!ticketEliminado) return res.status(404).json({ mensaje: 'Ticket no encontrado' });
        res.status(200).json({ mensaje: 'Ticket eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el ticket', error });
    }
});

// Iniciar servidor en el puerto 3000
app.listen(3000, () => {
    console.log(`Servidor API REST corriendo en http://localhost:3000`);
});