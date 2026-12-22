// js/ui.js
// ========================================================================================
// 🏛️ 1. NAVBAR UI
// ========================================================================================
export function renderNavbar(user) {
    const navContainer = document.getElementById('navbar');
    if (!navContainer) return;
    const hasAdminAccess = user && (user.role === 'admin' || user.role === 'superadmin');

    const isSuperAdmin = user && user.role === 'superadmin';
    const isAdmin = user && user.role === 'admin';

    // 🖼️ กำหนด Path ไฟล์รูปภาพพื้นหลัง
    const bgImageUrl = 'https://img1.pic.in.th/images/Gemini_Generated_Image_ohavhyohavhyohav.png';

    navContainer.innerHTML = `
        <nav class="relative overflow-hidden text-white shadow-2xl border-b-4 border-[#D4AF37] p-4 select-none font-['Prompt',_sans-serif] bg-cover bg-center bg-no-repeat transition-all duration-300"
             style="background-image: linear-gradient(rgba(20, 3, 6, 0.45), rgba(20, 3, 6, 0.45)), url('${bgImageUrl}');">
            
            <!-- 📌 ส่วนเนื้อหาหลัก Navbar -->
            <div class="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                
                <!-- 👑 โลโก้ & ชื่อระบบ -->
                <div class="flex items-center space-x-3.5 cursor-pointer bg-black/40 border border-amber-400/40 px-4 py-2.5 rounded-2xl shadow-lg backdrop-blur-md group hover:border-amber-400/80 hover:bg-black/60 active:scale-98 transition duration-200" id="brandLink">
                    <div class="w-14 h-14 bg-white rounded-full border-2 border-[#D4AF37] shadow-md overflow-hidden flex items-center justify-center shrink-0 group-hover:scale-105 transition duration-300">
                        <img src="assets/logo/BS.png" alt="ตราโรงเรียนเบญจมราชานุสรณ์" class="w-full h-full object-cover scale-100" onerror="this.src='https://placehold.co/100x100/7A1C1C/FFFFFF?text=BS'">
                    </div>
                    <div class="flex flex-col">
                        <span class="text-xl font-black tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] group-hover:text-amber-200 transition duration-200">B.S. PORTFOLIO HUB</span>
                        <div class="w-full h-[1px] bg-gradient-to-r from-amber-400/80 via-amber-200/40 to-transparent my-0.5"></div>
                        <span class="text-[10px] font-extrabold text-[#D4AF37] uppercase tracking-widest drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)]">คลังรวมแฟ้มผลงานรุ่นพี่ เบญจมราชานุสรณ์</span>
                    </div>
                </div>

                <!-- 🔘 กลุ่มปุ่มเมนูต่างๆ -->
                <div class="flex items-center flex-wrap justify-center gap-3 text-xs font-bold">
                    
                    <button id="uploadPortLink" class="relative group px-4 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 text-gray-100 hover:text-amber-300 transition duration-200 cursor-pointer overflow-hidden shadow-md border border-white/20 backdrop-blur-md">
                        <span class="relative z-10 flex items-center gap-1">📝 ส่งแฟ้มผลงาน</span>
                        <span class="absolute bottom-0 left-0 w-full h-1 bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                    </button>

                    <button id="aiMentorLink" class="relative group px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white transition duration-200 cursor-pointer overflow-hidden shadow-md border border-violet-200/30 hover:brightness-110 hover:-translate-y-0.5">
                        <span class="relative z-10 flex items-center gap-1.5">✦ คุยกับ B.S. AI</span>
                    </button>
                    
                    ${hasAdminAccess ? `
                        <!-- ⚙️ แผงควบคุมแอดมิน + ป้ายแจ้งเตือนพอร์ตรออนุมัติ -->
                        <button id="adminLink" class="relative bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 font-black px-4 py-2.5 rounded-xl hover:from-amber-400 hover:to-yellow-400 hover:scale-102 active:scale-98 transition duration-200 shadow-md cursor-pointer flex items-center gap-1.5">
                            <span>⚙️ แผงควบคุมแอดมิน</span>
                            <span id="pendingAdminBadge" class="hidden min-w-[20px] h-5 bg-red-600 text-white text-[10px] font-black rounded-full px-1.5 flex items-center justify-center border-2 border-white animate-pulse shadow">
                                0
                            </span>
                        </button>
                        
                        <!-- 🚨 จัดการ Tickets + ป้ายแจ้งเตือนคำร้องค้างตรวจสอบ -->
                        <a href="reports.html" target="_blank" id="manageTicketsNavBtn" class="relative bg-rose-600 hover:bg-rose-700 text-white font-black px-4 py-2.5 rounded-xl transition duration-200 shadow-md cursor-pointer flex items-center gap-1.5 hover:scale-102 active:scale-98">
                            <span>🚨 จัดการ Tickets</span>
                            <span id="pendingTicketBadge" class="hidden min-w-[20px] h-5 bg-amber-400 text-gray-900 text-[10px] font-black rounded-full px-1.5 flex items-center justify-center border-2 border-white animate-bounce shadow">
                                0
                            </span>
                        </a>

                        <button id="viewLogsBtn" class="bg-purple-600 hover:bg-purple-700 text-white font-black px-4 py-2.5 rounded-xl transition duration-200 shadow-md cursor-pointer flex items-center gap-1">
                            📜 ดู Logs
                        </button>
                    ` : ''}

                    <div class="h-6 w-[1px] bg-white/20 mx-1 hidden sm:block"></div>

                    ${user && user.username ? `
                        <!-- 👤 กล่องข้อมูลผู้ใช้ -->
                        <div id="myPortfoliosLink" class="flex items-center space-x-3 bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 hover:border-amber-400/60 hover:bg-black/60 shadow-md cursor-pointer transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200 select-none group" title="คลิกเพื่อดูคลังแฟ้มผลงานของฉัน">
                            
                            <span class="text-white font-black text-sm drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)] tracking-wide group-hover:text-amber-300 transition">
                                👤 ${user.username}
                            </span>
                            
                            ${isSuperAdmin ? `
                                <span class="relative p-[2px] rounded-md overflow-hidden flex items-center justify-center shadow-md animate-pulse">
                                    <span class="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-purple-500 animate-[spin_3s_linear_infinite]"></span>
                                    <span class="relative px-2.5 py-0.5 rounded-[4px] text-[9px] font-black tracking-widest text-white bg-gray-900 uppercase">
                                        SUPERADMIN
                                    </span>
                                </span>
                            ` : isAdmin ? `
                                <span class="px-2.5 py-0.5 rounded-md text-[9px] font-black tracking-widest text-white border-2 border-[#D4AF37] bg-[#7A1C1C] uppercase shadow-sm">
                                    ADMIN
                                </span>
                            ` : `
                                <span class="px-2 py-0.5 rounded border border-gray-400/40 text-[9px] font-bold text-gray-300 bg-black/40 uppercase">
                                    USER
                                </span>
                            `}
                            
                            <div class="h-4 w-[1px] bg-white/20 mx-1"></div>
                            
                            <button id="logoutBtn" title="ออกจากระบบ" class="w-7 h-7 rounded-full bg-white/10 hover:bg-red-600/40 text-gray-200 hover:text-red-400 border border-white/20 hover:border-red-500/50 transition duration-200 flex items-center justify-center cursor-pointer shadow-sm active:scale-90" aria-label="Logout">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.8" stroke="currentColor" class="w-3.5 h-3.5 transform rotate-180">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                                </svg>
                            </button>
                            
                        </div>
                        <!-- 🌓 ปุ่มสลับ Dark / Light Mode -->
                        <button id="themeToggleBtn" class="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 text-amber-300 border border-white/20 backdrop-blur-md cursor-pointer transition duration-200" title="สลับโหมดมืด/สว่าง">
                            <span id="themeToggleIcon">🌙</span>
                        </button>
                    ` : `
                        <div class="flex items-center space-x-2">
                            <button id="loginLink" class="bg-black/40 hover:bg-black/60 text-gray-100 px-4 py-2.5 rounded-xl cursor-pointer border border-white/20 backdrop-blur-md">เข้าสู่ระบบ</button>
                            <button id="registerLink" class="bg-[#D4AF37] hover:bg-yellow-500 text-gray-900 font-black px-4 py-2.5 rounded-xl transition shadow-md hover:scale-102 duration-150 cursor-pointer">สมัครสมาชิก</button>
                        </div>
                    `}
                </div>

            </div>
        </nav>

        <!-- 🚨 ปุ่มแจ้งปัญหาการใช้งาน Floating (ย้ายไว้นอก <nav> เพื่อให้อยู่ขวาล่างของหน้าจอจริง) -->
        <button id="globalReportLink" 
                class="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#7A1C1C] hover:bg-red-700 text-white rounded-full shadow-2xl border-2 border-[#D4AF37] flex items-center justify-center text-xl cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200 group"
                title="🚨 แจ้งปัญหาการใช้งาน">
            <span>🚨</span>
            <span class="absolute right-16 bg-gray-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none border border-gray-700">
                แจ้งปัญหาการใช้งาน
            </span>
        </button>
    `;
}

