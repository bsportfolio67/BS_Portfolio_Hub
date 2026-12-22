// js/app.js
import { state, setPortfolios, setUser } from './data.js'; 
import {
    PORTFOLIO_API,
    fetchPortfolios,
    submitPortfolio,
    managePortfolioStatus,
    togglePortfolioLike,
    togglePortfolioFavorite,
    incrementPortfolioView,
    createReportTicket,
    updateReportStatus,
    createAnnouncement,
    sendAiChatMessage
} from './api.js';
import { 
    renderPortfolios, 
    renderNavbar, 
    renderLoginForm, 
    renderRegisterForm, 
    renderPortfolioForm, 
    compressImage,
    convertFileToBase64,
    renderAdminDashboard, 
    renderMyPortfolios,
    renderPortfolioModal,
    closePortfolioModal,
    updatePortfolioListUI,
    setPortfolioReaction,
    setPortfolioPage,
    renderReportModal,
    initTheme, 
    toggleTheme,
    renderAnnouncementsBanner,
    renderAnnouncementsPage,
    renderAiMentorPage,
    renderAdminOnlinePage
} from './ui.js';
import { login, logout, register, requestPasswordReset } from './auth.js';  
import { renderLogsPage, logActivity } from './logs.js';

function setLoading(isLoading, message = 'กำลังโหลดข้อมูลพอร์ตโฟลิโอ...') {
    const loader = document.getElementById('app-loader');
    const loaderText = document.getElementById('app-loader-text');
    if (!loader) return;
    if (loaderText) loaderText.textContent = message;
    loader.classList.toggle('is-hidden', !isLoading);
}

// 📍 ฟังก์ชันเริ่มต้นระบบกู้คืนและผูกสถานะแอปกลาง
async function initApp() {
    window.state = state; 
    initTheme();
    
    // ตั้งค่า API URL ให้เป็นมาตรฐานเดียวทั้งแอป
    window.state.PORTFOLIO_API = PORTFOLIO_API;
    
    renderNavbar(state.user);
    bindNavbarEvents();
    
    if (!state.user.username) {
        renderLoginForm();
        initLoginFormEvents();
        setLoading(false);
    } else {
        // ให้ Router (handleRouting) เป็นตัวจัดการการโหลดตาม Hash URL
        handleRouting();
        startBadgeAutoRefresh(); // 🔔 เริ่มการทำงานระบบแจ้งเตือน Real-time บน Navbar
    }
}

// ⚙️ ฟังก์ชันผูก Event ให้เมนู Navbar และจัดการสิทธิ์
function bindNavbarEvents() {
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    
    document.getElementById('loginLink')?.addEventListener('click', () => {
        renderLoginForm();
        initLoginFormEvents();
    });

    document.getElementById('registerLink')?.addEventListener('click', () => {
        renderRegisterForm();
        initRegisterFormEvents();
    });

    const goHome = async () => {
        if (!state.user.username) {
            renderLoginForm();
            initLoginFormEvents();
        } else {
            window.location.hash = ''; // เคลียร์ Hash เพื่อกลับหน้าหลัก
            loadHomePage();
        }
    };
    
    document.getElementById('brandLink')?.addEventListener('click', goHome);

    document.getElementById('uploadPortLink')?.addEventListener('click', () => {
        initPortfolioFormRoute();
    });

    document.getElementById('aiMentorLink')?.addEventListener('click', () => {
        window.location.hash = '#ai-mentor';
    });

    document.getElementById('adminLink')?.addEventListener('click', () => {
        window.location.hash = '#admin';
    });

    document.getElementById('viewLogsBtn')?.addEventListener('click', async () => {
        try {
            const data = await fetchPortfolios(); 
            if (data && data.logs) {
                renderLogsPage(data.logs);
            } else {
                alert("ไม่พบข้อมูลประวัติกิจกรรม (Logs)");
            }
        } catch (err) {
            console.error("Error loading logs:", err);
            alert("เกิดข้อผิดพลาดในการโหลด Logs");
        }
    });

    document.getElementById('myPortfoliosLink')?.addEventListener('click', () => {
        if (state.user && state.user.username) {
            renderMyPortfolios(state.portfolios, state.user.username);
        } else {
            alert("กรุณาเข้าสู่ระบบก่อนตรวจเช็คผลงานส่วนตัวครับนาย");
        }
    });
}

// 🏡 หน้าแรกหลัก คลังพอร์ตโฟลิโอ และระบบสรุปสถิติต้นทาง
async function loadHomePage() {
    setLoading(true);
    try {
        const data = await fetchPortfolios();
        const portfoliosArray = (data && data.portfolios) ? data.portfolios : [];
        const announcementsArray = (data && data.announcements) ? data.announcements : [];

        updateNavbarBadges(data);
        setPortfolios(portfoliosArray);
        syncPortfolioReactions(data && data.favorites ? data.favorites : []);

        const initialFilters = { keyword: "", university: "ทั้งหมด", faculty: "ทั้งหมด", round: "ทั้งหมด" };
        
        // 🚀 ส่ง announcementsArray เป็น Parameter ตัวที่ 3 ให้ renderPortfolios วาดให้อัตโนมัติ
        renderPortfolios(portfoliosArray, initialFilters, announcementsArray);

    } finally {
        setLoading(false);
    }
}

