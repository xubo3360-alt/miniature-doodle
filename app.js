/* ==================== 导航折叠 ==================== */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('show');
});

/* ==================== 简易轮播 ==================== */
const slides = document.querySelectorAll('.slide');
let current = 0;
const intervalTime = 4000; // 4 秒自动切换

function showSlide(index) {
    slides[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
}
function nextSlide() {showSlide(current + 1);}
function prevSlide() {showSlide(current - 1);}

// 自动轮播
let slideTimer = setInterval(nextSlide, intervalTime);

// 手动切换时重置计时器
document.getElementById('next').addEventListener('click', () => {
    nextSlide();
    resetTimer();
});
document.getElementById('prev').addEventListener('click', () => {
    prevSlide();
    resetTimer();
});
function resetTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(nextSlide, intervalTime);
}

/* ==================== 表单提交演示 ==================== */
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
    e.preventDefault(); // 这里不真的发送到服务器
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.msg.value.trim();

    // 简单验证（已在 HTML 里加 required，下面再做一次提示）
    if (!name || !email || !msg) {
        alert('请完整填写表单！');
        return;
    }

    // 演示弹窗
    alert(`感谢 ${name}！我们已收到您的信息，稍后会通过 ${email} 与您取得联系。`);
    form.reset(); // 清空表单
});
