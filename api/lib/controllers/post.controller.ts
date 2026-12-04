import Controller from '../interfaces/controller.interface';
import { Request, Response, NextFunction, Router } from 'express';
import { checkPostCount } from '../middlewares/checkPostCount.middleware'
import DataService from '../modules/services/data.service';
import { checkObjectId } from '../middlewares/checkObjectId.middleware'
import { validatePost } from '../middlewares/validatePost.middleware';

let testArr = [4,5,6,3,5,3,7,5,13,5,6,4,3,6,3,6];

class PostController implements Controller {
    public path = '/api/post';
    public router = Router();
    public dataService = new DataService();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/page`, this.getPaginated);
        this.router.get(`${this.path}/search`, this.searchPosts);
        this.router.get(`${this.path}/stats`, this.getStats);

        this.router.get(`${this.path}/posts`, this.getAll); //works
        this.router.get(`${this.path}/:id`, checkObjectId, this.getPost); //works
        this.router.get(`${this.path}/post/:num`, checkPostCount, this.getNPosts); //works

        this.router.post(`${this.path}/post`, validatePost, this.addData); //works

        this.router.delete(`${this.path}/post/:id`, checkObjectId, this.deletePost); //works
        this.router.delete(`${this.path}/posts`, this.deleteAll); //works

        this.router.put(`${this.path}/:id`, checkObjectId, validatePost, this.updatePost);

        this.router.patch(`${this.path}/:id`, checkObjectId, validatePost, this.patch);
    }


    private getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const allData = await this.dataService.query({});
            res.status(200).json(allData);
        } catch(error) { next(error); }
    }

    private getPost = async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;

      if (typeof id !== 'string' || id === '')
        return res.status(200).json({ error: "Niepoprawny ID." });

      try {
        const post = await this.dataService.query({ _id: id});

        if (post.length === 0)
          return res.status(404).json({ error: "Post nie istnieje."});

        res.status(200).json(post);
      } catch (error) {
         next(error); 
      }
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
            res.status(400).json({error: 'eee'});
        }
    };

    private addData = async (req: Request, res: Response, next: NextFunction) => {
      try {
        await this.dataService.createPost(req.body);
        res.status(200).json(req.body);
      } catch (error: any) {
          if (error.code === 11000)
            return res.status(409).json({ error: "Post o podanym tytule już istnieje." });
          
          return res.status(400).json({ error: 'Invalid input data.' });      }
    }

    private deletePost = async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      if (typeof id !== 'string' || id === '')
        return res.status(400).json({ error: "Niepoprawny ID." });

      try {
        const deletedCount = await this.dataService.deleteById(id);

        if (deletedCount === 0)
          return res.status(404).json({ error: "Post nie istnieje."});

        res.sendStatus(200);

      } catch (error) { next(error); }
    }

    private deleteAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.dataService.deleteData({});
            res.sendStatus(200);
      } catch(error) { next(error); }
  }

  private updatePost = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { title, text, image } = req.body;

    if (typeof id !== 'string')
      return res.status(400).json({ error: "Podano niepoprawne id." });

    try {
      const updated = await this.dataService.updateById(id, { title, text, image });

      if (!updated)
        return res.status(404).json({ error: "Nie znaleziono posta." });

      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  }

  private getPaginated = async (req: Request, res: Response, next: NextFunction) => {
    const page = Math.max(parseInt(req.query.page as string, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit as string, 10) || 5, 50);
    const sort = req.query.sort as string;
    const sortField = ['title', 'createdAt'].includes(sort) ? sort : 'createdAt';
    const sortOrder = req.query.order === 'asc' ? 1 : -1;

    try {
      const result = await this.dataService.getPaginated(page, limit, sortField, sortOrder);
      res.status(200).json(result);
    } catch (error) {
        next(error);
    }
  }

  private searchPosts = async (req: Request, res: Response, next: NextFunction) => {
    const phrase = ((req.query.q as string) || '').trim();

    if (phrase.length < 2)
      return res.status(400).json({ error: "Fraza musi mieć co najmniej 2 znaki." });

    try {
      const result = await this.dataService.search(phrase);
      res.status(200).json(result);
    } catch (error) {
        next(error);
    }
  }

  private patch = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const data = req.body;

    if (typeof id !== 'string' || id === '')
      return res.status(400).json({ error: "Podano niepoprawne id." });

    try {
      const allowed = ['title', 'text', 'image'];
      const changes = Object.fromEntries(
        Object.entries(req.body).filter(([key]) => allowed.includes(key)));

      const post = await this.dataService.updateById(id, changes);

      if (!post)
        return res.status(404).json({ error: "Nie znaleziono posta." });

      res.status(200).json(post);
    } catch (error) {
        return res.status(400).json({ error: 'Invalid input data.' });
    }
  }

  private getStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.dataService.getStats();
      res.status(200).json(data);
    } catch (error) {
        next(error);
    }
  }
}

export default PostController;
