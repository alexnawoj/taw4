import Controller from '../interfaces/controller.interface';
import { Request, Response, NextFunction, Router } from 'express';
import { checkPostCount } from '../middlewares/checkPostCount.middleware'
import DataService from '../modules/services/data.service';

let testArr = [4,5,6,3,5,3,7,5,13,5,6,4,3,6,3,6];

class PostController implements Controller {
    public path = '/api/post';
    public router = Router();
    public dataService = new DataService();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/posts`, this.getAll); //works
        this.router.get(`${this.path}/:id`, checkPostCount, this.getPost); //works
        this.router.get(`${this.path}/post/:num`, checkPostCount, this.getNPosts); //works

        this.router.post(`${this.path}/post`, this.addData); //works

        this.router.delete(`${this.path}/post/:id`, checkPostCount, this.deletePost); //works
        this.router.delete(`${this.path}/posts`, this.deleteAll); //works
    }


    private getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const allData = await this.dataService.query({});
            res.status(200).json(allData);
        } catch(error) { next(error); }
    }

    private getPost = async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      if (typeof id === 'string' && id !== '') {
        const allData = await this.dataService.query({ _id: id});
        res.status(200).json(allData);
      } else res.status(400);
    }

    private getNPosts = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const num = Number(req.params.num);

            if (!Number.isInteger(num) || num < 1 || num > 14) {
                return res.status(400).json({
                    error: 'Invalid number of posts'
                });
            }

            const posts = await this.dataService.getNPosts(num);

            return res.status(200).json(posts);
        } catch (error) {
            next(error);
        }
    };

    private addData = async (req: Request, res: Response, next: NextFunction) => {

      const { title, text, image } = req.body;

      const readingData = {
        title,
        text,
        image
      };

      try {
        await this.dataService.createPost(readingData);
        res.status(200).json(readingData);
      } catch (error: any) {
          console.log('eee', console.error);
          console.error(`Validation Error: ${error.message}`);
          res.status(400).json({ error: 'Invalid input data.' });
      }
    }

    private deletePost = async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      if (typeof id === 'string') {
        await this.dataService.deleteData({ _id: id });
        res.sendStatus(200);
      } else res.sendStatus(400);
    }

    private deleteAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.dataService.deleteData({});
            res.sendStatus(200);
      } catch(error) { next(error); }
  }
}

export default PostController;
