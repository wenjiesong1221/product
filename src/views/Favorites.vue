<script setup lang="ts">import { computed, ref } from 'vue';
import { questions } from '../data/questions';
import QuestionCard from '../components/QuestionCard.vue';
import { getFavoriteIds, toggleFavorite } from '../store';
const favoriteIds = computed(() => getFavoriteIds());
const favoriteQuestions = computed(() => {
 return questions.filter(q => favoriteIds.value.includes(q.id));
});
const currentIndex = ref(0);
const showResult = ref(false);
const currentQuestion = computed(() => {
 if (favoriteQuestions.value.length === 0)
 return null;
 return favoriteQuestions.value[currentIndex.value];
});
const progress = computed(() => ({
 current: currentIndex.value + 1,
 total: favoriteQuestions.value.length
}));
const canGoPrev = computed(() => currentIndex.value > 0);
const canGoNext = computed(() => currentIndex.value < favoriteQuestions.value.length - 1);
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
const removeFavorite = (questionId: number) => {
 toggleFavorite(questionId);
 if (currentIndex.value >= favoriteQuestions.value.length && currentIndex.value > 0) {
 currentIndex.value--;
 }
};
</script>

<template>
  <div class="favorites-container">
    <div class="favorites-header">
      <div class="header-left">
        <h1>收藏夹</h1>
        <p class="subtitle">共 {{ favoriteQuestions.length }} 道收藏题目</p>
      </div>
    </div>

    <div v-if="favoriteQuestions.length === 0" class="empty-state">
      <div class="empty-icon">⭐</div>
      <h2>暂无收藏</h2>
      <p>刷题时点击星星图标收藏重点题目</p>
    </div>

    <template v-else>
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
            v-for="(q, index) in favoriteQuestions"
            :key="q.id"
            class="grid-item"
            :class="{ current: index === currentIndex }"
            @click="goToQuestion(index)"
          >
            {{ index + 1 }}
          </button>
        </div>
      </div>

      <div class="question-area">
        <div class="question-header-actions">
          <span class="favorite-badge">⭐ 收藏题目</span>
          <button class="remove-btn" @click="removeFavorite(currentQuestion?.id || 0)">
            取消收藏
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
.favorites-container {
  max-width: 900px;
  margin: 0 auto;
}

.favorites-header {
  margin-bottom: 24px;
}

.favorites-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.favorites-header .subtitle {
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

.question-area {
  min-height: 400px;
}

.question-header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.favorite-badge {
  font-size: 14px;
  color: var(--warning-color);
  background-color: rgba(245, 158, 11, 0.1);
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
  border-color: var(--warning-color);
  color: var(--warning-color);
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
