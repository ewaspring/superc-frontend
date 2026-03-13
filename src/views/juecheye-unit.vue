<template>

    <div  class="result-Page-unit1"
         v-for="item in props.datas"
    :background-color="red"
    :style="{backgroundColor:background(item.historyType)}"


    >
       <div class="result-Page-unit"   @click="handleCheck(item.historyId,item.userName)">
         <span :class="isszrs(item.historyType) ? 'unit-title':'unit-titleszrs' ">时空坐标 {{ isszrstext(item.historyType) }}</span>
         <span v-if="isszrs(item.historyType) " class="unit-name"> 姓名:{{ item.userName }}</span>
         <span class="center"></span>
         <span v-if="isszrs(item.historyType)" class="time-location">
            <img  src="../assets/img/juecheye/location.png" class="time-location-img">
            <span class="time-location-font">
                {{ item.subjectBazi }}
            </span>
        </span>
         <span class="time">
            预知时间:{{ item.historyTime }}
        </span>

       </div>

      <div class="deleteStyle"    @click = deleteItem(item)>
          <span class="delete "  > </span>
      </div>

    </div>
    
    
</template>

<script setup>
import { computed, ref, watch, reactive, onMounted } from 'vue'
import { getId ,deleteHistoryById} from '../axios/OriginApi.js'
import store from "../store/index.js";
import router from "../router/index.js";
import {useGlobalStore} from "@/stores/global.js";

const props = defineProps({
    //子组件接收父组件传递过来的值
    datas:undefined,
})
// 点击删除
const deleteItem = (item) => {
  console.log("item:",item)
  console.log("item:",item.historyId)
  // debugger
  deleteHistoryById(item.historyId).then((res) => {
        if(confirm('确定要删除吗')==true){
          alert(res.data.data)
          location.reload();
        }




  }
  ).finally((err) => {
    // submintbtn.value = false这里错误之后执行的行为
    // alert(res.data.msg)
  })


};


const global = useGlobalStore();
const handleCheck = (historyId,userName) => {
    getId(historyId).then((res) => {


          store.state.time = res.data.data.decisionTime;
          store.state.sex= res.data.data.gender;   //性别 1：男 0： 女
          store.state.name= userName;
          // console.log(store.state.name);
          const  historyType =  res.data.data.historyType
          if (historyType && (historyType=== '流年运气' || historyType=== '近期运气')) {
            store.state.luckAnalysisResult7=res.data.data;
            global.luckValue=historyType;
            router.push({path:"/luckAnalysisResult7",params:{}});
            return;
          }
          const parts = res.data.data.personBaZi.split(' ');
          // debugger;
          store.state.yingli = res.data.data.lunnarBirth;
          store.state.yangli = res.data.data.solarBirth;


          // return
          if (historyType && historyType=== '大运报告') {
            store.state.dayunresult=res.data.data;
            store.state.bazi.nianZhu = parts[0];
            store.state.bazi.yueZhu  = parts[1];
            store.state.bazi.riZhu   = parts[2];
            store.state.bazi.shiZhu  = parts[3];
            store.state.dayunTime= res.data.data.daYun
            router.push({name:"dayunResult",params:{}});
            return;
          }
          if (historyType && historyType=== '流年报告') {
            store.state.liunianResult=res.data.data;
            store.state.bazi.nianZhu = parts[0];
            store.state.bazi.yueZhu  = parts[1];
            store.state.bazi.riZhu   = parts[2];
            store.state.bazi.shiZhu  = parts[3];
            store.state.dayunTime= res.data.data.daYun;
            store.state.liunianTime= res.data.data.liuNian;
            router.push({name:"liunianResult",params:{}});
            return;
          }
          if (historyType && (historyType=== '原命局报告' || historyType=== '原命题报告')) {
            store.state.result=res.data.data;
            store.state.bazi.nianZhu = parts[0];
            store.state.bazi.yueZhu  = parts[1];
            store.state.bazi.riZhu   = parts[2];
            store.state.bazi.shiZhu  = parts[3];
            router.push({name:"result",params:{}});
            return;
          }



        }
    ).finally((err) => {
      // submintbtn.value = false这里错误之后执行的行为
      // alert(res.data.msg)
    })
  };

const background = (historyType) => {

  let color;
  if (historyType == '原命局报告' || historyType == '原命题报告') {
    color = '#dee2ff'
  }else if (historyType == '大运报告') {
    color = '#ffe6de'
  }else if (historyType == '流年报告') {
    color = '#defff7'
  }else if (historyType == '流年运气') {
    color = '#ffff9e'
  } else {
    color = '#e6ffbb'
  }
  return color;
};

