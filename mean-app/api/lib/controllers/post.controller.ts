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
        this.router.get(`${this.path}/posts`, this.getAll); //works
        this.router.get(`${this.path}/:id`, this.getPost); //works
        this.router.get(`${this.path}/post/:num`, this.getNPosts); //works

        this.router.post(`${this.path}/post`, this.addData); //works

        this.router.delete(`${this.path}/post/:id`, this.deletePost); //works
        this.router.delete(`${this.path}/posts`, this.deleteAll); //works
    }


    private getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            return res.status(200).json(testArr);
        }
        catch (error) {
            console.error('Error in getAll:', error);
            next(error);
        }
    }

    private getPost = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const id: number = Number(req.params.id);

        if(isFinite(id) && id < testArr.length && id >= 0) {

            return res.status(200).json(testArr[id]);

        } else throw new Error;
    }
    catch (error) {
        console.error('Error in getPost:', error);
        return next(error);
    }
};

    private getNPosts = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const num: number = Number(req.params.num);

            if (isFinite(num) && num < testArr.length && num >= 0) {
                const posts = [];

                for (let i = 0; i < num; i++) {
                    posts.push(testArr[i]);
                }

                res.status(200).json(posts)
                
            } else throw new Error;
        }
        catch (error) {
            console.error('Error in getNPosts:', error);
            return next(error);
        }
    }

    private addData = async (req: Request, res: Response, next: NextFunction) => {
        try {

            const elem: unknown = req.body.elem;

            if(typeof elem === 'number' && Number.isFinite(elem)) {

                testArr.push(elem);
                return res.status(201).json(testArr);

            } else throw new Error;
        }
        catch (error) {
            console.error('Error in addData:', error);
            return next(error);
        }
        
    }

    private deletePost = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id: number = Number(req.params.id);

            if(typeof id == 'number' && isFinite(id) && id < testArr.length && id >= 0) {

                testArr.splice(id, 1);
                res.status(200).json(testArr);

            } else throw new Error;
        }
        catch (error) {
            console.error('Error in deletePost:', error);
            return next(error);
        }
    }

    private deleteAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            testArr = [];
            res.status(200).json(testArr);
        }
        catch (error) {
            console.error('Error in deleteAll:', error);
            return next(error);
        }
    }
}

export default PostController;
