# AI 对话功能配置说明

## 功能说明

AI 聊天功能已升级为真实的 AI 对话，使用 DeepSeek API 提供智能回复。

## 配置步骤

### 1. 获取 DeepSeek API 密钥

1. 访问 [DeepSeek 开放平台](https://platform.deepseek.com/)
2. 注册/登录账号
3. 进入"API 密钥"页面
4. 创建新的 API 密钥
5. 复制生成的密钥（格式：`sk-xxxxxxxxxxxxxxxxxxxxxxxx`）

### 2. 配置 API 密钥

打开文件 `src/utils/api.js`，找到第 4 行：

```javascript
const DEEPSEEK_API_KEY = 'sk-61ebd1a820814319aa8593e4bbf8dea4' // 请替换为你的 DeepSeek API 密钥
```

将 `'sk-your-api-key-here'` 替换为你自己的 API 密钥，例如：

```javascript
const DEEPSEEK_API_KEY = 'sk-abc123def456...' // 你的真实 API 密钥
```

### 3. 测试功能

1. 启动项目：`npm run dev`
2. 打开浏览器访问 `http://localhost:5173/`
3. 点击右下角的 🤖 按钮打开 AI 聊天
4. 输入问题测试 AI 回复

## 功能特性

### ✅ 已实现功能

1. **真实 AI 对话**：基于 DeepSeek 大模型的真实回复
2. **上下文理解**：支持多轮对话，AI 会记住之前的对话内容
3. **诗词学习助手**：专门针对诗词学习场景优化
4. **聊天记录保存**：自动保存聊天记录到本地存储
5. **错误降级**：API 失败时自动切换到模拟回复

### 🎯 AI 助手定位

- 专业的诗词学习助手
- 适合小学生理解的语言
- 简洁明了的回答风格
- 鼓励式教学

## 使用建议

### 适合问 AI 的问题

- ✅ "《静夜思》的作者是谁？"
- ✅ "如何快速背诵古诗？"
- ✅ "这首诗是什么意思？"
- ✅ "学习诗词有什么好处？"
- ✅ "推荐一些适合背诵的诗词"

### API 使用注意事项

1. **API 费用**：DeepSeek API 是付费服务（价格很便宜，约 0.002 元/千 tokens）
2. **网络要求**：需要能访问 DeepSeek API 服务器
3. **密钥安全**：不要将 API 密钥上传到公开仓库

## 备用方案

如果不想使用真实 AI，可以切换到模拟回复模式：

在 `src/utils/api.js` 中修改：

```javascript
export const API_CONFIG = {
  timeout: 30000,
  retryCount: 3,
  useRealAI: false // 改为 false 使用模拟回复
}
```

## 常见问题

### Q: API 调用失败怎么办？
A: 系统会自动切换到模拟回复模式，确保功能可用。

### Q: 如何查看 API 使用量？
A: 登录 DeepSeek 开放平台，在控制台可以查看使用量和费用。

### Q: 可以自定义 AI 的回答风格吗？
A: 可以修改 `src/utils/api.js` 中的 `SYSTEM_PROMPT` 变量来调整 AI 的角色设定。

## 技术支持

如有问题，请检查：
1. API 密钥是否正确配置
2. 网络连接是否正常
3. 浏览器控制台是否有错误信息
