import express from 'express';
import { config } from './config'
import Controller from './interfaces/controller.interface'
import bodyParser from 'body-parser';
import morgan from 'morgan';
import { logRequest } from './middlewares/logger.middleware';
import mongoose from 'mongoose';
import { errorHandler } from './middlewares/errorHandler.middleware';

class App {
  public app: express.Application;

  constructor(controllers: Controller[]) {
    this.app = express();
    this.app.use(express.json());
    this.initializeMiddleware();
    this.initializeControllers(controllers);
    this.initializeErrorHandling();
    this.connectToDatabase();
  }

  private initializeControllers(controllers: Controller[]): void {
    controllers.forEach((controller) => {
      this.app.use('/', controller.router);
    });
  }

  public listen(): void {
    this.app.listen(config.port, () => {
      console.log(`App listening on the port ${config.port}`);
    });
  }

  private initializeMiddleware(): void {
    this.app.use(bodyParser.json());
    this.app.use(logRequest);
    // this.app.use(morgan('dev'));
  }

  private initializeErrorHandling(): void {
    this.app.use(errorHandler);
  }

  private async connectToDatabase(): Promise<void> {
    try {
      await mongoose.connect(config.databaseUrl);
      console.log('Connection with database established');
      } catch (error) {
        console.error('Error connecting to MongoDB', error)
      }

      mongoose.connection.on('error', (error) => {
        console.error('MongoDb connection error', error);
      });

      mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected');
      });

      process.on('SIGINT', async () => {
        await mongoose.connection.close();
        console.log('MongoDB connection closed due to app termination');
        process.exit(0);
      });

      process.on('SIGTERM', async () => {
        await mongoose.connection.close();
        console.log('MongoDB connection closed due to app termination');
        process.exit(0);
      });     
  }
}

export default App;
