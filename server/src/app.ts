import express from 'express'
import type { Express } from 'express'
import routes from './routes/index.js'
import { errorMiddleware } from './middleware/error.middleware.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app: Express = express()

app.use(cookieParser());
app.use(
  cors({
    origin: ["https://loveyouprecious.com","http://localhost:5173"],
    credentials: true,
  }),
);

app.use(express.json());

app.use('/api', routes);
app.use(errorMiddleware);
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

export default app