function syncPortfolioReactions(reactionRows) {
    if (!state.user?.username) return;
    const username = String(state.user.username).trim().toLowerCase();
    state.portfolios.forEach(p => {
        const key = `${p.sender || p.fullname || ''}::${p.title || ''}`;
        setPortfolioReaction(key, 'like', false);
        setPortfolioReaction(key, 'favorite', false);
    });
    reactionRows.forEach(reaction => {
        if (String(reaction.username || '').trim().toLowerCase() !== username) return;
        const portfolio = state.portfolios.find(p => p.fullname === reaction.fullname && p.title === reaction.title);
        const key = `${portfolio?.sender || reaction.fullname || ''}::${reaction.title || ''}`;
        if (reaction.action_type === 'like_action') setPortfolioReaction(key, 'like', true);
        if (reaction.action_type === 'fav_action') setPortfolioReaction(key, 'favorite', true);
    });
}

// 🔑 ผูกการทำงานปุ่มหน้าเข้าสู่ระบบ
function initLoginFormEvents() {
    const loginForm = document.getElementById('loginForm');
    document.getElementById('forgotPasswordBtn')?.addEventListener('click', async () => {
        const identifier = document.getElementById('loginIdentifier')?.value.trim();
        const msgEl = document.getElementById('loginMessage');
        if (!identifier) {
            if (msgEl) msgEl.innerText = "กรอกอีเมลที่ใช้สมัครก่อน แล้วกดลืมรหัสผ่านอีกครั้ง";
            return;
        }
        if (!identifier.includes('@')) {
            if (msgEl) msgEl.innerText = "การรีเซ็ตรหัสผ่านต้องใช้อีเมลที่ลงทะเบียนไว้";
            return;
        }
        const button = document.getElementById('forgotPasswordBtn');
        if (button?.disabled) return;
        if (button) { button.disabled = true; button.innerText = 'กำลังส่งลิงก์...'; }
        try {
            const result = await requestPasswordReset(identifier);
            if (msgEl) {
                msgEl.innerText = result.message;
                msgEl.className = result.success ? 'text-xs text-green-700 font-bold text-center' : 'text-xs text-red-600 font-bold text-center';
            }
        } finally {
            if (button) { button.disabled = false; button.innerText = 'ลืมรหัสผ่าน?'; }
        }
    });
    loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const identifier = document.getElementById('loginIdentifier').value.trim();
        const pass = document.getElementById('password').value;
        
        const res = await login(identifier, pass);
        if (res.success) {
            renderNavbar(state.user);
            bindNavbarEvents();
            await loadHomePage();
            startBadgeAutoRefresh();
        } else {
            const msgEl = document.getElementById('loginMessage');
            if (msgEl) msgEl.innerText = res.message;
        }
    });
}

// 📝 ผูกการทำงานแบบฟอร์มสมัครสมาชิก
function initRegisterFormEvents() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.onsubmit = async (e) => {
            e.preventDefault();
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            
            submitBtn.disabled = true; 
            submitBtn.innerText = "⏳ กำลังดำเนินการสมัครสมาชิก...";

            const u = document.getElementById('regUsername').value;
            const eVal = document.getElementById('regEmail').value;
            const p = document.getElementById('regPassword').value;
            const fullName = document.getElementById('regFullname').value.trim();
            const studentId = document.getElementById('regStudentId').value.trim();
            
            try {
                const res = await register(u, eVal, p, { fullName, studentId });
                
                if (res.success) {
                    submitBtn.innerText = "🔐 สมัครสำเร็จ! กำลังเข้าสู่ระบบให้อัตโนมัติ...";
                    await new Promise(r => setTimeout(r, 600));

                    const loginResult = await login(eVal, p);

                    if (loginResult.success) {
                        renderNavbar(state.user);
                        bindNavbarEvents();
                        await loadHomePage();
                    } else {
                        const msgEl = document.getElementById('regMessage');
                        if (msgEl) msgEl.innerText = "สมัครสมาชิกสำเร็จ แต่ไม่สามารถเข้าสู่ระบบอัตโนมัติได้";
                        submitBtn.disabled = false;
                        submitBtn.innerText = "✨ ยืนยันลงทะเบียน";
                    }
                } else {
                    document.getElementById('regMessage').innerText = res.message;
                    submitBtn.disabled = false;
                    submitBtn.innerText = "✨ ยืนยันลงทะเบียน";
                }
            } catch (err) {
                console.error("Register Error:", err);
                document.getElementById('regMessage').innerText = "เกิดข้อผิดพลาดจากระบบ กรุณาลองใหม่อีกครั้ง";
                submitBtn.disabled = false;
                submitBtn.innerText = "✨ ยืนยันลงทะเบียน";
            }
        };
    }
}

