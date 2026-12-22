import { PORTFOLIO_API } from './api.js';

// ========================================================================================
// 📜 LOGS MANAGEMENT MODULE (ระบบจัดการประวัติกิจกรรมระบบหลังบ้าน)
// ========================================================================================

/**
 * 🛠️ 1. บันทึก Log ใหม่ลงระบบ
 * @param {string} user - ชื่อผู้ใช้งานที่ทำกิจกรรม
 * @param {string} action - ชื่อกิจกรรม (เช่น "เข้าสู่ระบบ", "เพิ่มพอร์ต", "แก้ไขพอร์ต")
 * @param {string} details - รายละเอียดเพิ่มเติม
 */
/**
 * 🛠️ 1. บันทึก Log ใหม่ลงระบบ (ปรับปรุงให้ดึงผู้ใช้ล็อกอินอัตโนมัติ)
 */
export async function logActivity(user, action, details) {
    // 💡 ถ้าไม่มีการส่งชื่อผู้ใช้มา ให้ดึงจาก localStorage หรือ state
    let currentUser = user;
    if (!currentUser || currentUser === 'Anonymous' || currentUser === 'Guest') {
        currentUser = localStorage.getItem('username') || window.state?.user?.username || 'Guest';
    }

    const logData = {
        timestamp: new Date().toISOString(),
        user: currentUser, // 👈 ได้ชื่อผู้ทำรายการจริงแล้ว!
        action: action || 'UNKNOWN_ACTION',
        details: details || ''
    };

    console.log("📜 [System Log]:", logData);

    if (typeof PORTFOLIO_API !== 'undefined') {
        try {
            await fetch(PORTFOLIO_API, {
                method: "POST",
                mode: "cors",
                headers: { "Content-Type": "text/plain" },
                body: JSON.stringify({
                    action: "addLog",
                    log: logData,
                    user: currentUser // แนบไปให้ Google Apps Script / Backend รู้ด้วย
                })
            });
        } catch (err) {
            console.error("⚠️ บันทึก Log ไปยังเซิร์ฟเวอร์ล้มเหลว:", err);
        }
    }
}

/**
 * 🎨 2. เรนเดอร์หน้าจอแสดงประวัติกิจกรรม (Render Logs UI)
 * @param {Array} logs - รายการ Logs ทั้งหมด
 */
