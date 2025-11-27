// 时间计算功能
function calculateAge() {
    // 出生日期：2010年7月24日
    const birthDate = new Date('2010-07-24');
    const currentDate = new Date();
    
    // 计算具体天数
    const diffTime = Math.abs(currentDate - birthDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // 计算小时数
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    
    // 计算分钟数
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    
    // 计算秒数
    const diffSeconds = Math.floor(diffTime / 1000);
    
    // 更新页面显示
    const timeInfo = document.getElementById('timeInfo');
    
    if (timeInfo) {
        timeInfo.textContent = `来到这个世界已经 ${diffDays} 天 ${diffHours % 24} 小时 ${diffMinutes % 60} 分钟 ${diffSeconds % 60} 秒`;
    }
}

// 实时更新时间
function updateTime() {
    calculateAge();
    // 每秒更新一次
    setTimeout(updateTime, 1000);
}

// 图片加载优化
function optimizeImageLoading() {
    // 获取所有图片元素
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // 检查图片是否已经加载
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            // 添加加载完成事件监听
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
            
            // 添加加载失败事件监听
            img.addEventListener('error', () => {
                console.log('图片加载失败:', img.src);
                // 可以添加默认图片
            });
        }
    });
}

// 添加页面过渡效果
function addPageTransitions() {
    // 获取所有链接
    const links = document.querySelectorAll('a');
    
    links.forEach(link => {
        // 只处理同一域名的链接
        if (link.hostname === window.location.hostname) {
            link.addEventListener('click', (e) => {
                // 阻止默认跳转
                e.preventDefault();
                
                // 添加页面离开动画
                document.body.classList.add('fade-out');
                
                // 延迟跳转，等待动画完成
                setTimeout(() => {
                    window.location.href = link.href;
                }, 300);
            });
        }
    });
}

// 添加滚动效果
function addScrollEffects() {
    // 导航栏滚动效果
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('shadow-md');
                nav.classList.remove('shadow-sm');
            } else {
                nav.classList.remove('shadow-md');
                nav.classList.add('shadow-sm');
            }
        }
    });
}

// 添加卡片悬停效果
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.comfort-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 访问统计功能
function initializeVisitorTracking() {
    // 生成唯一访客ID
    function generateVisitorId() {
        return 'visitor_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // 获取或生成访客ID
    const visitorId = localStorage.getItem('visitorId') || generateVisitorId();
    localStorage.setItem('visitorId', visitorId);

    // 获取访问记录
    const visitRecords = JSON.parse(localStorage.getItem('visitRecords') || '[]');
    const now = Date.now();
    
    // 获取当前URL
    const currentUrl = window.location.href;
    
    // 更新总访问次数 - 每次访问都增加计数
    const totalVisits = parseInt(localStorage.getItem('totalVisits') || '0') + 1;
    localStorage.setItem('totalVisits', totalVisits.toString());
    
    // 添加新的访问记录
    visitRecords.push({
        visitorId: visitorId,
        timestamp: now,
        url: currentUrl
    });
    
    // 限制记录数量，只保留最近1000条
    if (visitRecords.length > 1000) {
        visitRecords.shift();
    }
    
    localStorage.setItem('visitRecords', JSON.stringify(visitRecords));
    
    // 更新最后访问时间
    localStorage.setItem('lastVisit', now.toString());
    
    // 显示访问次数
    updateVisitCountDisplay();
    
    // 添加日志记录
    console.log('访问统计更新:', {
        totalVisits: totalVisits,
        visitorId: visitorId,
        timestamp: now,
        url: currentUrl
    });
}

// 更新访问次数显示
function updateVisitCountDisplay() {
    const totalVisits = parseInt(localStorage.getItem('totalVisits') || '0');
    const visitCountElement = document.getElementById('visitCount');
    if (visitCountElement) {
        visitCountElement.textContent = totalVisits;
        console.log('访问次数显示更新为:', totalVisits);
    } else {
        console.log('未找到访问次数显示元素');
    }
}

// 添加渐显动画效果
function addFadeInAnimations() {
    // 检查用户是否偏好减少动画
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        // 获取所有需要添加动画的元素
        const fadeElements = document.querySelectorAll('.fade-in-element');
        
        // 为每个元素添加动画类
        fadeElements.forEach(element => {
            element.classList.add('animate');
        });
    } else {
        // 如果用户偏好减少动画，直接显示所有元素
        const fadeElements = document.querySelectorAll('.fade-in-element');
        fadeElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }
}

// 全局背景音乐管理 - 支持跨页面持续播放
class BackgroundMusicManager {
    constructor() {
        // 创建全局音频实例
        this.audio = new Audio('颜人中 - 我只能离开.flac');
        this.audio.loop = true;
        
        // 控制组件引用
        this.playPauseBtn = null;
        this.playIcon = null;
        this.pauseIcon = null;
        this.volumeSlider = null;
        
        // 初始化
        this.init();
    }
    
    init() {
        // 从localStorage加载音乐状态
        this.loadMusicState();
        
        // 设置事件监听器
        this.setupEventListeners();
        
        // 页面卸载前保存状态
        window.addEventListener('beforeunload', () => this.saveMusicState());
        
        // 定期保存播放时间
        this.audio.addEventListener('timeupdate', () => {
            if (this.audio.currentTime % 1 < 0.1) {
                this.saveMusicState();
            }
        });
        
        // 音量变化时更新UI
        this.audio.addEventListener('volumechange', () => {
            if (this.volumeSlider) {
                this.volumeSlider.value = this.audio.volume;
            }
        });
        
        // 播放/暂停状态变化时更新UI
        this.audio.addEventListener('play', () => this.updatePlayIcons(true));
        this.audio.addEventListener('pause', () => this.updatePlayIcons(false));
    }
    
