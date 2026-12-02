"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const checkPostCount_middleware_1 = require("../middlewares/checkPostCount.middleware");
const data_service_1 = __importDefault(require("../modules/services/data.service"));
let testArr = [4, 5, 6, 3, 5, 3, 7, 5, 13, 5, 6, 4, 3, 6, 3, 6];
class PostController {
    path = '/api/post';
    router = (0, express_1.Router)();
    dataService = new data_service_1.default();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get(`${this.path}/posts`, this.getAll); //works
        this.router.get(`${this.path}/:id`, checkPostCount_middleware_1.checkPostCount, this.getPost); //works
        this.router.get(`${this.path}/post/:num`, checkPostCount_middleware_1.checkPostCount, this.getNPosts); //works
        this.router.post(`${this.path}/post`, this.addData); //works
        this.router.delete(`${this.path}/post/:id`, checkPostCount_middleware_1.checkPostCount, this.deletePost); //works
        this.router.delete(`${this.path}/posts`, this.deleteAll); //works
    }
    getAll = async (req, res, next) => {
        try {
            const allData = await this.dataService.query({});
            res.status(200).json(allData);
        }
        catch (error) {
            next(error);
        }
    };
    getPost = async (req, res, next) => {
        const { id } = req.params;
        if (typeof id === 'string' && id !== '') {
            const allData = await this.dataService.query({ _id: id });
            res.status(200).json(allData);
        }
        else
            res.status(400);
    };
    getNPosts = async (req, res, next) => {
        try {
            const num = Number(req.params.num);
            if (!Number.isInteger(num) || num < 1 || num > 14) {
                return res.status(400).json({
                    error: 'Invalid number of posts'
                });
            }
            const posts = await this.dataService.getNPosts(num);
            return res.status(200).json(posts);
        }
        catch (error) {
            next(error);
        }
    };
    addData = async (req, res, next) => {
        const { title, text, image } = req.body;
        const readingData = {
            title,
            text,
            image
        };
        try {
            await this.dataService.createPost(readingData);
            res.status(200).json(readingData);
        }
        catch (error) {
            console.log('eee', console.error);
            console.error(`Validation Error: ${error.message}`);
            res.status(400).json({ error: 'Invalid input data.' });
        }
    };
    deletePost = async (req, res, next) => {
        const { id } = req.params;
        if (typeof id === 'string') {
            await this.dataService.deleteData({ _id: id });
            res.sendStatus(200);
        }
        else
            res.sendStatus(400);
    };
    deleteAll = async (req, res, next) => {
        try {
            await this.dataService.deleteData({});
            res.sendStatus(200);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = PostController;
//# sourceMappingURL=post.controller.js.map