const UNIVERSITY_THEMES = {
    "จุฬาลงกรณ์มหาวิทยาลัย": { 
        color: "#ed1c24", secondaryColor: "#f4a2cd", text: "#ffffff", domain: "chula.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=chula.ac.th&sz=128" 
    },
    "มหาวิทยาลัยธรรมศาสตร์": { 
        color: "#f15a24", secondaryColor: "#FFD13F", text: "#ffffff", domain: "tu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=tu.ac.th&sz=128" 
    },
    "มหาวิทยาลัยเกษตรศาสตร์": { 
        color: "#006b3f", secondaryColor: "#00a859", text: "#ffffff", domain: "ku.ac.th", 
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/5/51/Logo_ku_th.svg/250px-Logo_ku_th.svg.png" 
    },
    "มหาวิทยาลัยมหิดล": { 
        color: "#002d62", secondaryColor: "#0054a6", text: "#ffffff", domain: "mahidol.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=mahidol.ac.th&sz=128" 
    },
    "มหาวิทยาลัยเชียงใหม่": { 
        color: "#663399", secondaryColor: "#9370db", text: "#ffffff", domain: "cmu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=cmu.ac.th&sz=128" 
    },
    "มหาวิทยาลัยขอนแก่น": { 
        color: "#8d2434", secondaryColor: "#a91d22", text: "#ffffff", domain: "kku.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=kku.ac.th&sz=128" 
    },
    "มหาวิทยาลัยสงขลานครินทร์": { 
        color: "#007c70", secondaryColor: "#00a896", text: "#ffffff", domain: "psu.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0hE25tPb_fZhix58n2PCPn5v5ee7wxi884goNWk5ZPw&s=10" 
    },
    "มหาวิทยาลัยศรีนครินทรวิโรฒ": { 
        color: "#7b1d7e", secondaryColor: "#ad42af", text: "#ffffff", domain: "swu.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Logo_of_Srinakharinwirot_University.svg" 
    },
    "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง": { 
        color: "#f25b1d", secondaryColor: "#ff7a45", text: "#ffffff", domain: "kmitl.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/e/e4/Seal_of_King_Mongkut%27s_Institute_of_Technology_Ladkrabang.svg/1280px-Seal_of_King_Mongkut%27s_Institute_of_Technology_Ladkrabang.svg.png" 
    },
    "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี": { 
        color: "#f15a24", secondaryColor: "#ff8c00", text: "#ffffff", domain: "kmutt.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/7/76/Seal_of_King_Mongkut%27s_University_of_Technology_Thonburi.svg/1280px-Seal_of_King_Mongkut%27s_University_of_Technology_Thonburi.svg.png" 
    },
    "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ": { 
        color: "#AC3520", secondaryColor: "#d95338", text: "#ffffff", domain: "kmutnb.ac.th",
        logo: "https://www.kmutnb.ac.th/getattachment/about/symbols/logo_kmutnb-(6).png.aspx?width=250&height=246" 
    },
    "มหาวิทยาลัยศิลปากร": { 
        color: "#2d497c", secondaryColor: "#1d70b8", text: "#ffffff", domain: "su.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=su.ac.th&sz=128" 
    },
    "มหาวิทยาลัยนเรศวร": { 
        color: "#FF7F00", secondaryColor: "#ffa500", text: "#ffffff", domain: "nu.ac.th", 
        logo: "https://www.google.com/s2/favicons?domain=nu.ac.th&sz=128" 
    },
    "สถาบันบัณฑิตพัฒนบริหารศาสตร์(NIDA)": { 
        color: "#A51931", secondaryColor: "#d32f2f", text: "#ffffff", domain: "nida.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=nida.ac.th&sz=128" 
    },
    "สถาบันเทคโนโลยีแห่งเอเชีย (AIT)": { 
        color: "#3F6433", secondaryColor: "#5b8c4b", text: "#ffffff", domain: "ait.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=ait.ac.th&sz=128" 
    },
    "มหาวิทยาลัยมหาสารคาม": { 
        color: "#FFCD22", secondaryColor: "#ffa000", text: "#ffffff", domain: "msu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=msu.ac.th&sz=128" 
    },
    "มหาวิทยาลัยวลัยลักษณ์": { 
        color: "#7b5aa6", secondaryColor: "#f39c12", text: "#ffffff", domain: "wu.ac.th",
        logo: "https://www.wu.ac.th/uploads/logoWU_1631668089.png" 
    },
    "มหาวิทยาลัยอุบลราชธานี": { 
        color: "#ffc107", secondaryColor: "#1e88e5", text: "#ffffff", domain: "ubu.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ubon_Ratchathani_Univ_Emblem.svg/250px-Ubon_Ratchathani_Univ_Emblem.svg.png" 
    },
    "มหาวิทยาลัยสุโขทัยธรรมาธิราช": { 
        color: "#006633", secondaryColor: "#f39c12", text: "#ffffff", domain: "stou.ac.th",
        logo: "https://www.stou.ac.th/main/Images/symbol.png" 
    },
    "มหาวิทยาลัยสวนดุสิต": { 
        color: "#00baf2", secondaryColor: "#0077b6", text: "#ffffff", domain: "dusit.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=dusit.ac.th&sz=128" 
    },
    "มหาวิทยาลัยทักษิณ": { 
        color: "#358CCB", secondaryColor: "#f39c12", text: "#ffffff", domain: "tsu.ac.th",
        logo: "https://www.tsu.ac.th/emblem/color/TSU_LOGO_color.jpg" 
    },
    "มหาวิทยาลัยนครพนม": { 
        color: "#FDB813", secondaryColor: "#e67e22", text: "#ffffff", domain: "npu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=npu.ac.th&sz=128" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี": { 
        color: "#162B75", secondaryColor: "#d32f2f", text: "#ffffff", domain: "rmutt.ac.th",
        logo: "https://www.rmutt.ac.th/wp-content/uploads/2021/02/20210202-logoRMUTT-color-01.png" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา": { 
        color: "#AE9642", secondaryColor: "#162B75", text: "#ffffff", domain: "rmutl.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh6wJiRsHGT9dUk5O56vJ44W97gNzD9EuB70Qmk208GQ&s" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร": { 
        color: "#6B3389", secondaryColor: "#ab47bc", text: "#ffffff", domain: "rmutp.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBzxVchT5bvNBEwPsjMROKoe1CIEW46znhaBpZRlOkQA&s=10" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลกรุงเทพ": { 
        color: "#409257", secondaryColor: "#162B75", text: "#ffffff", domain: "rmutk.ac.th",
        logo: "https://www.rmutk.ac.th/wp-content/uploads/2018/09/RMUTK-LOGO-01.jpg" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลศรีวิชัย": { 
        color: "#FFFF00", secondaryColor: "#f39c12", text: "#ffffff", domain: "rmutsv.ac.th",
        logo: "https://www.rmutsv.ac.th/ruts/wp-content/uploads/2023/05/logorutsBig-300x200.png" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน": { 
        color: "#FE6700", secondaryColor: "#d32f2f", text: "#ffffff", domain: "rmuti.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Logo_rmuti.png" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลสุวรรณภูมิ": { 
        color: "#FFD700", secondaryColor: "#162B75", text: "#ffffff", domain: "rmutsb.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/06/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%AA%E0%B8%B1%E0%B8%8D%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%A9%E0%B8%93%E0%B9%8C%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B9%80%E0%B8%97%E0%B8%84%E0%B9%82%E0%B8%99%E0%B9%82%E0%B8%A5%E0%B8%A2%E0%B8%B5%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%AA%E0%B8%B8%E0%B8%A7%E0%B8%A3%E0%B8%93%E0%B8%A0%E0%B8%B9%E0%B8%A1%E0%B8%B4.jpg" 
    },
    "มหาวิทยาลัยราชภัฏสวนสุนันทา": { 
        color: "#3f458d", secondaryColor: "#e91e63", text: "#ffffff", domain: "ssru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRASKVAJ_hMXTvuBK0JfwXVGl2xLmZeAEAznQxFPo74uw&s" 
    },
    "มหาวิทยาลัยราชภัฏเชียงใหม่": { 
        color: "#FFC300", secondaryColor: "#00349A", text: "#ffffff", domain: "cmru.ac.th",
        logo: "https://www.cmru.ac.th/assets/images/cmru-logo-master.png" 
    },
    "มหาวิทยาลัยราชภัฏเชียงราย": { 
        color: "#00349A", secondaryColor: "#ffc107", text: "#ffffff", domain: "crru.ac.th",
        logo: "https://crru.ac.th/wp-content/uploads/2023/10/%E0%B8%A1%E0%B8%A3%E0%B8%8A%E0%B8%A3.webp" 
    },
    "มหาวิทยาลัยราชภัฏพระนคร": { 
        color: "#006400", secondaryColor: "#ffc107", text: "#ffffff", domain: "pnru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a3/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%AA%E0%B8%B1%E0%B8%8D%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%A9%E0%B8%93%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%B3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%B1%E0%B8%8F%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3.png" 
    },
    "มหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา": { 
        color: "#7F00FF", secondaryColor: "#e91e63", text: "#ffffff", domain: "bsru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdopVg53TWHCpIpBr-U32ro4QnBfj6HQMWCSZRJe9HrQ&s=10" 
    },
    "มหาวิทยาลัยบูรพา": { 
        color: "#FFCE00", secondaryColor: "#ebebeb", text: "#ffffff", domain: "buu.ac.th", 
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Logo_of_Burapha_University.svg" 
    },
    "มหาวิทยาลัยเทคโนโลยีสุรนารี": { 
        color: "#F26522", secondaryColor: "#f39c12", text: "#ffffff", domain: "sut.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/1/1b/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B9%80%E0%B8%97%E0%B8%84%E0%B9%82%E0%B8%99%E0%B9%82%E0%B8%A5%E0%B8%A2%E0%B8%B5%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B5.svg" 
    },
    "มหาวิทยาลัยแม่โจ้": { 
        color: "#017F3E", secondaryColor: "#f39c12", text: "#ffffff", domain: "mju.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/b/b7/MJU_LOGO.svg/1280px-MJU_LOGO.svg.png" 
    },
    "มหาวิทยาลัยกรุงเทพ": { 
        color: "#4A235A", secondaryColor: "#f39c12", text: "#ffffff", domain: "bu.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/9/9f/BULogo.svg" 
    },
    "มหาวิทยาลัยอัสสัมชัญ": { 
        color: "#CC0000", secondaryColor: "#162B75", text: "#ffffff", domain: "au.edu",
        logo: "https://www.aims.co.th/wp-content/uploads/ABAC_Logo.png" 
    },
    "มหาวิทยาลัยรังสิต": { 
        color: "#F5A1C7", secondaryColor: "#3498db", text: "#ffffff", domain: "rsu.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs0zlae6y_Q_7jkRA5iCJc87kZyLf-iGPI9fX2a-ZHzA&s=10" 
    },
    "มหาวิทยาลัยหอการค้าไทย": { 
        color: "#7F4494", secondaryColor: "#162B75", text: "#ffffff", domain: "utcc.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/f/f5/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%AB%E0%B8%AD%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B9%89%E0%B8%B2%E0%B9%84%E0%B8%97%E0%B8%A2.svg/1280px-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%AB%E0%B8%AD%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B9%89%E0%B8%B2%E0%B9%84%E0%B8%97%E0%B8%A2.svg.png" 
    },
    "มหาวิทยาลัยสยาม": { 
        color: "#FFDF42", secondaryColor: "#d32f2f", text: "#ffffff", domain: "siam.edu",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Siam_University_logo.png" 
    },
    "มหาวิทยาลัยราชภัฏนครปฐม": { 
        color: "#D92332", secondaryColor: "#ffc107", text: "#ffffff", domain: "npru.ac.th",
        logo: "https://npru.ac.th/assets/img/Npru-logo.png" 
    },
    "มหาวิทยาลัยราชภัฏนครราชสีมา": { 
        color: "#097969", secondaryColor: "#ffc107", text: "#ffffff", domain: "nrru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%B1%E0%B8%8F%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%AA%E0%B8%B8%E0%B8%A1%E0%B8%B2.png" 
    },
    "มหาวิทยาลัยราชภัฏวไลยอลงกรณ์": { 
        color: "#006B3E", secondaryColor: "#f39c12", text: "#ffffff", domain: "vru.ac.th",
        logo: "https://lh4.googleusercontent.com/proxy/e_Ja7p41Et9U8eH8ycXfVsmLlWwso4_ChwNw40wB2ZyxjlxeqWnYOCn8HBw37xDhaCPW_cf2enhRJH4pP0K5d8iue_4XKNfa4yFNzuXFaN9Xp_jYL4dPNQ" 
    },
    "มหาวิทยาลัยราชภัฏราชนครินทร์": { 
        color: "#007B3A", secondaryColor: "#ffc107", text: "#ffffff", domain: "rru.ac.th",
        logo: "https://president.rru.ac.th/wp-content/uploads/2025/01/%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C-842x1024.png" 
    },
    "มหาวิทยาลัยราชภัฏพระนครศรีอยุธยา": { 
        color: "#FDB813", secondaryColor: "#006400", text: "#ffffff", domain: "aru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5CNtr4E17HRzX-RA9Haba2_QXpOOvEVvvKJBkmvJAgA&s=10" 
    },
    "มหาวิทยาลัยพะเยา": { 
        color: "#7B2CBF", secondaryColor: "#E0A96D", text: "#ffffff", domain: "up.ac.th",
        logo: "https://www.up.ac.th/img/logo.jpg" 
    },
    "มหาวิทยาลัยรามคำแหง": { 
        color: "#003366", secondaryColor: "#FFCC00", text: "#ffffff", domain: "ru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Emblem_of_Ramkhamhaeng_University%2C_BW.svg/500px-Emblem_of_Ramkhamhaeng_University%2C_BW.svg.png" 
    },
    "มหาวิทยาลัยกาฬสินธุ์": { 
        color: "#008080", secondaryColor: "#FFD700", text: "#ffffff", domain: "ksu.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxTqpIWT4A5hDK6x9AqUQcb5XzMzN063iDDZgYf4IFcQ&s=10" 
    },
    "มหาวิทยาลัยนราธิวาสราชนครินทร์": { 
        color: "#FF8C00", secondaryColor: "#003366", text: "#ffffff", domain: "pnu.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVf8DucieEi_4MuxB15EzQ_oBdS9u_wMsBi2RCXsujpg&s=10" 
    },
    "สถาบันการแพทย์จักรีนฤบดินทร์": { 
        color: "#002d62", secondaryColor: "#FFD13F", text: "#ffffff", domain: "mahidol.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=mahidol.ac.th&sz=128" 
    },
    "มหาวิทยาลัยราชภัฏบุรีรัมย์": { 
        color: "#800000", secondaryColor: "#FFD700", text: "#ffffff", domain: "bru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/d/d0/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%AA%E0%B8%B1%E0%B8%8D%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%A9%E0%B8%93%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%B3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%B1%E0%B8%8F%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%A1%E0%B8%A2%E0%B9%8C.svg/960px-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%AA%E0%B8%B1%E0%B8%8D%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%A9%E0%B8%93%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%B3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A0%E0%B8%B1%E0%B8%8F%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%A1%E0%B8%A2%E0%B9%8C.svg.png" 
    },
    "มหาวิทยาลัยราชภัฏสุราษฎร์ธานี": { 
        color: "#003366", secondaryColor: "#FF8C00", text: "#ffffff", domain: "sru.ac.th",
        logo: "https://sru.ac.th/wp-content/uploads/2022/08/logo-sru-png.png" 
    },
    "มหาวิทยาลัยราชภัฏอุดรธานี": { 
        color: "#FFD700", secondaryColor: "#003366", text: "#ffffff", domain: "udru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/3/38/LgUDRU.png" 
    },
    "มหาวิทยาลัยราชภัฏภูเก็ต": { 
        color: "#008080", secondaryColor: "#FFD700", text: "#ffffff", domain: "pkru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR05hj20sMtuWtVfMPC2uUXH_bF7r2w6JDOTNwZXluaULfodR8jFcVsJyI&s=10" 
    },
    "มหาวิทยาลัยราชภัฏพิบูลสงคราม": { 
        color: "#800080", secondaryColor: "#FFD700", text: "#ffffff", domain: "psru.ac.th",
        logo: "https://science.psru.ac.th/wp-content/uploads/2022/02/PSUR.png" 
    },
    "มหาวิทยาลัยราชภัฏรำไพพรรณี": { 
        color: "#006400", secondaryColor: "#FFD700", text: "#ffffff", domain: "rbru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Rambhai_Barni_Rajabhat_University_Emblem.png/960px-Rambhai_Barni_Rajabhat_University_Emblem.png" 
    },
    "มหาวิทยาลัยราชภัฏเพชรบุรี": { 
        color: "#008000", secondaryColor: "#FFD700", text: "#ffffff", domain: "pbru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zDzuIk0qNzpv2F1piRSIqCq8YOSSbl_FcpO1R1IIUg&s=10" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลตะวันออก": { 
        color: "#003366", secondaryColor: "#FF8C00", text: "#ffffff", domain: "rmutto.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2GoXbCh7bKRRM1g1XluDg6ajPU4VnvVQcQ00mM7AaUQ&s=10" 
    },
    "มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์": { 
        color: "#800000", secondaryColor: "#FFD700", text: "#ffffff", domain: "rmutr.ac.th",
        logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi4_xUHpimSSaXgcYpHT5V2jYlgrmyhXlq3eHmhLRPR_nrDs36wnKl9Bie7Hpz0jAkaWY2TepK7CN49eOW4xMsN51tGW-RQV2i_7JJ58gyFebfn9gL6-KoMAn1sC4yxpChRkGW7TmjMCM4/w1200-h630-p-k-no-nu/11.jpg" 
    },
    "มหาวิทยาลัยศรีปทุม": { 
        color: "#00A896", secondaryColor: "#F4A261", text: "#ffffff", domain: "spu.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/f/fb/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%9B%E0%B8%97%E0%B8%B8%E0%B8%A1.svg/1280px-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%9B%E0%B8%97%E0%B8%B8%E0%B8%A1.svg.png" 
    },
    "มหาวิทยาลัยธุรกิจบัณฑิตย์": { 
        color: "#003366", secondaryColor: "#990000", text: "#ffffff", domain: "dpu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=dpu.ac.th&sz=128" 
    },
    "สถาบันการจัดการปัญญาภิวัฒน์": { 
        color: "#00563B", secondaryColor: "#808080", text: "#ffffff", domain: "pim.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=pim.ac.th&sz=128" 
    },
    "มหาวิทยาลัยหัวเฉียวเฉลิมพระเกียรติ": { 
        color: "#008080", secondaryColor: "#FFD700", text: "#ffffff", domain: "hcu.ac.th",
        logo: "https://www.google.com/s2/favicons?domain=hcu.ac.th&sz=128" 
    },
    "มหาวิทยาลัยเกริก": { 
        color: "#FF8C00", secondaryColor: "#003366", text: "#ffffff", domain: "kru.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6h0hsfukYaPpUdrk9REEJAaaOm11CuXIgNMevsThDWA&s=10" 
    },
    "มหาวิทยาลัยเกษมบัณฑิต": { 
        color: "#003366", secondaryColor: "#FFD700", text: "#ffffff", domain: "kbu.ac.th",
        logo: "https://psy.kbu.ac.th/wp-content/uploads/2019/12/%E0%B8%A3%E0%B8%B9%E0%B8%9B31.jpg" 
    },
    "วิทยาลัยดุสิตธานี": { 
        color: "#800000", secondaryColor: "#FFD700", text: "#ffffff", domain: "dtc.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHhhr_xqrUVWJ37s_qskhthK9bIagvlb3A9bSGdnl1t40wD-9sJP4UCI8&s=10" 
    },
    "มหาวิทยาลัยกรุงเทพธนบุรี": { 
        color: "#003366", secondaryColor: "#FF4500", text: "#ffffff", domain: "bkkthon.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/th/thumb/a/ad/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%98%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5.svg/1280px-%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%98%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5.svg.png" 
    },
    "มหาวิทยาลัยพายัพ": { 
        color: "#000080", secondaryColor: "#FFD700", text: "#ffffff", domain: "payap.ac.th",
        logo: "https://erasmusplusfriends.eu/wp-content/uploads/2019/05/logo-eng-1024x1013.png" 
    },
    "มหาวิทยาลัยเอเชียอาคเนย์": { 
        color: "#003366", secondaryColor: "#FF8C00", text: "#ffffff", domain: "sau.ac.th",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbGNwsh24hQenzsNGb50wq55mVGd-_zsJnoFK2IafpxNdyLZKFpqV9hhY&s=10" 
    },
    "วิทยาลัยเพาะช่าง มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์": { 
        color: "#CC0000", secondaryColor: "#111111", text: "#ffffff", domain: "pohchang.rmutr.ac.th",
        logo: "https://pohchang.rmutr.ac.th/wp-content/uploads/2024/06/logo-r_b.jpg" 
    },
    "มหาวิทยาลัยราชภัฏยะลา": { 
        color: "#E07A9F", secondaryColor: "#95A5A6", text: "#ffffff", domain: "yru.ac.th",
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/43/Logomaster-e6d914f3fa.png" 
    },
    "The Hampstead School of English": { 
        color: "#cc0000", secondaryColor: "#003366", text: "#ffffff", domain: "ednet.co.th",
        logo: "https://dilokulu.com.tr/content/uploads/hampstead%20school%20of%20english.png" 
    }
};

function getUniversityTheme(university) {
    const cleanName = String(university || '').trim();
    const theme = UNIVERSITY_THEMES[cleanName] || { color: "#741b2a", secondaryColor: "#9c27b0", text: "#ffffff", domain: "" };
    
    return {
        ...theme,
        secondaryColor: theme.secondaryColor || theme.color,
        logo: theme.logo || (theme.domain ? `https://www.google.com/s2/favicons?domain=${theme.domain}&sz=128` : "https://placehold.co/128x128/741B2A/FFFFFF?text=U")
    };
}

