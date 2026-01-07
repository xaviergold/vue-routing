<!-- src/views/User.vue -->

<template>
  <div class="user">
    <div class="user-header">
      <div class="avatar">
        <span>👤</span>
      </div>
      <h1>사용자 프로필</h1>
      <p class="user-id">ID: {{ userId }}</p>
    </div>

    <div class="user-content">
      <div class="info-card">
        <h2>사용자 정보</h2>
        <div class="info-grid">
          <div class="info-item">
            <span class="label">사용자 ID</span>
            <span class="value">{{ userId }}</span>
          </div>
          <div class="info-item">
            <span class="label">현재 경로</span>
            <span class="value">{{ $route.path }}</span>
          </div>
          <div class="info-item">
            <span class="label">라우트 이름</span>
            <span class="value">{{ $route.name }}</span>
          </div>
        </div>
      </div>

      <div class="actions-card">
        <h2>다른 사용자 보기</h2>
        <div class="user-buttons">
          <button @click="goToUser(1)" class="user-btn">사용자 1</button>
          <button @click="goToUser(42)" class="user-btn">사용자 42</button>
          <button @click="goToUser(100)" class="user-btn">사용자 100</button>
          <button @click="goToUser(999)" class="user-btn">사용자 999</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const userId = computed(() => route.params.id)

function goToUser(id) {
  router.push({ name: 'user', params: { id } })
}
</script>

<style scoped>
.user {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.user-header {
  text-align: center;
  padding: 50px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  margin-bottom: 40px;
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.3);
}

.avatar {
  width: 100px;
  height: 100px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 50px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.user-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
}

.user-id {
  font-size: 20px;
  opacity: 0.9;
  font-weight: 500;
}

.user-content {
  display: grid;
  gap: 30px;
}

.info-card,
.actions-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.info-card h2,
.actions-card h2 {
  font-size: 24px;
  color: #2d3748;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #e2e8f0;
}

.info-grid {
  display: grid;
  gap: 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: #f7fafc;
  border-radius: 12px;
  border-left: 4px solid #667eea;
}

.label {
  font-weight: 600;
  color: #4a5568;
  font-size: 16px;
}

.value {
  color: #667eea;
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: 500;
}

.user-buttons {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
}

.user-btn {
  padding: 15px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.user-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.user-btn:active {
  transform: translateY(-1px);
}
</style>
