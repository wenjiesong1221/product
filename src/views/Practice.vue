<script setup lang="ts">import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { questions, categories } from '../data/questions';
import type { Question } from '../data/questions';
import QuestionCard from '../components/QuestionCard.vue';
import { incrementTodayCount } from '../store';
const route = useRoute();
const mode = ref<'sequential' | 'random'>('sequential');
const category = ref<string>('all');
const currentIndex = ref(0);
const answeredQuestions = ref<Set<number>>(new Set());
const showResult = ref(false);
const practiceQuestions = ref<Question[]>([]);
const currentQuestion = computed(() => {
 if (practiceQuestions.value.length === 0)
 return null;
 return practiceQuestions.value[currentIndex.value];
});
const progress = computed(() => ({
 current: currentIndex.value + 1,
 total: practiceQuestions.value.length
}));
const canGoPrev = computed(() => currentIndex.value > 0);
const canGoNext = computed(() => currentIndex.value < practiceQuestions.value.length - 1);
const filteredQuestions = computed(() => {
 if (category.value === 'all') {
 return questions;
 }
 return questions.filter(q => q.category === category.value);
});
const initPractice = () => {
 const modeParam = route.query.mode as string;
 const categoryParam = route.query.category as string;
 mode.value = (modeParam === 'random') ? 'random' : 'sequential';
 category.value = categoryParam || 'all';
 if (mode.value === 'random') {
 practiceQuestions.value = [...filteredQuestions.value].sort(() => Math.random() - 0.5);
 }
 else {
 practiceQuestions.value = [...filteredQuestions.value];
 }
 currentIndex.value = 0;
 showResult.value = false;
};
onMounted(() => {
 initPractice();
});
const handleAnswer = (_correct: boolean) => {
 if (!answeredQuestions.value.has(currentQuestion.value?.id || 0)) {
 answeredQuestions.value.add(currentQuestion.value?.id || 0);
 incrementTodayCount();
 }
 showResult.value = true;
};
const goToPrev = () => {
 if (canGoPrev.value) {
 currentIndex.value--;
 showResult.value = answeredQuestions.value.has(practiceQuestions.value[currentIndex.value].id);
 }
};
const goToNext = () => {
 if (canGoNext.value) {
 currentIndex.value++;
 showResult.value = answeredQuestions.value.has(practiceQuestions.value[currentIndex.value].id);
 }
};
const goToQuestion = (index: number) => {
 currentIndex.value = index;
 showResult.value = answeredQuestions.value.has(practiceQuestions.value[index].id);
};
const updateMode = (newMode: 'sequential' | 'random') => {
 mode.value = newMode;
 initPractice();
};
const updateCategory = (newCategory: string) => {
 category.value = newCategory;
 initPractice();
};
</script>

<template>
  <div class="practice-container">
    <div class="practice-header">
      <div class="header-left">
        <h1>刷题练习</h1>
        <p class="subtitle">信息系统项目管理师</p>
      </div>
      <div class="header-right">
        <div class="progress-display">
          <span class="progress-text">{{ progress.current }} / {{ progress.total }}</span>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: `${(progress.current / progress.total) * 100}%` }"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="practice-controls">
      <div class="mode-selector">
        <button
          class="mode-btn"
          :class="{ active: mode === 'sequential' }"
          @click="updateMode('sequential')"
        >
          顺序刷题
        </button>
        <button
          class="mode-btn"
          :class="{ active: mode === 'random' }"
          @click="updateMode('random')"
        >
          随机刷题
        </button>
      </div>

      <div class="category-selector">
        <select v-model="category" @change="updateCategory(category)">
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }} ({{ cat.count }})
          </option>
        </select>
      </div>
    </div>

    <div class="question-nav">
      <div class="nav-buttons">
        <button class="nav-btn" :disabled="!canGoPrev" @click="goToPrev">
          <span>← 上一题</span>
        </button>
        <button class="nav-btn" :disabled="!canGoNext" @click="goToNext">
          <span>下一题 →</span>
        </button>
      </div>

      <div class="question-grid">
        <button
          v-for="(q, index) in practiceQuestions"
          :key="q.id"
          class="grid-item"
          :class="{
            current: index === currentIndex,
            answered: answeredQuestions.has(q.id)
          }"
          @click="goToQuestion(index)"
        >
          {{ index + 1 }}
        </button>
      </div>
    </div>

    <div class="question-area">
      <QuestionCard
        v-if="currentQuestion"
        :question="currentQuestion"
        :show-result="showResult"
        @answer="handleAnswer"
      />
    </div>
  </div>
</template>

<style scoped>
.practice-container {
  max-width: 900px;
  margin: 0 auto;
}

.practice-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-left h1 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.header-left .subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.header-right {
  text-align: right;
}

.progress-display {
  min-width: 200px;
}

.progress-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
  display: block;
}

.progress-bar {
  height: 8px;
  background-color: var(--bg-tertiary);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-color) 0%, #3b82f6 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.practice-controls {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
}

.mode-selector {
  display: flex;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-md);
  padding: 4px;
}

.mode-btn {
  padding: 8px 16px;
  border: none;
  border-radius: calc(var(--radius-md) - 4px);
  background: transparent;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-btn.active {
  background-color: var(--bg-primary);
  color: var(--primary-color);
  font-weight: 500;
  box-shadow: var(--shadow-sm);
}

.category-selector select {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-primary);
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  min-width: 150px;
}

.category-selector select:focus {
  outline: none;
  border-color: var(--primary-color);
}

.question-nav {
  margin-bottom: 20px;
}

.nav-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.nav-btn {
  padding: 10px 20px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-primary);
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-btn:hover:not(:disabled) {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.nav-btn:disabled {
  color: var(--text-muted);
  border-color: var(--border-color);
  cursor: not-allowed;
}

.question-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.grid-item {
  width: 36px;
  height: 36px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: var(--bg-primary);
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.grid-item:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.grid-item.current {
  background-color: var(--primary-color);
  color: #ffffff;
  border-color: var(--primary-color);
}

.grid-item.answered {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--success-color);
  border-color: var(--success-color);
}

.grid-item.current.answered {
  background-color: var(--primary-color);
  color: #ffffff;
}

.question-area {
  min-height: 400px;
}

@media (max-width: 768px) {
  .practice-header {
    flex-direction: column;
    gap: 16px;
  }

  .header-right {
    text-align: left;
    width: 100%;
  }

  .progress-display {
    width: 100%;
    min-width: auto;
  }

  .practice-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .mode-selector {
    justify-content: center;
  }

  .category-selector select {
    width: 100%;
  }
}
</style>
