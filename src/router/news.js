import axios from "axios";

export default {
    namespaced: true,
    state: {
        allNews: [],
        currentNews: null,
    },
    actions: {
        fetchNewsById({ commit }, id) {
            const token = localStorage.getItem('token');
            return axios.get(`http://localhost:8501/api/yangiliklars/${id}`, {
                headers: { 'Accept': 'application/ld+json',
                    'Authorization': token ? `bearer ${token}` : ''}
            })
                .then(response => {
                    console.log("content ", response.data)
                    commit('SET_CURRENT_NEWS', response.data);
                    return response;
                });
        },
        fetchNews({commit}) {
            const token = localStorage.getItem('token');
            return new Promise((resolve, reject) => {
                axios.get('http://localhost:8501/api/yangiliklars', {
                    headers: {
                        'Accept': 'application/ld+json',
                        'Authorization': token ? `bearer ${token}` : ''
                    }
                })
                    .then(response => {
                        const newsList = response.data['member'];
                        commit('set_news', newsList);
                        resolve(response);
                    })
                    .catch(error => {
                        console.error("Yangiliklarni olishda xato:", error);
                        reject(error);
                    });
            });
        }
    },
    mutations: {
        SET_CURRENT_NEWS(state, data) {
            state.currentNews = data;
        },
        set_news(state, data) {
            state.allNews = data;
        }
    },
    getters: {
        allNews: (state) => state.allNews,
        getCurrentNews: (state) => state.currentNews
    }
}