const THAI_UNIVERSITIES = `มหาวิทยาลัยกาฬสินธุ์|มหาวิทยาลัยเกษตรศาสตร์|มหาวิทยาลัยขอนแก่น|มหาวิทยาลัยเชียงใหม่|มหาวิทยาลัยทักษิณ|มหาวิทยาลัยนครพนม|มหาวิทยาลัยนเรศวร|มหาวิทยาลัยบูรพา|มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย|มหาวิทยาลัยมหามกุฏราชวิทยาลัย|มหาวิทยาลัยมหาสารคาม|มหาวิทยาลัยมหิดล|มหาวิทยาลัยแม่โจ้|มหาวิทยาลัยวลัยลักษณ์|มหาวิทยาลัยศรีนครินทรวิโรฒ|มหาวิทยาลัยศิลปากร|มหาวิทยาลัยสงขลานครินทร์|มหาวิทยาลัยสวนดุสิต|มหาวิทยาลัยสุโขทัยธรรมาธิราช|มหาวิทยาลัยสุรนารี|มหาวิทยาลัยอุบลราชธานี|มหาวิทยาลัยเทคโนโลยีสุรนารี|มหาวิทยาลัยเทคโนโลยีราชมงคลกรุงเทพ|มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี|มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร|มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา|มหาวิทยาลัยเทคโนโลยีราชมงคลศรีวิชัย|มหาวิทยาลัยเทคโนโลยีราชมงคลสุวรรณภูมิ|มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน|มหาวิทยาลัยราชภัฏเชียงราย|มหาวิทยาลัยราชภัฏเชียงใหม่|มหาวิทยาลัยราชภัฏนครปฐม|มหาวิทยาลัยราชภัฏนครราชสีมา|มหาวิทยาลัยราชภัฏนครศรีธรรมราช|มหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา|มหาวิทยาลัยราชภัฏบุรีรัมย์|มหาวิทยาลัยราชภัฏพระนคร|มหาวิทยาลัยราชภัฏพระนครศรีอยุธยา|มหาวิทยาลัยราชภัฏพิบูลสงคราม|มหาวิทยาลัยราชภัฏเพชรบุรี|มหาวิทยาลัยราชภัฏเพชรบูรณ์|มหาวิทยาลัยราชภัฏภูเก็ต|มหาวิทยาลัยราชภัฏยะลา|มหาวิทยาลัยราชภัฏร้อยเอ็ด|มหาวิทยาลัยราชภัฏราชนครินทร์|มหาวิทยาลัยราชภัฏรำไพพรรณี|มหาวิทยาลัยราชภัฏลำปาง|มหาวิทยาลัยราชภัฏเลย|มหาวิทยาลัยราชภัฏวไลยอลงกรณ์|มหาวิทยาลัยราชภัฏสวนสุนันทา|มหาวิทยาลัยราชภัฏสุราษฎร์ธานี|มหาวิทยาลัยราชภัฏสุรินทร์|มหาวิทยาลัยราชภัฏอุดรธานี|มหาวิทยาลัยราชภัฏอุตรดิตถ์|มหาวิทยาลัยราชภัฏอุบลราชธานี|จุฬาลงกรณ์มหาวิทยาลัย|มหาวิทยาลัยธรรมศาสตร์|สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง|มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี|มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ|สถาบันบัณฑิตพัฒนบริหารศาสตร์|สถาบันเทคโนโลยีแห่งเอเชีย|วิทยาลัยดุสิตธานี|มหาวิทยาลัยกรุงเทพ|มหาวิทยาลัยกรุงเทพธนบุรี|มหาวิทยาลัยธุรกิจบัณฑิตย์|มหาวิทยาลัยรังสิต|มหาวิทยาลัยหอการค้าไทย|มหาวิทยาลัยหัวเฉียวเฉลิมพระเกียรติ|มหาวิทยาลัยอัสสัมชัญ|มหาวิทยาลัยสยาม|มหาวิทยาลัยเกริก|มหาวิทยาลัยนอร์ทกรุงเทพ|มหาวิทยาลัยปทุมธานี|มหาวิทยาลัยภาคตะวันออกเฉียงเหนือ|มหาวิทยาลัยพายัพ|มหาวิทยาลัยฟาร์อีสเทอร์น|มหาวิทยาลัยวงษ์ชวลิตกุล|มหาวิทยาลัยเว็บสเตอร์ (ประเทศไทย)|มหาวิทยาลัยเอเชียอาคเนย์|มหาวิทยาลัยอีสเทิร์นเอเชีย|มหาวิทยาลัยการจัดการและเทคโนโลยีอีสเทิร์น|วิทยาลัยเซาธ์อีสท์บางกอก|วิทยาลัยนครราชสีมา|วิทยาลัยนานาชาติเซนต์เทเรซา|วิทยาลัยเทคโนโลยีสยาม|สถาบันการจัดการปัญญาภิวัฒน์`.split('|');
const THAI_FACULTIES = `วิศวกรรมศาสตร์|แพทยศาสตร์|ทันตแพทยศาสตร์|เภสัชศาสตร์|พยาบาลศาสตร์|สัตวแพทยศาสตร์|วิทยาศาสตร์|วิทยาศาสตร์การกีฬา|สาธารณสุขศาสตร์|เทคนิคการแพทย์|กายภาพบำบัด|บริหารธุรกิจ|บัญชี|เศรษฐศาสตร์|นิติศาสตร์|รัฐศาสตร์|นิเทศศาสตร์|วารสารศาสตร์|อักษรศาสตร์|มนุษยศาสตร์|ศิลปศาสตร์|ศึกษาศาสตร์|ครุศาสตร์|สถาปัตยกรรมศาสตร์|ศิลปกรรมศาสตร์|ดนตรี|โบราณคดี|สังคมสงเคราะห์ศาสตร์|สังคมศาสตร์|เกษตรศาสตร์|วนศาสตร์|ประมง|อุตสาหกรรมเกษตร|เทคโนโลยีสารสนเทศ|วิทยาการคอมพิวเตอร์|ดิจิทัลมีเดีย|การท่องเที่ยวและการโรงแรม|โลจิสติกส์|นวัตกรรม|การแพทย์แผนไทย`.split('|');

function portfolioKey(portfolio) {
    return `${portfolio.sender || portfolio.fullname || ''}::${portfolio.title || ''}`;
}

function getReactionStore() {
    const username = localStorage.getItem('username') || 'guest';
    const storageKey = `portfolio-reactions-${username}`;
    try {
        return { storageKey, data: JSON.parse(localStorage.getItem(storageKey)) || { liked: [], favorites: [] } };
    } catch {
        return { storageKey, data: { liked: [], favorites: [] } };
    }
}

export function getPortfolioReactions() {
    return getReactionStore().data;
}

export function togglePortfolioReaction(key, type) {
    const { storageKey, data } = getReactionStore();
    const list = type === 'favorite' ? data.favorites : data.liked;
    const index = list.indexOf(key);
    if (index >= 0) list.splice(index, 1); else list.push(key);
    localStorage.setItem(storageKey, JSON.stringify(data));
    return index < 0;
}

export function setPortfolioReaction(key, type, isActive) {
    const { storageKey, data } = getReactionStore();
    const list = type === 'favorite' ? data.favorites : data.liked;
    const index = list.indexOf(key);
    if (isActive && index < 0) list.push(key);
    if (!isActive && index >= 0) list.splice(index, 1);
    localStorage.setItem(storageKey, JSON.stringify(data));
}

// ========================================================================================
// 📊 2. MAIN HUB
// ========================================================================================
export function normalizeDekCohort(value) {
    const cohort = String(value ?? '').trim();
    if (!cohort) return '';

    const legacyMatch = cohort.match(/^บ\.?\s*ส\.?\s*(4[0-3])$/i);
    if (legacyMatch) return `Dek${Number(legacyMatch[1]) + 27}`;

    const dekMatch = cohort.match(/^dek\s*(\d{2,4})$/i);
    if (dekMatch) return `Dek${dekMatch[1]}`;

    return cohort;
}

