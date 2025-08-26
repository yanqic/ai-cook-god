<template>
   <div class="space-y-6">
     <!-- 生成中状态 -->
     <div v-if="isGenerating" class="text-center py-12">
       <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mb-6">
         <div class="animate-spin text-2xl">🍳</div>
       </div>
       <div class="bg-gray-200 rounded-full h-3 mb-4 max-w-md mx-auto overflow-hidden">
         <div class="bg-gradient-to-r from-orange-400 to-red-500 h-3 rounded-full animate-pulse" style="width: 60%"></div>
       </div>
       <p class="text-lg font-semibold text-gray-700">正在生成美味菜谱...</p>
       <p class="text-sm text-gray-500 mt-2">AI大师正在为您精心设计</p>
     </div>

     <!-- 菜谱内容 -->
     <div v-else-if="recipe" class="animate-fade-in">
       <!-- 菜谱标题区域 -->
       <div class="text-center mb-8">
         <div class="inline-flex items-center gap-3 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl px-6 py-3 mb-4">
           <span class="text-3xl">🍽️</span>
           <h2 class="text-2xl font-bold text-gray-800">{{ recipe.title }}</h2>
         </div>
         <p class="text-gray-600 text-lg mb-4 max-w-2xl mx-auto">{{ recipe.description }}</p>

         <!-- 基本信息 -->
         <div class="flex justify-center gap-4 flex-wrap">
           <div class="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
             <span class="text-lg">⏰</span>
             {{ recipe.cookingTime }}
           </div>
           <div class="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
             <span class="text-lg">👥</span>
             {{ recipe.servings }}人份
           </div>
         </div>
       </div>

       <!-- 食材清单 -->
       <div class="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-black mb-6">
         <div class="flex items-center gap-2 mb-4">
           <span class="text-2xl">📋</span>
           <h3 class="text-xl font-bold text-gray-800">食材清单</h3>
         </div>
         <div class="flex flex-wrap gap-2">
           <span
             v-for="(ingredient, index) in recipe.ingredients"
             :key="index"
             class="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-3 py-2 rounded-full text-sm font-medium shadow-sm transition-all duration-200 hover:scale-105"
           >
             <span class="text-lg">{{ getIngredientEmoji(ingredient.split(' ')[0]) }}</span>
             <span>{{ ingredient.split(' ')[0] }}</span>
             <span class="text-xs text-orange-600">
               {{ ingredient.split(' ').slice(1).join(' ') || '适量' }}
             </span>
           </span>
         </div>
       </div>

       <!-- 制作步骤和图片预览 - 左右布局 -->
       <div class="flex gap-6 flex-col lg:flex-row">
         <!-- 制作步骤 -->
         <div class="flex-1">
           <div class="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-black mb-6">
             <div class="flex items-center gap-2 mb-4">
               <span class="text-2xl">👨‍🍳</span>
               <h3 class="text-xl font-bold text-gray-800">制作步骤</h3>
             </div>
             <div class="space-y-4">
               <div
                 v-for="(step, index) in recipe.steps"
                 :key="index"
                 class="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200"
               >
                 <div class="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                   {{ index + 1 }}
                 </div>
                 <div class="flex-1">
                   <p class="text-gray-800 leading-relaxed">{{ step }}</p>
                 </div>
               </div>
             </div>
           </div>
         </div>

         <!-- 图片预览 -->
         <div class="flex-1">
           <div class="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-black">
             <div class="flex items-center justify-center gap-2 mb-4">
               <span class="text-2xl">📸</span>
               <h3 class="text-xl font-bold text-gray-800">菜谱图片</h3>
             </div>
             <!-- 操作按钮 -->
             <div class="flex justify-center gap-4 flex-wrap mb-6">
               <button
                 class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                 :disabled="isGeneratingImage"
                 @click="generateImage"
               >
                 <span class="text-lg">{{ isGeneratingImage ? '⏳' : '📸' }}</span>
                 {{ isGeneratingImage ? '生成中...' : '生成菜谱图片' }}
               </button>
               <button
                 class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center gap-2"
                 @click="shareRecipe"
               >
                 <span class="text-lg">📤</span>
                 分享菜谱
               </button>
             </div>
             <div v-if="recipe.image" class="relative">
               <img
                 :src="recipe.image"
                 alt="菜谱图片"
                 class="rounded-2xl shadow-lg max-w-full h-auto"
               />
             </div>
             <div v-else class="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
               <span class="text-6xl mb-4">🍽️</span>
               <p class="text-gray-500 text-lg font-medium">暂无菜谱图片</p>
               <p class="text-gray-400 text-sm mt-1">点击上方"生成菜谱图片"按钮创建美图</p>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 </template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Recipe } from '@/types';
