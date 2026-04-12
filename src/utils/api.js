// AI API 服务

// DeepSeek API 配置
const DEEPSEEK_API_KEY = 'sk-61ebd1a820814319aa8593e4bbf8dea4' // 真实的 DeepSeek API 密钥
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'

// 系统提示词
const SYSTEM_PROMPT = `你是一个专业的诗词学习助手，专门帮助学生学习古诗词。你的职责是：
1. 解答诗词相关问题（作者、背景、释义等）
2. 提供背诵技巧和学习建议
3. 鼓励学生，让学习更有趣
4. 用简单易懂的语言，适合小学生理解
5. 回答要简洁明了，不要太长`

// 真实的 AI API 调用
export async function callAIAPI(message, conversationHistory = []) {
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory,
      { role: 'user', content: message }
    ]

    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error?.message || 'API 请求失败')
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    console.error('AI API error:', error)
    throw error
  }
}

// 备用方案：当 API 密钥未配置时使用模拟回复
export async function callAIAPIFallback(message) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let response = ''
      
      // 简单的关键词匹配
      if (message.includes('诗词') || message.includes('古诗')) {
        response = '诗词是中国传统文化的瑰宝，通过背诵诗词可以提高文学素养和语言表达能力。你可以在首页选择年级开始背诵练习。'
      } else if (message.includes('学习') || message.includes('建议')) {
        response = '建议你每天坚持背诵 1-2 首诗词，循序渐进。可以先理解诗词的含义，再进行背诵，这样效果会更好。'
      } else if (message.includes('你好') || message.includes('hi')) {
        response = '你好！很高兴为你服务。有什么关于诗词学习的问题，都可以问我。'
      } else if (message.includes('帮助') || message.includes('功能')) {
        response = '我可以帮你解答诗词相关的问题，提供学习建议，以及使用本应用的指导。你可以随时向我提问。'
      } else {
        response = '谢谢你的问题。关于诗词学习，我建议你可以从基础开始，逐步积累。如果你有具体的问题，随时告诉我。'
      }
      
      resolve(response)
    }, 1000)
  })
}

// 配置 API 参数
export const API_CONFIG = {
  timeout: 30000, // 30 秒超时
  retryCount: 3, // 重试次数
  useRealAI: true // 是否使用真实 AI（设为 false 则使用模拟回复）
}
