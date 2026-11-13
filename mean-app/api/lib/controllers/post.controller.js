"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
let testArr = [4, 5, 6, 3, 5, 3, 7, 5, 13, 5, 6, 4, 3, 6, 3, 6];
class PostController {
    path = '/api/post';
    router = (0, express_1.Router)();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get(`${this.path}/posts`, this.getAll);
        this.router.get(`${this.path}/:id`, this.getPost);
        this.router.get(`${this.path}/post/:num`, this.getNPosts);
        this.router.post(`${this.path}/post`, this.addData);
        this.router.delete(`${this.path}/post/:id`, this.deletePost);
        this.router.delete(`${this.path}/posts`, this.deleteAll);
    }
    // TODO catching shouldn't return always 400
    getAll = async (req, res, next) => {
        try {
            res.status(200).json(testArr);
        }
        catch {
            res.status(400);
        }
    };
    getPost = async (req, res) => {
        try {
            const data = req.body;
            const id = Number(req.params);
            res.status(200).json(data[id]);
        }
        catch {
            res.status(400);
        }
    };
    getNPosts = async (req, res) => {
        try {
            const data = req.body;
            const n = Number(req.params);
            const posts = [];
            for (let i = 0; i < n; i++) {
                posts.push(data[i]);
            }
            res.status(200).json(posts);
        }
        catch {
            res.status(400);
        }
    };
    addData = async (req, res, next) => {
        try {
            const data = req.body;
            const { elem } = req.params;
            data.push(elem);
            res.status(200).json(data);
        }
        catch {
            res.status(400);
        }
    };
    deletePost = async (req, res) => {
        try {
            const data = req.body;
            const id = Number(req.params);
            res.status(200).json(data[id]);
        }
        catch {
            res.status(400);
        }
    };
    deleteAll = async (req, res) => {
        try {
            let data = req.body;
            data = [];
            res.status(200).json(data);
        }
        catch {
            res.status(400);
        }
    };
}
exports.default = PostController;
//# sourceMappingURL=post.controller.js.map