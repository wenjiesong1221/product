<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getTodayCount, getTotalCount, getWrongCount, getFavoriteCount, getWrongRecords } from '../store'
import { questions, categories } from '../data/questions'

const router = useRouter()

const stats = computed(() => ({
  today: getTodayCount(),
  total: getTotalCount(),
  wrong: getWrongCount(),
  favorites: getFavoriteCount(),
  totalQuestions: questions.length
}))

const recentWrongs = computed(() => {
  const records = getWrongRecords()
  return records.sort((a, b) => b.lastWrongTime - a.lastWrongTime).slice(0, 3)
})

const startPractice = (mode: 'sequential' | 'random') => {
  router.push(`/practice?mode=${mode}`)
}
</script>

<template>
  <div class="home-container">
    <div class="welcome-section">
      <h1>欢迎回来！</h1>
      <p class="subtitle">继续你的软考备考之旅</p>
    </div>

    <div class="quick-stats">
      <div class="stat-card">
        <div class="stat-icon">📝</div>
        <div class="stat-info">
          <span class="stat-number">{{ stats.total }}</span>
          <span class="stat-name">累计刷题</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <span class="stat-number">{{ stats.today }}</span>
          <span class="stat-name">今日完成</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">❌</div>
        <div class="stat-info">
          <span class="stat-number">{{ stats.wrong }}</span>
          <span class="stat-name">待复习错题</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⭐</div>
        <div class="stat-info">
          <span class="stat-number">{{ stats.favorites }}</span>
          <span class="stat-name">收藏重点</span>
        </div>
      </div>
    </div>

    <div class="section">
      <h2>开始刷题</h2>
      <div class="practice-modes">
        <button class="mode-card" @click="startPractice('sequential')">
          <div class="mode-icon">📖</div>
          <h3>顺序刷题</h3>
          <p>按顺序练习所有题目</p>
          <span class="mode-count">共 {{ stats.totalQuestions }} 题</span>
        </button>
        <button class="mode-card" @click="startPractice('random')">
          <div class="mode-icon">🎲</div>
          <h3>随机刷题</h3>
          <p>随机抽取题目练习</p>
          <span class="mode-count">随机出题</span>
        </button>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h2>科目分类</h2>
        <button class="view-all" @click="router.push('/practice')">查看全部 →</button>
      </div>
      <div class="category-grid">
        <button
          v-for="cat in categories.slice(1)"
          :key="cat.id"
          class="category-card"
          @click="router.push(`/practice?category=${cat.id}`)"
        >
          <span class="category-name">{{ cat.name }}</span>
          <span class="category-count">{{ cat.count }}题</span>
        </button>
      </div>
    </div>

    <div v-if="recentWrongs.length > 0" class="section">
      <div class="section-header">
        <h2>最近错题</h2>
        <button class="view-all" @click="router.push('/wrong')">查看全部 →</button>
      </div>
      <div class="wrong-list">
        <div
          v-for="record in recentWrongs"
          :key="record.questionId"
          class="wrong-item"
        >
          <div class="wrong-info">
            <span class="wrong-question">题目 #{{ record.questionId }}</span>
            <span class="wrong-count">错误 {{ record.wrongCount }} 次</span>
          </div>
          <span class="wrong-time">{{ new Date(record.lastWrongTime).toLocaleDateString() }}</span>
        </div>
      </div>
    </div>

    <div class="section tips-section">
      <h2>📌 备考小贴士</h2>
      <div class="tips-content">
        <ul>
          <li>每天坚持刷题，保持学习连续性</li>
          <li>错题要反复练习，直到完全掌握</li>
          <li>重点题目收藏起来，方便复习</li>
          <li>结合解析理解知识点，不要死记硬背</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section {
  margin-bottom: 32px;
}

.welcome-section h1 {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.welcome-section .subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  margin: 0;
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.stat-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--primary-color) 0%, #1d4ed8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-name {
  font-size: 13px;
  color: var(--text-secondary);
}

.section {
  margin-bottom: 32px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.view-all {
  font-size: 14px;
  color: var(--primary-color);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  transition: background-color 0.2s;
}

.view-all:hover {
  background-color: rgba(37, 99, 235, 0.1);
}

.practice-modes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.mode-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: 24px;
  text-align: center;
  border: 2px solid var(--border-color);
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-card:hover {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.mode-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.mode-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.mode-card p {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 12px;
}

.mode-count {
  font-size: 12px;
  color: var(--text-muted);
  background-color: var(--bg-tertiary);
  padding: 4px 12px;
  border-radius: 20px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.category-card {
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.2s ease;
}

.category-card:hover {
  border-color: var(--primary-color);
  background-color: rgba(37, 99, 235, 0.05);
}

.category-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.category-count {
  font-size: 12px;
  color: var(--primary-color);
  background-color: rgba(37, 99, 235, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.wrong-list {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.wrong-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border-color);
  transition: background-color 0.2s;
}

.wrong-item:last-child {
  border-bottom: none;
}

.wrong-item:hover {
  background-color: var(--bg-secondary);
}

.wrong-info {
  display: flex;
  gap: 12px;
  align-items: center;
}

.wrong-question {
  font-size: 14px;
  color: var(--text-primary);
}

.wrong-count {
  font-size: 12px;
  color: var(--error-color);
  background-color: var(--error-bg);
  padding: 2px 8px;
  border-radius: 10px;
}

.wrong-time {
  font-size: 12px;
  color: var(--text-muted);
}

.tips-section {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border-radius: var(--radius-lg);
  padding: 24px;
  border: 1px solid rgba(37, 99, 235, 0.1);
}

.tips-content ul {
  margin: 0;
  padding-left: 20px;
}

.tips-content li {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  line-height: 1.6;
}

.tips-content li:last-child {
  margin-bottom: 0;
}
</style>
