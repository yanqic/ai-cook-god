import type { ApiResponse, Recipe, Cuisine } from '@/types';

export class ApiService {
  private imageModelApiKey: string;
  private textModelApiUrl: string;
  private textModelApiKey: string;
  private textModel: string;
  private imageModel: string;
  private imageModelApiUrl: string;

  constructor() {
    this.imageModelApiKey = import.meta.env.VITE_IMG_MODEL_API_KEY || '';
    this.textModelApiUrl = import.meta.env.VITE_TEXT_MODEL_API_URL || 'https://openrouter.ai/api/v1/chat/completions';
    this.textModelApiKey = import.meta.env.VITE_TEXT_MODEL_API_KEY || '';

    this.textModel = import.meta.env.VITE_TEXT_MODEL || 'openai/gpt-4o';
    this.imageModel = import.meta.env.VITE_IMG_MODEL || 'cogview-3-flash';
    this.imageModelApiUrl = import.meta.env.VITE_IMG_MODEL_API_URL || 'https://open.bigmodel.cn/api/paas/v4/images/generations';
  }

  async generateRecipe(ingredients: string[], cuisine: Cuisine): Promise<ApiResponse> {
    if (!this.textModelApiKey) {
      throw new Error('文本模型API密钥未配置');
    }

    const systemPrompt = import.meta.env.VITE_RECIPE_SYSTEM_PROMPT || '请严格使用提供的食材，不要添加任何额外的食材。';
    const userPrompt = `请使用这些食材：${ingredients.join(', ')}，制作一道${cuisine.name}风格的菜谱。请以JSON格式返回，包含以下字段：title（菜谱标题）、description（描述）、ingredients（食材数组）、steps（步骤数组）、cookingTime（烹饪时间）、servings（份数）。`;

    try {
      const response = await fetch(this.textModelApiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.textModelApiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AI Cook God',
        },
        body: JSON.stringify({
          model: this.textModel,
          messages: [
            {
              role: 'system',
              content: systemPrompt,
            },
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        throw new Error('API响应中没有内容');
      }

      // 处理响应内容

      // 处理可能包含markdown格式的响应
      let jsonContent = content.trim();

      // 如果响应以```json开头，提取其中的JSON内容
      if (jsonContent.startsWith('```json')) {
        const jsonStart = jsonContent.indexOf('{');
        const jsonEnd = jsonContent.lastIndexOf('}');
        if (jsonStart !== -1 && jsonEnd !== -1) {
          jsonContent = jsonContent.substring(jsonStart, jsonEnd + 1);
        }
      }

      // 解析JSON内容

      // 尝试解析JSON
      const recipe: Recipe = JSON.parse(jsonContent);

      return {
        success: true,
        data: recipe,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '未知错误',
      };
    }
  }

  async generateRecipeImage(recipe: Recipe): Promise<string> {
    if (!this.imageModelApiKey) {
      throw new Error('图片模型API密钥未配置');
    }

    const systemPrompt = import.meta.env.VITE_IMAGE_SYSTEM_PROMPT || '请生成高质量的食物相关图片，确保图片内容与提供的菜谱描述一致。';
    const prompt = `${systemPrompt} ${recipe.title}: ${recipe.description}。请生成一张美味的菜品图片。`;

    try {
      const response = await fetch(this.imageModelApiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.imageModelApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.imageModel,
          prompt: prompt,
        }),
      });

      if (!response.ok) {
        throw new Error(`图片模型API请求失败: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const imageUrl = data.data?.[0]?.url;

      if (!imageUrl) {
        throw new Error('图片模型API响应中没有图片URL');
      }

      return imageUrl;
    } catch (error) {
      throw error;
    }
  }
}

export const apiService = new ApiService();