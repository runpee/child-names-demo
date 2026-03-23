/**
 * 儿童识字小报生成器 - 主逻辑
 */

// ========== 状态管理 ==========
let currentStep = 1;
let selectedTheme = null;
let currentTitle = '';

// ========== DOM 元素 ==========
const elements = {
  // 步骤导航
  step1: document.getElementById('step1'),
  step2: document.getElementById('step2'),
  step3: document.getElementById('step3'),
  themeGrid: document.getElementById('themeGrid'),
  titleInput: document.getElementById('titleInput'),

  // 按钮
  goToStep2: document.getElementById('goToStep2'),

  // 加载和结果
  loadingBox: document.getElementById('loadingBox'),
  resultBox: document.getElementById('resultBox'),
  errorBox: document.getElementById('errorBox'),
  resultImg: document.getElementById('resultImg'),
  errorMsg: document.getElementById('errorMsg'),

  // 按钮
  backToStep1: document.getElementById('backToStep1'),
  goToStep3: document.getElementById('goToStep3'),
  backToStep2: document.getElementById('backToStep2'),
  backBtns: document.getElementById('backBtns'),
  saveBtn: document.getElementById('saveBtn'),
  shareBtn: document.getElementById('shareBtn'),
  regenBtn: document.getElementById('regenBtn'),
  retryBtn: document.getElementById('retryBtn'),
  customThemeBtn: document.getElementById('customThemeBtn'),

  // 设置
  settingsToggle: document.getElementById('settingsToggle'),
  settingsPanel: document.getElementById('settingsPanel'),
  apiKey: document.getElementById('apiKey'),
  saveApiKey: document.getElementById('saveApiKey'),
  closeSettings: document.getElementById('closeSettings')
};

// ========== 初始化 ==========
function init() {
  renderThemes();
  bindEvents();
  loadApiKey();
}

// ========== 渲染主题卡片 ==========
function renderThemes() {
  const themes = getAllThemes();
  elements.themeGrid.innerHTML = themes.map(theme => `
    <div class="theme-card" data-theme="${theme.name}">
      <span class="theme-icon">${theme.icon}</span>
      <span class="theme-name">${theme.name}</span>
    </div>
  `).join('');
}

// ========== 绑定事件 ==========
function bindEvents() {
  // 主题选择
  elements.themeGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.theme-card');
    if (!card) return;

    // 选中状态
    document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedTheme = card.dataset.theme;

    // 自动填入默认标题
    const themeData = getThemeWords(selectedTheme);
    if (themeData) {
      elements.titleInput.value = themeData.defaultTitle;
    }
  });

  // 自定义主题
  elements.customThemeBtn.addEventListener('click', () => {
    const customName = prompt('请输入自定义主题名称（如：动物园、图书馆等）');
    if (customName && customName.trim()) {
      selectedTheme = customName.trim();
      elements.titleInput.value = `走进${selectedTheme}`;

      // 添加视觉反馈
      document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('selected'));
    }
  });

  // 步骤切换
  elements.backToStep1.addEventListener('click', () => goToStep(1));
  elements.goToStep2.addEventListener('click', () => {
    if (!selectedTheme) {
      alert('请先选择一个主题！');
      return;
    }
    goToStep(2);
  });
  elements.goToStep3.addEventListener('click', startGeneration);
  elements.backToStep2.addEventListener('click', () => goToStep(2));

  // 结果操作
  elements.saveBtn.addEventListener('click', saveImage);
  elements.shareBtn.addEventListener('click', shareImage);
  elements.regenBtn.addEventListener('click', startGeneration);
  elements.retryBtn.addEventListener('click', startGeneration);

  // 设置面板
  elements.settingsToggle.addEventListener('click', () => {
    elements.settingsPanel.classList.toggle('show');
  });

  elements.saveApiKey.addEventListener('click', () => {
    const key = elements.apiKey.value.trim();
    if (key) {
      setApiKey(key);
      elements.settingsPanel.classList.remove('show');
      alert('✅ API Key 已保存！');
    }
  });

  elements.closeSettings.addEventListener('click', () => {
    elements.settingsPanel.classList.remove('show');
  });
}

