import axios from "./dayunIndex";


// 判断VIP会员是否到期
export const getVipTimeOut = () => {
    return axios.get('/vip/getVipTimeOut')
}


export const dayunAll = (data) =>{
    return axios.post('/dayun/all',data)
}