export function renderPortfolios(portfolios, filters = { keyword: "", university: "ทั้งหมด", faculty: "ทั้งหมด", round: "ทั้งหมด" }, announcements = []) {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;
    
    const approvedList = portfolios.filter(p => p.status === 'approved' || !p.status);
    const totalCount = approvedList.length;

    const uniCounts = {};
    approvedList.forEach(p => { if(p.university) uniCounts[p.university] = (uniCounts[p.university] || 0) + 1; });
    const sortedUniversities = Object.entries(uniCounts).sort((a, b) => b[1] - a[1]);
    
    const facultyCounts = {};
    approvedList.forEach(p => { if(p.faculty) facultyCounts[p.faculty] = (facultyCounts[p.faculty] || 0) + 1; });
    const sortedFaculties = Object.entries(facultyCounts).sort((a, b) => b[1] - a[1]);

    const top1University = sortedUniversities[0] ? sortedUniversities[0][0] : "ยังไม่มีข้อมูล";
    const top1UniversityCount = sortedUniversities[0] ? sortedUniversities[0][1] : 0;
    const top1Faculty = sortedFaculties[0] ? sortedFaculties[0][0] : "ยังไม่มีข้อมูล";
    const top1FacultyCount = sortedFaculties[0] ? sortedFaculties[0][1] : 0;
    const top1UniversityTheme = getUniversityTheme(top1University);

    const top10Universities = sortedUniversities.slice(0, 10);
    const top10Faculties = sortedFaculties.slice(0, 10);
    const facultyUniversityCounts = {};
    approvedList.forEach(p => {
        if (!p.faculty || !p.university) return;
        facultyUniversityCounts[p.faculty] ||= {};
        facultyUniversityCounts[p.faculty][p.university] = (facultyUniversityCounts[p.faculty][p.university] || 0) + 1;
    });
    const leadingUniversityForFaculty = (faculty) => Object.entries(facultyUniversityCounts[faculty] || {})
        .sort((a, b) => b[1] - a[1])[0]?.[0] || "";
    const maxUniversityCount = top10Universities[0]?.[1] || 1;
    const maxFacultyCount = top10Faculties[0]?.[1] || 1;

    const famousUniversities = ["จุฬาลงกรณ์มหาวิทยาลัย", "มหาวิทยาลัยธรรมศาสตร์", "มหาวิทยาลัยเกษตรศาสตร์", "มหาวิทยาลัยมหิดล", "มหาวิทยาลัยเชียงใหม่", "มหาวิทยาลัยขอนแก่น", "มหาวิทยาลัยสงขลานครินทร์", "มหาวิทยาลัยศรีนครินทรวิโรฒ", "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง", "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี", "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ", "มหาวิทยาลัยศิลปากร"];
    const famousFaculties = [
        "แพทยศาสตร์", "ทันตแพทยศาสตร์", "เภสัชศาสตร์", "สัตวแพทยศาสตร์", "พยาบาลศาสตร์", "สหเวชศาสตร์", "เทคนิคการแพทย์", "กายภาพบำบัด", "สาธารณสุขศาสตร์",
        "วิศวกรรมศาสตร์", "สถาปัตยกรรมศาสตร์", "วิทยาศาสตร์", "เทคโนโลยีสารสนเทศ", "นวัตกรรมดิจิทัล", "วิทยาการคอมพิวเตอร์", "อุตสาหกรรมเกษตร", "เกษตรศาสตร์",
        "พาณิชยศาสตร์และการบัญชี", "บริหารธุรกิจ", "เศรษฐศาสตร์", "นิเทศศาสตร์", "วารสารศาสตร์", "สื่อสารมวลชน", "นิติศาสตร์", "รัฐศาสตร์", "รัฐประศาสนศาสตร์", "มนุษยศาสตร์", "อักษรศาสตร์", "ศิลปศาสตร์", "ครุศาสตร์", "ศึกษาศาสตร์", "ศิลปกรรมศาสตร์", "ดนตรี", "วิจิตรศิลป์", "ดิจิทัลมีเดีย", "การท่องเที่ยวและการโรงแรม", "โลจิสติกส์"
    ];

    const sheetUniversities = approvedList.map(p => p.university).filter(Boolean);
    const otherUniversities = [...new Set(sheetUniversities.filter(uni => !famousUniversities.includes(uni)))].sort();
    const sheetFaculties = approvedList.map(p => p.faculty).filter(Boolean);
    const otherFaculties = [...new Set(sheetFaculties.filter(fac => !famousFaculties.includes(fac)))].sort();
    const featuredUniversityLogos = Object.entries(UNIVERSITY_THEMES).slice(0, 6).map(([name, theme], index) => ({
        name,
        logo: getUniversityTheme(name).logo,
        index
    }));

    // ดึงคอมโพเนนต์แบนเนอร์ข่าวสาร (เช็คความพร้อมของฟังก์ชัน และเรนเดอร์ Fallback เสมอแม้ไม่มีข่าวสาร)
    const hasAnnouncements = Array.isArray(announcements) && announcements.length > 0;
    const latestAnn = hasAnnouncements ? announcements[0] : null;

    const announcementsBannerHtml = (typeof renderAnnouncementsBanner === 'function') 
        ? renderAnnouncementsBanner(announcements)
        : `
            <div class="my-6 p-4 md:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent border-l-4 border-[#D4AF37] shadow-sm backdrop-blur-md">
                <div class="flex items-center justify-between gap-3 border-b border-amber-200/40 pb-2 mb-2">
                    <div class="flex items-center gap-2">
                        <span class="px-2.5 py-1 rounded-lg bg-[#7A1C1C] text-white text-[10px] font-black uppercase tracking-wider">
                            📢 ${latestAnn ? (latestAnn.category || 'ข่าวประกาศ') : 'กระดานข่าวสาร'}
                        </span>
                        <h4 class="font-extrabold text-sm text-gray-900 dark:text-amber-200">
                            ${latestAnn ? latestAnn.title : 'ศูนย์รวมข่าวสารและประกาศจากระบบ'}
                        </h4>
                    </div>
                    <div class="flex items-center gap-3">
                        ${latestAnn ? `<span class="text-[10px] font-semibold text-gray-500 dark:text-gray-400 hidden sm:inline">${latestAnn.timestamp || ''}</span>` : ''}
                        <a href="#announcements" class="inline-flex items-center gap-1 text-xs font-black text-[#7A1C1C] hover:text-red-700 bg-white/80 hover:bg-white px-3 py-1 rounded-xl border border-[#D4AF37]/40 shadow-xs transition active:scale-95 cursor-pointer">
                            📌 ดูข่าวทั้งหมด ➔
                        </a>
                    </div>
                </div>
                ${hasAnnouncements ? `
                    <p class="text-xs text-gray-700 dark:text-gray-300 leading-relaxed pl-1">
                        ${latestAnn.content}
                    </p>
                ` : `
                    <div class="py-2 text-center sm:text-left">
                        <p class="text-xs font-bold text-gray-500 dark:text-gray-400 flex items-center justify-center sm:justify-start gap-1.5">
                            <span>✨</span> ยังไม่มีประกาศข่าวสารใหม่ในขณะนี้
                        </p>
                    </div>
                `}
            </div>
        `;

    appContainer.innerHTML = `
        <div class="my-6">
            ${announcementsBannerHtml}

            <div class="portfolio-hero relative my-8 p-6 md:p-8 rounded-3xl overflow-hidden shadow-xl border border-[#7A1C1C]/10 bg-gradient-to-br from-[#7A1C1C]/5 via-white to-amber-500/[0.03]">
                <div class="absolute inset-0 opacity-[0.03] pointer-events-none select-none" style="background-image: linear-gradient(#7A1C1C 1px, transparent 1px), linear-gradient(90deg, #7A1C1C 1px, transparent 1px); background-size: 20px 20px;"></div>
                <div class="hero-university-logos" aria-hidden="true">
                    ${featuredUniversityLogos.map(({ name, logo, index }) => `<img class="hero-university-logo hero-university-logo-${index + 1}" src="${logo}" alt="" onerror="this.style.display='none'">`).join('')}
                </div>
                <div class="relative z-10">
                    <div class="inline-flex items-center space-x-2 bg-white/80 border border-[#7A1C1C]/15 px-3 py-1 rounded-full mb-4 shadow-sm backdrop-blur-sm">
                        <span class="flex h-2 w-2 relative">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
                        </span>
                        <span class="text-[10px] font-black uppercase tracking-widest text-[#7A1C1C]">Technology Software & Robotics Hub</span>
                    </div>
                   <h1 class="text-4xl md:text-5xl font-black tracking-tight leading-none mb-3">
                    <span class="bg-gradient-to-r from-[#600018] to-[#9E2A2B] bg-clip-text text-transparent">คลังผลงาน</span>
                    <span class="bg-gradient-to-r from-[#F5D061] to-[#E6A100] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]">รุ่นพี่</span>
                    <span class="bg-gradient-to-r from-[#A8282B] to-[#500014] bg-clip-text text-transparent">เบญนนท์</span>
                   </h1>
                    <div class="w-32 h-[3px] bg-gradient-to-r from-[#7A1C1C] via-[#D4AF37] to-transparent my-3.5 rounded-full"></div>
                    <p class="text-gray-700 text-xs md:text-sm font-medium max-w-3xl leading-relaxed">
                        ✨ แหล่งรวมแฟ้มผลงาน และแรงบันดาลใจในการทำพอร์ตโฟลิโอจากพี่สู่น้องอย่างเป็นทางการของ โรงเรียนเบญจมราชานุสรณ์
                    </p>
                </div>
            </div>

            <div class="stats-grid grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div class="stat-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#600018] via-[#7A1C1C] to-[#4A0A15] p-5 text-white shadow-xl shadow-red-950/20 border border-amber-500/30 flex flex-col justify-center min-h-[120px] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                    <div class="relative z-10 flex items-center justify-between">
                        <div>
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md border border-amber-400/20 text-xs font-black uppercase tracking-wider text-amber-300 shadow-sm">
                                📁 พอร์ตโฟลิโอทั้งหมด
                            </span>
                            <h2 class="text-5xl font-black tracking-tight text-white mt-2 flex items-baseline gap-2 drop-shadow-sm">
                                ${totalCount} <span class="text-base font-semibold text-amber-100/90">ผลงาน</span>
                            </h2>
                        </div>
                        <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 shadow-inner select-none shrink-0">
                            <span class="text-3xl">📁</span>
                        </div>
                    </div>
                    <div class="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-amber-500/15 blur-2xl pointer-events-none"></div>
                </div>

                <div class="stat-card relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md p-5 shadow-lg shadow-gray-200/60 border border-amber-300/70 flex flex-col justify-center min-h-[120px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div class="flex items-center justify-between gap-3 relative z-10">
                        <div class="flex-1 min-w-0">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-xs mb-1.5">
                                <span>🏛️</span> สถาบันติดสูงสุดอันดับ 1
                            </span>
                            <div class="mt-1 bg-gradient-to-r from-amber-50/70 to-transparent px-2.5 py-1.5 rounded-xl border border-amber-100/80">
                                <h2 class="text-lg font-extrabold text-gray-900 truncate flex items-center gap-1.5" title="${top1University}">
                                    <span class="text-amber-500 shrink-0 text-xl">👑</span> 
                                    <span class="truncate">${top1University}</span>
                                </h2>
                            </div>
                            <p class="text-sm text-gray-600 mt-1 pl-1">จำนวนรวม: <strong class="text-[#7A1C1C] font-extrabold text-base">${top1UniversityCount} ชิ้น</strong></p>
                        </div>
                        <div class="relative h-16 w-16 shrink-0 rounded-full p-0.5 bg-gradient-to-tr from-amber-300 via-amber-400 to-amber-600 shadow-md">
                            <img class="top-university-logo h-full w-full rounded-full object-cover bg-white p-0.5" src="${top1UniversityTheme.logo}" alt="ตรา ${top1University}" onerror="this.src='https://placehold.co/128x128/741B2A/FFFFFF?text=U'">
                        </div>
                    </div>
                </div>

                <div class="stat-card relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md p-5 shadow-lg shadow-gray-200/60 border border-purple-200/80 flex flex-col justify-center min-h-[120px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div class="flex items-center justify-between gap-3 relative z-10">
                        <div class="flex-1 min-w-0">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-xs font-bold text-purple-900 shadow-xs mb-1.5">
                                <span>🎓</span> คณะยอดนิยมอันดับ 1
                            </span>
                            <div class="mt-1 bg-gradient-to-r from-purple-50/70 to-transparent px-2.5 py-1.5 rounded-xl border border-purple-100/80">
                                <h2 class="text-lg font-extrabold text-gray-900 truncate flex items-center gap-1.5" title="${top1Faculty}">
                                    <span class="text-amber-500 shrink-0 text-xl">👑</span> 
                                    <span class="truncate">${top1Faculty}</span>
                                </h2>
                            </div>
                            <p class="text-sm text-gray-600 mt-1 pl-1">จำนวนรวม: <strong class="text-[#7A1C1C] font-extrabold text-base">${top1FacultyCount} ชิ้น</strong></p>
                        </div>
                        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-50 border border-purple-200/60 text-purple-700 shadow-sm select-none">
                            <span class="text-3xl">🎓</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="filter-panel bg-white p-6 rounded-2xl border-2 border-[#7A1C1C]/20 shadow-lg mb-8">
                <div class="flex items-center space-x-2.5 text-[#7A1C1C] border-b-2 border-gray-100 pb-3 mb-5">
                    <span class="text-lg">🔍</span>
                    <h3 class="text-base font-extrabold tracking-wide">ระบบเจาะจงค้นหาและคัดกรองข้อมูลพอร์ตโฟลิโอ</h3>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    <div class="bg-gray-50/60 p-3 rounded-xl border border-gray-200 flex flex-col justify-between">
                        <label class="block text-xs font-extrabold text-[#7A1C1C] uppercase tracking-wider mb-2">📝 ค้นหาคีย์เวิร์ด / ชื่อ</label>
                        <input type="text" id="search-keyword" value="${filters.keyword}" placeholder="พิมพ์คำค้นหา..." class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#7A1C1C] bg-white">
                    </div>
                    <div class="bg-gray-50/60 p-3 rounded-xl border border-gray-200 flex flex-col justify-between">
                        <label class="block text-xs font-extrabold text-[#7A1C1C] uppercase tracking-wider mb-2">🏛️ เลือกมหาวิทยาลัย</label>
                        <select id="search-university" class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                            <option value="ทั้งหมด">-- แสดงทั้งหมด --</option>
                            <optgroup label="🌟 สถาบันยอดนิยมระดับประเทศ">
                                ${famousUniversities.map(uni => `<option value="${uni}" ${filters.university === uni ? 'selected' : ''}>${uni}</option>`).join('')}
                            </optgroup>
                            ${otherUniversities.length > 0 ? `<optgroup label="📝 สถาบันอื่น ๆ">${otherUniversities.map(uni => `<option value="${uni}" ${filters.university === uni ? 'selected' : ''}>${uni}</option>`).join('')}</optgroup>` : ''}
                        </select>
                    </div>
                    <div class="bg-gray-50/60 p-3 rounded-xl border border-gray-200 flex flex-col justify-between">
                        <label class="block text-xs font-extrabold text-[#7A1C1C] uppercase tracking-wider mb-2">🎓 เลือกคณะ</label>
                        <select id="search-faculty" class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                            <option value="ทั้งหมด">-- แสดงทั้งหมด --</option>
                            <optgroup label="🎓 คณะยอดนิยม">
                                ${famousFaculties.map(fac => `<option value="${fac}" ${filters.faculty === fac ? 'selected' : ''}>${fac}</option>`).join('')}
                            </optgroup>
                            ${otherFaculties.length > 0 ? `<optgroup label="📝 คณะอื่น ๆ">${otherFaculties.map(fac => `<option value="${fac}" ${filters.faculty === fac ? 'selected' : ''}>${fac}</option>`).join('')}</optgroup>` : ''}
                        </select>
                    </div>
                    <div class="bg-gray-50/60 p-3 rounded-xl border border-gray-200 flex flex-col justify-between">
                        <label class="block text-xs font-extrabold text-[#7A1C1C] uppercase tracking-wider mb-2">🎯 รุ่นปี</label>
                        <select id="search-round" class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                            <option value="ทั้งหมด">-- แสดงทุกรุ่นปี --</option>
                            <option value="Dek67">Dek67</option>
                            <option value="Dek68">Dek68</option>
                            <option value="Dek69">Dek69</option>
                            <option value="Dek70">Dek70</option>
                        </select>
                    </div>
                    <div class="bg-gray-50/60 p-3 rounded-xl border border-gray-200 flex flex-col justify-between">
                        <label class="block text-xs font-extrabold text-[#7A1C1C] uppercase tracking-wider mb-2">👁️ เรียงตามยอดวิว</label>
                        <select id="search-sort" class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                            <option value="newest">ค่าเริ่มต้น</option>
                            <option value="most_views">ยอดวิว: มากไปน้อย</option>
                            <option value="least_views">ยอดวิว: น้อยไปมาก</option>
                            <option value="most_likes">ยอดกดใจ: มากไปน้อย</option>
                            <option value="least_likes">ยอดกดใจ: น้อยไปมาก</option>
                            <option value="favorites_first">รายการโปรดก่อน</option>
                        </select>
                    </div>
                </div>
                <div class="mt-4 pt-3 border-t flex justify-between items-center text-xs">
                    <div class="font-bold text-sm text-gray-700">ตรงเงื่อนไข: <span id="filtered-count" class="text-white bg-[#7A1C1C] px-2 py-0.5 rounded-full text-xs font-black">0</span></div>
                    <button id="clear-filters-btn" class="text-xs text-[#7A1C1C] hover:text-red-700 font-black border border-[#D4AF37]/40 px-3 py-1.5 rounded-xl cursor-pointer">🧹 ล้างตัวกรองทั้งหมด</button>
                </div>
            </div>

            <div id="portfolio-cards-container"></div>

            <section class="ranking-panels grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-gray-200 mb-12">
                <div class="ranking-panel ranking-panel--university">
                    <div class="ranking-panel__header">
                        <div><p class="ranking-panel__eyebrow">University ranking</p><h3>สถาบันติดสูงสุด</h3></div>
                        <span class="ranking-panel__badge">TOP 10</span>
                    </div>
                    <div class="ranking-list">
                        ${top10Universities.map(([university, count], idx) => {
                            const theme = getUniversityTheme(university);
                            return `<div class="ranking-row" style="--ranking-color: ${theme.color};">
                                <span class="ranking-rank ${idx < 3 ? 'is-top' : ''}">${idx + 1}</span>
                                <img class="ranking-logo" src="${theme.logo}" alt="ตรา ${university}" onerror="this.src='https://placehold.co/96x96/741B2A/FFFFFF?text=U'">
                                <div class="ranking-copy"><div class="ranking-name" title="${university}">${idx === 0 ? '👑 ' : ''}${university}</div><div class="ranking-bar"><span style="width: ${(count / maxUniversityCount) * 100}%"></span></div></div>
                                <span class="ranking-count">${count}<small>พอร์ต</small></span>
                            </div>`;
                        }).join('') || '<p class="ranking-empty">ยังไม่มีข้อมูลสถาบัน</p>'}
                    </div>
                </div>
                <div class="ranking-panel ranking-panel--faculty">
                    <div class="ranking-panel__header">
                        <div><p class="ranking-panel__eyebrow">Faculty ranking</p><h3>คณะยอดนิยม</h3></div>
                        <span class="ranking-panel__badge">TOP 10</span>
                    </div>
                    <div class="ranking-list">
                        ${top10Faculties.map(([faculty, count], idx) => {
                            const university = leadingUniversityForFaculty(faculty);
                            const theme = getUniversityTheme(university);
                            return `<div class="ranking-row" style="--ranking-color: #7A1C1C; grid-template-columns: 1.65rem minmax(0, 1fr) auto;">
                                <span class="ranking-rank ${idx < 3 ? 'is-top' : ''}">${idx + 1}</span>
                                <div class="ranking-copy"><div class="ranking-name" title="${faculty}">${idx === 0 ? '👑 ' : ''}${faculty}</div><div class="ranking-bar"><span style="width: ${(count / maxFacultyCount) * 100}%"></span></div></div>
                                <span class="ranking-count">${count}<small>พอร์ต</small></span>
                            </div>`;
                        }).join('') || '<p class="ranking-empty">ยังไม่มีข้อมูลคณะ</p>'}
                    </div>
                </div>
            </section>

            <footer class="w-full rounded-2xl bg-gradient-to-r from-[#db2777] via-[#f472b6] to-[#db2777] border-b-4 border-[#f59e0b] shadow-xl p-6 text-white">
                <div class="flex items-center justify-center gap-4">
                    <div class="w-24 h-24 rounded-full border-2 border-white shadow-lg bg-black p-0.5 shrink-0 flex items-center justify-center group-hover:scale-105 transition duration-300">
                        <img src="assets/logo/CM.jpg" alt="Logo" class="w-full h-full object-cover rounded-full">
                    </div>
                    <div class="w-[1.5px] h-10 bg-gradient-to-b from-amber-300 via-pink-400 to-transparent"></div>
                    <div class="flex flex-col">
                        <h3 class="text-lg font-black tracking-widest text-amber-300 drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.8)]">
                            TECHNOLOGY SOFTWARE & ROBOTICS
                        </h3>
                        <p class="text-xs font-bold text-white drop-shadow">
                            แผนการเรียนเทคโนโลยีซอฟต์แวร์และหุ่นยนต์ • โรงเรียนเบญจมราชานุสรณ์
                        </p>
                        <span class="text-[10px] font-medium text-pink-200/80 mt-0.5">
                            © 2026 B.S. Portfolio Hub. All Rights Reserved.
                        </span>
                    </div>
                </div>
            </footer>
        </div>
        <div id="portfolio-modal-container"></div>
    `;

    document.getElementById("port-university-select")?.addEventListener("change", (e) => {
        const otherInput = document.getElementById("port-university-other");
        if(otherInput) otherInput.classList.toggle("hidden", e.target.value !== "อื่นๆ");
    });
    document.getElementById("port-faculty-select")?.addEventListener("change", (e) => {
        const otherInput = document.getElementById("port-faculty-other");
        if(otherInput) otherInput.classList.toggle("hidden", e.target.value !== "อื่นๆ");
    });

    setPortfolioPage(1);
    updatePortfolioListUI(approvedList, filters);
}

// ========================================================================================
// 🔍 3. ฟังก์ชันคัดกรองและวาดการ์ดผลงาน
// ========================================================================================
const PORTFOLIOS_PER_PAGE = 12;
let currentPortfolioPage = 1;

export function setPortfolioPage(page) {
    currentPortfolioPage = Math.max(1, Number(page) || 1);
}

