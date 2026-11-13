import Controller from '../interfaces/controller.interface';
import { Request, Response, NextFunction, Router } from 'express';

let testArr = [4,5,6,3,5,3,7,5,13,5,6,4,3,6,3,6];

class PostController implements Controller {
    public path = '/api/post';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/posts`, this.getAll);
        this.router.get(`${this.path}/:id`, this.getPost);
        this.router.get(`${this.path}/post/:num`, this.getNPosts);

        this.router.post(`${this.path}/post`, this.addData);

        this.router.delete(`${this.path}/post/:id`, this.deletePost);
        this.router.delete(`${this.path}/posts`, this.deleteAll);
    }

    // TODO catching shouldn't return always 400
    private getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.status(200).json(testArr);
        }
        catch {
            res.status(400);
        }
        
    }

    private getPost = async (req: Request, res: Response) => {
        try {
            const data: number[] = req.body;
            const id: number = Number(req.params);

            res.status(200).json(data[id]);
        }
        catch {
            res.status(400);
        }
    }

    private getNPosts = async (req: Request, res: Response) => {
        try {
            const data: number[] = req.body;
            const n: number = Number(req.params);
            const posts = [];

            for (let i = 0; i < n; i++) {
                posts.push(data[i]);
            }

            res.status(200).json(posts)
        }
        catch {
            res.status(400)
        }
    }

    private addData = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = req.body;
            const { elem } = req.params;

            data.push(elem);

            res.status(200).json(data);
        }
        catch {
            res.status(400);
        }
        
    }

    private deletePost = async (req: Request, res: Response) => {
        try {
            const data: number[] = req.body;
            const id: number = Number(req.params);

            res.status(200).json(data[id]);
        }
        catch {
            res.status(400);
        }
    }

    private deleteAll = async (req: Request, res: Response) => {
        try {
            let data = req.body;
            data = [];

            res.status(200).json(data)
        }
        catch {
            res.status(400)
        }
    }
}

export default PostController;