// Persian texts for typing practice
const persianTexts = [
    "ایران کشوری زیبا با تمدنی کهن است که در قلب خاورمیانه قرار دارد.",
    "تکنولوژی به سرعت در حال پیشرفت است و زندگی ما را متحول می‌کند.",
    "کتاب خواندن یکی از بهترین راه‌ها برای افزایش دانش و آگاهی است.",
    "ورزش منظم باعث سلامتی جسم و روح می‌شود و انرژی شما را افزایش می‌دهد.",
    "موسیقی زبان جهانی است که همه انسان‌ها آن را درک می‌کنند.",
    "طبیعت زیباست و باید از آن محافظت کنیم تا نسل‌های آینده نیز از آن بهره‌مند شوند.",
    "آموزش و پرورش مهم‌ترین عامل پیشرفت هر جامعه‌ای است.",
    "دوستی واقعی مانند گنجی ارزشمند است که باید حفظ شود.",
    "خلاقیت و نوآوری کلید موفقیت در دنیای امروز است.",
    "سفر کردن تجربه‌های جدیدی به ما می‌دهد و دیدگاه ما را گسترش می‌دهد."
];

const easyTexts = [
    "سلام دنیا",
    "ایران زیباست",
    "من برنامه نویسی دوست دارم",
    "تایپ ده انگشتی مفید است",
    "کامپیوتر ابزار قدرتمندی است"
];

const mediumTexts = [
    "برنامه‌نویسی هنر حل مسئله است و نیاز به تمرین مداوم دارد.",
    "یادگیری تایپ ده انگشتی سرعت کار شما را چند برابر می‌کند.",
    "اینترنت دنیای اطلاعات را در دسترس همه قرار داده است."
];

const hardTexts = [
    "الگوریتم‌های پیچیده و ساختارهای داده پیشرفته از مباحث مهم علوم کامپیوتر هستند که نیاز به درک عمیق دارند.",
    "هوش مصنوعی و یادگیری ماشین در حال تغییر صنایع مختلف هستند و آینده تکنولوژی را شکل می‌دهند.",
    "امنیت سایبری یکی از چالش‌های بزرگ عصر دیجیتال است که نیازمند توجه ویژه می‌باشد."
];

class TypingApp {
    constructor() {
        this.currentMode = 'practice';
        this.isPlaying = false;
        this.startTime = null;
        this.endTime = null;
        this.timerInterval = null;
        this.elapsedTime = 0;
        this.errors = 0;
        this.totalTyped = 0;
        this.currentIndex = 0;
        this.currentText = '';
        this.texts = [];
        
        // DOM Elements
        this.textDisplay = document.getElementById('textDisplay');
        this.inputField = document.getElementById('inputField');
        this.wpmEl = document.getElementById('wpm');
        this.accuracyEl = document.getElementById('accuracy');
        this.timerEl = document.getElementById('timer');
        this.errorsEl = document.getElementById('errors');
        this.navBtns = document.querySelectorAll('.nav-btn');
        this.startBtn = document.getElementById('startBtn');
        this.restartBtn = document.getElementById('restartBtn');
        this.resultsModal = document.getElementById('resultsModal');
        this.closeModal = document.getElementById('closeModal');
        this.keyboardHint = document.getElementById('keyboardHint');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadTexts();
        this.resetGame();
    }
    
