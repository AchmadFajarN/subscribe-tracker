import express from 'express';
import { PORT } from './config/env.js';
import connectToDatabase from './database/monggodb.js';
import cookieParser from 'cookie-parser';
// routes
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';
import subscriptionRouter from './routes/subscription.route.js';
// error middleware
import errorMiddleware from './middleware/error.middleware.js';
// arcjet
import arcjetMiddleware from './middleware/arcjet.middleware.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(arcjetMiddleware);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to subscriber tracker API')
});

app.listen(PORT, async () => {
    console.log('Server are runing in port', PORT);
    await connectToDatabase();
});

export default app;