import { apiService } from '@/services/api';

interface Props {
  recipe: Recipe | null;
  isGenerating: boolean;
}

const props = defineProps<Props>();

// 图片生成loading状态
const isGeneratingImage = ref(false);

// 事件定义
const emit = defineEmits<{
  updateRecipe: [recipe: Recipe];
}>();

// 获取食材对应的emoji图标
const getIngredientEmoji = (name: string): string => {
  const emojiMap: Record<string, string> = {
    '鸡肉': '🐔',
    '牛肉': '🥩',
    '猪肉': '🥓',
    '鱼': '🐟',
    '虾': '🦐',
    '鸡蛋': '🥚',
    '大米': '🌾',
    '面条': '🍜',
    '土豆': '🥔',
    '胡萝卜': '🥕',
    '洋葱': '🧅',
    '青椒': '🫑',
    '西红柿': '🍅',
    '大蒜': '🧄',
    '姜': '🫚',
    '油': '🫒',
    '盐': '🧂',
    '糖': '🧁',
    '醋': '🍶',
    '酱油': '🍶',
    '辣椒': '🌶️',
    '香菜': '🌿',
    '葱': '🧅',
    '豆腐': '🧄',
    '茄子': '🍆',
    '黄瓜': '🥒',
    '白菜': '🥬',
    '菠菜': '🥬',
    '蘑菇': '🍄',
    '玉米': '🌽',
    '南瓜': '🎃',
    '苹果': '🍎',
    '香蕉': '🍌',
    '橙子': '🍊',
    '牛奶': '🥛',
    '奶酪': '🧀',
    '面包': '🍞',
    '面粉': '🌾',
    '蜂蜜': '🍯',
    '坚果': '🥜',
  };
  return emojiMap[name] || '🥘';
};

const generateImage = async () => {
  if (!props.recipe) return;

  isGeneratingImage.value = true;
  try {
    const imageUrl = await apiService.generateRecipeImage(props.recipe);

    // 更新recipe的image字段
    const updatedRecipe = { ...props.recipe, image: imageUrl };
    emit('updateRecipe', updatedRecipe);
  } catch {
    alert('生成图片失败，请稍后重试！');
  } finally {
    isGeneratingImage.value = false;
  }
};

const shareRecipe = () => {
  const recipe = props.recipe;
  if (navigator.share) {
    navigator.share({
      title: recipe?.title || '美味菜谱',
      text: recipe?.description || '快来看看这个美味菜谱吧！',
      url: window.location.href,
    });
  } else {
    // 复制到剪贴板
    const text = `${recipe?.title}\n${recipe?.description}\n\n食材：${recipe?.ingredients.join(', ')}\n\n步骤：\n${recipe?.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('菜谱已复制到剪贴板！');
    });
  }
};
</script>

<style scoped>
/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

/* 步骤卡片悬停效果 */
.step-card {
  transition: all 0.2s ease;
}

.step-card:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* 食材卡片悬停效果 */
.ingredient-card {
  transition: all 0.2s ease;
}

.ingredient-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* 按钮悬停效果 */
.action-button {
  transition: all 0.2s ease;
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

/* 进度条动画 */
.progress-bar {
  background: linear-gradient(90deg, #f97316, #dc2626);
  background-size: 200% 100%;
  animation: progress 2s ease-in-out infinite;
}

@keyframes progress {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* 数字步骤样式 */
.step-number {
  background: linear-gradient(135deg, #f97316 0%, #dc2626 100%);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .step-card {
    padding: 0.75rem;
  }

  .ingredient-card {
    padding: 0.75rem;
  }

  .action-button {
    width: 100%;
    margin-bottom: 0.5rem;
  }
}
</style>