export function renderLogsPage(logs = []) {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    // ดึงประเภทกิจกรรมที่ไม่ซ้ำกันออกมาทำ ตัวเลือก Dropdown กรองข้อมูล
    const actions = [...new Set(logs.map(l => l.action || 'ทั่วไป'))];

    appContainer.innerHTML = `
        <div class="my-6 max-w-6xl mx-auto px-4">
            <!-- Header -->
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[#7A1C1C] pb-4 mb-6 gap-3">
                <div>
                    <h2 class="text-2xl font-black text-[#7A1C1C] flex items-center gap-2">
                        📜 ประวัติกิจกรรมระบบ (System Logs)
                    </h2>
                    <p class="text-xs font-bold text-gray-500 mt-0.5">ตรวจสอบและบันทึกประวัติการใช้งานของผู้ใช้และแอดมินทั้งหมด</p>
                </div>
                <span class="bg-[#7A1C1C] text-white text-xs font-black px-3 py-1.5 rounded-xl shadow-sm">
                    รวมทั้งหมด: ${logs.length} รายการ
                </span>
            </div>

            <!-- Filter Control Bar -->
            <div class="bg-white p-4 rounded-2xl shadow-md border border-gray-200 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-[11px] font-black text-gray-700 mb-1">🔍 พิมพ์ค้นหา (ผู้ใช้ / รายละเอียด)</label>
                    <input type="text" id="logSearch" placeholder="พิมพ์ชื่อผู้ใช้ หรือคีย์เวิร์ด..." 
                           class="w-full border-2 border-gray-200 focus:border-[#7A1C1C] p-2.5 rounded-xl text-xs font-bold outline-none transition">
                </div>
                
                <div>
                    <label class="block text-[11px] font-black text-gray-700 mb-1">🏷️ กรองตามประเภทกิจกรรม</label>
                    <select id="logActionFilter" class="w-full border-2 border-gray-200 focus:border-[#7A1C1C] p-2.5 rounded-xl text-xs font-bold bg-white cursor-pointer outline-none transition">
                        <option value="ทั้งหมด">-- แสดงทุกประเภทกิจกรรม --</option>
                        ${actions.map(a => `<option value="${a}">${a}</option>`).join('')}
                    </select>
                </div>

                <div class="flex items-end">
                    <button id="resetLogFilterBtn" class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-black p-2.5 rounded-xl text-xs transition border border-gray-300 cursor-pointer">
                        🧹 ล้างตัวกรอง
                    </button>
                </div>
            </div>
            
            <!-- Logs Table -->
            <div class="overflow-x-auto bg-white rounded-2xl shadow-lg border border-gray-200">
                <table class="w-full text-xs text-left border-collapse">
                    <thead class="bg-[#7A1C1C] text-white uppercase font-black text-[11px]">
                        <tr>
                            <th class="p-3.5 border-b border-red-900 w-44">⏱️ วัน-เวลา</th>
                            <th class="p-3.5 border-b border-red-900 w-36">👤 ผู้ทำรายการ</th>
                            <th class="p-3.5 border-b border-red-900 w-40">📌 กิจกรรม</th>
                            <th class="p-3.5 border-b border-red-900">📝 รายละเอียดเพิ่มเติม</th>
                        </tr>
                    </thead>
                    <tbody id="logBody" class="divide-y divide-gray-100 font-bold text-gray-700">
                        ${logs.length === 0 ? `
                            <tr>
                                <td colspan="4" class="text-center py-12 text-gray-400 font-bold">
                                    📭 ยังไม่มีประวัติกิจกรรมในระบบขณะนี้
                                </td>
                            </tr>
                        ` : logs.map(l => {
                            const dateStr = l.timestamp ? new Date(l.timestamp).toLocaleString('th-TH') : '-';
                            return `
                                <tr class="hover:bg-amber-50/50 transition">
                                    <td class="p-3.5 font-mono text-[11px] text-gray-500">${dateStr}</td>
                                    <td class="p-3.5 font-black text-[#7A1C1C]">
                                        <span class="bg-red-50 border border-red-200 px-2 py-1 rounded-lg">👤 ${l.user || 'Guest'}</span>
                                    </td>
                                    <td class="p-3.5">
                                        <span class="bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-lg font-extrabold text-[10px]">
                                            ${l.action || 'ทั่วไป'}
                                        </span>
                                    </td>
                                    <td class="p-3.5 text-gray-600 leading-relaxed">${l.details || '-'}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // ผูก Real-time Filter Event
    bindLogFilterEvents();
}

/**
 * ⚡ 3. ดักฟัง Event กรองข้อมูลแบบ Real-time
 */
function bindLogFilterEvents() {
    const searchInput = document.getElementById('logSearch');
    const actionSelect = document.getElementById('logActionFilter');
    const resetBtn = document.getElementById('resetLogFilterBtn');

    const runFilter = () => {
        const searchTerm = (searchInput?.value || "").toLowerCase().trim();
        const actionFilter = actionSelect?.value || "ทั้งหมด";
        const rows = document.querySelectorAll('#logBody tr');

        rows.forEach(row => {
            if (row.children.length < 4) return; // ข้ามกรณีขึ้น row แจ้งเตือนไม่มีข้อมูล

            const rowText = row.innerText.toLowerCase();
            const actionText = row.children[2]?.innerText.trim() || "";

            const matchSearch = !searchTerm || rowText.includes(searchTerm);
            const matchAction = (actionFilter === "ทั้งหมด" || actionText.includes(actionFilter));

            row.style.display = (matchSearch && matchAction) ? '' : 'none';
        });
    };

    searchInput?.addEventListener('input', runFilter);
    actionSelect?.addEventListener('change', runFilter);
    resetBtn?.addEventListener('click', () => {
        if (searchInput) searchInput.value = "";
        if (actionSelect) actionSelect.value = "ทั้งหมด";
        runFilter();
    });
}
