import { DataTypes, Sequelize } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const Article = sequelize.define(
    "Article", // model name: tên cục bộ sử dụng trong sequelize
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
        },
        content: {
            type: DataTypes.TEXT,
        },
        imageUrl: {
            type: DataTypes.STRING,
        },
        views: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                key: "id",
                model: "Users", //phải chính xác tên bảng trong database
            }
        },
        deleteBy: {
            type: DataTypes.INTEGER,
           defaultValue: 0,
        },
        isDeleted: {
            type: DataTypes.BOOLEAN, //tiny (1): chi chua 2 gia tri 0 va 1
            defaultValue: 0, //false: 0, true: 1
        },
        deletedAt: {
            type: "TIMESTAMP",
            allowNull: true,
            defaultValue: null,
        },
        createdAt: {
        type: "TIMESTAMP",
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
        },
        updatedAt: {
        type: "TIMESTAMP",
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"),
        },
    },

    {
        tableName: "Articles",
        timestamps: false,
    },
);

await Article.sync()

export default Article