export function updatePortfolioListUI(portfolios, filters) {
    const cardsContainer = document.getElementById('portfolio-cards-container');
    const countBadge = document.getElementById('filtered-count');
    const sortSelect = document.getElementById('search-sort'); 
    if (!cardsContainer) return;

    const safetyPortfolios = Array.isArray(portfolios) ? portfolios : [];
    const reactions = getPortfolioReactions();

    const displayedList = safetyPortfolios.filter(p => {
        if (!p || (p.status && p.status !== 'approved')) return false;

        const kw = (filters && filters.keyword) ? filters.keyword.toLowerCase().trim() : "";
        
        const matchKeyword = !kw || 
            String(p.title || "").toLowerCase().includes(kw) ||
            String(p.fullname || "").toLowerCase().includes(kw) ||
            String(p.nickname || "").toLowerCase().includes(kw) ||
            String(p.university || "").toLowerCase().includes(kw) ||
            String(p.faculty || "").toLowerCase().includes(kw) ||
            String(p.intro || "").toLowerCase().includes(kw) ||
            String(p.major || "").toLowerCase().includes(kw);

        const targetUni = (filters && filters.university) ? filters.university : "ทั้งหมด";
        const targetFac = (filters && filters.faculty) ? filters.faculty : "ทั้งหมด";
        const targetRound = (filters && filters.round) ? normalizeDekCohort(filters.round) : "ทั้งหมด";

        return matchKeyword && 
               (targetUni === "ทั้งหมด" || p.university === targetUni) &&
               (targetFac === "ทั้งหมด" || p.faculty === targetFac) &&
               (targetRound === "ทั้งหมด" || normalizeDekCohort(p.round || p.generation) === targetRound);
    });

    const sortVal = sortSelect ? sortSelect.value : "newest";
    displayedList.sort((a, b) => {
        if(sortVal === "most_views") return (Number(b.views) || 0) - (Number(a.views) || 0);
        if(sortVal === "least_views") return (Number(a.views) || 0) - (Number(b.views) || 0);
        if(sortVal === "most_likes") return ((Number(b.likes) || 0) + (reactions.liked.includes(portfolioKey(b)) ? 1 : 0)) - ((Number(a.likes) || 0) + (reactions.liked.includes(portfolioKey(a)) ? 1 : 0));
        if(sortVal === "least_likes") return ((Number(a.likes) || 0) + (reactions.liked.includes(portfolioKey(a)) ? 1 : 0)) - ((Number(b.likes) || 0) + (reactions.liked.includes(portfolioKey(b)) ? 1 : 0));
        if(sortVal === "favorites_first") return Number(reactions.favorites.includes(portfolioKey(b))) - Number(reactions.favorites.includes(portfolioKey(a)));
        return 0; 
    });

    if (countBadge) countBadge.innerText = `${displayedList.length} รายการ`;

    if (displayedList.length === 0) {
        cardsContainer.innerHTML = `
            <div class="w-full text-center py-16 text-gray-500 font-black text-lg tracking-wide bg-white rounded-2xl border-2 border-dashed border-gray-200 shadow-sm my-6">
                🔍 ไม่พบผลงาน
            </div>
        `;
        return;
    }

    const loggedInUser = localStorage.getItem("username") || "";
    const totalPages = Math.max(1, Math.ceil(displayedList.length / PORTFOLIOS_PER_PAGE));
    currentPortfolioPage = Math.min(currentPortfolioPage, totalPages);
    const startIndex = (currentPortfolioPage - 1) * PORTFOLIOS_PER_PAGE;
    const pageItems = displayedList.slice(startIndex, startIndex + PORTFOLIOS_PER_PAGE);

    cardsContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            ${pageItems.map((p) => {
                const imageSrc = formatImageUrl(p.image_url || p.image_base64 || '');

                const universityTheme = getUniversityTheme(p.university);
                const color1 = universityTheme.color || '#7A1C1C';
                const color2 = universityTheme.secondaryColor || color1;
                const key = portfolioKey(p);
                const isLiked = reactions.liked.includes(key);
                const isFavorite = reactions.favorites.includes(key);
                const likeCount = Number(p.likes) || 0;
                
                const genDisplay = normalizeDekCohort(p.generation || p.round) || 'ไม่ระบุรุ่น';

                return `
                <article class="portfolio-card bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between" 
                         style="--university-color: ${color1}; --university-color-2: ${color2}; --university-text: ${universityTheme.text};">
                    <div>
                        <div class="relative h-60 bg-gray-200 border-b overflow-hidden">
                            <div class="absolute top-3 left-3 bg-black/60 text-white text-[10px] px-2 py-1 rounded-lg flex items-center gap-1 z-10 backdrop-blur-sm">
                                👁️ <span data-view-count="${key}">${p.views || 0}</span>
                            </div>
                            <img src="${imageSrc}" 
                                 loading="lazy" 
                                 decoding="async" 
                                 class="w-full h-full object-cover"
                                 onerror="this.onerror=null; this.src='https://placehold.co/600x400/7A1C1C/FFFFFF?text=BS+Portfolio';">
                            
                            <span class="absolute top-3 right-3 bg-[#7A1C1C] text-white text-xs px-2.5 py-1 rounded-full font-black shadow z-10">
                                🧑‍🎓 ${genDisplay}
                            </span>
                        </div>
                        
                        <div class="p-5 space-y-3">
                            <h2 class="font-black text-lg text-[#7A1C1C] line-clamp-2 min-h-[48px]">${p.title}</h2>
                            <div class="university-card-meta">
                                <div class="min-w-0">
                                    <p class="university-card-name !text-gray-900 font-extrabold rounded-xl p-2.5 text-xs shadow-sm inline-block w-full border" 
                                    style="background: linear-gradient(90deg, color-mix(in srgb, ${color1} 18%, white), color-mix(in srgb, ${color2} 22%, white)); border-color: color-mix(in srgb, ${color1} 70%, ${color2});">
                                        🏛️ ${p.university || 'ไม่ระบุสถาบัน'}
                                    </p>
                                    
                                    <div class="flex flex-wrap gap-2 mt-2">
                                        <span class="text-xs font-black text-gray-800 bg-amber-50 border border-[#D4AF37]/20 px-2 py-1 rounded-md inline-block">🎓 ${p.faculty} ${p.major ? `- ${p.major}` : ''}</span>
                                        ${p.gpax ? `<span class="text-xs font-black text-white bg-green-600 px-2 py-1 rounded-md inline-block">📊 GPAX: ${p.gpax}</span>` : ''}
                                    </div>
                                </div>
                                <img class="university-card-logo" 
                                     src="${universityTheme.logo}" 
                                     alt="ตรา ${p.university || 'สถาบัน'}" 
                                     loading="lazy" 
                                     decoding="async"
                                     onerror="this.onerror=null; this.src='https://www.google.com/s2/favicons?domain=${universityTheme.domain || 'tu.ac.th'}&sz=128';">
                            </div>
                            <div class="text-xs text-gray-700 space-y-1.5 bg-[#7A1C1C]/5 p-3 rounded-xl border border-[#7A1C1C]/10 shadow-inner">
                                <p>👤 <strong>เจ้าของผลงาน:</strong> <span class="text-gray-900 font-bold">พี่${p.nickname || ''} (${p.fullname})</span></p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="p-5 pt-0 mt-auto space-y-2">
                        <button class="view-details-btn block w-full text-center text-white font-black py-2.5 px-4 rounded-xl text-xs border-b-4 border-[#D4AF37] shadow-md cursor-pointer" 
                                style="background: linear-gradient(90deg, ${color1}, ${color2}) !important;" 
                                data-portfolio-id="${p.portfolio_id || ''}" data-fullname="${p.fullname}" data-title="${p.title}">
                            🔍 ดูรายละเอียด
                        </button>
                        <div class="reaction-actions grid grid-cols-2 gap-2">
                            <button class="like-btn ${isLiked ? 'is-active' : ''}" data-portfolio-id="${p.portfolio_id || ''}" data-portfolio-key="${key}" data-fullname="${p.fullname}" data-title="${p.title}" ${isLiked ? 'disabled title="คุณกดถูกใจแล้ว"' : ''}>♥ ${likeCount} ${isLiked ? 'ถูกใจแล้ว' : 'ถูกใจ'}</button>
                            <button class="favorite-btn ${isFavorite ? 'is-active' : ''}" data-portfolio-id="${p.portfolio_id || ''}" data-portfolio-key="${key}" data-fullname="${p.fullname}" data-title="${p.title}">★ ${isFavorite ? 'บันทึกแล้ว' : 'รายการโปรด'}</button>
                        </div>
                        ${p.sender === loggedInUser ? `
                        <button class="edit-my-port-btn block w-full text-center bg-amber-500 hover:bg-amber-600 text-white font-black py-2 px-4 rounded-xl text-xs cursor-pointer shadow-sm transition-all" 
                                data-portfolio-id="${p.portfolio_id || ''}" data-title="${p.title}" data-fullname="${p.fullname}" data-university="${p.university}" data-faculty="${p.faculty}" data-major="${p.major}" data-gpax="${p.gpax}" data-generation="${p.generation}" data-intro="${p.intro}" data-link="${p.port_link}" data-nickname="${p.nickname}">
                            🛠️ แก้ไขผลงานชิ้นนี้ของคุณ
                        </button>
                        ` : ''}
                    </div>
                </article>`;
            }).join('')}
        </div>
        ${totalPages > 1 ? `
        <nav class="flex flex-wrap items-center justify-center gap-2 pb-8" aria-label="Portfolio pages">
            <button type="button" class="portfolio-page-btn rounded-lg border px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40" data-page="${currentPortfolioPage - 1}" ${currentPortfolioPage === 1 ? 'disabled' : ''}>← ก่อนหน้า</button>
            <span class="px-2 text-xs font-bold text-gray-600">หน้า ${currentPortfolioPage} / ${totalPages}</span>
            <button type="button" class="portfolio-page-btn rounded-lg border px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40" data-page="${currentPortfolioPage + 1}" ${currentPortfolioPage === totalPages ? 'disabled' : ''}>ถัดไป →</button>
        </nav>` : ''}
    `;
    window.dispatchEvent(new CustomEvent('portfolioUIUpdated'));
}

// ========================================================================================
// 🔑 4. LOGIN FORM UI
// ========================================================================================
export function renderLoginForm() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;
    appContainer.innerHTML = `
        <div class="flex items-center justify-center min-h-[70vh]">
            <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 w-full max-w-md">
                <h2 class="text-2xl font-black text-center text-[#7A1C1C] mb-2">เข้าสู่ระบบสมาชิกรุ่นพี่</h2>
                <form id="loginForm" class="space-y-4">
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">Username / Email</label>
                        <input type="text" id="loginIdentifier" required autocomplete="username" placeholder="Username หรือ name@example.com" class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">Password</label>
                        <input type="password" id="password" required autocomplete="current-password" placeholder="••••••••" class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <button type="button" id="forgotPasswordBtn" class="block ml-auto -mt-2 text-xs font-bold text-[#7A1C1C] hover:underline">ลืมรหัสผ่าน?</button>
                    <p class="-mt-2 text-[11px] text-gray-500">กรอกอีเมลที่ใช้สมัครในช่องด้านบน แล้วกด “ลืมรหัสผ่าน” เพื่อรับคำแนะนำทางอีเมล</p>
                    <div id="loginMessage" class="text-xs text-red-600 font-bold text-center"></div>
                    <button type="submit" class="w-full bg-[#7A1C1C] text-white font-black py-3 rounded-xl text-xs border-b-4 border-[#D4AF37] cursor-pointer">🔓 ยืนยันเข้าสู่ระบบ</button>
                </form>
            </div>
        </div>
    `;
}

// ========================================================================================
// 👤 5. REGISTER FORM UI
// ========================================================================================
export function renderRegisterForm() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;
    appContainer.innerHTML = `
        <div class="flex items-center justify-center min-h-[70vh]">
            <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 w-full max-w-md">
                <h2 class="text-2xl font-black text-center text-[#7A1C1C] mb-2">สมัครสมาชิกระบบใหม่</h2>
                <form id="registerForm" class="space-y-4">
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">ชื่อจริง–นามสกุล</label>
                        <input type="text" id="regFullname" required autocomplete="name" placeholder="กรอกชื่อจริงและนามสกุล" class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">เลขประจำตัวนักเรียน</label>
                        <input type="text" id="regStudentId" required inputmode="numeric" pattern="[0-9]+" placeholder="ตัวเลขเท่านั้น" class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">Username</label>
                        <input type="text" id="regUsername" required placeholder="ไอดีภาษาอังกฤษ..." class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">Email</label>
                        <input type="email" id="regEmail" required placeholder="name@example.com" class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">Password</label>
                        <input type="password" id="regPassword" required minlength="6" autocomplete="new-password" placeholder="อย่างน้อย 6 ตัว..." class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div id="regMessage" class="text-xs text-red-600 font-bold text-center"></div>
                    <button type="submit" class="w-full bg-[#7A1C1C] text-white font-black py-3 rounded-xl text-xs border-b-4 border-[#D4AF37] cursor-pointer">✨ ยืนยันลงทะเบียน</button>
                </form>
            </div>
        </div>
    `;
}

// ========================================================================================
// 🔍 7. PORTFOLIO MODAL UI
// ========================================================================================
export function renderPortfolioModal(portfolio) {
    let modalOverlay = document.getElementById('modalOverlay');
    if (!modalOverlay) {
        modalOverlay = document.createElement('div');
        modalOverlay.id = 'modalOverlay';
        modalOverlay.className = "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 opacity-0 pointer-events-none transition-opacity duration-300";
        document.body.appendChild(modalOverlay);
    }

    const imageSrc = portfolio.image_url || 'https://placehold.co/600x400/7A1C1C/FFFFFF?text=BS+Portfolio';
    
    const universityTheme = getUniversityTheme(portfolio.university);
    const color1 = universityTheme.color || '#7A1C1C';
    const color2 = universityTheme.secondaryColor || color1;

    modalOverlay.innerHTML = `
        <div id="modalContainer" class="university-modal bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] shadow-2xl overflow-hidden transform scale-95 transition-transform duration-300 flex flex-col border border-gray-100">
            
            <div class="p-5 text-white flex justify-between items-center shadow-md border-b-4 border-[#D4AF37]"
                 style="background: linear-gradient(90deg, ${color1}, ${color2});">
                <div>
                    <span class="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-md font-black shadow-sm backdrop-blur-md">
                        🧑‍🎓 ${normalizeDekCohort(portfolio.round || portfolio.generation) || 'ไม่ระบุรุ่น'}
                    </span>
                    <h3 class="text-base font-black truncate max-w-xl mt-1 drop-shadow-sm">${portfolio.title}</h3>
                </div>
                <button id="closeModalBtn" class="close-modal-btn bg-black/20 text-white text-xs w-8 h-8 rounded-full flex items-center justify-center font-bold cursor-pointer hover:bg-black/40 transition">✕</button>
            </div>

            <div class="p-6 overflow-y-auto space-y-6 flex-1">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    
                    <div class="bg-gray-50 rounded-2xl border overflow-hidden max-h-[400px] flex items-center justify-center p-2">
                        <img src="${imageSrc}" class="w-full h-full object-contain">
                    </div>

                    <div class="space-y-4 md:mt-2">
                        <div class="relative p-5 rounded-2xl border text-xs space-y-2.5 shadow-sm pr-16"
                             style="background: linear-gradient(90deg, color-mix(in srgb, ${color1} 10%, white), color-mix(in srgb, ${color2} 15%, white)); border-color: color-mix(in srgb, ${color1} 60%, ${color2});">
                            
                            <div class="absolute top-3 right-3 w-12 h-12 rounded-full bg-white p-1 border-2 shadow-md flex items-center justify-center overflow-hidden shrink-0"
                                 style="border-color: ${color1};">
                                <img src="${universityTheme.logo}" 
                                     alt="ตรา ${portfolio.university || 'สถาบัน'}" 
                                     class="w-full h-full object-contain"
                                     onerror="this.src='https://www.google.com/s2/favicons?domain=${universityTheme.domain || 'tu.ac.th'}&sz=128'">
                            </div>

                            <p class="text-gray-800">👤 <strong>เจ้าของ:</strong> <span class="font-bold">พี่${portfolio.nickname || ''} (${portfolio.fullname})</span></p>
                            <p class="text-gray-900 font-extrabold text-sm flex items-center gap-1">
                                🏛️ <strong>${portfolio.university || 'ไม่ระบุสถาบัน'}</strong>
                            </p>
                            <p class="text-gray-800">🎓 <strong>คณะ:</strong> ${portfolio.faculty} ${portfolio.major ? `- ${portfolio.major}` : ''}</p>
                            <p class="text-gray-800 flex items-center gap-1">
                                📊 <strong>GPAX:</strong> 
                                <span class="bg-green-600 text-white px-2 py-0.5 rounded text-xs font-bold shadow-sm">${portfolio.gpax || '-'}</span>
                            </p>
                        </div>

                        <div class="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 shadow-sm">
                            <p class="text-xs font-black text-amber-800 mb-1">💡 เทคนิคเตรียมตัว:</p>
                            <p class="text-xs text-gray-700 italic">"${portfolio.intro || 'ไม่มีเทคนิคเพิ่มเติม'}"</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="p-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                <a href="${portfolio.port_link || '#'}" target="_blank" rel="noopener noreferrer" 
                   class="flex-1 text-center text-white font-black py-3 rounded-xl text-xs border-b-4 border-[#D4AF37] shadow-md hover:opacity-95 transition-all transform active:scale-[0.99]"
                   style="background: linear-gradient(90deg, ${color1}, ${color2});">
                    🚀 เปิดอ่านไฟล์พอร์ตฉบับเต็ม
                </a>

                <button class="report-portfolio-btn bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-black px-4 py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition shadow-sm active:scale-95"
                        data-title="${portfolio.title}">
                    🚨 แจ้งปัญหา
                </button>
            </div>
        </div>
    `;

    const modalContainer = document.getElementById('modalContainer');
    setTimeout(() => {
        modalOverlay.classList.remove('pointer-events-none', 'opacity-0');
        modalOverlay.classList.add('opacity-100');
        if (modalContainer) modalContainer.classList.remove('scale-95');
    }, 50);

    const handleClose = () => {
        modalOverlay.classList.remove('opacity-100');
        modalOverlay.classList.add('opacity-0', 'pointer-events-none');
        if (modalContainer) modalContainer.classList.add('scale-95');
    };

    const closeBtn = modalOverlay.querySelector('#closeModalBtn');
    if (closeBtn) closeBtn.onclick = handleClose;

    modalOverlay.onclick = (e) => {
        if (e.target === modalOverlay) handleClose();
    };
}

export function closePortfolioModal() {
    const overlay = document.getElementById('modalOverlay');
    if (overlay) {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0', 'pointer-events-none');
    }
}

// ========================================================================================
// 📝 6. PORTFOLIO FORM UI
// ========================================================================================
export function renderPortfolioForm(containerId, username) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <div class="max-w-3xl mx-auto my-6 bg-white p-8 rounded-2xl border border-gray-200 shadow-xl">
            <div class="border-b-2 border-[#7A1C1C] pb-3 mb-6">
                <h2 class="text-2xl font-black text-[#7A1C1C]">📝 ส่งผลงานพอร์ตโฟลิโอเข้าระบบ</h2>
            </div>
            <form id="portfolio-form" class="space-y-6">
                <input type="hidden" id="port-sender" value="${username}">
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">👤 ชื่อ-นามสกุลจริง</label>
                        <input type="text" id="port-fullname" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">💬 ชื่อเล่น</label>
                        <input type="text" id="port-nickname" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-black text-gray-700 mb-1">🏛️ มหาวิทยาลัย / สถาบัน</label>
                        <input id="port-university-search" type="search" placeholder="🔎 พิมพ์ค้นหามหาวิทยาลัย..." class="mb-2 w-full rounded-xl border-2 border-amber-200 p-2 text-xs font-bold bg-amber-50/60 outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                        <select id="port-university-select" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold bg-white cursor-pointer outline-none">
                            <option value="" disabled selected>-- เลือกมหาวิทยาลัย --</option>
                            <option value="อื่นๆ">📝 อื่นๆ (พิมพ์ระบุเอง)</option>

                            <optgroup label="🏛️ มหาวิทยาลัยรัฐบาล / ในกำกับของรัฐ">
                                <option value="จุฬาลงกรณ์มหาวิทยาลัย">จุฬาลงกรณ์มหาวิทยาลัย</option>
                                <option value="มหาวิทยาลัยธรรมศาสตร์">มหาวิทยาลัยธรรมศาสตร์</option>
                                <option value="มหาวิทยาลัยเกษตรศาสตร์">มหาวิทยาลัยเกษตรศาสตร์</option>
                                <option value="มหาวิทยาลัยมหิดล">มหาวิทยาลัยมหิดล</option>
                                <option value="มหาวิทยาลัยเชียงใหม่">มหาวิทยาลัยเชียงใหม่</option>
                                <option value="มหาวิทยาลัยขอนแก่น">มหาวิทยาลัยขอนแก่น</option>
                                <option value="มหาวิทยาลัยสงขลานครินทร์">มหาวิทยาลัยสงขลานครินทร์</option>
                                <option value="มหาวิทยาลัยศรีนครินทรวิโรฒ">มหาวิทยาลัยศรีนครินทรวิโรฒ</option>
                                <option value="สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง">สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี">มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ">มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ</option>
                                <option value="มหาวิทยาลัยศิลปากร">มหาวิทยาลัยศิลปากร</option>
                                <option value="มหาวิทยาลัยนเรศวร">มหาวิทยาลัยนเรศวร</option>
                                <option value="มหาวิทยาลัยบูรพา">มหาวิทยาลัยบูรพา</option>
                                <option value="มหาวิทยาลัยแม่โจ้">มหาวิทยาลัยแม่โจ้</option>
                                <option value="มหาวิทยาลัยมหาสารคาม">มหาวิทยาลัยมหาสารคาม</option>
                                <option value="มหาวิทยาลัยพะเยา">มหาวิทยาลัยพะเยา</option>
                                <option value="มหาวิทยาลัยอุบลราชธานี">มหาวิทยาลัยอุบลราชธานี</option>
                                <option value="มหาวิทยาลัยวลัยลักษณ์">มหาวิทยาลัยวลัยลักษณ์</option>
                                <option value="มหาวิทยาลัยทักษิณ">มหาวิทยาลัยทักษิณ</option>
                                <option value="มหาวิทยาลัยสุโขทัยธรรมาธิราช">มหาวิทยาลัยสุโขทัยธรรมาธิราช</option>
                                <option value="มหาวิทยาลัยสวนดุสิต">มหาวิทยาลัยสวนดุสิต</option>
                                <option value="มหาวิทยาลัยรามคำแหง">มหาวิทยาลัยรามคำแหง</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีสุรนารี">มหาวิทยาลัยเทคโนโลยีสุรนารี</option>
                                <option value="มหาวิทยาลัยกาฬสินธุ์">มหาวิทยาลัยกาฬสินธุ์</option>
                                <option value="มหาวิทยาลัยนครพนม">มหาวิทยาลัยนครพนม</option>
                                <option value="มหาวิทยาลัยนราธิวาสราชนครินทร์">มหาวิทยาลัยนราธิวาสราชนครินทร์</option>
                                <option value="สถาบันบัณฑิตพัฒนบริหารศาสตร์(NIDA)">สถาบันบัณฑิตพัฒนบริหารศาสตร์(NIDA)</option>
                                <option value="สถาบันเทคโนโลยีแห่งเอเชีย (AIT)">สถาบันเทคโนโลยีแห่งเอเชีย (AIT)</option>
                                <option value="สถาบันการแพทย์จักรีนฤบดินทร์">สถาบันการแพทย์จักรีนฤบดินทร์</option>
                            </optgroup>

                            <optgroup label="🏢 มหาวิทยาลัยเอกชนชั้นนำ">
                                <option value="มหาวิทยาลัยศรีปทุม">มหาวิทยาลัยศรีปทุม</option>
                                <option value="มหาวิทยาลัยกรุงเทพ">มหาวิทยาลัยกรุงเทพ</option>
                                <option value="มหาวิทยาลัยรังสิต">มหาวิทยาลัยรังสิต</option>
                                <option value="มหาวิทยาลัยอัสสัมชัญ">มหาวิทยาลัยอัสสัมชัญ</option>
                                <option value="มหาวิทยาลัยหอการค้าไทย">มหาวิทยาลัยหอการค้าไทย</option>
                                <option value="มหาวิทยาลัยธุรกิจบัณฑิตย์">มหาวิทยาลัยธุรกิจบัณฑิตย์</option>
                                <option value="สถาบันการจัดการปัญญาภิวัฒน์">สถาบันการจัดการปัญญาภิวัฒน์</option>
                                <option value="มหาวิทยาลัยสยาม">มหาวิทยาลัยสยาม</option>
                                <option value="มหาวิทยาลัยหัวเฉียวเฉลิมพระเกียรติ">มหาวิทยาลัยหัวเฉียวเฉลิมพระเกียรติ</option>
                                <option value="มหาวิทยาลัยเกริก">มหาวิทยาลัยเกริก</option>
                                <option value="มหาวิทยาลัยเกษมบัณฑิต">มหาวิทยาลัยเกษมบัณฑิต</option>
                                <option value="วิทยาลัยดุสิตธานี">วิทยาลัยดุสิตธานี</option>
                                <option value="มหาวิทยาลัยกรุงเทพธนบุรี">มหาวิทยาลัยกรุงเทพธนบุรี</option>
                                <option value="มหาวิทยาลัยพายัพ">มหาวิทยาลัยพายัพ</option>
                                <option value="มหาวิทยาลัยเอเชียอาคเนย์">มหาวิทยาลัยเอเชียอาคเนย์</option>
                                <option value="The Hampstead School of English">The Hampstead School of English</option>
                            </optgroup>

                            <optgroup label="👑 มหาวิทยาลัยราชภัฏ">
                                <option value="มหาวิทยาลัยราชภัฏสวนสุนันทา">มหาวิทยาลัยราชภัฏสวนสุนันทา</option>
                                <option value="มหาวิทยาลัยราชภัฏเชียงใหม่">มหาวิทยาลัยราชภัฏเชียงใหม่</option>
                                <option value="มหาวิทยาลัยราชภัฏเชียงราย">มหาวิทยาลัยราชภัฏเชียงราย</option>
                                <option value="มหาวิทยาลัยราชภัฏพระนคร">มหาวิทยาลัยราชภัฏพระนคร</option>
                                <option value="มหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา">มหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา</option>
                                <option value="มหาวิทยาลัยราชภัฏนครปฐม">มหาวิทยาลัยราชภัฏนครปฐม</option>
                                <option value="มหาวิทยาลัยราชภัฏนครราชสีมา">มหาวิทยาลัยราชภัฏนครราชสีมา</option>
                                <option value="มหาวิทยาลัยราชภัฏวไลยอลงกรณ์">มหาวิทยาลัยราชภัฏวไลยอลงกรณ์</option>
                                <option value="มหาวิทยาลัยราชภัฏราชนครินทร์">มหาวิทยาลัยราชภัฏราชนครินทร์</option>
                                <option value="มหาวิทยาลัยราชภัฏพระนครศรีอยุธยา">มหาวิทยาลัยราชภัฏพระนครศรีอยุธยา</option>
                                <option value="มหาวิทยาลัยราชภัฏบุรีรัมย์">มหาวิทยาลัยราชภัฏบุรีรัมย์</option>
                                <option value="มหาวิทยาลัยราชภัฏสุราษฎร์ธานี">มหาวิทยาลัยราชภัฏสุราษฎร์ธานี</option>
                                <option value="มหาวิทยาลัยราชภัฏอุดรธานี">มหาวิทยาลัยราชภัฏอุดรธานี</option>
                                <option value="มหาวิทยาลัยราชภัฏภูเก็ต">มหาวิทยาลัยราชภัฏภูเก็ต</option>
                                <option value="มหาวิทยาลัยราชภัฏพิบูลสงคราม">มหาวิทยาลัยราชภัฏพิบูลสงคราม</option>
                                <option value="มหาวิทยาลัยราชภัฏรำไพพรรณี">มหาวิทยาลัยราชภัฏรำไพพรรณี</option>
                                <option value="มหาวิทยาลัยราชภัฏเพชรบุรี">มหาวิทยาลัยราชภัฏเพชรบุรี</option>
                                <option value="มหาวิทยาลัยราชภัฏยะลา">มหาวิทยาลัยราชภัฏยะลา</option>
                            </optgroup>

                            <optgroup label="🛠️ มหาวิทยาลัยเทคโนโลยีราชมงคล">
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี">มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา">มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร">มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลกรุงเทพ">มหาวิทยาลัยเทคโนโลยีราชมงคลกรุงเทพ</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลศรีวิชัย">มหาวิทยาลัยเทคโนโลยีราชมงคลศรีวิชัย</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน">มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลสุวรรณภูมิ">มหาวิทยาลัยเทคโนโลยีราชมงคลสุวรรณภูมิ</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลตะวันออก">มหาวิทยาลัยเทคโนโลยีราชมงคลตะวันออก</option>
                                <option value="มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์">มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์</option>
                                <option value="วิทยาลัยเพาะช่าง มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์">วิทยาลัยเพาะช่าง มหาวิทยาลัยเทคโนโลยีราชมงคลรัตนโกสินทร์</option>
                            </optgroup>
                        </select>
                        <input type="text" id="port-university-other" placeholder="พิมพ์ชื่อมหาวิทยาลัยของคุณที่นี่..." class="hidden mt-2 w-full rounded-xl border-2 border-amber-400 p-2.5 text-xs font-bold bg-amber-50/50 outline-none focus:ring-2 focus:ring-amber-500">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">📊 GPAX สะสม</label>
                        <input type="number" step="0.01" min="0" max="4" id="port-gpax" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">🎓 คณะที่สอบติด</label>
                        <input id="port-faculty-search" type="search" placeholder="🔎 พิมพ์ค้นหาคณะ..." class="mb-2 w-full rounded-xl border-2 border-amber-200 p-2 text-xs font-bold bg-amber-50/60 outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                        <select id="port-faculty-select" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold bg-white cursor-pointer outline-none">
                            <option value="" disabled selected>-- เลือกคณะ --</option>
                            <option value="อื่นๆ">📝 อื่นๆ (พิมพ์ระบุเอง)</option>

                            <optgroup label="🩺 กลุ่มวิทยาศาสตร์สุขภาพ">
                                <option value="แพทยศาสตร์">แพทยศาสตร์</option>
                                <option value="ทันตแพทยศาสตร์">ทันตแพทยศาสตร์</option>
                                <option value="เภสัชศาสตร์">เภสัชศาสตร์</option>
                                <option value="สัตวแพทยศาสตร์">สัตวแพทยศาสตร์</option>
                                <option value="พยาบาลศาสตร์">พยาบาลศาสตร์</option>
                                <option value="สหเวชศาสตร์">สหเวชศาสตร์</option>
                                <option value="เทคนิคการแพทย์">เทคนิคการแพทย์</option>
                                <option value="กายภาพบำบัด">กายภาพบำบัด</option>
                                <option value="สาธารณสุขศาสตร์">สาธารณสุขศาสตร์</option>
                            </optgroup>

                            <optgroup label="⚙️ กลุ่มวิทยาศาสตร์ เทคโนโลยี และวิศวกรรม">
                                <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
                                <option value="สถาปัตยกรรมศาสตร์">สถาปัตยกรรมศาสตร์</option>
                                <option value="วิทยาศาสตร์">วิทยาศาสตร์</option>
                                <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
                                <option value="นวัตกรรมดิจิทัล">นวัตกรรมดิจิทัล</option>
                                <option value="วิทยาการคอมพิวเตอร์">วิทยาการคอมพิวเตอร์</option>
                                <option value="อุตสาหกรรมเกษตร">อุตสาหกรรมเกษตร</option>
                                <option value="เกษตรศาสตร์">เกษตรศาสตร์</option>
                            </optgroup>

                            <optgroup label="💼 กลุ่มบริหาร สังคมศาสตร์ และศิลปะ">
                                <option value="พาณิชยศาสตร์และการบัญชี">พาณิชยศาสตร์และการบัญชี</option>
                                <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
                                <option value="เศรษฐศาสตร์">เศรษฐศาสตร์</option>
                                <option value="นิเทศศาสตร์">นิเทศศาสตร์</option>
                                <option value="วารสารศาสตร์">วารสารศาสตร์</option>
                                <option value="สื่อสารมวลชน">สื่อสารมวลชน</option>
                                <option value="นิติศาสตร์">นิติศาสตร์</option>
                                <option value="รัฐศาสตร์">รัฐศาสตร์</option>
                                <option value="รัฐประศาสนศาสตร์">รัฐประศาสนศาสตร์</option>
                                <option value="มนุษยศาสตร์">มนุษยศาสตร์</option>
                                <option value="อักษรศาสตร์">อักษรศาสตร์</option>
                                <option value="ศิลปศาสตร์">ศิลปศาสตร์</option>
                                <option value="ครุศาสตร์">ครุศาสตร์</option>
                                <option value="ศึกษาศาสตร์">ศึกษาศาสตร์</option>
                                <option value="ศิลปกรรมศาสตร์">ศิลปกรรมศาสตร์</option>
                                <option value="ดนตรี">ดนตรี</option>
                                <option value="ดิจิทัลมีเดีย">ดิจิทัลมีเดีย</option>
                                <option value="การท่องเที่ยวและการโรงแรม">การท่องเที่ยวและการโรงแรม</option>
                                <option value="โลจิสติกส์">โลจิสติกส์</option>
                            </optgroup>
                        </select>
                        <input type="text" id="port-faculty-other" placeholder="พิมพ์ชื่อคณะของคุณที่นี่..." class="hidden mt-2 w-full rounded-xl border-2 border-amber-400 p-2.5 text-xs font-bold bg-amber-50/50 outline-none focus:ring-2 focus:ring-amber-500">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">🧬 สาขาวิชา</label>
                        <input type="text" id="port-major" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">🎓 รุ่น Dek</label>
                        <select id="port-round-select" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold bg-white outline-none cursor-pointer">
                            <option value="" disabled selected>-- เลือกรุ่น Dek --</option>
                            <option value="อื่นๆ">📝 อื่นๆ (พิมพ์ระบุเอง)</option>
                            <option value="Dek67">Dek67</option>
                            <option value="Dek68">Dek68</option>
                            <option value="Dek69">Dek69</option>
                            <option value="Dek70">Dek70</option>
                        </select>
                        <input type="text" id="port-round-other" placeholder="ตัวอย่าง: Dek71 (ระบุเอง)" class="hidden mt-2 w-full rounded-xl border-2 border-amber-400 p-2.5 text-xs font-bold bg-amber-50/50 outline-none focus:ring-2 focus:ring-amber-500">
                        <input type="hidden" id="port-round" value="">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-700 mb-1">🖼️ รูปหน้าปกพอร์ตโฟลิโอ</label>
                        <input type="file" id="port-image" accept="image/*" class="w-full rounded-xl border-2 border-gray-300 p-1.5 text-xs font-bold bg-white outline-none">
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">🏷️ หัวข้อ / ชื่อผลงานพอร์ต</label>
                    <input type="text" id="port-title" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                </div>
                
                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">💡 เทคนิคแนะนำรุ่นน้อง</label>
                    <textarea id="port-intro" rows="3" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]"></textarea>
                </div>
                
                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">📄 อัปโหลดไฟล์ผลงาน (PDF เท่านั้น)</label>
                    <input type="file" id="port-pdf" accept="application/pdf" class="w-full rounded-xl border-2 border-gray-300 p-1.5 text-xs font-bold bg-white outline-none">
                    <p class="text-[10px] text-gray-400 mt-1">* หากไม่มีไฟล์ PDF สามารถแปะลิงก์ Google Drive ในช่องด้านล่างได้</p>
                </div>

                <button type="submit" id="submit-portfolio-btn" class="w-full bg-[#7A1C1C] text-white font-black py-3.5 px-4 rounded-xl text-xs border-b-4 border-[#D4AF37] cursor-pointer hover:bg-red-900 transition-all">🚀 ส่งข้อมูลขึ้นระบบ</button>
            </form>
        </div>
    `;

    addDirectoryOptions('port-university-select', THAI_UNIVERSITIES);
    addDirectoryOptions('port-faculty-select', THAI_FACULTIES);
    if (typeof bindSelectSearch === 'function') {
        bindSelectSearch('port-university-search', 'port-university-select');
        bindSelectSearch('port-faculty-search', 'port-faculty-select');
    }

    const updateHiddenRoundValue = () => {
        const selectEl = document.getElementById("port-round-select");
        const otherInput = document.getElementById("port-round-other");
        const hiddenInput = document.getElementById("port-round");
        
        if (selectEl && hiddenInput) {
            if (selectEl.value.includes("อื่นๆ") && otherInput) {
                hiddenInput.value = normalizeDekCohort(otherInput.value);
            } else {
                hiddenInput.value = normalizeDekCohort(selectEl.value);
            }
        }
    };

    container.addEventListener("change", (e) => {
        const target = e.target;
        const val = target.value || "";

        if (target.id === "port-university-select") {
            const uniOther = document.getElementById("port-university-other");
            if (uniOther) {
                const isOther = val.includes("อื่นๆ");
                uniOther.classList.toggle("hidden", !isOther);
                if (isOther) uniOther.focus();
            }
        }

        if (target.id === "port-faculty-select") {
            const facOther = document.getElementById("port-faculty-other");
            if (facOther) {
                const isOther = val.includes("อื่นๆ");
                facOther.classList.toggle("hidden", !isOther);
                if (isOther) facOther.focus();
            }
        }

        if (target.id === "port-round-select") {
            const roundOther = document.getElementById("port-round-other");
            if (roundOther) {
                const isOther = val.includes("อื่นๆ");
                roundOther.classList.toggle("hidden", !isOther);
                if (isOther) roundOther.focus();
            }
            updateHiddenRoundValue();
        }
    });

    container.addEventListener("input", (e) => {
        if (e.target.id === "port-round-other") {
            updateHiddenRoundValue();
        }
    });
}

