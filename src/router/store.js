import {createStore} from "vuex";
import news from './news.js'

export default createStore({
    modules: {
        news,
    }
})