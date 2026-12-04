import express from 'express';
import Controller from './interfaces/controller.interface';
declare class App {
    app: express.Application;
    constructor(controllers: Controller[]);
    private initializeControllers;
    listen(): void;
    private initializeMiddleware;
    private initializeErrorHandling;
    private connectToDatabase;
}
export default App;
//# sourceMappingURL=app.d.ts.map