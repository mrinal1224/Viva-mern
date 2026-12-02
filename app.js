import express from 'express';


const app = express();

app.use(express.json({
    limit: '10mb'
}));



// ROUTES:
import registrationRoutes from './routes/registrationRoutes.route.js';
app.use('/api/registrations', registrationRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
 app.use((err, req, res, next) => {
    let statusCode = err.statusCode ||500;
    if (err.name === 'ValidationError') statusCode = 400;
    res.status(statusCode).json({ message: err.message || 'Internal Server Error' });
});

export default app;