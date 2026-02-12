import sequelize from "../common/sequelize/connect.sequelize.js";
import Article from "../models/articles.model.js";
export const articlesService = {
    async findAll() {
        // sequelize
        // logic to get all articles from the database
        const resultSequelize = await Article.findAll();
        return resultSequelize;
    }
};