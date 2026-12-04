import Controller from '../interfaces/controller.interface';
import DataService from '../modules/services/data.service';
declare class PostController implements Controller {
    path: string;
    router: import("express-serve-static-core").Router;
    dataService: DataService;
    constructor();
    private initializeRoutes;
    private getAll;
    private getPost;
    private getNPosts;
    private addData;
    private deletePost;
    private deleteAll;
    private updatePost;
    private getPaginated;
    private searchPosts;
    private patch;
    private getStats;
}
export default PostController;
//# sourceMappingURL=post.controller.d.ts.map