    setupEventListeners() {
        // Mode switching
        this.navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentMode = btn.dataset.mode;
                this.loadTexts();
                this.resetGame();
            });
        });
        
        // Input handling
        this.inputField.addEventListener('input', (e) => this.handleInput(e));
        
        // Button handlers
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.resetGame());
        this.closeModal.addEventListener('click', () => this.closeResultsModal());
        
        // Keyboard focus
        document.addEventListener('keydown', (e) => {
            if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
                this.inputField.focus();
            }
        });
    }
    
    loadTexts() {
        switch(this.currentMode) {
            case 'practice':
                this.texts = [...easyTexts, ...mediumTexts];
                break;
            case 'test':
                this.texts = [...mediumTexts, ...hardTexts];
                break;
            case 'race':
                this.texts = [...hardTexts, ...persianTexts];
                break;
            default:
                this.texts = persianTexts;
        }
    }
    
    getRandomText() {
        const randomIndex = Math.floor(Math.random() * this.texts.length);
        return this.texts[randomIndex];
    }
    
    resetGame() {
        this.isPlaying = false;
        this.startTime = null;
        this.endTime = null;
        this.elapsedTime = 0;
        this.errors = 0;
        this.totalTyped = 0;
        this.currentIndex = 0;
        
        clearInterval(this.timerInterval);
        
        this.currentText = this.getRandomText();
        this.renderText();
        this.inputField.value = '';
        this.inputField.disabled = false;
        this.startBtn.disabled = false;
        
        this.updateStats();
        this.hideResultsModal();
    }
    
    startGame() {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.startTime = Date.now();
        this.inputField.disabled = false;
        this.inputField.focus();
        this.startBtn.disabled = true;
        
        this.timerInterval = setInterval(() => {
            this.elapsedTime = Date.now() - this.startTime;
            this.updateTimer();
            this.calculateStats();
        }, 100);
    }
    
    handleInput(e) {
        if (!this.isPlaying) return;
        
        const inputValue = e.target.value;
        const inputLength = inputValue.length;
        
        // Count errors
        if (inputLength > this.totalTyped) {
            const lastChar = inputValue[inputLength - 1];
            const expectedChar = this.currentText[this.currentIndex];
            
            if (lastChar !== expectedChar) {
                this.errors++;
            }
            this.totalTyped++;
            this.currentIndex = inputLength;
        } else if (inputLength < this.totalTyped) {
            // Backspace pressed
            this.currentIndex = inputLength;
        }
        
        this.renderText();
        this.calculateStats();
        
        // Check if text is complete
        if (inputValue === this.currentText) {
            this.finishGame();
        }
    }
    
    renderText() {
        const inputValue = this.inputField.value;
        let html = '';
        
        for (let i = 0; i < this.currentText.length; i++) {
            const char = this.currentText[i];
            let className = 'char';
            
            if (i < inputValue.length) {
                if (inputValue[i] === char) {
                    className += ' correct';
                } else {
                    className += ' incorrect';
                }
            }
            
            if (i === this.currentIndex) {
                className += ' current';
            }
            
            html += `<span class="${className}">${char}</span>`;
        }
        
        this.textDisplay.innerHTML = html;
    }
    
    calculateStats() {
        const timeInMinutes = this.elapsedTime / 60000;
        const wordsTyped = this.currentIndex / 5; // Standard: 5 characters = 1 word
        
        const wpm = timeInMinutes > 0 ? Math.round(wordsTyped / timeInMinutes) : 0;
        const accuracy = this.totalTyped > 0 
            ? Math.round(((this.totalTyped - this.errors) / this.totalTyped) * 100) 
            : 100;
        
        this.wpmEl.textContent = wpm;
        this.accuracyEl.textContent = accuracy;
        this.errorsEl.textContent = this.errors;
        
        return { wpm, accuracy };
    }
    
    updateStats() {
        this.wpmEl.textContent = '0';
        this.accuracyEl.textContent = '100';
        this.timerEl.textContent = '0:00';
        this.errorsEl.textContent = '0';
    }
    
    updateTimer() {
        const seconds = Math.floor(this.elapsedTime / 1000);
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        this.timerEl.textContent = `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    finishGame() {
        this.isPlaying = false;
        this.endTime = Date.now();
        clearInterval(this.timerInterval);
        this.inputField.disabled = true;
        
        const stats = this.calculateStats();
        this.showResultsModal(stats);
    }
    
    showResultsModal(stats) {
        document.getElementById('finalWpm').textContent = stats.wpm;
        document.getElementById('finalAccuracy').textContent = stats.accuracy + '%';
        document.getElementById('totalWords').textContent = Math.floor(this.currentIndex / 5);
        document.getElementById('totalErrors').textContent = this.errors;
        
        this.resultsModal.classList.add('show');
    }
    
    hideResultsModal() {
        this.resultsModal.classList.remove('show');
    }
    
    closeResultsModal() {
        this.hideResultsModal();
        this.resetGame();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TypingApp();
});