export function initPortfolioFormRoute() {
    if (!state.user.username) {
        alert("กรุณาเข้าสู่ระบบก่อนทำการส่งพอร์ตโฟลิโอครับ");
        renderLoginForm();
        initLoginFormEvents();
        return;
    }

    renderPortfolioForm('app', state.user.username);

    const form = document.getElementById('portfolio-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submit-portfolio-btn');
            
            const pdfFile = document.getElementById('port-pdf')?.files[0] || null;
            if (pdfFile && pdfFile.size > 2 * 1024 * 1024) { 
                alert("⚠️ ไฟล์ PDF ของคุณใหญ่เกิน 2 MB ครับ! กรุณาบีบอัดไฟล์ก่อนอัปโหลดครับ");
                return;
            }

            const imageFile = document.getElementById('port-image')?.files[0] || null;
            if (imageFile && imageFile.size > 2 * 1024 * 1024) {
                alert("⚠️ ไฟล์รูปหน้าปกของคุณใหญ่เกิน 2 MB ครับ! กรุณาบีบอัดไฟล์ก่อนอัปโหลดครับ");
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerText = "🔄 กำลังเริ่มต้นเตรียมข้อมูล...";

            try {
                const isEditMode = !!window.oldPortfolioTitleForUpdate; 
                let originalImageUrl = ""; 
                let originalPdfUrl = ""; 

                if (isEditMode && Array.isArray(state.portfolios)) { 
                    const oldPort = state.portfolios.find(p => p.title === window.oldPortfolioTitleForUpdate && p.sender === state.user.username); 
                    if (oldPort) {
                        originalImageUrl = oldPort.image_url || ""; 
                        originalPdfUrl = oldPort.port_link || ""; 
                    }
                }

                let base64Image = "";
                if (imageFile) {
                    submitBtn.innerText = "🖼️ กำลังบีบอัดและประมวลผลรูปหน้าปก...";
                    await new Promise(r => setTimeout(r, 100));
                    
                    const compressedResult = await compressImage(imageFile, 1200, 0.75);
                    if (typeof compressedResult === 'string') {
                        base64Image = compressedResult;
                    } else {
                        base64Image = await convertFileToBase64(imageFile);
                    }
                }

                let base64Pdf = ""; 
                if (pdfFile) { 
                    submitBtn.innerText = "📄 กำลังแปลงไฟล์ PDF (อาจใช้เวลาสักครู่)..."; 
                    await new Promise(r => setTimeout(r, 500));
                    base64Pdf = await convertFileToBase64(pdfFile); 
                    
                    if (!base64Pdf) throw new Error("ไม่สามารถอ่านข้อมูลไฟล์ PDF ได้");
                }

                submitBtn.innerText = "📡 กำลังส่งข้อมูลไปยังเซิร์ฟเวอร์...";

                const uniSelect = document.getElementById('port-university-select');
                const uniOtherInput = document.getElementById('port-university-other');
                const facSelect = document.getElementById('port-faculty-select');
                const facOtherInput = document.getElementById('port-faculty-other');

                const finalUniversity = uniSelect && uniSelect.value === 'อื่นๆ' ? uniOtherInput.value.trim() : (uniSelect ? uniSelect.value : "");
                const finalFaculty = facSelect && facSelect.value === 'อื่นๆ' ? facOtherInput.value.trim() : (facSelect ? facSelect.value : "");

                const portfolioData = {
                    action: isEditMode ? "update" : "create",
                    title_old: window.oldPortfolioTitleForUpdate || "",
                    fullname: document.getElementById('port-fullname')?.value || "",
                    nickname: document.getElementById('port-nickname')?.value || "",
                    major: document.getElementById('port-major')?.value || "",
                    gpax: document.getElementById('port-gpax')?.value || "",
                    round: document.getElementById('port-round')?.value || document.getElementById('port-round-select')?.value || "",
                    title: document.getElementById('port-title')?.value || "",
                    intro: document.getElementById('port-intro')?.value || "",
                    port_link: document.getElementById('port-link')?.value || "",
                    sender: document.getElementById('port-sender')?.value || state.user.username,
                    university: finalUniversity,
                    faculty: finalFaculty,
                    image_base64: base64Image,
                    image_url_old: originalImageUrl,
                    pdf_base64: base64Pdf,
                    port_link_old: originalPdfUrl
                };

                const result = await submitPortfolio(portfolioData);
                if (result.status === "success") {
                    alert("🎉 อัปโหลดและบันทึกพอร์ตเรียบร้อย!");
                    window.oldPortfolioTitleForUpdate = null;
                    form.reset();
                    loadHomePage(); 
                } else {
                    throw new Error(result.message || "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์");
                }
            } catch (error) {
                console.error("DEBUG ERROR:", error);
                alert("❌ ไม่สามารถส่งข้อมูลได้: " + error.message);
                submitBtn.disabled = false;
                submitBtn.innerText = "🚀 ส่งพอร์ตโฟลิโอเข้าระบบ";
            }
        });
    }
}

