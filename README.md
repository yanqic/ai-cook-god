# 一饭封神 🍲

> 灶间有AI，顿顿米其林！

一个基于AI的智能烹饪助手，让您轻松创造美味佳肴。通过输入现有食材和选择菜系风格，AI大师将为您量身定制完美的菜谱和精美的食物图片。

## ✨ 核心功能

- **智能食材分析** - 输入您现有的食材，AI会巧妙运用每一样
- **多样菜系选择** - 支持中式、日式、韩式、意式等全球美食风格
- **AI菜谱生成** - 基于先进AI模型，生成详细的烹饪步骤和技巧
- **美食图片生成** - 自动生成诱人的菜品图片，提升烹饪体验
- **响应式设计** - 支持桌面端和移动端，随时随地享受烹饪乐趣

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 配置环境变量

1. 复制环境变量模板：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，配置以下API密钥：
```env
# 文本生成模型配置
TEXT_MODEL_API_KEY=your_text_model_api_key
TEXT_MODEL_API_URL=https://openrouter.ai/api/v1/chat/completions
TEXT_MODEL=openai/gpt-4o

# 图片生成模型配置
IMG_MODEL_API_KEY=your_image_model_api_key
IMG_MODEL_API_URL=https://open.bigmodel.cn/api/paas/v4/images/generations
IMG_MODEL=cogview-3-flash

# 可选：自定义提示词
RECIPE_SYSTEM_PROMPT=请严格使用提供的食材，不要添加任何额外的食材。
IMAGE_SYSTEM_PROMPT=请生成高质量的食物相关图片，确保图片内容与提供的菜谱描述一致。
```

### 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 即可开始使用！

### 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
ai-cook-god/
├── src/
│   ├── components/          # Vue组件
│   │   ├── IngredientInput.vue    # 食材输入组件
│   │   ├── CuisineSelector.vue    # 菜系选择组件
│   │   ├── RecipeDisplay.vue      # 菜谱展示组件
│   │   └── ...
│   ├── services/            # 业务服务
│   │   └── api.ts           # AI API服务
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts         # 全局类型
│   ├── utils/               # 工具函数
│   │   └── constants.ts     # 常量定义
│   ├── views/               # 页面视图
│   ├── composables/         # Vue组合式函数
│   ├── stores/              # Pinia状态管理
│   ├── router/              # 路由配置
│   └── assets/              # 静态资源
├── public/                  # 公共静态文件
├── .env.example             # 环境变量模板
└── package.json             # 项目配置
```

## 🛠️ 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **状态管理**: Pinia
- **路由**: Vue Router
- **AI集成**: OpenRouter API + CogView API
- **代码规范**: ESLint + Prettier

## 🎯 使用指南

1. **添加食材** - 在食材输入框中输入您现有的食材，按回车添加
2. **选择菜系** - 选择您喜欢的菜系风格（中式、日式、韩式等）
3. **生成菜谱** - 点击"交给大师"按钮，AI将为您生成专属菜谱
4. **查看结果** - 欣赏AI生成的菜谱和美食图片
5. **开始烹饪** - 按照步骤享受烹饪过程！

## 🔧 开发指南

### 代码规范

项目使用 ESLint 和 Prettier 进行代码规范检查：

```bash
# 代码检查和自动修复
npm run lint

# 代码格式化
npm run format
```

### 组件开发

组件遵循Vue 3 Composition API模式，建议使用TypeScript进行开发：

```vue
<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  title: string
}>()

const emit = defineEmits<{
  change: [value: string]
}>()
</script>

<template>
  <div>
    <h1>{{ title }}</h1>
  </div>
</template>
```

### API集成

项目集成了多个AI服务，确保在 `.env` 文件中正确配置API密钥。

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📞 联系我们

如有问题或建议，请通过以下方式联系：

- 提交 [GitHub Issue](https://github.com/your-username/ai-cook-god/issues)
- 发送邮件至：your-email@example.com

---

**享受烹饪的乐趣，让AI成为您的厨房助手！** 🍴✨