// ========================================================================================
// 📁 9. USER PORTFOLIOS
// ========================================================================================
export function renderMyPortfolios(portfolios, currentUsername) {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    const myFiles = portfolios.filter(p => p.sender === currentUsername);
    const reactions = getPortfolioReactions();
    const favoriteFiles = portfolios.filter(p => reactions.favorites.includes(portfolioKey(p)));

    let htmlContent = `
        <div class="my-6">
            <!-- 🌙 กล่อง Header รองรับ Dark Mode -->
            <div class="my-8 p-6 rounded-3xl border border-amber-200/50 dark:border-gray-700 bg-gradient-to-br from-amber-500/[0.05] via-white to-orange-500/[0.02] dark:from-gray-800 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
                <h1 class="text-2xl font-black text-gray-900 dark:text-amber-300">📂 คลังผลงาน "ของฉัน"</h1>
                <p class="text-gray-600 dark:text-gray-400 text-xs mt-1">ส่งทั้งหมด: ${myFiles.length} รายการ</p>
            </div>
            <div id="my-portfolio-cards" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
    `;

    if (myFiles.length === 0) {
        htmlContent += `
            </div>
            <!-- 🌙 กรณีไม่มีพอร์ต รองรับ Dark Mode -->
            <div class="w-full text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 transition-colors duration-300">
                <p class="text-sm font-bold text-gray-500 dark:text-gray-400">คุณยังไม่มีการส่งพอร์ตโฟลิโอเข้าระบบในขณะนี้</p>
                <button id="nav-upload-empty-btn" class="mt-3 bg-[#7A1C1C] hover:bg-red-900 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition">🚀 ยื่นส่งผลงานชิ้นแรก</button>
            </div>
        `;
    } else {
        htmlContent += myFiles.map(p => {
            const imageSrc = p.image_url || 'https://placehold.co/600x400/7A1C1C/FFFFFF?text=BS+Portfolio';
            const isApproved = p.status === 'approved' || !p.status;
            return `
                <!-- 🌙 การ์ดพอร์ตของฉัน รองรับ Dark Mode -->
                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col justify-between transition-colors duration-300">
                    <div>
                        <div class="relative h-52 bg-gray-100 dark:bg-gray-900 overflow-hidden">
                            <img src="${imageSrc}" loading="lazy" class="w-full h-full object-cover object-top">
                        </div>
                        <div class="p-5 space-y-2">
                            ${isApproved ? `<span class="text-green-600 dark:text-green-400 text-[10px] font-bold">🟢 อนุมัติแล้ว</span>` : `<span class="text-amber-500 dark:text-amber-400 text-[10px] font-bold">🟡 รอการตรวจสอบ</span>`}
                            <h2 class="font-black text-base text-gray-800 dark:text-white line-clamp-2">${p.title}</h2>
                            <p class="text-[11px] text-gray-500 dark:text-gray-400">${p.university} • ${p.faculty}</p>
                        </div>
                    </div>
                    <div class="p-5 pt-0">
                        <button class="edit-my-port-btn block w-full bg-amber-500 hover:bg-amber-600 text-white font-black py-2.5 text-xs rounded-xl cursor-pointer transition"
                                data-title="${p.title}" data-fullname="${p.fullname}" data-university="${p.university}" data-faculty="${p.faculty}" data-major="${p.major}" data-gpax="${p.gpax}" data-round="${p.round}" data-intro="${p.intro}" data-link="${p.port_link}" data-nickname="${p.nickname}">
                            🛠️ แก้ไขข้อมูลผลงานชิ้นนี้
                        </button>
                    </div>
                </div>
            `;
        }).join('') + `</div>`;
    }

    htmlContent += `
        <!-- 🌙 ส่วนรายการโปรด รองรับ Dark Mode -->
        <section class="mt-8 pt-8 border-t border-amber-200 dark:border-gray-700">
            <div class="flex items-center justify-between gap-3 mb-5">
                <div>
                    <h2 class="text-xl font-black text-[#7A1C1C] dark:text-amber-400">★ รายการโปรด</h2>
                    <p class="text-xs text-gray-500 dark:text-gray-400">ผลงานที่คุณบันทึกไว้ ${favoriteFiles.length} รายการ</p>
                </div>
            </div>
            ${favoriteFiles.length ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${favoriteFiles.map(p => `
                <article class="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-amber-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
                    <div class="h-40 bg-gray-100 dark:bg-gray-900"><img src="${p.image_url || 'https://placehold.co/600x400/7A1C1C/FFFFFF?text=BS+Portfolio'}" class="w-full h-full object-cover"></div>
                    <div class="p-4">
                        <h3 class="font-black text-sm text-[#7A1C1C] dark:text-amber-300 line-clamp-2">${p.title}</h3>
                        <p class="text-[11px] text-gray-500 dark:text-gray-400 mt-1">${p.university} • ${p.faculty}</p>
                        <button class="view-details-btn mt-3 w-full text-center text-white font-black py-2 rounded-xl text-xs" data-fullname="${p.fullname}" data-title="${p.title}">🔍 ดูรายละเอียด</button>
                    </div>
                </article>`).join('')}</div>` : `<div class="bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-amber-200 dark:border-gray-700 p-8 text-center text-sm font-bold text-gray-500 dark:text-gray-400 transition-colors duration-300">ยังไม่มีรายการโปรด กดปุ่ม ★ ที่การ์ดผลงานเพื่อบันทึกได้เลย</div>`}
        </section>
    </div>`;

    appContainer.innerHTML = htmlContent;
}

function addDirectoryOptions(selectId, names) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    const current = new Set(Array.from(select.options).map(option => option.value));
    const newNames = names.filter(name => !current.has(name)).sort();
    const otherOption = Array.from(select.options).find(opt => opt.value === "อื่นๆ");
    
    newNames.forEach(name => select.add(new Option(name, name)));
    
    if (otherOption && select.options.length > 1) {
        select.insertBefore(otherOption, select.options[1]);
    }
}

// ========================================================================================
// 📄 ฟังก์ชันแปลงไฟล์ (PDF / รูปภาพ) ให้เป็น Base64 String
// ========================================================================================
export function convertFileToBase64(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve("");
            return;
        }

        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });
}

// ========================================================================================
// 🖼️ ฟังก์ชันบีบอัดและย่อขนาดรูปภาพอัตโนมัติ
// ========================================================================================
export function compressImage(file, maxWidth = 1200, quality = 0.75) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
            resolve(file);
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);
        
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            
            img.onload = () => {
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const compressedBase64 = canvas.toDataURL('image/webp', quality);
                resolve(compressedBase64);
            };

            img.onerror = (error) => reject(error);
        };

        reader.onerror = (error) => reject(error);
    });
}

// ========================================================================================
// 🛡️ ADMIN DASHBOARD UI
// ========================================================================================
function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function renderAdminDashboard(portfolios, userRole, logs = [], reports = [], usersList = []) {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    const safePortfolios = Array.isArray(portfolios) ? portfolios : [];
    const safeUsers = Array.isArray(usersList)
        ? usersList
        : (Array.isArray(usersList?.users) ? usersList.users : []);

    const pendingList = safePortfolios.filter(p => p.status === 'pending');
    const approvedList = safePortfolios.filter(p => p.status === 'approved');
    const isSuperAdmin = String(userRole || '').toLowerCase() === 'superadmin';

    appContainer.innerHTML = `
        <div class="my-6 space-y-8">
            <div class="border-b-4 border-[#7A1C1C] pb-3 flex justify-between items-center">
                <h2 class="text-2xl font-black text-[#7A1C1C]">🛡️ แผงควบคุมจัดการระบบแอดมิน (${escapeHtml(String(userRole || '').toUpperCase())})</h2>
            </div>

            <div class="bg-white p-6 rounded-2xl border shadow-md">
                <h3 class="text-base font-black text-amber-600 mb-4">⏳ รายการพอร์ตที่รอดำเนินการอนุมัติ (${pendingList.length} รายการ)</h3>
                ${pendingList.length === 0 ? `<p class="text-xs text-gray-400 py-4 text-center">🎉 ไม่มีข้อมูลแฟ้มผลงานค้างตรวจสอบ</p>` : `
                    <div class="overflow-x-auto rounded-xl border">
                        <table class="w-full text-left text-xs font-bold border-collapse bg-white">
                            <thead>
                                <tr class="bg-gray-100 border-b text-gray-600 uppercase">
                                    <th class="p-3">ชื่อผลงาน</th>
                                    <th class="p-3">เจ้าของ</th>
                                    <th class="p-3">สถาบัน/คณะ</th>
                                    <th class="p-3 text-center">การดำเนินการ</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y">
                                ${pendingList.map(p => `
                                    <tr class="hover:bg-gray-50/50 transition">
                                        <td class="p-3 text-gray-800 font-black">${escapeHtml(p.title)}</td>
                                        <td class="p-3 text-gray-600">พี่${escapeHtml(p.nickname || p.fullname)}</td>
                                        <td class="p-3 text-gray-600">${escapeHtml(p.university || '-')}<br><span class="text-[10px] text-purple-700">${escapeHtml(p.faculty || '-')}</span></td>
                                        <td class="p-3 flex items-center justify-center gap-2">
                                            <button class="view-details-btn px-2.5 py-1.5 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg font-bold hover:bg-gray-200 cursor-pointer" data-portfolio-id="${escapeHtml(p.portfolio_id || '')}" data-fullname="${escapeHtml(p.fullname)}" data-title="${escapeHtml(p.title)}">🔍 ดู</button>
                                            <button class="approve-btn bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg font-black cursor-pointer shadow-sm" data-portfolio-id="${escapeHtml(p.portfolio_id || '')}" data-fullname="${escapeHtml(p.fullname)}" data-title="${escapeHtml(p.title)}">✅ อนุมัติ</button>
                                            <button class="reject-btn bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg font-black cursor-pointer shadow-sm" data-portfolio-id="${escapeHtml(p.portfolio_id || '')}" data-fullname="${escapeHtml(p.fullname)}" data-title="${escapeHtml(p.title)}">❌ ปฏิเสธ</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `}
            </div>

            <div class="bg-white p-6 rounded-2xl border shadow-md">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h3 class="text-base font-black text-red-800">🗂️ ผลงานที่ออนไลน์อยู่ (${approvedList.length} รายการ)</h3>
                        <p class="text-xs text-gray-500 mt-1">จัดการ ดูรายชื่อ หรือลบผลงานที่เผยแพร่อยู่บนหน้าเว็บ</p>
                    </div>
                    <button type="button" onclick="window.location.hash='#admin-online'" class="bg-red-800 hover:bg-red-700 text-white font-black text-sm px-5 py-2.5 rounded-xl cursor-pointer whitespace-nowrap transition">
                        เปิดหน้ารายการผลงาน →
                    </button>
                </div>
            </div>

            <!-- 📢 ส่วนจัดการประกาศข่าวสารระบบสำหรับแอดมิน -->
            <div class="bg-white p-6 rounded-2xl border shadow-md space-y-4">
                <h3 class="text-base font-black text-[#7A1C1C] flex items-center gap-2 border-b pb-3">
                    <span>📢</span> โพสต์ประกาศข่าวสาร / อัปเดตระบบ
                </h3>
                <form id="announcementForm" class="space-y-4">
                    <div>
                        <label class="block text-xs font-extrabold text-gray-700 mb-1">หัวข้อประกาศ</label>
                        <input type="text" id="annTitle" placeholder="เช่น ปิดปรับปรุงระบบชั่วคราว, อัปเดตระบบใหม่..." required class="w-full rounded-xl border border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                    </div>
                    <div class="mb-4">
                        <label class="block text-xs font-extrabold text-gray-700 dark:text-gray-300 mb-1">หมวดหมู่ประกาศ</label>
                        <select id="annCategory" class="w-full p-2.5 text-xs font-bold border-2 border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#7A1C1C]">
                            <option value="📢 ข่าวสารทั่วไป">📢 ข่าวสารทั่วไป</option>
                            <option value="🔄 อัปเดตระบบ">🔄 อัปเดตระบบ</option>
                            <option value="🚨 แจ้งเตือนสำคัญ">🚨 แจ้งเตือนสำคัญ</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-extrabold text-gray-700 mb-1">รายละเอียดประกาศ</label>
                        <textarea id="annContent" rows="3" placeholder="กรอกรายละเอียดข่าวสารที่ต้องการแจ้งเตือนผู้ใช้งาน..." required class="w-full rounded-xl border border-gray-300 p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-[#7A1C1C]"></textarea>
                    </div>
                    <button type="submit" id="saveAnnBtn" class="bg-[#7A1C1C] hover:bg-[#600018] text-white font-black px-5 py-2.5 rounded-xl text-xs shadow-md transition active:scale-95 cursor-pointer flex items-center gap-2">
                        ✨ โพสต์ประกาศ
                    </button>
                </form>
            </div>

            ${isSuperAdmin ? `
            <div class="bg-white p-6 rounded-2xl border shadow-md space-y-4">
                <div class="flex items-center justify-between border-b pb-3">
                    <h3 class="text-base font-black text-purple-900 flex items-center gap-2">
                        <span>👥</span> จัดการสิทธิ์สมาชิกระบบ (User Roles)
                    </h3>
                    <span class="text-xs font-bold text-gray-500">ทั้งหมด ${safeUsers.length} บัญชี</span>
                </div>
                
                <div class="overflow-x-auto rounded-xl border">
                    <table class="w-full text-left text-xs font-bold border-collapse bg-white">
                        <thead>
                            <tr class="bg-purple-50 border-b text-purple-900 uppercase">
                                <th class="p-3">ชื่อผู้ใช้ / อีเมล</th>
                                <th class="p-3 text-center">สิทธิ์ปัจจุบัน</th>
                                <th class="p-3 text-center">การดำเนินการ</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y">
                            ${safeUsers.length > 0 ? safeUsers.map(u => {
                                const username = u.username || u.user || u.email || '-';
                                const role = String(u.role || 'user').toLowerCase();
                                return `
                                <tr class="hover:bg-purple-50/30 transition">
                                    <td class="p-3">
                                        <div class="font-black text-gray-800">👤 ${escapeHtml(username)}</div>
                                        <div class="text-[10px] text-gray-400 font-normal">${escapeHtml(u.email || 'ไม่ระบุอีเมล')}</div>
                                    </td>
                                    <td class="p-3 text-center">
                                        <span class="px-2.5 py-1 rounded-full text-[10px] font-black ${
                                            role === 'superadmin' ? 'bg-purple-100 text-purple-800 border border-purple-300' :
                                            role === 'admin' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                                            'bg-gray-100 text-gray-600'
                                        }">
                                            ${escapeHtml(role.toUpperCase())}
                                        </span>
                                    </td>
                                    <td class="p-3 text-center">
                                        ${role !== 'superadmin' ? `
                                            <button class="change-role-btn bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-xl text-xs font-black transition active:scale-95 shadow-sm cursor-pointer" 
                                                data-username="${escapeHtml(username)}" 
                                                data-current-role="${escapeHtml(role)}">
                                                🔄 สลับสิทธิ์
                                            </button>
                                        ` : `<span class="text-[10px] text-gray-400 font-bold">สงวนสิทธิ์</span>`}
                                    </td>
                                </tr>
                            `;
                            }).join('') : `
                                <tr>
                                    <td colspan="3" class="p-6 text-center text-gray-400 font-bold">
                                        ไม่พบข้อมูลรายชื่อสมาชิก (ตรวจสอบชีต Users หรือการส่ง data.users ใน initAdminDashboardRoute)
                                    </td>
                                </tr>
                            `}
                        </tbody>
                    </table>
                </div>
            </div>
            ` : ''}

        </div>
    `;
}