// 🛡️ ฟังก์ชันคุมเส้นทางระบบแอดมิน
async function initAdminDashboardRoute() {
    const userRole = state.user.role;
    if (userRole !== 'admin' && userRole !== 'superadmin') {
        alert("คุณไม่มีสิทธิ์เข้าถึงหน้านี้!");
        loadHomePage();
        return;
    }

    const data = await fetchPortfolios({ forceRefresh: true });
    setPortfolios(data && data.portfolios ? data.portfolios : []);

    const logsList = (data && data.logs) ? data.logs : [];
    const reportsList = (data && data.reports) ? data.reports : [];
    const usersList = (data && (data.users || data.userList)) ? (data.users || data.userList) : [];

    renderAdminDashboard(state.portfolios, userRole, logsList, reportsList, usersList);

    const appContainer = document.getElementById('app');
    appContainer.onclick = null;

    appContainer.onclick = async (e) => {
        const target = e.target.closest('button') || e.target;

        const portfolioId = target.getAttribute('data-portfolio-id') || target.dataset.portfolioId || '';
        const fullname = target.getAttribute('data-fullname') || target.dataset.fullname;
        const title = target.getAttribute('data-title') || target.dataset.title;

        if (target.classList.contains('approve-btn')) {
            const currentAdmin = state.user?.username || localStorage.getItem('username') || 'Admin';

            if (!confirm(`ยืนยันการอนุมัติพอร์ตของ ${fullname}?`)) return;

            const res = await managePortfolioStatus(fullname, title, true, currentAdmin, portfolioId);
            if (res && res.status === "success") {
                alert("✅ อนุมัติพอร์ตโฟลิโอสำเร็จ!");
                initAdminDashboardRoute();
            } else {
                alert(`❌ เกิดข้อผิดพลาด: ${res?.message || 'ไม่สามารถอนุมัติได้'}`);
            }
            return;
        }

        if (target.classList.contains('reject-btn')) {
            const currentAdmin = state.user?.username || localStorage.getItem('username') || 'Admin';

            if (!confirm(`⚠️ ยืนยันการลบ/ปฏิเสธพอร์ตของ ${fullname}? ข้อมูลและไฟล์จะถูกลบทิ้งอย่างถาวร!`)) return;

            const res = await managePortfolioStatus(fullname, title, false, currentAdmin, portfolioId);
            if (res && res.status === "success") {
                alert("🗑️ ลบ/ปฏิเสธพอร์ตเรียบร้อยแล้ว");
                initAdminDashboardRoute();
            } else {
                alert(`❌ เกิดข้อผิดพลาด: ${res?.message || 'ไม่สามารถลบได้'}`);
            }
            return;
        }

        else if (target.classList.contains('view-details-btn')) {
            const port = state.portfolios.find(p =>
                (portfolioId && p.portfolio_id === portfolioId) ||
                (p.fullname === fullname && p.title === title)
            );
            if (port) renderPortfolioModal(port);
        }
    };
}

