import express from 'express';
import type { Controller } from './interfaces/controller.interface';
declare class App {
    app: express.Application;
    constructor(controllers: Controller[]);
    private initializeControllers;
    listen(): void;
}
export default App;
//# sourceMappingURL=app.d.ts.map