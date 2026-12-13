
const express = require("express");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("."));

// Kiểm tra máy chủ
app.get("/api/status", (req, res) => {
    res.json({
        message: "CareerBot Backend đang hoạt động!"
    });
});

app.listen(PORT, () => {
    console.log(`CareerBot đang chạy tại http://localhost:${PORT}`);
});
