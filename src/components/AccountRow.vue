<template>
  <div class="account-row">
    <div class="account-row__grid">
      <el-form-item label="Метка" :error="errors.label" class="account-row__item account-row__item--label">
        <el-input
          v-model="labelStr"
          placeholder="пример: админ; офис"
          :maxlength="LIMITS.LABEL_MAX_LENGTH"
          @blur="blur('label')"
        />
      </el-form-item>

      <el-form-item label="Тип записи" :error="errors.type" class="account-row__item account-row__item--type">
        <el-select
          v-model="local.type"
          placeholder="Выберите тип"
          class="account-row__type-select"
          @change="onTypeChange"
        >
          <el-option
            v-for="opt in ACCOUNT_TYPE_OPTIONS"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="Логин" :error="errors.login" class="account-row__item account-row__item--login">
        <el-input
          v-model="local.login"
          placeholder="Обязательное поле"
          :maxlength="LIMITS.LOGIN_MAX_LENGTH"
          @blur="blur('login')"
        />
      </el-form-item>

      <el-form-item
        v-if="local.type === ACCOUNT_TYPE_LOCAL"
        label="Пароль"
        :error="errors.password"
        class="account-row__item account-row__item--password"
      >
        <el-input
          v-model="pwd"
          type="password"
          show-password
          placeholder="Обязательное поле"
          :maxlength="LIMITS.PASSWORD_MAX_LENGTH"
          @blur="blur('password')"
        />
      </el-form-item>
    </div>

    <div class="account-row__actions">
      <el-button type="danger" link @click="remove">Удалить</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import type { Account } from '../types/account'
import { ACCOUNT_TYPE_LDAP, ACCOUNT_TYPE_LOCAL, ACCOUNT_TYPE_OPTIONS, LIMITS } from '../constants'
import { labelsToStr, strToLabels } from '../utils/labels'
import { validateAccount, hasValidationErrors, type AccountValidationErrors } from '../utils/validation'

const props = defineProps<{ account: Account }>()

const emit = defineEmits<{
  (e: 'save', value: Account): void
  (e: 'delete', id: string): void
}>()

const local = reactive<Account>({ ...props.account })
const labelStr = ref(labelsToStr(local.labels))
const pwd = ref(local.password ?? '')

const errors = reactive<AccountValidationErrors>({ label: '', type: '', login: '', password: '' })

watch(() => props.account, (next) => {
  Object.assign(local, next)
  labelStr.value = labelsToStr(next.labels)
  pwd.value = next.password ?? ''
})

function runValidation() {
  const next = validateAccount({
    labelStr: labelStr.value,
    type: local.type,
    login: local.login,
    password: pwd.value,
  })
  Object.assign(errors, next)
  return !hasValidationErrors(next)
}

function blur(field: 'label' | 'login' | 'password') {
  if (field === 'label' && !labelStr.value) errors.label = ''
  if (!runValidation()) return
  send()
}

function onTypeChange() {
  if (local.type === ACCOUNT_TYPE_LDAP) {
    pwd.value = ''
    errors.password = ''
  }
  if (!runValidation()) return
  send()
}

function send() {
  emit('save', {
    ...local,
    labels: strToLabels(labelStr.value),
    password: local.type === ACCOUNT_TYPE_LOCAL ? pwd.value : null,
  })
}

function remove() {
  emit('delete', local.id)
}
</script>

<style scoped>
.account-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 10px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
}

.account-row__grid {
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 12px;
}

.account-row__item :deep(.el-form-item__label) {
  font-size: 12px;
}

/* Видимость текста в select типа записи */
.account-row__type-select :deep(.el-input__wrapper),
.account-row__type-select :deep(.el-input__inner) {
  color: #303133;
}
.account-row__type-select :deep(.el-select__placeholder) {
  color: #909399;
}

@media (max-width: 768px) {
  .account-row {
    flex-direction: column;
  }

  .account-row__grid {
    grid-template-columns: 1fr;
  }

  .account-row__actions {
    justify-content: flex-start;
  }
}
</style>
