import express from 'express';
import routes from './routes/index.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use('/api', routes);
app.use(errorMiddleware);
export default app;
//# sourceMappingURL=app.js.map