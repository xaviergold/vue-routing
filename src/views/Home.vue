<!-- src/views/Home.vue -->

<template>
  <div class="home">
    <div class="hero">
      <h1>🏠 환영합니다!</h1>
      <p>Vue Router를 사용한 멋진 웹 애플리케이션입니다</p>
    </div>

    <div class="cards">
      <div class="card">
        <div class="card-icon">🚀</div>
        <h3>빠른 성능</h3>
        <p>Vue 3의 최신 기술로 구현된 고성능 애플리케이션</p>
      </div>

      <div class="card">
        <div class="card-icon">🎨</div>
        <h3>아름다운 디자인</h3>
        <p>현대적이고 세련된 사용자 인터페이스</p>
      </div>

      <div class="card">
        <div class="card-icon">⚡</div>
        <h3>쉬운 사용</h3>
        <p>직관적인 네비게이션과 사용자 경험</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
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

.hero {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 40px;
}

.hero h1 {
  font-size: 48px;
  color: #2d3748;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero p {
  font-size: 20px;
  color: #718096;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.card {
  background: white;
  padding: 40px 30px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: all 0.3s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.3);
}

.card-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

.card h3 {
  font-size: 24px;
  color: #2d3748;
  margin-bottom: 15px;
}

.card p {
  font-size: 16px;
  color: #718096;
  line-height: 1.6;
}
</style>
