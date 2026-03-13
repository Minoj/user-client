<script setup>
import {useStore} from "vuex";
import {computed, onMounted} from "vue";

const store = useStore();

const newsList = computed(() => store.getters['news/allNews']);
onMounted(() => {
  store.dispatch('news/fetchNews');
})

</script>

<template>
  <div class="container py-4">
    <nav class="navbar bg-white border-bottom mb-4">
      <div class="container-fluid">
        <router-link to="/" class="navbar-brand text-primary fw-bold fs-4">
          Top News
        </router-link>
      </div>
    </nav>

    <div class="row g-4">
      <div v-for="item in newsList" :key="item.id" class="col-xl-6 col-lg-12">
        <div class="card news-card h-100 shadow-sm overflow-hidden bg-white">
          <div class="row g-0 h-100">

            <div class="col-sm-4">
              <div class="h-100 position-relative">
                <img :src="item.image || 'https://storage.kun.uz/source/thumbnails/_medium/11/RLaLoqiS8dPnXAyqLSU6CU5tjfP8EvGP_medium.jpg'"
                     class="w-100 h-100"
                     style="object-fit: cover; min-height: 180px;"
                     alt="...">
              </div>
            </div>

            <div class="col-sm-8 border-start-sm">
              <div class="card-body d-flex flex-column h-100 justify-content-between p-3 p-md-4">

                <div>
                  <h5 class="card-title-truncate mb-2 text-dark">
                    {{ item.theme }}
                  </h5>

                  <router-link
                      :to="{ name: 'ContentPage', params: { id: item.id } }"
                      class="description-truncate text-decoration-none d-block mb-3">
                    {{ item.description }}
                  </router-link>
                </div>

                <div class="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
                  <div class="text-secondary small d-flex align-items-center">
                    <i class="bi bi-clock me-1"></i>
                    {{ new Date(item.createdAt).toLocaleString('uz-UZ', {

                    timeZone: 'Asia/Tashkent',

                    hour12: false }) }}
                  </div>
                  <router-link :to="{ name: 'ContentPage', params: { id: item.id } }"
                               class="btn btn-link btn-sm text-primary p-0 text-decoration-none fw-bold">
                    Batafsil →
                  </router-link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.description-truncate {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 0.95rem;
  color: #4b5563;
  line-height: 1.5;
  height: 4.5em;
}

.card-title-truncate {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-weight: 700;
  line-height: 1.3;
  height: 2.6em;
}

.news-card {
  transition: transform 0.2s ease, shadow 0.2s ease;
  border: none;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}
</style>