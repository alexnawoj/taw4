import Controller from '../interfaces/controller.interface';
import { Request, Response, NextFunction, Router } from 'express';
import { checkPostCount } from '../middlewares/checkPostCount.middleware';
import DataService from '../modules/services/data.service';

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

        this.router.post(`${this.path}/:num`, checkPostCount, this.getNPosts);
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

    private addData = async (request: Request, response: Response, next: NextFunction) => {
        const {title, text, image} = request.body;
     
        const readingData = {
            title,
            text,
            image
        };
     
        try {
            await DataService.createPost(readingData);
            response.status(200).json(readingData);
        } catch (error) {
            console.log('eeee', error)
     
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({error: 'Invalid input data.'});
        }
     }
     

     private deletePost = async (request: Request, response: Response, next: NextFunction) => {
        const { id } = request.params;
        await DataService.deleteData({_id: id});
        response.sendStatus(200);
     };
     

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