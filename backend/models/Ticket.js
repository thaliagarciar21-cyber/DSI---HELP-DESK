const mongoose = require('mongoose');

// Diseño de la colección 
const TicketSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    descripcion: { type: String, required: true },
    categoria: { type: String, enum: ['Red', 'Hardware', 'Software'], required: true },
    prioridad: { type: String, enum: ['Alta', 'Media', 'Baja'], required: true },
    estado: { type: String, enum: ['Abierto', 'En Progreso', 'Cerrado'], default: 'Abierto' }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', TicketSchema);