export function formatImageUrl(url) {
    if (!url || typeof url !== 'string') {
        return 'https://placehold.co/600x400/7A1C1C/FFFFFF?text=BS+Portfolio';
    }

    const trimmedUrl = url.trim();

    if (trimmedUrl.startsWith('data:image') || trimmedUrl.startsWith('blob:') || trimmedUrl.includes('data:image/svg+xml')) {
        return trimmedUrl;
    }

    try {
        var fileId = "";
        if (trimmedUrl.indexOf("googleusercontent.com/d/") !== -1) {
            fileId = trimmedUrl.split("googleusercontent.com/d/")[1].split("/")[0].split("?")[0];
        } else if (trimmedUrl.indexOf("drive.google.com/file/d/") !== -1) {
            fileId = trimmedUrl.split("drive.google.com/file/d/")[1].split("/")[0].split("?")[0];
        } else if (trimmedUrl.indexOf("id=") !== -1) {
            fileId = trimmedUrl.split("id=")[1].split("&")[0];
        }

        if (fileId) {
            return `https://lh3.googleusercontent.com/d/${fileId}`;
        }
    } catch (e) {
        console.warn("⚠️ สกัด Google Drive ID ไม่สำเร็จ ใช้ URL เดิม:", e);
    }

    return trimmedUrl;
}

