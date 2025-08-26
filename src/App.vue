<script setup lang="ts">
import { ref } from 'vue';
import IngredientInput from '@/components/IngredientInput.vue';
import CuisineSelector from '@/components/CuisineSelector.vue';
import RecipeDisplay from '@/components/RecipeDisplay.vue';
import type { Recipe, Cuisine, Ingredient } from '@/types';
import { apiService } from '@/services/api';

// 响应式数据
const selectedIngredients = ref<Ingredient[]>([]);
const selectedCuisine = ref<Cuisine | null>(null);
const currentRecipe = ref<Recipe | null>(null);
const isGenerating = ref(false);

// 处理食材选择
const handleIngredientsChange = (ingredients: Ingredient[]) => {
  selectedIngredients.value = ingredients;
};

// 处理菜系选择
const handleCuisineChange = (cuisine: Cuisine) => {
  selectedCuisine.value = cuisine;
};

// 处理菜谱生成
const handleGenerateRecipe = async () => {
  if (!selectedIngredients.value.length || !selectedCuisine.value) {
    alert('请先选择食材和菜系！');
    return;
  }

  isGenerating.value = true;

  // 滚动到菜谱结果区域
  setTimeout(() => {
    const recipeSection = document.querySelector('.recipe-result-section');
    if (recipeSection) {
      recipeSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, 100);

  try {
    // 调用API生成菜谱
    const result = await apiService.generateRecipe(
      selectedIngredients.value.map(i => i.name),
      selectedCuisine.value
    );

    if (result.success && result.data) {
      currentRecipe.value = result.data;
    } else {
      alert('生成菜谱失败，请稍后重试！');
    }
  } catch (e){
    console.error('错误属性:', e && typeof e === 'object' ? Object.getOwnPropertyNames(e) : 'N/A');

    // 安全地获取错误消息
    let errorMessage = '未知错误';
    if (e instanceof Error) {
      errorMessage = e.message;
    } else if (typeof e === 'string') {
      errorMessage = e;
    } else if (e && typeof e === 'object' && 'message' in e) {
      errorMessage = String(e.message);
    } else {
      errorMessage = String(e);
    }

    console.error('错误消息:', errorMessage);
    alert(`生成菜谱时出现错误：${errorMessage}`);
  } finally {
    isGenerating.value = false;
  }
};

// 处理菜谱更新（用于图片生成）
const handleUpdateRecipe = (updatedRecipe: Recipe) => {
  currentRecipe.value = updatedRecipe;
};
</script>

<template>
   <div class="min-h-screen bg-[#fcbf24]">
     <div class="max-w-6xl mx-auto px-4 py-8">
       <!-- 标题区域 -->
       <header class="mb-12">
         <div class="w-full text-center flex items-center justify-center gap-3 bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-lg border-2 border-black">
           <div class="text-5xl">🍲</div>
           <div>
             <h1 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
               一饭封神
             </h1>
             <p class="text-gray-600 mt-1">
               灶间有AI，顿顿米其林！
             </p>
           </div>
         </div>
       </header>

       <!-- 步骤指示器 -->
       <div class="flex justify-center mb-12">
         <div class="flex items-center space-x-4 bg-white bg-opacity-60 backdrop-blur-sm rounded-full px-6 py-3 shadow-md">
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
             <span class="text-gray-700 font-medium">输入食材</span>
           </div>
           <div class="w-6 h-0.5 bg-gray-300"></div>
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
             <span class="text-gray-700 font-medium">选择菜系</span>
           </div>
           <div class="w-6 h-0.5 bg-gray-300"></div>
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
             <span class="text-gray-700 font-medium">交给大师</span>
           </div>
         </div>
       </div>

       <!-- 主内容区域 -->
       <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
         <!-- 食材输入 -->
         <div class="bg-white backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-black">
           <div class="flex items-center gap-2 mb-4">
             <div class="text-2xl">🥬</div>
             <h2 class="text-xl font-bold text-gray-800">添加食材</h2>
           </div>
           <p class="text-gray-600 text-sm mb-4">输入你现有的食材，按回车添加</p>
           <IngredientInput
             :selectedIngredients="selectedIngredients"
             @change="handleIngredientsChange"
           />
         </div>

         <!-- 菜系选择 -->
         <div class="bg-white backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-black">
           <div class="flex items-center gap-2 mb-4">
             <div class="text-2xl">🇨🇳</div>
             <h2 class="text-xl font-bold text-gray-800">选择菜系</h2>
           </div>
           <p class="text-gray-600 text-sm mb-4">选择你喜欢的菜系风格</p>
           <CuisineSelector
             :selectedCuisine="selectedCuisine"
             @change="handleCuisineChange"
           />
         </div>

         <!-- 配置和生成 -->
         <div class="bg-white backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-black">
           <div class="flex items-center gap-2 mb-4">
             <div class="text-2xl">👨‍🍳</div>
             <h2 class="text-xl font-bold text-gray-800">交给大师</h2>
           </div>
           <p class="text-gray-600 text-sm mb-6">大师已准备就绪，点击按钮开始创作美味佳肴</p>

           <!-- 当前配置 -->
           <div class="bg-gray-50 rounded-xl p-4 mb-6">
             <h3 class="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
               <span class="text-lg">📋</span>
               当前配置
             </h3>
             <div class="space-y-2 text-sm">
               <div class="flex justify-between">
                 <span class="text-gray-600">食材：</span>
                 <span class="font-medium">{{ selectedIngredients.length ? selectedIngredients.map(i => i.name).join('、') : '未添加食材' }}</span>
               </div>
               <div class="flex justify-between">
                 <span class="text-gray-600">菜系大师：</span>
                 <span class="font-medium">{{ selectedCuisine?.name || '未选择大师' }}</span>
               </div>
             </div>
           </div>

           <!-- 生成按钮 -->
           <button
             class="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
             :disabled="isGenerating || !selectedIngredients.length || !selectedCuisine"
             @click="handleGenerateRecipe"
           >
             <span class="flex items-center justify-center gap-2">
               <span class="text-lg">{{ isGenerating ? '⏳' : '✨' }}</span>
               {{ isGenerating ? '生成中...' : '交给大师' }}
             </span>
           </button>
           <p class="text-xs text-gray-500 text-center mt-2">大师将为您精心设计菜谱流程</p>
         </div>
       </div>

       <!-- 菜谱显示 -->
       <div v-if="currentRecipe || isGenerating" class="recipe-result-section bg-white backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-black">
         <div class="flex items-center gap-2 mb-4">
           <div class="text-2xl">⭐</div>
           <h2 class="text-xl font-bold text-gray-800">{{ isGenerating ? '等待魔法发生...' : '菜谱结果' }}</h2>
         </div>
         <RecipeDisplay
           :recipe="currentRecipe"
           :isGenerating="isGenerating"
           @updateRecipe="handleUpdateRecipe"
         />
       </div>
     </div>
   </div>
 </template>

<style scoped>
/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #f97316, #dc2626);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #ea580c, #b91c1c);
}

/* 动画效果 */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.5s ease-out;
}

/* 悬停效果 */
.hover-lift {
  transition: all 0.2s ease;
}

.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}
</style>
