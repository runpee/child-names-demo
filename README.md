<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>儿童识字小报 - AI 生成器</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&family=Noto+Sans+SC:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="app">
    <!-- 顶部标题 -->
    <header class="header">
      <h1>📚 儿童识字小报</h1>
      <p class="subtitle">选主题 • 输标题 • AI 来帮忙</p>
    </header>

    <!-- 步骤导航 -->
    <nav class="step-nav">
      <div class="step active" data-step="1">
        <span class="step-num">1</span>
        <span class="step-text">选主题</span>
      </div>
      <div class="step-line"></div>
      <div class="step" data-step="2">
        <span class="step-num">2</span>
        <span class="step-text">输标题</span>
      </div>
      <div class="step-line"></div>
      <div class="step" data-step="3">
        <span class="step-num">3</span>
        <span class="step-text">生成</span>
      </div>
    </nav>

    <!-- 主内容区 -->
    <main class="main">
      <!-- 步骤1: 选择主题 -->
      <section id="step1" class="step-content active">
        <h2>你想做什么主题的小报呀？</h2>
        <div class="theme-grid" id="themeGrid">
          <!-- 主题卡片由 JS 渲染 -->
        </div>
        <button class="btn btn-outline" id="customThemeBtn">✨ 自定义主题</button>
        <div class="btn-group" style="margin-top: 20px;">
          <button class="btn btn-primary" id="goToStep2">下一步 →</button>
        </div>
      </section>

      <!-- 步骤2: 输入标题 -->
      <section id="step2" class="step-content">
        <h2>给小报起个标题吧！</h2>
        <div class="title-input-box">
          <span class="title-prefix">《</span>
          <input type="text" id="titleInput" placeholder="例如：走进超市" maxlength="20">
          <span class="title-suffix">》</span>
        </div>
        <p class="hint">输入你喜欢的标题，点击下一步开始生成~</p>
        <div class="btn-group">
          <button class="btn btn-secondary" id="backToStep1">上一步</button>
          <button class="btn btn-primary" id="goToStep3">开始生成 ✨</button>
        </div>
      </section>

      <!-- 步骤3: 生成中/结果 -->
      <section id="step3" class="step-content">
        <h2>AI 正在创作中...</h2>
        <div class="loading-box" id="loadingBox">
          <div class="loading-spinner">
            <div class="spinner"></div>
            <div class="spinner-text">🎨 画画中...</div>
          </div>
          <p class="loading-tip">小画家正在努力创作~</p>
        </div>

        <!-- 生成结果 -->
        <div class="result-box" id="resultBox" style="display: none;">
          <h3>🎉 完成啦！</h3>
          <div class="result-image">
            <img id="resultImg" src="" alt="生成的小报">
          </div>
          <div class="result-actions">
            <button class="btn btn-primary" id="saveBtn">💾 保存图片</button>
            <button class="btn btn-secondary" id="shareBtn">📤 分享</button>
            <button class="btn btn-outline" id="regenBtn">🔄 再生成一张</button>
          </div>
        </div>

        <!-- 生成失败 -->
        <div class="error-box" id="errorBox" style="display: none;">
          <p class="error-emoji">😢</p>
          <p>生成失败了...</p>
          <p class="error-msg" id="errorMsg"></p>
          <button class="btn btn-primary" id="retryBtn">再试一次</button>
        </div>

        <div class="btn-group" id="backBtns" style="display: none;">
          <button class="btn btn-secondary" id="backToStep2">修改标题</button>
        </div>
      </section>
    </main>

    <!-- 设置面板 -->
    <button class="settings-toggle" id="settingsToggle">⚙️</button>
    <div class="settings-panel" id="settingsPanel">
      <h3>🔑 API 设置</h3>
      <div class="form-group">
        <label for="apiKey">API Key:</label>
        <input type="password" id="apiKey" placeholder="输入你的 Nano Banana Pro API Key">
      </div>
      <p class="hint">API Key 需在 <a href="https://kie.ai/api-key" target="_blank">kie.ai</a> 获取</p>
      <button class="btn btn-small" id="saveApiKey">保存</button>
      <button class="btn btn-close" id="closeSettings">关闭</button>
    </div>
  </div>

  <script src="js/themes.js"></script>
  <script src="js/api.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
