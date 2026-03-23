/**
 * Nano Banana Pro API 调用模块
 * 参考 ai-docs/ai-nano-bana-pro.md
 */

const API_BASE = 'https://api.kie.ai/api/v1/jobs';

/**
 * 获取本地存储的 API Key
 */
function getApiKey() {
  return localStorage.getItem('nano_banana_api_key') || '';
}

/**
 * 保存 API Key
 */
function setApiKey(key) {
  localStorage.setItem('nano_banana_api_key', key);
}

/**
 * 检查 API Key 是否存在
 */
function hasApiKey() {
  return !!getApiKey();
}

/**
 * 创建生成任务
 * @param {string} prompt - 绘图提示词
 * @returns {Promise<{taskId: string, error?: string}>}
 */
async function createTask(prompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return { taskId: null, error: '请先设置 API Key' };
  }

  try {
    const response = await fetch(`${API_BASE}/createTask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'nano-banana-pro',
        input: {
          prompt: prompt,
          image_input: [],
          aspect_ratio: '2:3',  // 竖版 A4 比例
          resolution: '2K',
          output_format: 'png'
        }
      })
    });

    const data = await response.json();

    if (data.code === 200) {
      return { taskId: data.data.taskId };
    } else {
      return { taskId: null, error: data.msg || '创建任务失败' };
    }
  } catch (e) {
    return { taskId: null, error: '网络错误: ' + e.message };
  }
}

/**
 * 查询任务状态
 * @param {string} taskId - 任务ID
 * @returns {Promise<{state: string, imageUrl?: string, error?: string}>}
 */
async function queryTask(taskId) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return { state: 'fail', error: '请先设置 API Key' };
  }

  try {
    const response = await fetch(`${API_BASE}/recordInfo?taskId=${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    const data = await response.json();

    if (data.code === 200) {
      const state = data.data.state;
      let imageUrl = null;

      if (state === 'success') {
        const resultJson = JSON.parse(data.data.resultJson);
        imageUrl = resultJson.resultUrls?.[0] || null;
      }

      return { state, imageUrl };
    } else {
      return { state: 'fail', error: data.msg || '查询失败' };
    }
  } catch (e) {
    return { state: 'fail', error: '网络错误: ' + e.message };
  }
}

/**
 * 轮询等待任务完成
 * @param {string} taskId - 任务ID
 * @param {Function} onProgress - 进度回调
 * @param {number} maxWaitTime - 最大等待时间(毫秒)
 * @returns {Promise<{imageUrl?: string, error?: string}>}
 */
async function waitForCompletion(taskId, onProgress, maxWaitTime = 60000) {
  const startTime = Date.now();
  const pollInterval = 2000; // 2秒轮询一次

  while (true) {
    // 检查超时
    if (Date.now() - startTime > maxWaitTime) {
      return { error: '生成超时，请重试' };
    }

    const result = await queryTask(taskId);

    if (result.error) {
      return { error: result.error };
    }

    if (result.state === 'success') {
      return { imageUrl: result.imageUrl };
    } else if (result.state === 'fail') {
      return { error: '生成失败' };
    }

    // 等待后继续轮询
    if (onProgress) {
      onProgress();
    }
    await new Promise(resolve => setTimeout(resolve, pollInterval));
  }
}

/**
 * 完整生成流程
 * @param {string} prompt - 绘图提示词
 * @param {Function} onProgress - 进度回调
 * @returns {Promise<{imageUrl?: string, error?: string}>}
 */
async function generateImage(prompt, onProgress) {
  // 1. 创建任务
  const createResult = await createTask(prompt);
  if (createResult.error) {
    return { error: createResult.error };
  }

  // 2. 等待完成
  return await waitForCompletion(createResult.taskId, onProgress);
}
