import { articlesService } from "../services/articles.service.js";

export const articlesController = {
    async findAll (request,response,next) {
        // gọi service lấy danh sách bài viết từ DB
        const result = await articlesService.findAll();
         response.json(result);
    }
};


