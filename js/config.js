// ⚙️ ไฟล์ตั้งค่าส่วนกลางสำหรับทั้งระบบ B.S. Portfolio Hub
const CONFIG = {
    // 🔗 เปลี่ยน API URL ที่บรรทัดนี้บรรทัดเดียว จบทั้งเว็บ!
    API_URL: "https://script.google.com/macros/s/AKfycbw2GsRr6JRZ8TNsYuDcDOlAC0ykmgzgLQVGVODLlq6k-HYFJNqJWPRU0TUpUUZOAq9kTQ/exec",
    
    // ใส่ Gemini API Key ที่สร้างจาก Google AI Studio ที่นี่ (ห้าม commit คีย์จริงขึ้น Git)
    GEMINI_API_KEY: "AQ.Ab8RN6Lawvaq6sEPqlSexDJz1h1Lx5qfMrP4zYYtA5aOrnrHbw",
    // gemini-3.6-flash ไม่มีอยู่จริง จึงทำให้ API ตอบ 404
    GEMINI_MODEL: "gemini-2.5-flash",
    
    // ตั้งค่าอื่นๆ เพิ่มเติมได้ถ้าต้องการ
    APP_NAME: "B.S. Portfolio Hub",
    VERSION: "1.0.0"
};

// ส่งออกให้ไฟล์อื่นเรียกใช้ผ่าน Global Window Object
window.CONFIG = CONFIG;
