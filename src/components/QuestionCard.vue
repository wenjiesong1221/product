<script setup lang="ts">import type { Question } from '../data/questions';
import { ref, computed, watch } from 'vue';
import { toggleFavorite, isFavorite, addWrongRecord } from '../store';
const props = defineProps<{
 question: Question;
 showResult: boolean;
}>();
const emit = defineEmits<{
 (e: 'answer', correct: boolean): void;
}>();
const selectedAnswers = ref<string[]>([]);
const isFavorited = ref(isFavorite(props.question.id));
const showAnalysis = ref(false);
watch(() => props.question, () => {
 selectedAnswers.value = [];
 showAnalysis.value = false;
}, { immediate: true });
const isCorrect = computed(() => {
 if (selectedAnswers.value.length === 0)
 return null;
 const sortedSelected = [...selectedAnswers.value].sort();
 const sortedAnswer = [...props.question.answer].sort();
 return JSON.stringify(sortedSelected) === JSON.stringify(sortedAnswer);
});
const handleOptionClick = (key: string) => {
 if (props.showResult)
 return;
 if (props.question.type === 'single') {
 selectedAnswers.value = [key];
 checkAnswer();
 }
 else {
 const index = selectedAnswers.value.indexOf(key);
 if (index > -1) {
 selectedAnswers.value.splice(index, 1);
 }
 else {
 selectedAnswers.value.push(key);
 }
 }
};
const checkAnswer = () => {
 if (selectedAnswers.value.length === 0)
 return;
 const correct = isCorrect.value;
 emit('answer', correct === true);
 if (correct === false) {
 addWrongRecord(props.question.id);
 }
};
const handleSubmit = () => {
 checkAnswer();
};
const handleFavorite = () => {
 isFavorited.value = toggleFavorite(props.question.id);
};
const getOptionClass = (key: string) => {
 const classes: string[] = ['option-item'];
 if (selectedAnswers.value.includes(key)) {
 classes.push('selected');
 }
 if (props.showResult) {
 if (props.question.answer.includes(key)) {
 classes.push('correct');
 }
 if (selectedAnswers.value.includes(key) && !props.question.answer.includes(key)) {
 classes.push('wrong');
 }
 }
 return classes.join(' ');
};
</script>