// ========== 步骤导航 ==========
function goToStep(step) {
  currentStep = step;

  // 更新内容显示
  document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
  document.getElementById(`step${step}`).classList.add('active');

  // 更新导航状态
  document.querySelectorAll('.step').forEach((el, i) => {
    el.classList.toggle('active', i + 1 <= step);
  });

  // 隐藏结果相关元素
  elements.loadingBox.style.display = 'none';
  elements.resultBox.style.display = 'none';
  elements.errorBox.style.display = 'none';
  elements.backBtns.style.display = 'none';
}

// ========== 生成提示词 ==========
function generatePrompt(theme, title) {
  const themeWords = getThemeWords(theme);

  // 如果是自定义主题，使用通用词汇
  let words = {
    core: ["rén wù 人物", "chǎn wù 产物", "huó dòng 活动"],
    items: ["wù pǐn 物品", "gōng jù 工具", "yòng pǐn 用品"],
    env: ["huán jìng 环境", "bù jìng 布景", "zhuāng shì 装饰"]
  };

  if (themeWords) {
    words = themeWords.words;
  }

  const coreWords = words.core.join(', ');
  const itemsWords = words.items.join(', ');
  const envWords = words.env.join(', ');

  return `请生成一张儿童识字小报《${title}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreWords}

**2. 常见物品/工具：**
${itemsWords}

**3. 环境与装饰：**
${envWords}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
}

// ========== 开始生成 ==========
async function startGeneration() {
  // 验证
  if (!selectedTheme) {
    alert('请先选择一个主题！');
    return;
  }

  currentTitle = elements.titleInput.value.trim() || `走进${selectedTheme}`;

  if (!hasApiKey()) {
    alert('请先设置 API Key！\n点击右下角 ⚙️ 按钮进行设置。');
    elements.settingsPanel.classList.add('show');
    return;
  }

  // 切换到步骤3
  goToStep(3);
  elements.loadingBox.style.display = 'block';

  // 生成提示词
  const prompt = generatePrompt(selectedTheme, currentTitle);
  console.log('生成的提示词：', prompt);

  // 调用 API
  const result = await generateImage(prompt, () => {
    // 进度回调，可添加动画效果
  });

  // 处理结果
  elements.loadingBox.style.display = 'none';

  if (result.error) {
    elements.errorMsg.textContent = result.error;
    elements.errorBox.style.display = 'block';
    elements.backBtns.style.display = 'flex';
  } else {
    elements.resultImg.src = result.imageUrl;
    elements.resultBox.style.display = 'block';
    elements.backBtns.style.display = 'flex';
  }
}

// ========== 保存图片 ==========
function saveImage() {
  const url = elements.resultImg.src;
  if (!url) return;

  // 创建下载链接
  const a = document.createElement('a');
  a.href = url;
  a.download = `识字小报_${currentTitle}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// ========== 分享图片 ==========
function shareImage() {
  const url = elements.resultImg.src;
  if (!url) return;

  // 尝试使用 Web Share API
  if (navigator.share) {
    fetch(url)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], `识字小报_${currentTitle}.png`, { type: 'image/png' });
        navigator.share({
          title: `儿童识字小报 - ${currentTitle}`,
          text: '快来看看我的识字小报！',
          files: [file]
        }).catch(() => {
          // 用户取消或不支持
          copyLink();
        });
      })
      .catch(() => {
        copyLink();
      });
  } else {
    copyLink();
  }
}

// ========== 复制链接 ==========
function copyLink() {
  const url = elements.resultImg.src;
  navigator.clipboard.writeText(url).then(() => {
    alert('📋 图片链接已复制！\n可以粘贴发送给朋友~');
  }).catch(() => {
    alert('复制失败，请长按图片保存~');
  });
}

// ========== 加载 API Key ==========
function loadApiKey() {
  const key = getApiKey();
  if (key) {
    elements.apiKey.value = key;
  }
}

// ========== 启动 ==========
document.addEventListener('DOMContentLoaded', init);
