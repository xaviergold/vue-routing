<!-- src/views/About.vue -->

<template>
  <div class="about">
    <div class="about-header">
      <h1>📝 소개</h1>
      <p>이 프로젝트에 대해 알아보세요</p>
    </div>

    <div class="about-content">
      <div class="section">
        <h2>Vue Router란?</h2>
        <p>
          Vue Router는 Vue.js의 공식 라우팅 라이브러리로, Single Page Application에서 페이지 간
          이동을 부드럽게 관리합니다.
        </p>
      </div>

      <div class="features">
        <div class="feature-item">
          <span class="feature-icon">🔗</span>
          <div>
            <h3>동적 라우트 매칭</h3>
            <p>URL 파라미터를 통한 유연한 페이지 생성</p>
          </div>
        </div>

        <div class="feature-item">
          <span class="feature-icon">🎯</span>
          <div>
            <h3>중첩 라우트</h3>
            <p>복잡한 레이아웃도 쉽게 구성</p>
          </div>
        </div>

        <div class="feature-item">
          <span class="feature-icon">🛡️</span>
          <div>
            <h3>네비게이션 가드</h3>
            <p>페이지 접근 권한 제어</p>
          </div>
        </div>

        <div class="feature-item">
          <span class="feature-icon">⚙️</span>
          <div>
            <h3>히스토리 모드</h3>
            <p>깔끔한 URL 구조 지원</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about {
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

.about-header {
  text-align: center;
  padding: 50px 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 40px;
}

.about-header h1 {
  font-size: 42px;
  color: #2d3748;
  margin-bottom: 15px;
}

.about-header p {
  font-size: 18px;
  color: #718096;
}

.about-content {
  background: white;
  padding: 50px 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.section {
  margin-bottom: 40px;
}

.section h2 {
  font-size: 28px;
  color: #2d3748;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 3px solid #667eea;
}

.section p {
  font-size: 18px;
  color: #4a5568;
  line-height: 1.8;
}

.features {
  display: grid;
  gap: 25px;
  margin-top: 30px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 25px;
  background: #f7fafc;
  border-radius: 12px;
  border-left: 4px solid #667eea;
  transition: all 0.3s;
}

.feature-item:hover {
  transform: translateX(10px);
  background: #edf2f7;
}

.feature-icon {
  font-size: 36px;
  flex-shrink: 0;
}

.feature-item h3 {
  font-size: 20px;
  color: #2d3748;
  margin-bottom: 8px;
}

.feature-item p {
  font-size: 16px;
  color: #718096;
  line-height: 1.6;
}
</style>
