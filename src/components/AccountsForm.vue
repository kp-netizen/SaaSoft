<template>
  <section class="accounts-form">
    <header class="accounts-form__header">
      <div class="accounts-form__header-actions">
        <el-button type="primary" @click="addRecord">
          + <span class="accounts-form__add-label">Добавить запись</span>
        </el-button>
      </div>
    </header>

    <div v-if="!store.hasAccounts" class="accounts-form__empty">
      <p>Пока нет ни одной учётной записи. Нажмите «Добавить запись».</p>
    </div>

    <div v-else class="accounts-form__list">
      <div class="accounts-form__list-header">
        <span class="col-label">Метка</span>
        <span class="col-type">Тип записи</span>
        <span class="col-login">Логин</span>
        <span class="col-password">Пароль</span>
        <span class="col-actions">Действия</span>
      </div>

      <AccountRow
        v-for="account in store.accounts"
        :key="account.id"
        :account="account"
        @save="store.updateAccount"
        @delete="store.deleteAccount"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAccountsStore } from '../stores/accounts'
import AccountRow from './AccountRow.vue'

const store = useAccountsStore()

onMounted(() => store.load())

function addRecord() {
  store.addEmptyAccount()
}
</script>

<style scoped>
.accounts-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.accounts-form__header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.accounts-form__header-actions {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 4px;
}

.accounts-form__add-label {
  margin-left: 6px;
}

.accounts-form__empty {
  padding: 24px;
  border-radius: 8px;
  border: 1px dashed #d1d5db;
  color: #6b7280;
  font-size: 14px;
  text-align: center;
}

.accounts-form__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.accounts-form__list-header {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  gap: 12px;
  padding: 8px 10px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6b7280;
  border-bottom: 1px solid #e5e7eb;
}


@media (max-width: 768px) {
  .accounts-form__list-header {
    display: none;
  }
}
</style>

