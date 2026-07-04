import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();
const { SQL_HOST, SQL_USER, SQL_PASSWORD, SQL_DB_NAME, SQL_PORT, SQL_CONNECTION_LIMIT, } = process.env;
if (!SQL_HOST || !SQL_USER || !SQL_DB_NAME) {
    throw new Error("Missing required SQL environment variables");
}
export const pool = mysql.createPool({
    host: SQL_HOST,
    user: SQL_USER,
    password: SQL_PASSWORD || "",
    database: SQL_DB_NAME,
    port: Number(SQL_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: Number(SQL_CONNECTION_LIMIT) || 10,
    queueLimit: 0,
});
//# sourceMappingURL=database.js.map