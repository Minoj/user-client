<script setup>
import {useStore} from "vuex";
import {useRoute} from "vue-router";
import {computed, onMounted} from "vue";

const route = useRoute();
const store = useStore();

const item = computed(() => store.getters['news/getCurrentNews']);
onMounted(() => {
  const id = route.params.id; // URL dan ID ni olamiz (/news/5 bo'lsa, 5 ni oladi)
  store.dispatch('news/fetchNewsById', id);
});
</script>

<template>
  <div class="container mt-5 px-0 px-md-3" style="max-width: 850px;">
    <div v-if="!item" class="text-center py-5">
      <div class="spinner-grow text-primary" role="status"></div>
      <p class="mt-3 text-muted fw-light">Ma'lumot yuklanmoqda...</p>
    </div>

    <article v-else class="bg-white border rounded-4 p-4 p-md-5 shadow-sm">
      <h1 class="fw-bold text-dark mb-3" style="letter-spacing: -0.5px; line-height: 1.2;">
        {{ item.theme }}
      </h1>

      <div class="d-flex align-items-center gap-3 text-secondary small mb-4 pb-3 border-bottom">
        <div class="d-flex align-items-center">
          <i class="bi bi-person-circle me-1"></i> <span class="fw-medium text-dark">{{ item.createdBy?.email }}</span>
        </div>
        <div class="vr text-secondary opacity-25"></div> <div class="d-flex align-items-center">
        <i class="bi bi-calendar3 me-1"></i>
        <span>{{ new Date(item.createdAt).toLocaleDateString('uz-UZ') }}</span>
      </div>
      </div>

      <div class="news-body">
        <p class="lead fw-semibold text-dark mb-4 text-clamp" style="font-size: 1.15rem;">
          {{ item.description }}
        </p>

        <div class="main-text text-muted" style="white-space: pre-wrap; line-height: 1.8; font-size: 1.05rem;">
          {{ item.text }}
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.news-body {
  line-height: 1.8;
}
.text-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 4.5em;
}
</style>