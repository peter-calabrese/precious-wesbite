import express from 'express';
import routes from './routes/index.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
const app = express();
app.use(cookieParser());
app.use(cors({
    origin: 'https://loveyouprecious.com',
    credentials: true
}));
app.use(express.json());
app.use('/api', routes);
app.use(errorMiddleware);
BigInt.prototype.toJSON = function () {
    return this.toString();
};
export default app;
//# sourceMappingURL=app.js.map