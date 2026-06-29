document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ปิดหน้าจอโหลด
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 500);
        animateCounters();
    }, 1200);

    // 2. ระบบเสียง
    let soundEnabled = true;
    const popSound = document.getElementById("sound-pop");
    const successSound = document.getElementById("sound-success");

    function playSound(audioElement) {
        if (soundEnabled && audioElement) {
            audioElement.currentTime = 0;
            audioElement.play().catch(() => {});
        }
    }

    document.getElementById("sound-toggle").addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        document.getElementById("sound-toggle").querySelector("i").className = soundEnabled ? "fas fa-volume-up" : "fas fa-volume-mute";
    });

    // 3. เปลี่ยนโหมดมืด/สว่าง
    const themeToggle = document.getElementById("theme-toggle");
    themeToggle.addEventListener("click", () => {
        playSound(popSound);
        if (document.body.getAttribute("data-theme") === "dark") {
            document.body.removeAttribute("data-theme");
            themeToggle.querySelector("i").className = "fas fa-moon";
        } else {
            document.body.setAttribute("data-theme", "dark");
            themeToggle.querySelector("i").className = "fas fa-sun";
        }
    });

    // 4. แถบอ่านหนังสือ & Scroll Reveal
    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            document.getElementById("reading-progress").style.width = `${(window.scrollY / totalHeight) * 100}%`;
        }
        document.getElementById("scroll-top").style.display = window.scrollY > 400 ? "flex" : "none";

        document.querySelectorAll(".scroll-reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.85) el.classList.add("active");
        });
    });

    document.getElementById("scroll-top").addEventListener("click", () => {
        playSound(popSound);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 5. ตัวเลขนับเอง
    function animateCounters() {
        document.querySelectorAll(".counter-num").forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const updateCount = () => {
                count += target / 40;
                if (count < target) {
                    counter.innerText = Math.floor(count);
                    setTimeout(updateCount, 30);
                } else { counter.innerText = target; }
            };
            updateCount();
        });
    }

    // 6. หน้าต่าง Popup สมอง
    document.getElementById("brain-card").addEventListener("click", () => { playSound(popSound); document.getElementById("brain-modal").style.display = "flex"; });
    document.querySelector(".close-modal").addEventListener("click", () => { document.getElementById("brain-modal").style.display = "none"; });

    // 7. สลับฮอร์โมน ชาย/หญิง
    const hormoneData = {
        male: "<strong>Testosterone:</strong> ผลิตจากอัณฑะ กระตุ้นให้มวลกล้ามเนื้อโตขึ้น มีขนขึ้นตามร่างกาย เริ่มเห็นลูกกระเดือกชัด และกล่องเสียงพัฒนาทำให้เสียงแตกหนุ่ม",
        female: "<strong>Estrogen & Progesterone:</strong> ผลิตจากรังไข่ ควบคุมการมีประจำเดือน หน้าอกขยาย สะโพกผายออก ผิวพรรณนุ่มนวลขึ้น"
    };

    document.querySelectorAll(".btn-toggle").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); playSound(popSound);
            document.querySelectorAll(".btn-toggle").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            document.getElementById("hormone-info").innerHTML = hormoneData[btn.getAttribute("data-gender")];
        });
    });

    // 8. ซ่อน/แสดงความจริง (Myth vs Fact)
    document.querySelectorAll(".myth-box").forEach(box => {
        const btn = box.querySelector(".btn-reveal");
        const body = box.querySelector(".myth-body");
        body.style.display = "none";
        btn.addEventListener("click", () => {
            playSound(popSound);
            const isHidden = body.style.display === "none";
            body.style.display = isHidden ? "block" : "none";
            btn.innerText = isHidden ? "ซ่อนความจริง" : "คลิกเพื่อดูความจริง";
        });
    });

    // 9. ระบบควิซ 5 ข้อ
    const quizQuestions = [
        { q: "ฮอร์โมนหลักใดที่ทำให้เพศชายเกิดเสียงแตกหนุ่มและกล้ามเนื้อขยายขึ้น?", options: ["เอสโทรเจน", "เทสโทสเทอโรน", "โปรเจสเตอโรน", "อินซูลิน"], answer: 1 },
        { q: "ตามคำแนะนำด้านสุขอนามัย วัยรุ่นควรนอนหลับพักผ่อนวันละกี่ชั่วโมง?", options: ["5-6 ชั่วโมง", "6-7 ชั่วโมง", "8-10 ชั่วโมง", "12-14 ชั่วโมง"], answer: 2 },
        { q: "การเปลี่ยนแปลงทางอารมณ์ที่รวดเร็วในวัยรุ่น มักเกิดจากปัจจัยพื้นฐานข้อใด?", options: ["อุณหภูมิอากาศ", "การทำงานของหัวใจ", "การแปรปรวนของฮอร์โมนและการพัฒนาสมองส่วนหน้า", "สายตาเปลี่ยน"], answer: 2 },
        { q: "เมื่อเริ่มก้าวเข้าสู่วัยรุ่น สิ่งใดที่ควรระมัดระวังเนื่องจากต่อมไขมันทำงานมากขึ้น?", options: ["อาการผมร่วง", "สิวและกลิ่นตัวตามธรรมชาติ", "ความสูงลดลง", "เล็บยาวเร็ว"], answer: 1 },
        { q: "พฤติกรรมใดต่อไปนี้สะท้อนกระบวนการปรับตัวทางสังคมที่ดีของวัยรุ่น?", options: ["การเก็บตัวไม่พูดกับใคร", "การปรึกษาปัญหาร่วมกันกับครอบครัวและเพื่อนที่หวังดี", "ใช้อารมณ์ตัดสิน", "เลียนแบบทุกอย่างตามกระแส"], answer: 1 }
    ];

    let currentIdx = 0, userScore = 0, optionSelected = false;
    const optionsContainer = document.getElementById("options-container");
    const nextBtn = document.getElementById("next-btn");

    function renderQuestion() {
        optionSelected = false; nextBtn.style.display = "none"; optionsContainer.innerHTML = "";
        const currentData = quizQuestions[currentIdx];
        document.getElementById("quiz-progress").innerText = `คำถามที่ ${currentIdx + 1} จาก ${quizQuestions.length}`;
        document.getElementById("question-text").innerText = currentData.q;

        currentData.options.forEach((opt, index) => {
            const btn = document.createElement("button");
            btn.className = "option-btn"; btn.innerText = opt;
            btn.addEventListener("click", () => {
                if (optionSelected) return; optionSelected = true;
                if (index === currentData.answer) { btn.classList.add("correct"); userScore++; } 
                else { btn.classList.add("wrong"); optionsContainer.querySelectorAll(".option-btn")[currentData.answer].classList.add("correct"); }
                playSound(popSound); nextBtn.style.display = "block";
            });
            optionsContainer.appendChild(btn);
        });
    }

    nextBtn.addEventListener("click", () => {
        playSound(popSound); currentIdx++;
        if (currentIdx < quizQuestions.length) { renderQuestion(); } 
        else {
            document.getElementById("quiz-box").style.display = "none";
            document.getElementById("final-score").innerText = userScore;
            document.getElementById("certificate").style.display = "block";
            playSound(successSound);
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
        }
    });

    renderQuestion();
});