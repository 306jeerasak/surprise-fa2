// วันที่เริ่มคบกัน (20 ธันวาคม 2025 เวลา 00:00)
const startDate = new Date(2025, 11, 20, 0, 0, 0);

// อัปเดตเวลาคบแบบเรียลไทม์
function updateTime() {
    const now = new Date();
    let diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff %= (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff %= (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const timeEl = document.getElementById("timeTogether");
    if (timeEl) {
        timeEl.textContent =
            `${days} วัน ${hours} ชม. ${minutes} นาที ${seconds} วิ`;
    }
}

// เริ่มนับเวลา
setInterval(updateTime, 1000);
updateTime();

// เปิดเพลง Yours Ever - COCKTAIL
function playMusic() {
    const music = document.getElementById("music");
    if (music) {
        music.style.display = "block";
    }
}
