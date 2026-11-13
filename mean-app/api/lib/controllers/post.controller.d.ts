import Controller from '../interfaces/controller.interface';
declare class PostController implements Controller {
    path: string;
    router: import("express-serve-static-core").Router;
    constructor();
    private initializeRoutes;
    private getAll;
    private getPost;
    private getNPosts;
    private addData;
    private deletePost;
    private deleteAll;
}
export default PostController;
//# sourceMappingURL=post.controller.d.ts.map