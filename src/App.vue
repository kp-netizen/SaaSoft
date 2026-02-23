<template>
  <div class="app-root">
    <main class="app-main">
      <h1 class="app-title">Учетные записи</h1>
      <AccountsForm />
    </main>
  </div>
</template>

<script setup lang="ts">
import AccountsForm from './components/AccountsForm.vue'
</script>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 16px;
  background: #f3f4f6;
}

.app-main {
  width: 100%;
  max-width: 100%;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  padding: 24px 28px 32px;
  box-sizing: border-box;
}

.app-title {
  margin: 0 0 24px;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 600;
  color: #111827;
}
</style>
