import express from 'express';
import { config } from './config'
import Controller from './interfaces/controller.interface'
import bodyParser from 'body-parser';
import morgan from 'morgan';

class App {
  public app: express.Application;

  constructor(controllers: Controller[]) {
    this.app = express();
    this.app.use(express.json());
    this.initializeControllers(controllers);
    this.initializeMiddleware();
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
    this.app.use(morgan('dev'));
  }
}

export default App;