// 🛡️ ระบบศูนย์รวมการดักฟังคลิก (Event Delegation)
document.addEventListener('click', async (e) => {
    const target = e.target;
    
    const viewBtn = target.closest('.view-details-btn');
    const editBtn = target.closest('.edit-my-port-btn');
    const pageBtn = target.closest('.portfolio-page-btn');

    if (pageBtn && !pageBtn.disabled) {
        setPortfolioPage(pageBtn.dataset.page);
        runFilter(false);
        document.getElementById('portfolio-cards-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    const closeBtn = target.closest('.close-modal-btn');

    if (target.id === 'clear-filters-btn') {
        const kw = document.getElementById('search-keyword') || document.getElementById('search-input');
        if (kw) kw.value = "";
        
        const uni = document.getElementById('search-university');
        if (uni) uni.value = "ทั้งหมด";
        
        const fac = document.getElementById('search-faculty');
        if (fac) fac.value = "ทั้งหมด";
        
        const rnd = document.getElementById('search-round');
        if (rnd) rnd.value = "ทั้งหมด";

        const sort = document.getElementById('search-sort');
        if (sort) sort.value = "newest";
        
        runFilter();
        return;
    }

    const reactionBtn = target.closest('.like-btn, .favorite-btn');
    if (reactionBtn) {
        if (!state.user?.username) {
            alert('กรุณาเข้าสู่ระบบก่อนกดถูกใจหรือบันทึกรายการโปรด');
            return;
        }
        if (reactionBtn.disabled) return;

        const type = reactionBtn.classList.contains('favorite-btn') ? 'favorite' : 'like';
        const portfolio = state.portfolios.find(p => p.fullname === reactionBtn.dataset.fullname && p.title === reactionBtn.dataset.title);
        const previousActive = reactionBtn.classList.contains('is-active');
        const previousLikes = Number(portfolio?.likes) || 0;
        const nextActive = !previousActive;

        setPortfolioReaction(reactionBtn.dataset.portfolioKey, type, nextActive);
        if (type === 'like' && portfolio) portfolio.likes = Math.max(0, previousLikes + (nextActive ? 1 : -1));
        if (document.getElementById('portfolio-cards-container')) runFilter(false);
        else renderMyPortfolios(state.portfolios, state.user.username);
        
        try {
            const result = type === 'like'
                ? await togglePortfolioLike(reactionBtn.dataset.fullname, reactionBtn.dataset.title, state.user.username)
                : await togglePortfolioFavorite(reactionBtn.dataset.fullname, reactionBtn.dataset.title, state.user.username);
            if (result.status !== 'success') throw new Error(result.message || 'บันทึกปฏิกิริยาไม่สำเร็จ');

            const isActive = type === 'like' ? result.isLiked : result.isFavorite;
            setPortfolioReaction(reactionBtn.dataset.portfolioKey, type, isActive);
            if (type === 'like') {
                if (portfolio && Number.isFinite(Number(result.currentLikes))) portfolio.likes = Number(result.currentLikes);
            }
            if (document.getElementById('portfolio-cards-container')) runFilter(false);
            else renderMyPortfolios(state.portfolios, state.user.username);
        } catch (error) {
            console.error('Reaction error:', error);
            setPortfolioReaction(reactionBtn.dataset.portfolioKey, type, previousActive);
            if (type === 'like' && portfolio) portfolio.likes = previousLikes;
            if (document.getElementById('portfolio-cards-container')) runFilter(false);
            else renderMyPortfolios(state.portfolios, state.user.username);
            alert(error.message || 'ไม่สามารถบันทึกการกดถูกใจได้');
        }
        return;
    }

    if (closeBtn) {
        const modalElement = document.getElementById('portfolio-modal') || document.getElementById('port-modal') || document.getElementById('modalOverlay');
        if (modalElement) {
            modalElement.classList.remove('opacity-100');
            modalElement.classList.add('opacity-0', 'pointer-events-none');
            const innerContainer = document.getElementById('modalContainer');
            if (innerContainer) innerContainer.classList.add('scale-95');
        } else if (typeof closePortfolioModal === 'function') {
            closePortfolioModal();
        }
        return;
    }

    if (viewBtn) {
        const fullname = (viewBtn.getAttribute('data-fullname') || '').trim();
        const title = (viewBtn.getAttribute('data-title') || '').trim();
        
        const allPortfolios = state.portfolios || window.state?.portfolios || [];
        const port = allPortfolios.find(p => 
            String(p.fullname).trim().toLowerCase() === fullname.toLowerCase() && 
            String(p.title).trim().toLowerCase() === title.toLowerCase()
        );

        if (port) {
            renderPortfolioModal(port);
            port.views = (Number(port.views) || 0) + 1;
            const viewKey = `${port.sender || port.fullname || ''}::${port.title || ''}`;
            document.querySelectorAll('[data-view-count]').forEach(counter => {
                if (counter.dataset.viewCount === viewKey) counter.textContent = port.views;
            });

            incrementPortfolioView(fullname, title)
              .catch(err => console.error("⚠️ ไม่สามารถเพิ่มยอดวิวได้:", err));

        } else {
            alert("❌ ไม่พบข้อมูลพอร์ตโฟลิโอนี้ในระบบ");
        }
    }

    else if (editBtn) {
        const btn = editBtn;
        initPortfolioFormRoute();
        
        setTimeout(() => {
            const nameInput = document.getElementById('port-fullname');
            if (nameInput) {
                nameInput.value = btn.dataset.fullname || "";
                document.getElementById('port-nickname').value = btn.dataset.nickname || "";
                document.getElementById('port-title').value = btn.dataset.title || "";
                document.getElementById('port-major').value = btn.dataset.major || "";
                document.getElementById('port-gpax').value = btn.dataset.gpax || "";
                document.getElementById('port-intro').value = btn.dataset.intro || "";
                document.getElementById('port-link').value = btn.dataset.link || "";
                
                const uniVal = (btn.dataset.university || "").trim();
                const selectUni = document.getElementById('port-university-select');
                const otherUni = document.getElementById('port-university-other');
                if (selectUni) {
                    const hasUniOption = Array.from(selectUni.options).some(opt => opt.value === uniVal);
                    if (hasUniOption && uniVal !== "") {
                        selectUni.value = uniVal;
                        if (otherUni) { otherUni.classList.add('hidden'); otherUni.value = ""; }
                    } else if (uniVal !== "") {
                        selectUni.value = "อื่นๆ";
                        if (otherUni) {
                            otherUni.classList.remove('hidden');
                            otherUni.value = uniVal;
                        }
                    }
                }

                const facVal = (btn.dataset.faculty || "").trim();
                const selectFac = document.getElementById('port-faculty-select');
                const otherFac = document.getElementById('port-faculty-other');
                if (selectFac) {
                    const hasFacOption = Array.from(selectFac.options).some(opt => opt.value === facVal);
                    if (hasFacOption && facVal !== "") {
                        selectFac.value = facVal;
                        if (otherFac) { otherFac.classList.add('hidden'); otherFac.value = ""; }
                    } else if (facVal !== "") {
                        selectFac.value = "อื่นๆ";
                        if (otherFac) {
                            otherFac.classList.remove('hidden');
                            otherFac.value = facVal;
                        }
                    }
                }

                const roundVal = (btn.dataset.round || "").trim();
                const selectRound = document.getElementById('port-round-select');
                const otherRound = document.getElementById('port-round-other');
                const hiddenRound = document.getElementById('port-round');

                if (selectRound) {
                    const hasRoundOption = Array.from(selectRound.options).some(opt => opt.value === roundVal);
                    if (hasRoundOption && roundVal !== "") {
                        selectRound.value = roundVal;
                        if (otherRound) { otherRound.classList.add('hidden'); otherRound.value = ""; }
                    } else if (roundVal !== "") {
                        selectRound.value = "อื่นๆ";
                        if (otherRound) {
                            otherRound.classList.remove('hidden');
                            otherRound.value = roundVal;
                        }
                    }
                    if (hiddenRound) hiddenRound.value = roundVal;
                }

                window.oldPortfolioTitleForUpdate = btn.dataset.title;
                
                const submitBtn = document.getElementById('submit-portfolio-btn');
                if (submitBtn) {
                    submitBtn.innerText = "💾 ยืนยันการบันทึกข้อมูลแก้ไข";
                    submitBtn.classList.remove('bg-[#7A1C1C]');
                    submitBtn.classList.add('bg-amber-600');
                }

                document.getElementById('portfolio-form')?.scrollIntoView({ behavior: 'smooth' });
            }
        }, 400);
    }
});

// 📊 ระบบดักฟังตัวกรองพอร์ตโฟลิโอ
let filterDebounceTimer = null;
document.body.addEventListener('input', (e) => {
    if (['search-keyword', 'search-input', 'search-university-name', 'search-faculty-name'].includes(e.target.id)) {
        window.clearTimeout(filterDebounceTimer);
        filterDebounceTimer = window.setTimeout(() => runFilter(), 150);
    }
});

document.body.addEventListener('change', (e) => {
    const filterIds = ['search-university', 'search-faculty', 'search-round', 'search-sort'];
    if (filterIds.includes(e.target.id)) {
        runFilter();
    }
});

function runFilter(resetPage = true) {
    if (resetPage) setPortfolioPage(1);
    const keywordInput = document.getElementById('search-keyword') || document.getElementById('search-input');
    const keywordValue = keywordInput ? keywordInput.value.trim() : "";

    const filters = {
        keyword: keywordValue,
        universitySearch: document.getElementById('search-university-name')?.value || '',
        facultySearch: document.getElementById('search-faculty-name')?.value || '',
        university: document.getElementById('search-university')?.value || "ทั้งหมด",
        faculty: document.getElementById('search-faculty')?.value || "ทั้งหมด",
        round: document.getElementById('search-round')?.value || "ทั้งหมด"
    };

    updatePortfolioListUI(state.portfolios, filters);
}

// 🚨 ดักฟัง Event ส่งฟอร์ม Report
document.addEventListener('submit', async (e) => {
    if (e.target.id === 'reportForm') {
        e.preventDefault();
        const target = document.getElementById('reportTarget')?.value || "";
        const type = document.getElementById('reportType')?.value || "";
        const details = document.getElementById('reportDetails')?.value || "";

        const btn = document.getElementById('submitReportBtn');
        if (btn) {
            btn.disabled = true;
            btn.innerText = "⏳ กำลังส่งข้อมูล...";
        }

        try {
            const res = await createReportTicket(target, type, details);
            if (res && res.status === "success") {
                alert(`✅ ส่งรายงานปัญหาสำเร็จ! (Ticket ID: ${res.ticket_id})`);
                
                const modal = document.getElementById('reportModalOverlay');
                if (modal) {
                    modal.classList.remove('opacity-100');
                    modal.classList.add('opacity-0', 'pointer-events-none');
                }
                e.target.reset();
            } else {
                alert("❌ ไม่สามารถส่งรายงานได้: " + (res?.message || "เกิดข้อผิดพลาด"));
            }
        } catch (err) {
            console.error("Report submit error:", err);
            alert("❌ เกิดข้อผิดพลาดในการส่งข้อมูล");
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerText = "🚀 ส่งรายงานปัญหา";
            }
        }
    }
});

async function initAdminOnlineRoute() {
    const userRole = state.user.role;
    if (userRole !== 'admin' && userRole !== 'superadmin') {
        alert("คุณไม่มีสิทธิ์เข้าถึงหน้านี้!");
        loadHomePage();
        return;
    }

    const data = await fetchPortfolios({ forceRefresh: true });
    const portfolios = (data && data.portfolios) ? data.portfolios : (state.portfolios || []);
    setPortfolios(portfolios);

    const approvedList = portfolios.filter(p => p.status === 'approved');
    const appContainer = document.getElementById('app');
    if (!appContainer) return;
    appContainer.innerHTML = renderAdminOnlinePage(approvedList);
    bindAdminPortfolioActions(appContainer, initAdminOnlineRoute);
}

// 📢 ดักฟัง Event เมื่อแอดมินกดติ๊ก Checkbox ตรวจสอบ Ticket
document.addEventListener('change', async (e) => {
    if (e.target.classList.contains('report-resolve-checkbox')) {
        const checkbox = e.target;
        const ticketId = checkbox.dataset.ticket;
        const isChecked = checkbox.checked;

        checkbox.disabled = true;

        try {
            const res = await updateReportStatus(ticketId, isChecked);
            if (res && res.status === "success") {
                await initAdminDashboardRoute();
            } else {
                alert("❌ ไม่สามารถอัปเดตสถานะ Ticket ได้: " + (res?.message || "สิทธิ์ไม่เพียงพอ"));
                checkbox.checked = !isChecked;
            }
        } catch (err) {
            console.error("updateReportStatus error:", err);
            alert("❌ เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
            checkbox.checked = !isChecked;
        } finally {
            checkbox.disabled = false;
        }
    }
});

// 📢 ดักฟังการ Submit ฟอร์มสร้างประกาศจาก Admin
document.addEventListener('submit', async (e) => {
    if (e.target.id === 'announcementForm') {
        e.preventDefault();
        const title = document.getElementById('annTitle')?.value || '';
        const category = document.getElementById('annCategory')?.value || '📢 ข่าวสารทั่วไป';
        const content = document.getElementById('annContent')?.value || '';
        const btn = document.getElementById('saveAnnBtn');

        if (btn) { btn.disabled = true; btn.innerText = "⏳ กำลังบันทึกประกาศ..."; }

        try {
            const res = await createAnnouncement(title, content, category);
            if (res && res.status === "success") {
                alert("🎉 บันทึกและโพสต์ประกาศข่าวสารเรียบร้อยแล้ว!");
                e.target.reset();
                initAdminDashboardRoute();
            } else {
                alert("❌ เกิดข้อผิดพลาด: " + (res?.message || "ไม่สามารถบันทึกได้"));
            }
        } catch (err) {
            console.error(err);
            alert("❌ ไม่สามารถเชื่อมต่อระบบประกาศได้");
        } finally {
            if (btn) { btn.disabled = false; btn.innerText = "✨ โพสต์ประกาศ"; }
        }
    }
});

document.addEventListener('click', (e) => {
    const target = e.target.closest('.report-portfolio-btn') || e.target.closest('#globalReportLink');
    if (target) {
        const title = target.dataset.title || "แจ้งปัญหาระบบทั่วไป";
        renderReportModal(title);
    }
});

export function updateNavbarBadges(data) {
    if (!data) return;

    const pendingPorts = (data.portfolios || []).filter(p => p.status === 'pending').length;
    const adminBadge = document.getElementById('pendingAdminBadge');
    if (adminBadge) {
        if (pendingPorts > 0) {
            adminBadge.innerText = pendingPorts > 99 ? '99+' : pendingPorts;
            adminBadge.classList.remove('hidden');
        } else {
            adminBadge.classList.add('hidden');
        }
    }

    const pendingTickets = (data.reports || []).filter(r => r.status === 'pending').length;
    const ticketBadge = document.getElementById('pendingTicketBadge');
    if (ticketBadge) {
        if (pendingTickets > 0) {
            ticketBadge.innerText = pendingTickets > 99 ? '99+' : pendingTickets;
            ticketBadge.classList.remove('hidden');
        } else {
            ticketBadge.classList.add('hidden');
        }
    }
}

let badgeRefreshTimer = null;
function startBadgeAutoRefresh() {
    if (badgeRefreshTimer) return;
    badgeRefreshTimer = window.setInterval(async () => {
        if (state.user && (state.user.role === 'admin' || state.user.role === 'superadmin')) {
            try {
                const data = await fetchPortfolios({ forceRefresh: true });
                updateNavbarBadges(data);
            } catch (err) {
                console.warn("Auto-refresh badges failed silently:", err);
            }
        }
    }, 30000);
}

document.addEventListener('click', (e) => {
    if (e.target.closest('#themeToggleBtn')) {
        toggleTheme();
    }
});

async function loadAnnouncementsRoute() {
    setLoading(true);
    try {
        const data = await fetchPortfolios();
        const announcementsArray = (data && data.announcements) ? data.announcements : [];
        renderAnnouncementsPage(announcementsArray);
    } finally {
        setLoading(false);
    }
}

function appendAiMessage(role, content) {
    const list = document.getElementById('ai-chat-messages');
    if (!list) return;
    const message = document.createElement('article');
    message.className = `ai-message ai-message--${role}`;
    const avatar = document.createElement('span');
    avatar.className = 'ai-avatar';
    avatar.textContent = role === 'assistant' ? '✦' : '👤';
    const bubble = document.createElement('div');
    const name = document.createElement('b');
    name.textContent = role === 'assistant' ? 'B.S. AI Mentor' : 'คุณ';
    const text = document.createElement('div');
    text.className = 'ai-message-content';
    text.innerHTML = renderMentorMarkdown(content);
    bubble.append(name, text);
    message.append(avatar, bubble);
    list.appendChild(message);
    list.scrollTop = list.scrollHeight;
    return message;
}

// Render a small, safe Markdown subset returned by the model.  Escape first so AI output
// cannot inject HTML or scripts into the page.
function renderMentorMarkdown(content) {
    const escapeHtml = (value) => String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
    const inline = (value) => escapeHtml(value)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');

    const lines = String(content || '').trim().split(/\r?\n/);
    const html = [];
    let listType = null;
    const closeList = () => {
        if (listType) html.push(`</${listType}>`);
        listType = null;
    };

    lines.forEach((line) => {
        const bullet = line.match(/^\s*[-*]\s+(.+)$/);
        const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
        const heading = line.match(/^#{1,3}\s+(.+)$/);
        if (bullet || ordered) {
            const nextType = bullet ? 'ul' : 'ol';
            if (listType !== nextType) { closeList(); html.push(`<${nextType}>`); listType = nextType; }
            html.push(`<li>${inline((bullet || ordered)[1])}</li>`);
        } else {
            closeList();
            if (heading) html.push(`<h3>${inline(heading[1])}</h3>`);
            else if (line.trim()) html.push(`<p>${inline(line)}</p>`);
        }
    });
    closeList();
    return html.join('') || '<p>ขออภัยครับ ผมยังไม่พบข้อความตอบกลับ</p>';
}

const aiConversation = [{ role: 'system', content: 'คุณคือ B.S. AI Mentor ผู้ช่วยแนะแนว Portfolio และการเข้ามหาวิทยาลัย ตอบภาษาไทยอย่างสุภาพ กระชับ และไม่แต่งข้อมูลกำหนดการมหาวิทยาลัย' }];

document.addEventListener('click', (e) => {
    const suggestion = e.target.closest('[data-ai-prompt]');
    if (suggestion) {
        const input = document.getElementById('ai-chat-input');
        if (input) { input.value = suggestion.dataset.aiPrompt || ''; input.focus(); }
    }
});

document.addEventListener('submit', async (e) => {
    if (e.target.id !== 'ai-chat-form') return;
    e.preventDefault();
    const input = document.getElementById('ai-chat-input');
    const sendButton = document.getElementById('ai-chat-send');
    const prompt = input?.value.trim();
    if (!prompt || sendButton?.disabled) return;
    appendAiMessage('user', prompt);
    aiConversation.push({ role: 'user', content: prompt });
    input.value = '';
    sendButton.disabled = true;
    sendButton.innerHTML = '<span>กำลังคิด…</span>';
    try {
        const reply = await sendAiChatMessage(aiConversation);
        aiConversation.push({ role: 'assistant', content: reply });
        appendAiMessage('assistant', reply);
    } catch (error) {
        appendAiMessage('assistant', `ขออภัยครับ ${error.message || 'ยังไม่สามารถเชื่อมต่อ AI ได้'}`);
    } finally {
        sendButton.disabled = false;
        sendButton.innerHTML = '<span>ส่งข้อความ</span> <b>➜</b>';
        input?.focus();
    }
});

// Enter sends; Shift+Enter creates a new line in the textarea.
document.addEventListener('keydown', (e) => {
    if (e.target.id !== 'ai-chat-input' || e.key !== 'Enter' || e.shiftKey) return;
    e.preventDefault();
    document.getElementById('ai-chat-form')?.requestSubmit();
});

// 🚦 Router (ระบบสลับหน้าตาม Hash URL)
function handleRouting() {
    const hash = window.location.hash;
    
    if (hash === '#announcements') {
        loadAnnouncementsRoute();
    } else if (hash === '#ai-mentor') {
        renderAiMentorPage();
    } else if (hash === '#admin') {
        initAdminDashboardRoute();
    } else {
        loadHomePage();
    }
}

function bindAdminPortfolioActions(appContainer, onSuccessRefresh) {
    appContainer.onclick = async (e) => {
        const target = e.target.closest('button') || e.target;
        const portfolioId = target.getAttribute('data-portfolio-id') || target.dataset.portfolioId || '';
        const fullname = target.getAttribute('data-fullname') || target.dataset.fullname;
        const title = target.getAttribute('data-title') || target.dataset.title;

        if (target.classList.contains('approve-btn')) {
            const currentAdmin = state.user?.username || localStorage.getItem('username') || 'Admin';
            if (!confirm(`ยืนยันการอนุมัติพอร์ตของ ${fullname}?`)) return;
            const res = await managePortfolioStatus(fullname, title, true, currentAdmin, portfolioId);
            if (res && res.status === "success") {
                alert("✅ อนุมัติพอร์ตโฟลิโอสำเร็จ!");
                onSuccessRefresh();
            } else {
                alert(`❌ เกิดข้อผิดพลาด: ${res?.message || 'ไม่สามารถอนุมัติได้'}`);
            }
            return;
        }

        if (target.classList.contains('reject-btn')) {
            const currentAdmin = state.user?.username || localStorage.getItem('username') || 'Admin';
            if (!confirm(`⚠️ ยืนยันการลบ/ปฏิเสธพอร์ตของ ${fullname}? ข้อมูลและไฟล์จะถูกลบทิ้งอย่างถาวร!`)) return;
            const res = await managePortfolioStatus(fullname, title, false, currentAdmin, portfolioId);
            if (res && res.status === "success") {
                alert("🗑️ ลบ/ปฏิเสธพอร์ตเรียบร้อยแล้ว");
                onSuccessRefresh();
            } else {
                alert(`❌ เกิดข้อผิดพลาด: ${res?.message || 'ไม่สามารถลบได้'}`);
            }
            return;
        }

        if (target.classList.contains('view-details-btn')) {
            const port = state.portfolios.find(p =>
                (portfolioId && p.portfolio_id === portfolioId) ||
                (p.fullname === fullname && p.title === title)
            );
            if (port) renderPortfolioModal(port);
        }
    };
}

// 📍 สั่งให้ดักจับ Event เมื่อกดเปลี่ยนลิงก์ Hash (#)
window.addEventListener('hashchange', handleRouting);

// 📍 เริ่มต้นการทำงานของแอปพลิเคชันเพียงจุดเดียวเมื่อ DOM พร้อม
document.addEventListener('DOMContentLoaded', initApp);