    // 设置控制组件引用
    setControls(playPauseBtn, playIcon, pauseIcon, volumeSlider) {
        this.playPauseBtn = playPauseBtn;
        this.playIcon = playIcon;
        this.pauseIcon = pauseIcon;
        this.volumeSlider = volumeSlider;
        
        // 更新UI状态
        this.updatePlayIcons(!this.audio.paused);
        
        // 设置初始音量
        if (this.volumeSlider) {
            this.volumeSlider.value = this.audio.volume;
        }
        
        // 添加控制组件事件监听器
        this.setupControlListeners();
    }
    
    // 设置事件监听器
    setupEventListeners() {
        // 自动播放功能 - 尝试在用户交互后播放
        function tryAutoPlay() {
            const savedState = localStorage.getItem('backgroundMusicState');
            if (!savedState) {
                this.audio.play().catch(error => {
                    console.log('自动播放失败，等待用户交互:', error);
                });
            }
            
            // 移除事件监听器，避免重复尝试
            document.removeEventListener('click', tryAutoPlay);
            document.removeEventListener('touchstart', tryAutoPlay);
            document.removeEventListener('keydown', tryAutoPlay);
        }
        
        // 绑定this上下文
        tryAutoPlay = tryAutoPlay.bind(this);
        
        // 为用户交互事件添加监听器，尝试自动播放
        document.addEventListener('click', tryAutoPlay);
        document.addEventListener('touchstart', tryAutoPlay);
        document.addEventListener('keydown', tryAutoPlay);
    }
    
    // 设置控制组件事件监听器
    setupControlListeners() {
        // 播放/暂停按钮事件
        if (this.playPauseBtn) {
            this.playPauseBtn.addEventListener('click', () => {
                if (this.audio.paused) {
                    this.audio.play().catch(error => {
                        console.error('播放失败:', error);
                    });
                } else {
                    this.audio.pause();
                }
            });
        }
        
        // 音量调节事件
        if (this.volumeSlider) {
            this.volumeSlider.addEventListener('input', (e) => {
                this.audio.volume = parseFloat(e.target.value);
                this.saveMusicState();
            });
        }
    }
    
    // 从localStorage加载音乐状态
    loadMusicState() {
        const savedState = localStorage.getItem('backgroundMusicState');
        if (savedState) {
            try {
                const state = JSON.parse(savedState);
                // 恢复音量
                this.audio.volume = state.volume;
                // 恢复播放时间
                if (state.currentTime) {
                    this.audio.currentTime = state.currentTime;
                }
                // 恢复播放状态
                if (state.isPlaying) {
                    this.audio.play().catch(error => {
                        console.log('恢复播放失败:', error);
                    });
                }
            } catch (error) {
                console.error('加载音乐状态失败:', error);
            }
        } else {
            // 设置默认音量
            this.audio.volume = 0.5;
        }
    }
    
    // 保存音乐状态到localStorage
    saveMusicState() {
        const state = {
            isPlaying: !this.audio.paused,
            currentTime: this.audio.currentTime,
            volume: this.audio.volume
        };
        localStorage.setItem('backgroundMusicState', JSON.stringify(state));
    }
    
    // 更新播放/暂停图标
    updatePlayIcons(isPlaying) {
        if (this.playIcon && this.pauseIcon) {
            if (isPlaying) {
                this.playIcon.classList.add('hidden');
                this.pauseIcon.classList.remove('hidden');
            } else {
                this.playIcon.classList.remove('hidden');
                this.pauseIcon.classList.add('hidden');
            }
        }
    }
    
    // 获取音频实例
    getAudio() {
        return this.audio;
    }
}

// 创建全局背景音乐管理器实例
const bgMusicManager = new BackgroundMusicManager();

// 背景音乐控制功能 - 初始化页面控制组件
function initializeBackgroundMusic() {
    // 获取控制组件
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const volumeSlider = document.getElementById('volumeSlider');
    
    // 设置控制组件到全局管理器
    bgMusicManager.setControls(playPauseBtn, playIcon, pauseIcon, volumeSlider);
}

// 初始化函数
function init() {
    // 计算年龄
    calculateAge();
    // 实时更新时间
    updateTime();
    // 优化图片加载
    optimizeImageLoading();
    // 添加页面过渡效果
    addPageTransitions();
    // 添加滚动效果
    addScrollEffects();
    // 添加卡片悬停效果
    addCardHoverEffects();
    // 初始化访问统计
    initializeVisitorTracking();
    // 添加渐显动画
    addFadeInAnimations();
    // 初始化背景音乐
    initializeBackgroundMusic();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 添加页面进入动画
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('fade-in');
});

// 添加CSS动画类
const style = document.createElement('style');
style.textContent = `
    .fade-out {
        animation: fadeOut 0.3s ease-in-out forwards;
    }
    
    .fade-in {
        animation: fadeIn 0.5s ease-in-out forwards;
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(10px);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    img.loaded {
        opacity: 1;
        transform: scale(1);
    }
    
    img {
        opacity: 0;
        transform: scale(0.95);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
`;
document.head.appendChild(style);