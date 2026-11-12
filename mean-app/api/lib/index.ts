import App from './app';
import IndexController from './controllers/IndexController';

const app: App = new App([
  new IndexController()
]);

app.listen();
