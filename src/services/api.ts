import type { ApiResponse, Recipe, Cuisine } from '@/types';

export class ApiService {
  private baseUrl: string;
  private apiKey: string;
  private glmModel: string;
  private cogviewModel: string;
  private chatEndpoint: string;
  private imagesEndpoint: string;

  constructor(baseUrl = '', apiKey = '') {
    this.baseUrl = baseUrl || import.meta.env.VITE_ZHIPU_API_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4';
    this.apiKey = apiKey || import.meta.env.VITE_ZHIPU_API_KEY || '';
    this.glmModel = import.meta.env.VITE_GLM_MODEL || 'glm-4.5-flash';
    this.cogviewModel = import.meta.env.VITE_COGVIEW_MODEL || 'cogview-3-flash';
    this.chatEndpoint = import.meta.env.VITE_ZHIPU_CHAT_ENDPOINT || '/chat/completions';
    this.imagesEndpoint = import.meta.env.VITE_ZHIPU_IMAGES_ENDPOINT || '/images/generations';
  }

  async generateRecipe(ingredients: string[], cuisine: Cuisine): Promise<ApiResponse> {
    if (!this.apiKey) {
      throw new Error('智普API密钥未配置');
    }

    const systemPrompt = import.meta.env.VITE_RECIPE_SYSTEM_PROMPT || '请严格使用提供的食材，不要添加任何额外的食材。';
    const userPrompt = `请使用这些食材：${ingredients.join(', ')}，制作一道${cuisine.name}风格的菜谱。请以JSON格式返回，包含以下字段：title（菜谱标题）、description（描述）、ingredients（食材数组）、steps（步骤数组）、cookingTime（烹饪时间）、servings（份数）。`;

    try {
      const response = await fetch(`${this.baseUrl}${this.chatEndpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.glmModel,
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
    if (!this.apiKey) {
      throw new Error('智普API密钥未配置');
    }

    const systemPrompt = import.meta.env.VITE_IMAGE_SYSTEM_PROMPT || '请生成高质量的食物相关图片，确保图片内容与提供的菜谱描述一致。';
    const prompt = `${systemPrompt} ${recipe.title}: ${recipe.description}。请生成一张美味的菜品图片。`;

    try {
      const response = await fetch(`${this.baseUrl}${this.imagesEndpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.cogviewModel,
          prompt: prompt,
        }),
      });

      if (!response.ok) {
        throw new Error(`图片生成API请求失败: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const imageUrl = data.data?.[0]?.url;

      if (!imageUrl) {
        throw new Error('图片生成API响应中没有图片URL');
      }

      return imageUrl;
    } catch (error) {
      throw error;
    }
  }
}

export const apiService = new ApiService();