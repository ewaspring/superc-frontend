import axios from "./OriginIndex";


/**
 *  获取 微信支付的二维码
 * @param data
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
export const wx_pay_native = (data) =>{
    return axios.post('/pay/wx/pay-native',data)

}

/**
 *  获取 支付宝支付的二维码
 * @param data
 * @returns {Promise<axios.AxiosResponse<any>>}
 */
export const ali_pay_native = (data) =>{
    return axios.post('/py/ali/pay-native',data)


}








