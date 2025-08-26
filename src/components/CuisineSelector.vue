<template>
   <div class="space-y-6">
     <!-- 中华八大菜系 -->
     <div>
       <h3 class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
         <span class="text-lg">🇨🇳</span>
         中华八大菜系
       </h3>
       <div class="grid grid-cols-2 gap-3">
         <button
           v-for="cuisine in chineseCuisines"
           :key="cuisine.id"
           class="text-left p-3 rounded-xl border-2 transition-all duration-200 transform hover:scale-105"
           :class="{
             'bg-orange-100 border-black text-orange-800 shadow-md': selectedCuisine?.id === cuisine.id,
             'bg-white bg-opacity-80 border-gray-200 text-gray-700 hover:border-black hover:shadow-md': selectedCuisine?.id !== cuisine.id
           }"
           @click="selectCuisine(cuisine)"
         >
           <div class="flex items-center gap-2">
             <span class="text-lg">{{ cuisine.emoji }}</span>
             <span class="font-medium">{{ cuisine.name }}</span>
           </div>
         </button>
       </div>
     </div>

     <!-- 国际菜系 -->
     <div>
       <h3 class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
         <span class="text-lg">🌍</span>
         国际菜系
       </h3>
       <div class="grid grid-cols-2 gap-3">
         <button
           v-for="cuisine in internationalCuisines"
           :key="cuisine.id"
           class="text-left p-3 rounded-xl border-2 transition-all duration-200 transform hover:scale-105"
           :class="{
             'bg-blue-100 border-blue-300 text-blue-800 shadow-md': selectedCuisine?.id === cuisine.id,
             'bg-white bg-opacity-80 border-gray-200 text-gray-700 hover:border-blue-300 hover:shadow-md': selectedCuisine?.id !== cuisine.id
           }"
           @click="selectCuisine(cuisine)"
         >
           <div class="flex items-center gap-2">
             <span class="text-lg">{{ cuisine.emoji }}</span>
             <span class="font-medium">{{ cuisine.name }}</span>
           </div>
         </button>
       </div>
     </div>

     <!-- 选中菜系详情 -->
     <div v-if="selectedCuisine" class="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-black">
       <h3 class="flex items-center gap-2 text-lg font-semibold text-orange-800 mb-2">
         <span class="text-xl">{{ selectedCuisine.emoji }}</span>
         {{ selectedCuisine.name }}
       </h3>
       <p class="text-sm text-orange-700 mb-2">{{ selectedCuisine.description }}</p>
       <p class="text-xs text-orange-600">{{ selectedCuisine.prompt }}</p>
     </div>
   </div>
 </template>

<script setup lang="ts">
import { computed } from 'vue';
import { CUISINES } from '@/utils/constants';
import type { Cuisine } from '@/types';

interface Props {
  selectedCuisine: Cuisine | null;
}

interface Emits {
  (e: 'change', cuisine: Cuisine): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

// 分组菜系
const chineseCuisines = computed(() =>
  CUISINES.filter(cuisine => cuisine.category === 'chinese')
);

const internationalCuisines = computed(() =>
  CUISINES.filter(cuisine => cuisine.category === 'international')
);

const selectCuisine = (cuisine: Cuisine) => {
  emit('change', cuisine);
};
</script>

<style scoped>
/* 菜系按钮悬停效果 */
.cuisine-button {
  transition: all 0.2s ease;
}

.cuisine-button:hover {
  transform: translateY(-1px);
}

/* 选中状态动画 */
.selected-cuisine {
  animation: selectPulse 0.3s ease-out;
}

@keyframes selectPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* 渐变背景 */
.chinese-gradient {
  background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%);
}

.international-gradient {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

/* 自定义按钮样式 */
.custom-button {
  position: relative;
  overflow: hidden;
}

.custom-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.custom-button:hover::before {
  left: 100%;
}
</style>