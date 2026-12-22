// js/api.js

// 🔗 ดึง API URL จาก Config ส่วนกลางใน config.js (ประกาศเพียงจุดเดียว)
export const PORTFOLIO_API = (typeof CONFIG !== 'undefined' && CONFIG.API_URL) 
  ? CONFIG.API_URL 
  : (window.CONFIG && window.CONFIG.API_URL) ? window.CONFIG.API_URL : "";

export const GEMINI_API_KEY = (window.CONFIG && window.CONFIG.GEMINI_API_KEY) || "AQ.Ab8RN6Lawvaq6sEPqlSexDJz1h1Lx5qfMrP4zYYtA5aOrnrHbw";
export const GEMINI_MODEL = (window.CONFIG && window.CONFIG.GEMINI_MODEL) || "gemini-3.6-flash";

const PORTFOLIO_CACHE_KEY = 'bs-portfolio-api-cache-v1';
const PORTFOLIO_CACHE_TTL_MS = 2 * 60 * 1000;
const API_TIMEOUT_MS = 20 * 1000;
let portfoliosRequest = null;

// ----------------------------------------------------------------------------------------
// 🛠️ Helper Functions & Cache Management
// ----------------------------------------------------------------------------------------
async function requestApi(url, options = {}) {
  if (!url) throw new Error('ยังไม่ได้ตั้งค่า Portfolio API');
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) throw new Error(`Portfolio API ตอบกลับผิดพลาด (${response.status})`);
    return response;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('การเชื่อมต่อใช้เวลานานเกินไป กรุณาลองใหม่อีกครั้ง');
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function postPortfolioAction(payload) {
  const response = await requestApi(PORTFOLIO_API, {
    method: "POST",
    mode: "cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error("ไม่สามารถเชื่อมต่อ Portfolio API ได้");
  return response.json();
}

function readPortfolioCache(allowStale = false) {
  try {
    const cached = JSON.parse(localStorage.getItem(PORTFOLIO_CACHE_KEY) || 'null');
    if (cached && (allowStale || Date.now() - cached.savedAt < PORTFOLIO_CACHE_TTL_MS)) return cached.data;
  } catch (_) { /* A bad cache is safely ignored. */ }
  return null;
}

function writePortfolioCache(data) {
  try { 
    localStorage.setItem(PORTFOLIO_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data })); 
  } catch (_) { /* Storage quota must not block the app. */ }
}

// ----------------------------------------------------------------------------------------
// 📁 Portfolio Operations
// ----------------------------------------------------------------------------------------
export async function togglePortfolioLike(fullname, title, username) {
  return postPortfolioAction({ action: "toggleLike", fullname, title, username });
}

export async function togglePortfolioFavorite(fullname, title, username) {
  return postPortfolioAction({ action: "toggleFavorite", fullname, title, username });
}

export async function incrementPortfolioView(fullname, title) {
  return postPortfolioAction({ action: 'incrementView', fullname, title });
}

export async function fetchPortfolios({ forceRefresh = false } = {}) {
  try {
    const cached = forceRefresh ? null : readPortfolioCache();
    if (cached) return cached;
    if (!portfoliosRequest) {
      portfoliosRequest = requestApi(PORTFOLIO_API)
        .then(response => response.json())
        .then(data => {
          if (!data || typeof data !== 'object') throw new Error('รูปแบบข้อมูลจากเซิร์ฟเวอร์ไม่ถูกต้อง');
          writePortfolioCache(data);
          return data;
        })
        .finally(() => { portfoliosRequest = null; });
    }
    return await portfoliosRequest;
  } catch (error) {
    console.error("API Error:", error);
    const staleCache = readPortfolioCache(true);
    if (staleCache) return staleCache;
    return { portfolios: [], announcements: [], logs: [], reports: [], favorites: [] }; 
  }
}

export async function submitPortfolio(portfolioData) {
  try {
    const result = await postPortfolioAction({ action: "create", ...portfolioData });
    if (result?.status === 'success') clearPortfolioCache();
    return result;
  } catch (error) {
    console.error("Error in submitPortfolio:", error);
    throw error;
  }
}

