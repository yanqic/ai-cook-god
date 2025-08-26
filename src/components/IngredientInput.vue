<template>
   <div class="space-y-4">
     <!-- 手动输入 -->
     <div>
       <div class="flex gap-2">
         <input
           v-model="newIngredient"
           type="text"
           class="input-modern flex-1"
           placeholder="输入食材名称，按回车添加..."
           @keyup.enter="addIngredient"
         />
         <button
           class="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold px-4 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md"
           @click="addIngredient"
         >
           <span class="flex items-center gap-1">
             <span class="text-sm">➕</span>
             添加
           </span>
         </button>
       </div>
       <p class="text-xs text-gray-500 mt-1">支持蔬菜、肉类、调料等 (最多10种)</p>
     </div>

     <!-- 已选食材 -->
     <div v-if="selectedIngredients.length > 0">
       <h3 class="text-sm font-semibold text-gray-700 mb-3">已选食材 ({{ selectedIngredients.length }})：</h3>
       <div class="flex flex-wrap gap-2">
         <span
           v-for="ingredient in selectedIngredients"
           :key="ingredient.id"
           class="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-3 py-2 rounded-full text-sm font-medium shadow-sm"
         >
           <span class="text-lg">{{ getIngredientEmoji(ingredient.name) }}</span>
           <span>{{ ingredient.name }}</span>
           <button
             class="w-5 h-5 bg-orange-200 hover:bg-red-200 text-orange-600 hover:text-red-600 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110 border-none"
             @click="removeIngredient(ingredient)"
           >
             <span class="text-xs">✕</span>
           </button>
         </span>
       </div>
     </div>

     <!-- 快速选择食材按钮 -->
     <button
       class="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md"
       @click="togglePresetIngredients"
     >
       <span class="flex items-center justify-center gap-2">
         <span class="text-lg">🥬</span>
         快速选择食材
         <span class="text-sm transition-transform duration-200" :class="{ 'rotate-180': showPresetIngredients }">
           ▼
         </span>
       </span>
     </button>

     <!-- 预设食材 -->
     <div v-show="showPresetIngredients" class="transition-all duration-300 ease-in-out">
       <h3 class="text-sm font-semibold text-gray-700 mb-3">常用食材：</h3>
       <div class="grid grid-cols-2 gap-2">
         <button
           v-for="ingredient in presetIngredients"
           :key="ingredient.id"
           class="text-left p-3 rounded-xl border-2 transition-all duration-200 transform hover:scale-105"
           :class="{
             'bg-orange-100 border-black text-orange-800 shadow-md': isSelected(ingredient),
             'bg-white bg-opacity-80 border-gray-200 text-gray-700 hover:border-black hover:shadow-md': !isSelected(ingredient)
           }"
           @click="toggleIngredient(ingredient)"
         >
           <div class="flex items-center gap-2">
             <span class="text-lg">{{ getIngredientEmoji(ingredient.name) }}</span>
             <span class="font-medium">{{ ingredient.name }}</span>
           </div>
         </button>
       </div>
     </div>

   </div>
 </template>

<script setup lang="ts">
import { ref } from 'vue';
import { PRESET_INGREDIENTS } from '@/utils/constants';
import type { Ingredient } from '@/types';

interface Props {
  selectedIngredients: Ingredient[];
}

interface Emits {
  (e: 'change', ingredients: Ingredient[]): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const newIngredient = ref('');
const presetIngredients = PRESET_INGREDIENTS;
const showPresetIngredients = ref(false);

// 切换预设食材显示状态
const togglePresetIngredients = () => {
  showPresetIngredients.value = !showPresetIngredients.value;
};

// 检查食材是否已选择
const isSelected = (ingredient: Ingredient) => {
  return props.selectedIngredients.some(i => i.id === ingredient.id);
};

// 添加手动输入的食材
const addIngredient = () => {
  if (!newIngredient.value.trim()) return;

  const ingredient: Ingredient = {
    id: Date.now().toString(),
    name: newIngredient.value.trim(),
  };

  if (!isSelected(ingredient)) {
    emit('change', [...props.selectedIngredients, ingredient]);
  }

  newIngredient.value = '';
};

// 切换预设食材选择
const toggleIngredient = (ingredient: Ingredient) => {
  if (isSelected(ingredient)) {
    removeIngredient(ingredient);
  } else {
    emit('change', [...props.selectedIngredients, ingredient]);
  }
};

// 移除食材
const removeIngredient = (ingredient: Ingredient) => {
  emit('change', props.selectedIngredients.filter(i => i.id !== ingredient.id));
};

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
</script>

<style scoped>
/* 悬停动画 */
.ingredient-button {
  transition: all 0.2s ease;
}

.ingredient-button:hover {
  transform: translateY(-1px);
}

/* 已选食材标签动画 */
.selected-tag {
  animation: popIn 0.3s ease-out;
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 移除按钮悬停效果 */
.remove-btn {
  transition: all 0.2s ease;
}

.remove-btn:hover {
  transform: scale(1.2);
}
</style>