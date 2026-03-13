import axios from 'axios'
import publicUrl from "./base";
import { ElMessage,ElLoading,ElNotification  } from 'element-plus'
import Cookies from 'js-cookie'
import router from "../router/index.js";
// import localStorageObject from "../store/localStorageObject.js";
const service = axios.create({
    baseURL: publicUrl
})

let loading ;
// 添加请求拦截器
service.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    let token = Cookies.get('token')
    // let phone = Cookies.get('phone')

    if(token){
        config.headers.token = token;
        // config.headers.phone = phone;
        // console.log("index:", config.headers.token)

    }
    // loading = ElLoading.service({
    //   lock: false,
    //   text: 'Loading',
    //   background: 'rgba(0, 0, 0, 0)',
    // })
    return config;
}, function (error) {

    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
service.interceptors.response.use(function (response) {
    // console.log("1",response,response.data.code,response.data.msg);
    //1. 单点登录中的重复登录
    if(response.data.code == 555){
        alert(response.data.msg)
        router.push({path: '/login'})       //跳到首页
        return;
    }

    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    // loading.close()

    return response;
}, function (error) {
    console.log("1error",error);
    loading.close()
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    ElNotification({
        title: 'Error',
        message: error.response.statusText,
        type: 'error',
    })
    return Promise.reject(error);
});

export default service