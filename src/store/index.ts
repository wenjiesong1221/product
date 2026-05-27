import { reactive, watch } from 'vue'
import type { WrongRecord } from '../data/questions'

const STORAGE_KEY = 'soft_exam_helper'

interface Store {
  wrongRecords: WrongRecord[]
  favorites: number[]
  practiceHistory: { date: string; count: number }[]
  todayCount: number
}

function loadFromStorage(): Store {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      return JSON.parse(data)
    }
  } catch {
    console.warn('Failed to load from localStorage')
  }
  return {
    wrongRecords: [],
    favorites: [],
    practiceHistory: [],
    todayCount: 0
  }
}

const store = reactive<Store>(loadFromStorage())

watch(
  store,
  (state) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  },
  { deep: true }
)

export function addWrongRecord(questionId: number) {
  const existing = store.wrongRecords.find(r => r.questionId === questionId)
  if (existing) {
    existing.wrongCount++
    existing.lastWrongTime = Date.now()
  } else {
    store.wrongRecords.push({
      questionId,
      wrongCount: 1,
      lastWrongTime: Date.now()
    })
  }
}

export function removeWrongRecord(questionId: number) {
  const index = store.wrongRecords.findIndex(r => r.questionId === questionId)
  if (index > -1) {
    store.wrongRecords.splice(index, 1)
  }
}

export function getWrongRecord(questionId: number): WrongRecord | undefined {
  return store.wrongRecords.find(r => r.questionId === questionId)
}

export function getWrongQuestionIds(): number[] {
  return store.wrongRecords.map(r => r.questionId)
}

export function toggleFavorite(questionId: number) {
  const index = store.favorites.indexOf(questionId)
  if (index > -1) {
    store.favorites.splice(index, 1)
    return false
  } else {
    store.favorites.push(questionId)
    return true
  }
}

export function isFavorite(questionId: number): boolean {
  return store.favorites.includes(questionId)
}

export function getFavoriteIds(): number[] {
  return [...store.favorites]
}

export function incrementTodayCount() {
  const today = new Date().toISOString().split('T')[0]
  const todayRecord = store.practiceHistory.find(h => h.date === today)
  if (todayRecord) {
    todayRecord.count++
  } else {
    store.practiceHistory.push({ date: today, count: 1 })
  }
  store.todayCount++
}

export function getTodayCount(): number {
  const today = new Date().toISOString().split('T')[0]
  const todayRecord = store.practiceHistory.find(h => h.date === today)
  return todayRecord?.count || 0
}

export function getTotalCount(): number {
  return store.practiceHistory.reduce((sum, h) => sum + h.count, 0)
}

export function getWrongCount(): number {
  return store.wrongRecords.length
}

export function getFavoriteCount(): number {
  return store.favorites.length
}

export function getWrongRecords(): WrongRecord[] {
  return [...store.wrongRecords]
}

export { store }
