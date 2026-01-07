<!-- src/App.vue -->

<template>
  <div id="app">
    <!-- 네비게이션 메뉴 -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">My App</div>
        <div class="nav-links">
          <router-link to="/">홈</router-link>
          <router-link to="/about">소개</router-link>
          <router-link :to="{ name: 'user', params: { id: 123 } }"> 사용자 프로필 </router-link>
        </div>
      </div>
    </nav>

    <!-- 라우트 매칭된 컴포넌트가 렌더링되는 영역 -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- 공통 푸터 -->
    <footer class="footer">
      <p>&copy; 2024 My App</p>
    </footer>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f7fa;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 네비게이션 */
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: white;
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  gap: 10px;
}

.nav-links a {
  padding: 10px 20px;
  text-decoration: none;
  color: white;
  border-radius: 8px;
  transition: all 0.3s;
  font-weight: 500;
}

.nav-links a:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

/* 활성화된 링크 */
.nav-links a.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

.nav-links a.router-link-exact-active {
  background: white;
  color: #667eea;
}

/* 메인 컨텐츠 */
.main-content {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 20px;
}

/* 푸터 */
.footer {
  background: #2d3748;
  color: white;
  text-align: center;
  padding: 30px 20px;
  margin-top: auto;
}

.footer p {
  opacity: 0.8;
  font-size: 14px;
}
</style>