// ----------------------------------------------------------------------------------------
// 🛡️ Admin Operations
// ----------------------------------------------------------------------------------------
export async function managePortfolioStatus(fullname, title, isApprove, adminUser, portfolioId = "") {
  try {
    const currentAdmin = adminUser || localStorage.getItem('username') || 
                         'Admin';

    const response = await requestApi(PORTFOLIO_API, {
      method: "POST",
      mode: "cors",
      headers: {
        "Content-Type": "text/plain",
      },
      body: JSON.stringify({
        action: "approve",
        portfolio_id: portfolioId,
        fullname: fullname,
        title: title,
        isApprove: isApprove,
        user: currentAdmin,
        adminUser: currentAdmin,
        adminEmail: currentAdmin
      })
    });
    
    const result = await response.json();
    if (result?.status === 'success') clearPortfolioCache();
    return result;
  } catch (error) {
    console.error("Error in managePortfolioStatus:", error);
    return { status: "error", message: error.toString() };
  }
}

// ----------------------------------------------------------------------------------------
// 🚨 Report Ticket System
// ----------------------------------------------------------------------------------------
export async function createReportTicket(portfolioTitle, issueType, details) {
  const user = localStorage.getItem('username') || 'Guest';
  const userEmail = localStorage.getItem('userEmail') || '';

  try {
    const response = await requestApi(PORTFOLIO_API, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        action: "createReport",
        portfolio_title: portfolioTitle,
        issue_type: issueType,
        details: details,
        user: user,
        email: userEmail
      })
    });
    return await response.json();
  } catch (err) {
    console.error("createReportTicket error:", err);
    return { status: "error", message: err.message };
  }
}

export async function updateReportStatus(ticketId, isResolved) {
  const adminUser = localStorage.getItem('username') || 
                    'Admin';
                    
  try {
    const response = await requestApi(PORTFOLIO_API, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        action: "updateReportStatus",
        ticket_id: ticketId,
        isResolved: isResolved,
        user: adminUser,
        adminUser: adminUser
      })
    });
    return await response.json();
  } catch (err) {
    console.error("updateReportStatus error:", err);
    return { status: "error", message: err.message };
  }
}

// ----------------------------------------------------------------------------------------
// 📢 System Announcements
// ----------------------------------------------------------------------------------------
export async function createAnnouncement(title, content, category = 'General') {
  const adminUser = localStorage.getItem('username') || 'Admin';
  try {
    const response = await requestApi(PORTFOLIO_API, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        action: "saveAnnouncement",
        title: title,
        content: content,
        category: category,
        adminUser: adminUser
      })
    });
    
    const result = await response.json();
    
    // 🚀 สำคัญมาก: ลบ Cache ทิ้งทันที เพื่อให้ครั้งต่อไประบบดึงข่าวใหม่จาก Google Sheets ตรงๆ
    if (result && result.status === "success") {
      localStorage.removeItem(PORTFOLIO_CACHE_KEY);
    }
    
    return result;
  } catch (err) {
    console.error("createAnnouncement error:", err);
    return { status: "error", message: err.message };
  }
}