export function bindSelectSearch(searchInputId, selectId) {
    const searchInput = document.getElementById(searchInputId);
    const select = document.getElementById(selectId);

    if (!searchInput || !select) return;

    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase().trim();
        const options = Array.from(select.options);

        let hasMatch = false;

        options.forEach((option, index) => {
            if (index === 0 || option.value.includes("อื่นๆ")) {
                option.hidden = false;
                return;
            }

            const text = option.text.toLowerCase();
            const matches = text.includes(keyword);

            option.hidden = !matches;

            if (matches && !hasMatch && keyword !== "") {
                hasMatch = true;
                select.selectedIndex = index;
            }
        });

        if (keyword === "") {
            select.selectedIndex = 0;
        }
    });
}

// ========================================================================================
// 🚨 REPORT MODAL UI
// ========================================================================================
export function renderReportModal(portfolioTitle = "") {
    let modal = document.getElementById('reportModalOverlay');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'reportModalOverlay';
        modal.className = "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 opacity-0 pointer-events-none transition-opacity duration-300";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 transform scale-95 transition-transform duration-300">
            <div class="flex justify-between items-center border-b pb-3 mb-4">
                <h3 class="text-base font-black text-[#7A1C1C] flex items-center gap-1.5">🚨 แจ้งรายงานปัญหา / ข้อผิดพลาด</h3>
                <button id="closeReportModalBtn" class="text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
            </div>
            
            <form id="reportForm" class="space-y-4">
                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">📌 หัวข้อ / ผลงานที่พบปัญหา</label>
                    <input type="text" id="reportTarget" value="${portfolioTitle}" readonly class="w-full bg-gray-100 rounded-xl border p-2.5 text-xs font-bold text-gray-600 outline-none">
                </div>

                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">🏷️ ประเภทปัญหา</label>
                    <select id="reportType" required class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:border-[#7A1C1C]">
                        <option value="ลิงก์เสีย / ไฟล์ PDF เปิดไม่ได้">🔗 ลิงก์เสีย / ไฟล์ PDF เปิดไม่ได้</option>
                        <option value="รูปภาพหน้าปกไม่ถูกต้อง / ไม่ชัด">🖼️ รูปภาพหน้าปกไม่ถูกต้อง / ไม่ชัด</option>
                        <option value="ข้อมูลผลงานไม่ตรงกับความเป็นจริง">📝 ข้อมูลผลงานไม่ตรงกับความเป็นจริง</option>
                        <option value="เนื้อหาไม่เหมาะสม / ละเมิดลิขสิทธิ์">⚠️ เนื้อหาไม่เหมาะสม / ละเมิดลิขสิทธิ์</option>
                        <option value="อื่นๆ">💬 อื่นๆ</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-black text-gray-700 mb-1">📝 รายละเอียดเพิ่มเติม</label>
                    <textarea id="reportDetails" rows="3" required placeholder="อธิบายปัญหาที่พบเบื้องต้น..." class="w-full rounded-xl border-2 border-gray-300 p-2.5 text-xs font-bold outline-none focus:border-[#7A1C1C]"></textarea>
                </div>

                <button type="submit" id="submitReportBtn" class="w-full bg-[#7A1C1C] text-white font-black py-3 rounded-xl text-xs border-b-4 border-[#D4AF37] cursor-pointer hover:bg-red-900 transition">
                    🚀 ส่งรายงานปัญหา
                </button>
            </form>
        </div>
    `;

    setTimeout(() => {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100');
    }, 50);

    const closeModal = () => {
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0', 'pointer-events-none');
    };

    modal.querySelector('#closeReportModalBtn').onclick = closeModal;
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
}

// 🌙 ฟังก์ชันจัดการระบบ Theme (Dark/Light)
// 🌙 ฟังก์ชันจัดการระบบ Theme (Dark/Light) - บังคับให้เริ่มเป็น Light Mode เสมอในครั้งแรก
export function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // ถ้าผู้ใช้เคยเลือก 'dark' ไว้เท่านั้น ถึงจะเปิดโหมดมืด นอกนั้น (เข้าเว็บครั้งแรกหรือเลือก light) จะเป็นโหมดสว่างเสมอ
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        document.documentElement.classList.remove('dark');
        updateThemeIcon(false);
    }
}

export function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
    const icon = document.getElementById('themeToggleIcon');
    if (icon) {
        icon.innerText = isDark ? '☀️' : '🌙';
    }
}

// 📢 ฟังก์ชันเรนเดอร์แบนเนอร์ประกาศข่าวสารระบบ
export function renderAnnouncementsBanner(announcements = []) {
    const hasData = Array.isArray(announcements) && announcements.length > 0;

    const findLatest = (keywords) => {
        if (!hasData) return null;
        return announcements.find(item => {
            const cat = String(item.category || '').toLowerCase();
            return keywords.some(kw => cat.includes(kw.toLowerCase()));
        });
    };

    const generalNews = findLatest(['ทั่วไป', 'general', 'ข่าวสาร']);
    const systemNews  = findLatest(['อัปเดต', 'ระบบ', 'update', 'system']);
    const alertNews   = findLatest(['สำคัญ', 'เตือน', 'alert', 'urgent']);

    return `
        <div class="my-6 p-4 md:p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md transition-all">
            <!-- Header ส่วนหัวกระดานข่าว -->
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-700 pb-3 mb-4">
                <div class="flex items-center gap-2">
                    <span class="flex h-3 w-3 relative">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                    </span>
                    <h3 class="font-black text-base text-gray-900 dark:text-amber-200 flex items-center gap-2">
                        📢 กระดานข่าวสาร & ประกาศจากระบบ
                    </h3>
                </div>
                <a href="#announcements" class="inline-flex items-center gap-1 text-xs font-black text-[#7A1C1C] hover:text-red-700 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 px-3.5 py-1.5 rounded-xl border border-[#D4AF37]/40 shadow-xs transition active:scale-95 cursor-pointer">
                    📌 ดูข่าวทั้งหมด ➔
                </a>
            </div>

            <!-- Grid แสดงแยก 3 หมวดหมู่ -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <!-- 1. ข่าวสารทั่วไป -->
                <div class="p-3.5 rounded-xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-amber-500 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-black tracking-wider uppercase">
                                📢 ข่าวสารทั่วไป
                            </span>
                            <span class="text-[10px] font-semibold text-gray-400">${generalNews ? (generalNews.timestamp || '') : ''}</span>
                        </div>
                        <h4 class="font-bold text-xs text-gray-900 dark:text-gray-100 line-clamp-1 mt-1">
                            ${generalNews ? generalNews.title : 'ยังไม่มีประกาศข่าวทั่วไป'}
                        </h4>
                        <p class="text-[11px] text-gray-600 dark:text-gray-300 mt-1 line-clamp-2 leading-relaxed">
                            ${generalNews ? generalNews.content : 'ไม่มีข้อมูลการอัปเดตข่าวสารทั่วไปในขณะนี้'}
                        </p>
                    </div>
                </div>

                <!-- 2. อัปเดตระบบ -->
                <div class="p-3.5 rounded-xl bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border-l-4 border-blue-500 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-black tracking-wider uppercase">
                                🔄 อัปเดตระบบ
                            </span>
                            <span class="text-[10px] font-semibold text-gray-400">${systemNews ? (systemNews.timestamp || '') : ''}</span>
                        </div>
                        <h4 class="font-bold text-xs text-gray-900 dark:text-gray-100 line-clamp-1 mt-1">
                            ${systemNews ? systemNews.title : 'ยังไม่มีบันทึกอัปเดตระบบ'}
                        </h4>
                        <p class="text-[11px] text-gray-600 dark:text-gray-300 mt-1 line-clamp-2 leading-relaxed">
                            ${systemNews ? systemNews.content : 'ระบบทำงานเวอร์ชันล่าสุดอย่างเป็นปกติ'}
                        </p>
                    </div>
                </div>

                <!-- 3. แจ้งเตือนสำคัญ -->
                <div class="p-3.5 rounded-xl bg-gradient-to-br from-red-500/10 via-red-500/5 to-transparent border-l-4 border-red-600 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="px-2 py-0.5 rounded-md bg-[#7A1C1C] text-white text-[10px] font-black tracking-wider uppercase">
                                🚨 แจ้งเตือนสำคัญ
                            </span>
                            <span class="text-[10px] font-semibold text-gray-400">${alertNews ? (alertNews.timestamp || '') : ''}</span>
                        </div>
                        <h4 class="font-bold text-xs text-gray-900 dark:text-gray-100 line-clamp-1 mt-1">
                            ${alertNews ? alertNews.title : 'ไม่มีการแจ้งเตือนด่วน'}
                        </h4>
                        <p class="text-[11px] text-gray-600 dark:text-gray-300 mt-1 line-clamp-2 leading-relaxed">
                            ${alertNews ? alertNews.content : 'ยังไม่มีประกาศเตือนด่วนหรือเหตุการณ์สำคัญ'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function renderAnnouncementsPage(announcements = []) {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    const getCategoryBadgeClass = (category = '') => {
        const cat = category.toLowerCase();
        if (cat.includes('อัปเดต') || cat.includes('ระบบ')) {
            return 'bg-blue-600 text-white';
        }
        if (cat.includes('สำคัญ') || cat.includes('เตือน')) {
            return 'bg-[#7A1C1C] text-white';
        }
        return 'bg-amber-600 text-white';
    };

    appContainer.innerHTML = `
        <div class="my-6 space-y-6 max-w-5xl mx-auto px-2 sm:px-0">
            <!-- Header -->
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-4 border-[#7A1C1C] pb-4">
                <div>
                    <span class="px-3 py-1 rounded-full bg-[#7A1C1C]/10 text-[#7A1C1C] text-xs font-black uppercase tracking-wider">
                        B.S. PORTFOLIO HUB
                    </span>
                    <h2 class="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mt-1 flex items-center gap-2">
                        📢 กระดานข่าวสาร & ประกาศระบบ
                    </h2>
                </div>
                <a href="#" class="inline-flex items-center gap-1.5 text-xs font-black text-white bg-[#7A1C1C] hover:bg-[#600018] px-4 py-2 rounded-xl shadow-md transition active:scale-95 cursor-pointer">
                    ⬅️ กลับหน้าหลัก
                </a>
            </div>

            <!-- List of Announcements -->
            ${(!announcements || announcements.length === 0) ? `
                <div class="bg-white dark:bg-gray-800 p-12 rounded-3xl border border-gray-200 dark:border-gray-700 text-center space-y-3 shadow-sm">
                    <div class="text-5xl">📭</div>
                    <h3 class="text-lg font-black text-gray-700 dark:text-gray-200">ยังไม่มีข้อมูลข่าวสารในระบบ</h3>
                    <p class="text-xs text-gray-400">เมื่อแอดมินทำการโพสต์ประกาศ ข้อมูลจะมาปรากฏที่หน้านี้ทันที</p>
                </div>
            ` : `
                <div class="grid grid-cols-1 gap-4">
                    ${announcements.map((item, index) => `
                        <article class="bg-white dark:bg-gray-800 p-5 md:p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition space-y-3 relative ${index === 0 ? 'ring-2 ring-[#D4AF37]/60' : ''}">
                            
                            ${index === 0 ? `
                                <div class="absolute -top-3 right-4 bg-[#D4AF37] text-gray-900 text-[10px] font-black px-3 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                                    📌 ประกาศล่าสุด
                                </div>
                            ` : ''}

                            <div class="flex flex-wrap justify-between items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-3">
                                <div class="flex items-center gap-2">
                                    <span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${getCategoryBadgeClass(item.category)}">
                                        ${item.category || '📢 ข่าวประกาศ'}
                                    </span>
                                    <h3 class="font-extrabold text-base text-gray-900 dark:text-amber-200">
                                        ${item.title}
                                    </h3>
                                </div>
                                <span class="text-xs font-bold text-gray-400">
                                    🕒 ${item.timestamp || 'ไม่ระบุเวลา'}
                                </span>
                            </div>

                            <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line pl-1">
                                ${item.content}
                            </p>

                            <div class="text-[10px] font-bold text-gray-400 text-right pt-2 border-t border-gray-50 dark:border-gray-700/50">
                                โดย: ${item.author || 'ผู้ดูแลระบบ'}
                            </div>
                        </article>
                    `).join('')}
                </div>
            `}
        </div>
    `;
}

// ========================================================================================
// ✦ B.S. AI MENTOR — UI only; the model remains behind a configurable gateway.
// ========================================================================================
export function renderAiMentorPage() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;
    appContainer.innerHTML = `
        <section class="ai-mentor-page max-w-5xl mx-auto my-6">
            <header class="ai-mentor-hero">
                <div><p class="ai-kicker">B.S. PORTFOLIO HUB · AI MENTOR</p><h1>คุยกับ <span>B.S. AI Mentor</span></h1><p>ผู้ช่วยสำหรับวางแผนพอร์ต เลือกคณะ และเตรียมตัวเข้ามหาวิทยาลัย</p></div>
                <div class="ai-orb" aria-hidden="true">✦</div>
            </header>
            <div class="ai-disclaimer">💡 AI ให้คำแนะนำเพื่อประกอบการตัดสินใจเท่านั้น ควรตรวจสอบกำหนดการและเกณฑ์จากมหาวิทยาลัยโดยตรงเสมอ</div>
            <div class="ai-chat-shell">
                <div id="ai-chat-messages" class="ai-chat-messages" aria-live="polite">
                    <article class="ai-message ai-message--assistant"><span class="ai-avatar">✦</span><div><b>B.S. AI Mentor</b><p>สวัสดีครับ! อยากให้ผมช่วยเรื่องพอร์ต คณะที่สนใจ หรือการเตรียมตัว TCAS ด้านไหนครับ?</p></div></article>
                </div>
                <form id="ai-chat-form" class="ai-composer">
                    <label class="sr-only" for="ai-chat-input">พิมพ์ข้อความถึง B.S. AI Mentor</label>
                    <textarea id="ai-chat-input" rows="1" maxlength="2000" placeholder="เช่น อยากยื่นวิศวกรรมคอมพิวเตอร์ ควรใส่อะไรในพอร์ตบ้าง?"></textarea>
                    <button id="ai-chat-send" type="submit"><span>ส่งข้อความ</span> <b>➜</b></button>
                </form>
                <div class="ai-suggestions"><button type="button" data-ai-prompt="ช่วยวางโครงสร้าง Portfolio 10 หน้าให้หน่อย">โครงสร้าง Portfolio</button><button type="button" data-ai-prompt="แนะนำกิจกรรมที่ช่วยเสริมพอร์ตสายวิศวกรรม">กิจกรรมเสริมพอร์ต</button><button type="button" data-ai-prompt="ช่วยเปรียบเทียบคณะและแนวทางเตรียมตัว">เลือกคณะ</button></div>
            </div>
        </section>`;
}

export function renderAdminOnlinePage(approvedList) {
    return `
        <div class="max-w-5xl mx-auto p-4 sm:p-6">
            <div class="mb-4">
                <button type="button" onclick="window.location.hash='#admin'" class="text-sm font-black text-red-800 hover:text-red-600 cursor-pointer flex items-center gap-1">
                    ← กลับแผงควบคุมแอดมิน
                </button>
            </div>
            <div class="bg-white p-6 rounded-2xl border shadow-md">
                <h3 class="text-base font-black text-red-800 mb-4">🗂️ ผลงานที่ออนไลน์อยู่ (${approvedList.length} รายการ)</h3>
                <div class="overflow-x-auto rounded-xl border">
                    <table class="w-full text-left text-xs font-bold border-collapse bg-white">
                        <thead>
                            <tr class="bg-gray-100 border-b text-gray-600 uppercase">
                                <th class="p-3">ชื่อผลงาน</th>
                                <th class="p-3">เจ้าของ</th>
                                <th class="p-3 text-center">จัดการ</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y">
                            ${approvedList.map(p => `
                                <tr>
                                    <td class="p-3 text-gray-800 font-black">${escapeHtml(p.title)}</td>
                                    <td class="p-3 text-gray-600">พี่${escapeHtml(p.nickname || p.fullname)}</td>
                                    <td class="p-3 text-center">
                                        <button class="reject-btn bg-red-600 hover:bg-red-500 text-white font-black px-3 py-1 rounded-lg cursor-pointer" data-portfolio-id="${escapeHtml(p.portfolio_id || '')}" data-fullname="${escapeHtml(p.fullname)}" data-title="${escapeHtml(p.title)}">ลบ</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}