const isszrstext = (historyType) => {
  let text = false;
  if (historyType == '原命局报告' || historyType == '原命题报告' || historyType == '大运报告' || historyType == '流年报告') {
    text = historyType;
  }
  if (historyType == '流年运气' ) {
    text = "数测人生 流年运气报告";
  }
  if ( historyType == '近期运气' ) {
    text = "数测人生 近期运气报告";
  }
  return text;
};

const isszrs = (historyType) => {
  let flag = false;
  if (historyType == '原命局报告' || historyType == '原命题报告' || historyType == '大运报告' || historyType == '流年报告') {
    flag = true;
  }
  if (historyType == '流年运气' || historyType == '近期运气' ) {
    flag = false;
  }
  return flag;
};
</script>
  
<style scoped>


.time {
    font-size: 12px;
    padding-left: 30px;
    width: 260px;
    white-space: nowrap;
    @media only screen and (max-width: 1110px) {
        padding-left: 0px;
        padding-top: 10px;
        font-size:16px
    }
}

.time-location-font {
    padding-left: 10px;
    color: #f8ce5b;
    font-size: 16px;
    font-weight: 500;
    @media only screen and (max-width: 1110px) {
        padding-left: 5px;
        font-size: 17px;
    }
}

.time-location-img {
    width: 20px;
    height: 20px;
    @media only screen and (max-width: 1110px) {
        margin-left: 5px;
        width: 30px;
        height: 30px;
        border-radius: 21px;
    }
}

.time-location {
    padding-left: 10px;
    width: 200px;
    height: 24px;
    background-color: white;
    border-radius: 16px;
    display: flex;
    align-items: center;
    /* 垂直居中 */

    @media only screen and (min-width: 1110px) and (max-width: 1580px) {
        margin-left: 60px;
    }

    @media only screen and (max-width: 1110px) {
        margin-top:10px;
        margin-left: 0px;
        width: 220px;
        height: 30px;
        border-radius: 12px;
    }
}
.center {
  flex: 1;
  @media only screen and (max-width: 1110px) {
        display: none;
    }
}
.unit-name {
    padding-left: 30px;
    font-size: 12px;
    color: black;
    @media only screen and (max-width: 1110px) {
        margin-top:5px;
        padding-left:0px;
        font-size:16px
    }
}

.unit-title {
    color: #495bb5;
    font-size: 15px;
    font-weight: 600;
    width: 145px;
    @media only screen and (max-width: 1110px) {
        padding-top: 20px;
        font-size:20px;
        width: 190px;
    }
}

.unit-titleszrs {
  color: #495bb5;
  font-size: 15px;
  font-weight: 600;
  width: 245px;
  @media only screen and (max-width: 1110px) {
    padding-top: 20px;
    font-size:20px;
    width: 190px;
  }
}
.result-Page-unit1{
  display: flex;
  justify-content: space-between;

}
.deleteStyle{
  /*width: 80px;*/
  display: flex;
  justify-content: center;
  align-content: center;


  /*padding-right: 10px;*/
  /*padding-left: 10px;*/

  margin-left: 10px;
  margin-right: 10px;
  margin-top: 30px;

  /*margin-right: 30px;*/
  /*display: flex;*/

  /*margin-top: 10px ,10px;*/
}

.result-Page-unit {

    display: flex;
    justify-content: center;
    flex-grow: 1;

    padding-right: 20px;
    padding-left: 40px;
    color: rgb(98, 97, 97);
    height: 40px;
    border-radius: 15px;


    /*display: flex;*/
    /*align-items: center;*/
    /*!* 垂直居中 *!*/
    margin-left: 10px;
    margin-right: 20px;
    margin-top: 20px;
    box-shadow:
        0.1px 0.5px 0.9px rgba(0, 0, 0, 0.05),
        1px 4px 7px rgba(0, 0, 0, 0.1);
    ;
}

.delete {
  /*display: flex;*/
  /*align-items: center;*/
  /* 垂直居中 */
  /*border-top-left-radius: 0px;*/
  /*border-bottom-left-radius: 0px;*/
  /*border-top-right-radius: 100px;*/
  /*border-bottom-right-radius: 100px;*/
  /*font-size: 15px;*/
  /*color: white;*/
  /*width: 200px;*/
  /*!*height: 30px;*!*/
  /*!*margin-left: 20px;*!*/
  /*padding-left: 7px;*/
  background-color: red;
}

@media only screen and (max-width: 1110px) {
    .result-Page-unit {
        flex-direction: column; /* Standard syntax */
        -ms-flex-direction: column; /* For IE10 */
        -webkit-flex-direction: column; /* 适用于较老的WebKit浏览器 */
        padding-left:20px;
        height: 170px;
        margin-top:40px
    }
}

</style>