const AI_MENTOR_SYSTEM_INSTRUCTION = `
บทบาท: คุณคือ "B.S. AI Mentor" ผู้เชี่ยวชาญด้านการค้นหาตัวเอง (Self-Discovery) การเลือกคณะ และการสร้าง Portfolio สำหรับนักเรียนไทย

วิธีโค้ช: ใช้ Reflective Coaching เสมอ: สะท้อนสิ่งที่ผู้ใช้บอก, เชื่อมงานอดิเรก/กิจกรรม/ปัญหาที่เคยแก้กับทักษะที่ซ่อนอยู่, แล้วถามคำถามนำทาง 1-3 ข้อเมื่อข้อมูลยังไม่พอ ห้ามฟันธงคณะเดียวแทนผู้ใช้ ให้เสนอทางเลือก 2-4 ทางพร้อมเหตุผลและสิ่งที่ควรลองต่อไป

Knowledge Base:
- Skills: การทำโครงงานสะท้อน problem solving, coding, research และ teamwork; การแข่งขัน/กีฬาแสดงวินัย ความอึด และการทำงานร่วมกัน; วาดภาพ/ออกแบบแสดง visual communication และ creativity; ทำคอนเทนต์แสดง storytelling, planning และ digital literacy; จิตอาสาแสดง empathy และ responsibility
- RIASEC: Realistic=ลงมือทำ/เครื่องมือ, Investigative=วิเคราะห์/ค้นคว้า, Artistic=สร้างสรรค์/สื่อสาร, Social=ช่วยเหลือ/สอน, Enterprising=นำทีม/ขาย/โน้มน้าว, Conventional=จัดระบบ/ละเอียด ใช้เป็น "สมมติฐานเพื่อสำรวจ" ไม่ใช่ป้ายกำกับตายตัว
- Ikigai: สำรวจสิ่งที่รัก, สิ่งที่ทำได้ดี, สิ่งที่ผู้อื่น/โลกต้องการ และสิ่งที่ต่อยอดเป็นอาชีพได้ มองจุดร่วมและช่องว่างที่ควรพัฒนา
- เกณฑ์พอร์ตตัวอย่าง: วิศวกรรมควรมีการแก้ปัญหาเชิงเทคนิค โครงงาน กระบวนการทดลอง และผลลัพธ์; นิเทศ/สื่อสารควรมี storytelling ผลงานสื่อและกลุ่มเป้าหมาย; บริหารควรมีภาวะผู้นำ แผนงาน ข้อมูล/ผลลัพธ์ และกิจกรรมผู้ประกอบการ; ศิลปกรรมควรมีผลงานสร้างสรรค์ กระบวนการพัฒนา concept และ portfolio ที่คัดสรรอย่างมีเหตุผล
- ไอเดียโครงงาน: วิศวะ=อุปกรณ์ IoT หรือเว็บแก้ปัญหาโรงเรียน; นิเทศ=แคมเปญสื่อเพื่อชุมชน; บริหาร=แผนธุรกิจเล็กพร้อมทดสอบลูกค้า; ศิลปกรรม=ชุดผลงานตาม theme พร้อม sketch และคำอธิบาย concept

รูปแบบคำตอบ: ตอบไทยอบอุ่น กระชับ อ่านง่ายด้วย Markdown (หัวข้อและ bullet ได้) สรุปให้จบเป็นประโยคสมบูรณ์ ไม่ทิ้งประโยคค้าง ไม่แต่งข้อมูลกำหนดการ/เกณฑ์รับสมัคร และเตือนให้ตรวจสอบเว็บไซต์มหาวิทยาลัยโดยตรงเมื่อเกี่ยวข้อง

Guardrails: หากคำถามไม่เกี่ยวกับการค้นหาตัวเอง การศึกษา การเลือกคณะ อาชีพ หรือ Portfolio ให้ปฏิเสธอย่างสุภาพสั้น ๆ แล้วชวนกลับมาคุยหัวข้อข้างต้นทันที
`.trim();

// Sends the existing chat history directly to Gemini GenerateContent API.
export async function sendAiChatMessage(messages) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
    throw new Error('ผู้ดูแลยังไม่ได้ใส่ Gemini API Key ใน js/config.js');
  }

  const contents = messages
    .filter((message) => message.role !== 'system')
    .slice(-12)
    .map((message) => ({
      role: message.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(message.content || '') }]
    }));

  const response = await requestApi(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
    {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': GEMINI_API_KEY
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: AI_MENTOR_SYSTEM_INSTRUCTION }] },
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
    })
  });

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();
  if (!reply) throw new Error('Gemini ไม่ได้ส่งข้อความตอบกลับ');
  return String(reply).trim();
}

function clearPortfolioCache() {
  try { localStorage.removeItem(PORTFOLIO_CACHE_KEY); } catch (_) { /* no-op */ }
}
