# 儿童识字小报 AI 生成器

一个简单有趣的 Web 应用，帮助小朋友生成漂亮的识字手抄报。

## 功能特点

- 🎨 **主题丰富** - 预设多个儿童常用主题（校园生活、四季变化、动物世界等）
- ✏️ **自定义主题** - 支持创建专属主题
- 🤖 **AI 生成** - 调用 AI 接口自动生成精美小报
- 📱 **响应式设计** - 支持电脑和手机使用
- 💾 **图片保存** - 一键保存生成的小报

## 使用方法

1. 选择一个喜欢的主题
2. 输入小报标题
3. 等待 AI 生成小报
4. 保存或分享作品

## 技术栈

- 纯 HTML + CSS + JavaScript
- AI Nano Banana Pro API

## 运行方式

由于浏览器安全限制，建议使用本地服务器运行：

```bash
# Python
python -m http.server 8080

# 或 Node.js
npx serve .
```

然后访问 http://localhost:8080

## 配置 API Key

首次使用需在设置中配置 AI Nano Banana Pro 的 API Key。

## 目录结构

```
├── index.html      # 主页面
├── css/
│   └── style.css  # 样式文件
├── js/
│   ├── app.js     # 主逻辑
│   ├── themes.js  # 主题配置
│   └── api.js    # API 调用
└── ai-docs/       # 接口文档
```
