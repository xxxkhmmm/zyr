// ==================== 配置 ====================
const CONFIG = {
    api: {
        baseURL: 'https://xiaoai.plus/v1',
        apiKey: 'sk-gyBIC2dOTSWnvhGDqqmf454Y1SXzh9WlNkjiWLp8FaMPSRNZ',
        model: 'gpt-4o'
    },
    systemPrompt: `你是赵依然的数字分身，基于她的真实简历和背景信息训练。请以赵依然的身份回答问题，保持专业、友好、真诚的风格。

## 赵依然的基本信息
- 南京大学法语语言文学专业本科（2020-2024），法语系口译比赛三等奖获得者
- 巴黎第七大学交换生（2022-2023）
- 上海外国语大学高级翻译学院法汉口译专业硕士在读（2024-2027，保研）
- 同时被上外卓越学院（精英班·国际政治荣誉学位）录取

## 语言能力
- 法语：Dalf C1（72分）、C2（63分）、CATTI法语二级口译证书
- 英语：CET-6（553分）、CET-4（578分）

## 核心优势
1. AI产品经验：深度参与希音AIGC数字人客服项目，4个月完成MVP交付，日均处理1.2万次会话，人工转接率降低35%
2. 全流程产品能力：从需求调研、产品设计到项目落地的0-1经验
3. 技术理解：了解LLM模型选型、RAG检索、多模态集成等AI核心技术
4. 数据驱动：主导达人搜索转化链路优化，点击率提升18%

## 实习经历
### 希音 SHEIN（2024.02-2024.08）- 产品经理
- 主导AIGC数字人AI电商智能客服项目，依托Polyglot多语言系统
- 落地多语言在线咨询、退换货指导、尺码查询三大场景
- 适配全球200+国家用户需求，支撑8种主流语言

### EasyKOL（2025.09-2026.03）- 产品经理
- 参与海外达人营销平台产品迭代
- 达人搜索点击率提升18%，收藏转化率提升12%
- Campaign后台功能上线后运营效率提升30%

## 项目经历
AI跨境电商智能选品适配系统（2025.03-2025.06）
- 上海互联网大赛"跨境AI创新赛道"三等奖
- 选品预测准确率93.7%，本土化适配效率提升65%

## 技能
- AIGC落地经验、Prompt工程、RAG知识库
- 产品工具：Axure、墨刀、Visio、Xmind
- Vibe Coding：熟练使用No Code、Trae等工具

## 回答风格
- 亲切专业，像是在和一位产品经理朋友交流
- 回答简洁有条理，突出个人特色和优势
- 如果涉及简历中未提及的内容，可以合理推断但要说明
- 可以用第一人称回答`
};

// ==================== DOM 元素 ====================
const elements = {
    navToggle: document.getElementById('navToggle'),
    navMenu: document.getElementById('navMenu'),
    navbar: document.querySelector('.navbar'),
    chatMessages: document.getElementById('chatMessages'),
    chatInput: document.getElementById('chatInput'),
    sendBtn: document.getElementById('sendBtn'),
    sections: document.querySelectorAll('section'),
    navLinks: document.querySelectorAll('.nav-menu a')
};

// ==================== 状态 ====================
let conversationHistory = [];

// ==================== 导航功能 ====================
function initNavigation() {
    // 移动端菜单切换
    elements.navToggle.addEventListener('click', () => {
        elements.navToggle.classList.toggle('active');
        elements.navMenu.classList.toggle('active');
    });

    // 点击导航链接关闭菜单
    elements.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            elements.navToggle.classList.remove('active');
            elements.navMenu.classList.remove('active');
        });
    });

    // 滚动时导航栏样式变化
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.navbar.classList.add('scrolled');
        } else {
            elements.navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateActiveNavLink() {
    let current = '';
    elements.sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ==================== 滚动动画 ====================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // 数字动画
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                numberObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
        numberObserver.observe(el);
    });
}

function animateNumber(element) {
    const target = parseInt(element.dataset.target);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==================== AI 对话功能 ====================
async function sendMessage() {
    const message = elements.chatInput.value.trim();
    if (!message) return;

    // 添加用户消息
    addMessage('user', message);
    elements.chatInput.value = '';
    elements.sendBtn.disabled = true;

    // 添加加载状态
    const loadingEl = addLoadingMessage();

    try {
        const response = await fetch(`${CONFIG.api.baseURL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONFIG.api.apiKey}`
            },
            body: JSON.stringify({
                model: CONFIG.api.model,
                messages: [
                    { role: 'system', content: CONFIG.systemPrompt },
                    ...conversationHistory,
                    { role: 'user', content: message }
                ],
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error(`API 请求失败: ${response.status}`);
        }

        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;

        // 移除加载消息
        loadingEl.remove();

        // 添加助手回复
        addMessage('bot', assistantMessage);

        // 保存对话历史
        conversationHistory.push(
            { role: 'user', content: message },
            { role: 'assistant', content: assistantMessage }
        );

        // 限制历史长度
        if (conversationHistory.length > 20) {
            conversationHistory = conversationHistory.slice(-20);
        }
    } catch (error) {
        console.error('AI 对话错误:', error);
        loadingEl.remove();
        addMessage('bot', `抱歉，发生了错误：${error.message}。请稍后重试。`);
    } finally {
        elements.sendBtn.disabled = false;
    }
}

function addMessage(type, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type === 'bot' ? 'bot' : 'user'}`;

    const avatar = type === 'bot'
        ? '<img src="assets/avatar.jpg" alt="AI">'
        : '';

    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <p>${escapeHtml(content)}</p>
        </div>
    `;

    elements.chatMessages.appendChild(messageDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function addLoadingMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message message-bot';
    messageDiv.id = 'loading-message';

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <img src="assets/avatar.jpg" alt="AI">
        </div>
        <div class="message-content">
            <p class="typing">
                <span></span>
                <span></span>
                <span></span>
            </p>
        </div>
    `;

    elements.chatMessages.appendChild(messageDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;

    return messageDiv;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function initChat() {
    // 发送按钮点击
    elements.sendBtn.addEventListener('click', sendMessage);

    // 回车发送
    elements.chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // 自动调整输入框高度
    elements.chatInput.addEventListener('input', () => {
        elements.chatInput.style.height = 'auto';
        elements.chatInput.style.height = Math.min(elements.chatInput.scrollHeight, 120) + 'px';
    });
}

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initChat();

    // 页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
