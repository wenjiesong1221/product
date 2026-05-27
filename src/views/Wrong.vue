<script setup lang="ts">import { computed, ref } from 'vue';
import { questions } from '../data/questions';
import type { Question } from '../data/questions';
import QuestionCard from '../components/QuestionCard.vue';
import { getWrongRecords, removeWrongRecord } from '../store';
const wrongRecords = computed(() => getWrongRecords());
const wrongQuestions = computed((): Question[] => {
 const wrongIds = wrongRecords.value.map(r => r.questionId);
 return questions.filter(q => wrongIds.includes(q.id)).map(q => {
 const record = wrongRecords.value.find(r => r.questionId === q.id);
 return {
 ...q,
 wrongCount: record?.wrongCount || 0,
 lastWrongTime: record?.lastWrongTime || 0
 };
 }).sort((a, b) => b.wrongCount - a.wrongCount);
});
const currentIndex = ref(0);
const showResult = ref(false);
const currentQuestion = computed(() => {
 if (wrongQuestions.value.length === 0)
 return null;
 return wrongQuestions.value[currentIndex.value];
});
const progress = computed(() => ({
 current: currentIndex.value + 1,
 total: wrongQuestions.value.length
}));
const canGoPrev = computed(() => currentIndex.value > 0);
const canGoNext = computed(() => currentIndex.value < wrongQuestions.value.length - 1);
const goToPrev = () => {
 if (canGoPrev.value) {
 currentIndex.value--;
 }
};
const goToNext = () => {
 if (canGoNext.value) {
 currentIndex.value++;
 }
};
const goToQuestion = (index: number) => {
 currentIndex.value = index;
};
const handleAnswer = () => {
 showResult.value = true;
};
const removeQuestion = (questionId: number) => {
 removeWrongRecord(questionId);
 if (currentIndex.value >= wrongQuestions.value.length && currentIndex.value > 0) {
 currentIndex.value--;
 }
};
</script>

<template>
  <div class="wrong-container">
    <div class="wrong-header">
      <div class="header-left">
        <h1>错题本</h1>
        <p class="subtitle">共 {{ wrongQuestions.length }} 道错题待复习</p>
      </div>
    </div>

    <div v-if="wrongQuestions.length === 0" class="empty-state">
      <div class="empty-icon">🎉</div>
      <h2>暂无错题</h2>
      <p>继续刷题，错题会自动收录到这里</p>
    </div>

    <template v-else>
      <div class="wrong-stats">
        <div class="stat-item">
          <span class="stat-value">{{ wrongQuestions.length }}</span>
          <span class="stat-label">错题总数</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ wrongQuestions.filter(q => (q as any).wrongCount >= 2).length }}</span>
          <span class="stat-label">多次错误</span>
        </div>
      </div>

      <div class="question-nav">
        <div class="nav-buttons">
          <button class="nav-btn" :disabled="!canGoPrev" @click="goToPrev">
            <span>← 上一题</span>
          </button>
          <span class="nav-text">{{ progress.current }} / {{ progress.total }}</span>
          <button class="nav-btn" :disabled="!canGoNext" @click="goToNext">
            <span>下一题 →</span>
          </button>
        </div>

        <div class="question-grid">
          <button
            v-for="(q, index) in wrongQuestions"
            :key="q.id"
            class="grid-item"
            :class="{
              current: index === currentIndex,
              highlight: (q as any).wrongCount >= 3
            }"
            @click="goToQuestion(index)"
          >
            {{ index + 1 }}
          </button>
        </div>
      </div>

      <div class="question-area">
        <div class="question-header-actions">
          <div class="wrong-count-badge">
            已错误 {{ (currentQuestion as any)?.wrongCount || 0 }} 次
          </div>
          <button class="remove-btn" @click="removeQuestion(currentQuestion?.id || 0)">
            移除错题
          </button>
        </div>
        <QuestionCard
          v-if="currentQuestion"
          :question="currentQuestion"
          :show-result="showResult"
          @answer="handleAnswer"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.wrong-container {
  max-width: 900px;
  margin: 0 auto;
}

.wrong-header {
  margin-bottom: 24px;
}

.wrong-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.wrong-header .subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background-color: var(--bg-primary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.empty-state p {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.wrong-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.stat-item {
  background-color: var(--bg-primary);
  border-radius: var(--radius-md);
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--border-color);
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--error-color);
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.question-nav {
  margin-bottom: 20px;
}

.nav-buttons {
  display: flex;
  gap: 12px;
  align-items: center;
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

.nav-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  min-width: 80px;
  text-align: center;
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

.grid-item.highlight {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--error-color);
  border-color: var(--error-color);
}

.grid-item.current.highlight {
  background-color: var(--error-color);
  color: #ffffff;
}

.question-area {
  min-height: 400px;
}

.question-header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.wrong-count-badge {
  font-size: 14px;
  color: var(--error-color);
  background-color: var(--error-bg);
  padding: 6px 12px;
  border-radius: 12px;
}

.remove-btn {
  font-size: 14px;
  color: var(--text-secondary);
  background: none;
  border: 1px solid var(--border-color);
  padding: 6px 12px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  border-color: var(--error-color);
  color: var(--error-color);
}

@media (max-width: 768px) {
  .nav-buttons {
    flex-wrap: wrap;
  }

  .nav-text {
    order: 3;
    width: 100%;
    margin-top: 8px;
  }
}
</style>
