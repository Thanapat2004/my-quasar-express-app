<template>
  <q-page class="bg-grey-1 flex flex-center q-pa-md">
    <div class="full-width" style="max-width: 800px">
      <!-- Header Section -->
      <div class="row items-center justify-between q-mb-xl">
        <div>
          <div class="text-h4 text-weight-bold text-primary q-mb-xs">
            Task Manager
          </div>
          <div class="text-subtitle1 text-grey-7">
            Express + Prisma + Supabase
          </div>
        </div>
        <q-btn
          push
          color="primary"
          icon="refresh"
          label="Reload"
          :loading="loading"
          @click="fetchTasks"
          class="q-px-lg q-py-sm rounded-borders"
        />
      </div>

      <!-- Error Message -->
      <q-banner
        v-if="errorMessage"
        rounded
        class="bg-red-1 text-red-9 q-mb-lg shadow-1"
      >
        <template v-slot:avatar>
          <q-icon name="error" color="red" />
        </template>
        {{ errorMessage }}
      </q-banner>

      <!-- Loading State -->
      <div v-if="loading" class="row justify-center q-py-xl">
        <q-spinner-dots color="primary" size="3em" />
      </div>

      <!-- Empty State -->
      <div
        v-else-if="tasks.length === 0"
        class="text-center q-py-xl text-grey-6"
      >
        <q-icon name="assignment" size="4em" class="q-mb-md opacity-50" />
        <div class="text-h6">ยังไม่มีงานในระบบ</div>
        <div>ลองสร้างงานใหม่ผ่าน API หรือ Postman</div>
      </div>

      <!-- Task Grid -->
      <div v-else class="row q-col-gutter-md">
        <div
          v-for="(task, index) in tasks"
          :key="task.id"
          class="col-12 col-sm-6"
        >
          <q-card
            class="my-card cursor-pointer transition-all hover:shadow-lg"
            v-ripple
            flat
            bordered
            style="animation: fadeIn 0.5s ease-out backwards"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <q-card-section>
              <div class="row items-start no-wrap">
                <div class="col">
                  <div class="text-h6 text-weight-bold text-grey-9 ellipsis">
                    {{ task.title }}
                  </div>
                  <div class="text-caption text-grey-6 q-mt-xs">
                    {{ new Date(task.createdAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) }}
                  </div>
                </div>
                <div class="col-auto">
                  <q-chip
                    size="sm"
                    :color="index % 2 === 0 ? 'teal-1' : 'purple-1'"
                    :text-color="index % 2 === 0 ? 'teal-9' : 'purple-9'"
                    class="text-weight-bold"
                  >
                    Active
                  </q-chip>
                </div>
              </div>
            </q-card-section>

            <q-separator inset />

            <q-card-section class="q-pt-sm">
              <div class="text-body2 text-grey-8" style="min-height: 40px">
                {{ task.description || 'ไม่มีรายละเอียด' }}
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<style scoped>
.my-card {
  transition: all 0.3s ease;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.my-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1) !important;
  border-color: var(--q-primary);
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
</style>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

// อ่านค่าจาก quasar.config → env.API_URL
const API_URL = process.env.API_URL || 'http://localhost:3000';

const tasks = ref([]);
const loading = ref(false);
const errorMessage = ref('');

const fetchTasks = async () => {
  loading.value = true;
  errorMessage.value = '';

  try {
    const res = await axios.get(API_URL + '/api/tasks');
    tasks.value = res.data; // backend ส่ง array โดยตรง
  } catch (err) {
    console.error('API /api/tasks error:', err);
    errorMessage.value = 'โหลดงานจากฐานข้อมูลไม่สำเร็จ';
  } finally {
    loading.value = false;
  }
};

onMounted(fetchTasks);
</script>
