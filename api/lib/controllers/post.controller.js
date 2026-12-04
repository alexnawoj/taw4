"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const checkPostCount_middleware_1 = require("../middlewares/checkPostCount.middleware");
const data_service_1 = __importDefault(require("../modules/services/data.service"));
const checkObjectId_middleware_1 = require("../middlewares/checkObjectId.middleware");
const validatePost_middleware_1 = require("../middlewares/validatePost.middleware");
let testArr = [4, 5, 6, 3, 5, 3, 7, 5, 13, 5, 6, 4, 3, 6, 3, 6];
class PostController {
    path = '/api/post';
    router = (0, express_1.Router)();
    dataService = new data_service_1.default();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get(`${this.path}/page`, this.getPaginated);
        this.router.get(`${this.path}/search`, this.searchPosts);
        this.router.get(`${this.path}/stats`, this.getStats);
        this.router.get(`${this.path}/posts`, this.getAll); //works
        this.router.get(`${this.path}/:id`, checkObjectId_middleware_1.checkObjectId, this.getPost); //works
        this.router.get(`${this.path}/post/:num`, checkPostCount_middleware_1.checkPostCount, this.getNPosts); //works
        this.router.post(`${this.path}/post`, validatePost_middleware_1.validatePost, this.addData); //works
        this.router.delete(`${this.path}/post/:id`, checkObjectId_middleware_1.checkObjectId, this.deletePost); //works
        this.router.delete(`${this.path}/posts`, this.deleteAll); //works
        this.router.put(`${this.path}/:id`, checkObjectId_middleware_1.checkObjectId, validatePost_middleware_1.validatePost, this.updatePost);
        this.router.patch(`${this.path}/:id`, checkObjectId_middleware_1.checkObjectId, validatePost_middleware_1.validatePost, this.patch);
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
        if (typeof id !== 'string' || id === '')
            return res.status(200).json({ error: "Niepoprawny ID." });
        try {
            const post = await this.dataService.query({ _id: id });
            if (post.length === 0)
                return res.status(404).json({ error: "Post nie istnieje." });
            res.status(200).json(post);
        }
        catch (error) {
            next(error);
        }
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
            res.status(400).json({ error: 'eee' });
        }
    };
    addData = async (req, res, next) => {
        try {
            await this.dataService.createPost(req.body);
            res.status(200).json(req.body);
        }
        catch (error) {
            if (error.code === 11000)
                return res.status(409).json({ error: "Post o podanym tytule już istnieje." });
            return res.status(400).json({ error: 'Invalid input data.' });
        }
    };
    deletePost = async (req, res, next) => {
        const { id } = req.params;
        if (typeof id !== 'string' || id === '')
            return res.status(400).json({ error: "Niepoprawny ID." });
        try {
            const deletedCount = await this.dataService.deleteById(id);
            if (deletedCount === 0)
                return res.status(404).json({ error: "Post nie istnieje." });
            res.sendStatus(200);
        }
        catch (error) {
            next(error);
        }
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
    updatePost = async (req, res, next) => {
        const { id } = req.params;
        const { title, text, image } = req.body;
        if (typeof id !== 'string')
            return res.status(400).json({ error: "Podano niepoprawne id." });
        try {
            const updated = await this.dataService.updateById(id, { title, text, image });
            if (!updated)
                return res.status(404).json({ error: "Nie znaleziono posta." });
            res.status(200).json(updated);
        }
        catch (error) {
            next(error);
        }
    };
    getPaginated = async (req, res, next) => {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(parseInt(req.query.limit, 10) || 5, 50);
        const sort = req.query.sort;
        const sortField = ['title', 'createdAt'].includes(sort) ? sort : 'createdAt';
        const sortOrder = req.query.order === 'asc' ? 1 : -1;
        try {
            const result = await this.dataService.getPaginated(page, limit, sortField, sortOrder);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    };
    searchPosts = async (req, res, next) => {
        const phrase = (req.query.q || '').trim();
        if (phrase.length < 2)
            return res.status(400).json({ error: "Fraza musi mieć co najmniej 2 znaki." });
        try {
            const result = await this.dataService.search(phrase);
            res.status(200).json(result);
        }
        catch (error) {
            next(error);
        }
    };
    patch = async (req, res, next) => {
        const { id } = req.params;
        const data = req.body;
        if (typeof id !== 'string' || id === '')
            return res.status(400).json({ error: "Podano niepoprawne id." });
        try {
            const allowed = ['title', 'text', 'image'];
            const changes = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
            const post = await this.dataService.updateById(id, changes);
            if (!post)
                return res.status(404).json({ error: "Nie znaleziono posta." });
            res.status(200).json(post);
        }
        catch (error) {
            return res.status(400).json({ error: 'Invalid input data.' });
        }
    };
    getStats = async (req, res, next) => {
        try {
            const data = await this.dataService.getStats();
            res.status(200).json(data);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = PostController;
//# sourceMappingURL=post.controller.js.map