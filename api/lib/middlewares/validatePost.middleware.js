"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePost = void 0;
const validatePost = (req, res, next) => {
    const { title, text, image } = req.body;
    const errors = [];
    if ('title' in req.body && (typeof title !== 'string' || title.trim().length < 3))
        errors.push('Pole title musi być ciągiem znaków (min. 3 znaki).');
    if ('text' in req.body && (typeof text !== 'string' || text.trim().length === 0))
        errors.push('Pole text nie może być puste.');
    if ('image' in req.body && (typeof image !== 'string' || !/^https?:\/\/.+/.test(image)))
        errors.push('Pole image musi być poprawnym adresem URL.');
    if (errors.length > 0)
        return res.status(400).json({ errors });
    next();
};
exports.validatePost = validatePost;
//# sourceMappingURL=validatePost.middleware.js.map