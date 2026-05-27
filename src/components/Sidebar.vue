<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getTodayCount, getTotalCount, getWrongCount, getFavoriteCount } from '../store'

const router = useRouter()
const route = useRoute()

const navItems = [
  { path: '/', name: '首页', icon: '🏠' },
  { path: '/practice', name: '刷题练习', icon: '📝' },
  { path: '/wrong', name: '错题本', icon: '❌' },
  { path: '/favorites', name: '收藏夹', icon: '⭐' }
]

const isActive = (path: string) => route.path === path

const stats = computed(() => ({
  today: getTodayCount(),
  total: getTotalCount(),
  wrong: getWrongCount(),
  favorites: getFavoriteCount()
}))
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo">
        <span class="logo-icon">📚</span>
        <div class="logo-text">
          <h1>软考刷题助手</h1>
          <p class="subtitle">信息系统项目管理师</p>
        </div>
      </div>
    </div>

    <div class="stats-card">
      <div class="stat-item">
        <span class="stat-value">{{ stats.today }}</span>
        <span class="stat-label">今日刷题</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.total }}</span>
        <span class="stat-label">累计刷题</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.wrong }}</span>
        <span class="stat-label">错题数量</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.favorites }}</span>
        <span class="stat-label">收藏数量</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in navItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click="router.push(item.path)"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-text">{{ item.name }}</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <p>软考高级备考专用</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 220px;
  background-color: var(--bg-primary);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  box-shadow: var(--shadow-sm);
}

.sidebar-header {
  margin-bottom: 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 32px;
}

.logo-text h1 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.logo-text .subtitle {
  font-size: 11px;
  color: var(--text-muted);
  margin: 2px 0 0;
}

.stats-card {
  background: linear-gradient(135deg, var(--primary-color) 0%, #1d4ed8 100%);
  border-radius: var(--radius-lg);
  padding: 16px;
  margin-bottom: 20px;
  display: grid;
  grid-template-columns: 2fr 2fr;
  gap: 12px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
}

.stat-label {
  display: block;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 2px;
}

.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-secondary);
  transition: all 0.2s ease;
  text-align: left;
}

.nav-item:hover {
  background-color: var(--bg-tertiary);
  color: var(--text-primary);
}

.nav-item.active {
  background-color: var(--primary-color);
  color: #ffffff;
}

.nav-icon {
  font-size: 16px;
}

.nav-text {
  flex: 1;
}

.sidebar-footer {
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.sidebar-footer p {
  font-size: 11px;
  color: var(--text-muted);
  text-align: center;
  margin: 0;
}

@media (max-width: 768px) {
  .sidebar {
    position: relative;
    width: 100%;
    bottom: auto;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
  }

  .sidebar-nav {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .nav-item {
    flex: 1;
    min-width: calc(50% - 4px);
    justify-content: center;
  }
}
</style>