<template>
  <div class="question-card">
    <div class="question-header">
      <div class="question-meta">
        <span class="question-type" :class="question.type">
          {{ question.type === 'single' ? '单选题' : '多选题' }}
        </span>
        <span class="question-category">{{ question.category }}</span>
        <span class="question-difficulty">
          <span v-for="i in 3" :key="i" class="star" :class="{ active: i <= question.difficulty }">★</span>
        </span>
      </div>
      <button class="favorite-btn" :class="{ active: isFavorited }" @click="handleFavorite">
        {{ isFavorited ? '⭐' : '☆' }}
      </button>
    </div>

    <div class="question-content">
      <p>{{ question.content }}</p>
    </div>

    <div class="options-list">
      <button
        v-for="option in question.options"
        :key="option.key"
        :class="getOptionClass(option.key)"
        @click="handleOptionClick(option.key)"
        :disabled="showResult"
      >
        <span class="option-key">{{ option.key }}</span>
        <span class="option-value">{{ option.value }}</span>
        <span v-if="showResult && question.answer.includes(option.key)" class="option-icon correct-icon">✓</span>
        <span v-if="showResult && selectedAnswers.includes(option.key) && !question.answer.includes(option.key)" class="option-icon wrong-icon">✗</span>
      </button>
    </div>

    <div v-if="!showResult" class="question-footer">
      <button class="submit-btn" :disabled="selectedAnswers.length === 0" @click="handleSubmit">
        确认答案
      </button>
    </div>

    <div v-else class="result-section">
      <div class="result-badge" :class="isCorrect ? 'correct' : 'wrong'">
        {{ isCorrect ? '回答正确！' : '回答错误' }}
      </div>
      
      <div class="answer-info">
        <div class="correct-answer">
          <span class="label">正确答案：</span>
          <span class="value">{{ question.answer.join('、') }}</span>
        </div>
        <div v-if="!isCorrect" class="your-answer">
          <span class="label">你的答案：</span>
          <span class="value">{{ selectedAnswers.join('、') || '未作答' }}</span>
        </div>
      </div>

      <div class="analysis-section">
        <button class="analysis-toggle" @click="showAnalysis = !showAnalysis">
          {{ showAnalysis ? '收起解析' : '查看解析' }}
          <span class="arrow">{{ showAnalysis ? '▲' : '▼' }}</span>
        </button>
        <div v-if="showAnalysis" class="analysis-content">
          <h4>详细解析</h4>
          <p>{{ question.analysis }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.question-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.question-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.question-type {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 12px;
}

.question-type.single {
  background-color: rgba(37, 99, 235, 0.1);
  color: var(--primary-color);
}

.question-type.multiple {
  background-color: rgba(245, 158, 11, 0.1);
  color: var(--warning-color);
}

.question-category {
  font-size: 12px;
  color: var(--text-secondary);
  padding: 4px 10px;
  background-color: var(--bg-tertiary);
  border-radius: 12px;
}

.question-difficulty {
  display: flex;
  gap: 1px;
}

.star {
  font-size: 14px;
  color: #e2e8f0;
}

.star.active {
  color: #fbbf24;
}

.favorite-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background-color: var(--bg-tertiary);
  font-size: 18px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.favorite-btn:hover {
  background-color: rgba(251, 191, 36, 0.2);
}

.favorite-btn.active {
  background-color: rgba(251, 191, 36, 0.2);
}

.question-content {
  margin-bottom: 20px;
}

.question-content p {
  font-size: 16px;
  line-height: 1.8;
  color: var(--text-primary);
  margin: 0;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.option-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  background-color: var(--bg-secondary);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.option-item:hover:not(:disabled) {
  border-color: var(--primary-color);
  background-color: rgba(37, 99, 235, 0.05);
}

.option-item.selected {
  border-color: var(--primary-color);
  background-color: rgba(37, 99, 235, 0.08);
}

.option-item.correct {
  border-color: var(--success-color);
  background-color: var(--success-bg);
}

.option-item.wrong {
  border-color: var(--error-color);
  background-color: var(--error-bg);
}

.option-item:disabled {
  cursor: default;
}

.option-key {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.selected .option-key {
  background-color: var(--primary-color);
  color: #ffffff;
}

.correct .option-key {
  background-color: var(--success-color);
  color: #ffffff;
}

.wrong .option-key {
  background-color: var(--error-color);
  color: #ffffff;
}

.option-value {
  flex: 1;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-primary);
  padding-top: 4px;
}

.option-icon {
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 4px;
}

.correct-icon {
  color: var(--success-color);
}

.wrong-icon {
  color: var(--error-color);
}

.question-footer {
  margin-top: 20px;
  text-align: right;
}

.submit-btn {
  padding: 10px 24px;
  background-color: var(--primary-color);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background-color: var(--primary-hover);
}

.submit-btn:disabled {
  background-color: var(--bg-tertiary);
  color: var(--text-muted);
  cursor: not-allowed;
}

.result-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.result-badge {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
}

.result-badge.correct {
  background-color: var(--success-bg);
  color: var(--success-color);
}

.result-badge.wrong {
  background-color: var(--error-bg);
  color: var(--error-color);
}

.answer-info {
  margin-bottom: 16px;
}

.correct-answer,
.your-answer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.correct-answer:last-child,
.your-answer:last-child {
  margin-bottom: 0;
}

.answer-info .label {
  font-size: 14px;
  color: var(--text-secondary);
}

.answer-info .value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.analysis-section {
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.analysis-toggle {
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--primary-color);
  font-weight: 500;
}

.analysis-toggle:hover {
  background-color: var(--bg-tertiary);
}

.arrow {
  font-size: 12px;
  transition: transform 0.2s;
}

.analysis-content {
  padding: 0 16px 16px;
}

.analysis-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 10px;
}

.analysis-content p {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0;
}
</style>
