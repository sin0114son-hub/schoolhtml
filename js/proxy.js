const express = require("express");
const cors = require("cors");

const result = require("dotenv").config({
    path: "C:/secrets/.env",
    override: true
});

const apikey = process.env.API_KEY?.trim();

console.log("환경변수 로드 오류:", result.error?.message || "없음");
console.log("API 키 존재:", !!apikey);
console.log("API 키 길이:", apikey?.length);
console.log("API 키 형식:", apikey?.startsWith("sk-"));
console.log("공백 포함 여부:", /\s/.test(apikey || ""));

const app = express();

// CORS 설정
app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

// JSON 데이터를 객체로 변환
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Proxy Server Running");
});

let lastRequest = 0;

app.post("/api/chat", async (req, res) => {

    // apikey 중복 선언 제거

    const now = Date.now();

    // API 키 확인
    if (!apikey) {
        return res.status(500).json({
            error: "API 키가 설정되지 않았습니다."
        });
    }

    // 1.5초 이내 재요청 차단
    if (now - lastRequest < 1500) {
        return res.status(429).json({
            error: "잠시 후 다시 요청하세요."
        });
    }

    lastRequest = now;

    try {

        const response = await fetch(
            "https://api.exaone.ai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    // 수정된 부분
                    "Authorization": "Bearer " + apikey,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        console.log("응답 상태:", response.status);
        console.log("응답 데이터:", data);

        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "서버 통신 오류"
        });
    }
});

app.listen(3000, "127.0.0.1", () => {
    console.log("서버 실행: http://127.0.0.1:3000");
});