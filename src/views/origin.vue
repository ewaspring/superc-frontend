<template>
  <div class="origin-center-wrap">
    <div
      style="margin-bottom: 24px"
      class="column is-half-mobile is-one-third-tablet is-one-fifth-desktop"
    ></div>
    <div class="container is-fluid has-text-centered-desktop">
      <div class="bt">
        <h1 id="ymjbt">原命局决策系统</h1>
      </div>
    </div>
    <div class="center1">

      <div class="YYL-top YYL-top-unique">
        <!--姓名-->
        <p>
          <label for="OriName"> <span class="fontSize">姓名: </span> </label>
          <br />
          <input
            class="input is-info"
            type="text"
            id="OriName"
            name="OriName"
            placeholder="请输入您的姓名"
            v-model="data.oriName"
            maxlength="6"
            size="20"
          />
        </p>

        <!--性别-->
        <p>
          <span class="fontSize">性别：</span>
          <br />
          <input  class="radio" type="radio" id="sex" name="sex" value="1" v-model="data.sex"   @click="nanOrNv(1)"/>
          男

          <input class="radio" type="radio" id="sex" name="sex" value="0" v-model="data.sex"  @click="nanOrNv(0)"/>
          女
        </p>
      </div>

<div class="YYL-super">
      <YYL @getValue="getSonValue"  @getGanzhiValue="getganzhiValue"></YYL>
        <!--身高-->
      <p>
        <span class="fontSize">身高：</span>
        <br />
        <input class="radio" type="radio" name="tx" value="偏小" /> 偏小
        <input class="radio" type="radio" name="tx" value="标准" />标准
        <input class="radio" type="radio" name="tx" value="偏高" />偏高
      </p>

      <p class="help is-info is-marginless" style="line-height: 20px">
        北方男人——
        <br />
        偏小：170cm以下；标准：170cm-175cm；偏高：176cm以上；
        <br />
        南方男人——
        <br />
        偏小：167cm以下；标准：167cm-172cm；偏高：173cm以上；
        <br />
        北方女人——
        <br />
        偏小：160cm以下；标准：160cm-165cm；偏高：166cm以上；
        <br />
        南方女人——
        <br />
        偏小：157cm以下；标准：157cm-162cm；偏高：163cm以上。
        <br />
        <span style="color: red">* &nbsp;</span>请根据您的实际情况精准选择。
      </p>

      <!--臀部特征-->
      <p>
        <span class="fontSize">臀部特征（和自己身材比较）：</span> <br />
        <input class="radio" type="radio" name="tbtz" value="小" v-model="data.tbtz" /> 瘦弱
        <input class="radio" type="radio" name="tbtz" value="中" v-model="data.tbtz" />标准
        <input class="radio" type="radio" name="tbtz" value="大" v-model="data.tbtz" />发达
      </p>
      <!--耳朵特征-->
      <p>
        <span class="fontSize">耳朵特征（大小明显选大小，正常的选正常）：</span>
        <br />
        <input class="radio" type="radio" name="eartz" value="大" v-model="data.eartz" /> 偏大
        <input class="radio" type="radio" name="eartz" value="小" v-model="data.eartz" />偏小

        <input class="radio" type="radio" name="eartz" value="中" v-model="data.eartz" />正常
      </p>

      <p>
        <span class="fontSize">方向（如果没有精准的方向，预测结果的准确性会下降）：</span>
      </p>

      <!--（男士选用）在父亲祖先这边祖坟的什么方向居住工作（学习）：-->
      <p v-show="flagNan" >
        <span style="color: red">*</span>&nbsp;
        <span>（男士选用）在父亲祖先这边祖坟的什么方向居住工作（学习）：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.qiqi_direction"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr1" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--（女士选用）在母亲祖先那边祖坟的什么方向居住工作（学习）-->
      <p v-show="flagNv">
        <span style="color: red">*</span>&nbsp;
        <span >（女士选用）在母亲祖先那边祖坟的什么方向居住工作（学习）：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.haha_direction"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr1" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--（男士选用）在父亲居住地的什么方向居住工作（学习）-->
      <p v-show="flagNan">
        <span style="color: red">*</span>&nbsp;
        <span >（男士选用）在父亲居住地的什么方向居住工作（学习）：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.qiqi_direction_home"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr2" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--（女士选用）在母亲居住地的什么方向居住工作（学习）：-->
      <p v-show="flagNv">
        <span style="color: red">*</span>&nbsp;
        <span >（女士选用）在母亲居住地的什么方向居住工作（学习）：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.haha_direction_home"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr2" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--在自己居住点的什么方向工作（学习）-->
      <p>
        <span style="color: red">*</span>&nbsp;
        <span >在自己居住点的什么方向工作（学习）：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.boku_direction_home"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr2" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--常去自己居住点的什么方向休闲娱乐-->
      <p>
        <span style="color: red">*</span>&nbsp;
        <span >常去自己居住点的什么方向休闲娱乐：</span>

        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.boku_direction_wan"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr2" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
      <!--常去自己工作地点的什么方向休闲娱乐-->
      <p>
        <span style="color: red">*</span>&nbsp;
        <span >常去自己工作地点的什么方向休闲娱乐：</span>
        <br />
        <select
          name="qiqi_direction"
          id="qiqidirection"
          v-model="data.boku_direction_work"
          style="font-size: 10px"
        >
          <option selected>请选择</option>
          <option v-for="item in tiemarr2" :key="item.id" :value="item.title">
            {{ item.title }}
          </option>
        </select>
      </p>
</div>

      <p class="help is-info is-marginless" style="padding-bottom: 10px">
        <span style="color: red">*</span>&nbsp;
        本系统不分析人的死亡时间、智力水平、学历文凭。
      </p>


    </div>

    <div class="has-text-centered">
        <button
          class="b1"
          name="bigyButton"
          type="submit"
          value="bigy"
          @click="submit"
        >
          开始决策
        </button>
    </div>
    <br />
    <br />

  </div>
</template>

<script setup>
import { ref, watch, reactive } from "vue";
import {SolarDay,SolarMonth,LunarYear,LunarMonth,LunarDay,LunarHour,EightChar,SolarTime} from 'tyme4ts';
import dayjs from "dayjs";
import calendarFormatter from "../assets/js/dateChange.js";
import { originall, getbazi } from "../axios/OriginApi.js";
import YYL from "./YYL.vue";
import router from "../router/index.js";
import store from "../store/index.js";
import localStorageObject from "../store/localStorageObject.js";
import {useRoute} from "vue-router";
const tiemarr1 = [
  { id: -1, title: "无" },
  { id: 0, title: "甲" },
  { id: 1, title: "卯" },
  { id: 2, title: "乙" },
  { id: 3, title: "辰" },
  { id: 4, title: "巽" },
  { id: 5, title: "巳" },
  { id: 6, title: "丙" },
  { id: 7, title: "午" },
  { id: 8, title: "丁" },
  { id: 9, title: "未" },
  { id: 10, title: "坤" },
  { id: 11, title: "庚" },
  { id: 12, title: "酉" },
  { id: 13, title: "辛" },
  { id: 14, title: "戌" },
  { id: 15, title: "乾" },
  { id: 16, title: "亥" },
  { id: 17, title: "壬" },
  { id: 18, title: "子" },
  { id: 19, title: "癸" },
  { id: 20, title: "丑" },
  { id: 21, title: "艮" },
  { id: 22, title: "寅" },
  { id: 23, title: "申" },

];
const tiemarr2 = [
  { id: -1, title: "无" },
  { id: 0, title: "甲" },
  { id: 1, title: "卯" },
  { id: 2, title: "乙" },
  { id: 3, title: "辰" },
  { id: 4, title: "巽" },
  { id: 5, title: "巳" },
  { id: 6, title: "丙" },
  { id: 7, title: "午" },
  { id: 8, title: "丁" },
  { id: 9, title: "未" },
  { id: 10, title: "坤" },
  { id: 11, title: "庚" },
  { id: 12, title: "酉" },
  { id: 13, title: "辛" },
  { id: 14, title: "戌" },
  { id: 15, title: "乾" },
  { id: 16, title: "亥" },
  { id: 17, title: "壬" },
  { id: 18, title: "子" },
  { id: 19, title: "癸" },
  { id: 20, title: "丑" },
  { id: 21, title: "艮" },
  { id: 22, title: "寅" },
  { id: 23, title: "申" },

];
const flagNan = ref(false)  // 男
const flagNv = ref(true)    // 女
const data = ref(
  {
    oriName: "",                      // 姓名
    sex: "0",                          // 性别
    ganzhi: "",
    nian: "",
    yue: "",
    ri: "",
    shi: "",
    minutes: "",
    tbtz: "",                       //  臀部特征
    eartz: "",                      //  耳朵特征
    // 开始
    qiqi_direction: "无",        // （男士选用）在父亲祖先这边祖坟的什么方向居住工作（学习）：
    haha_direction: "无",        // （女士选用）在母亲祖先那边祖坟的什么方向居住工作（学习）
    qiqi_direction_home: "无",   // （男士选用）在父亲居住地的什么方向居住工作（学习）
    haha_direction_home: "无",   // （女士选用）在母亲居住地的什么方向居住工作（学习）：
    boku_direction_home: "无",   // 在自己居住点的什么方向工作（学习）
    boku_direction_wan: "无",    // 常去自己居住点的什么方向休闲娱乐
    boku_direction_work: "无",   // 常去自己工作地点的什么方向休闲娱乐
    phone: localStorageObject.getPhone(),
  }
);


const bazi_data = ref({
  nian: "",
  yue: "",
  ri: "",
  shi: "",
});

// 选择 男或女 隐藏与显示
const nanOrNv = async (flag) => {
  // console.log("flag",flag);
  // 1: 男 0： 女
  if(flag == 1){
    flagNan.value = true;
    flagNv.value = false;
  }
  if(flag == 0){
    flagNan.value = false;
    flagNv.value = true;
  }

}

const submit = async () => {
  // debugger
  if (
    data.value.sex === "" ||                          //性别
    data.value.nian === "请选择" ||
    data.value.yue === "" ||
    data.value.ri === "" ||
    data.value.shi === "请选择" ||
    data.value.minutes === "" ||
    data.value.tbtz === "" ||                       //  臀部特征
    data.value.eartz === "" ||                      //  耳朵特征
    data.value.qiqi_direction === "请选择" ||
    data.value.haha_direction === "请选择" ||
    data.value.qiqi_direction_home === "请选择" ||
    data.value.haha_direction_home === "请选择" ||
    data.value.boku_direction_wan === "请选择" ||
    data.value.boku_direction_home === "请选择" ||
    data.value.boku_direction_work === "请选择"
  ) {
    alert("缺少必填内容");
    // console.log(data.value);
    return false;
  } else {
    // console.log("data.value",data.value);

    // return

    originall(data.value).then((res) => {
      if (res.data.code == "0") {
        // alert("决策成功");
        // 清理流年数据和原命局数据
        store.state.liunianResult = "";
        store.state.dayunresult = "";


        store.state.result = res.data.data;
        store.state.name = data.value.oriName;
        store.state.sex = data.value.sex;
        bazi_data.value.nian = data.value.nian;
        bazi_data.value.yue = data.value.yue;
        bazi_data.value.ri = data.value.ri;
        bazi_data.value.shi = data.value.shi;
        router.push({ name: "result", params: {} });
        if (res.data.code == "0") {
          let  personBaZi = res.data.data.personBaZi;
          let parts = personBaZi.split(" ");
          store.state.bazi.nianZhu = parts[0];
          store.state.bazi.yueZhu  = parts[1];
          store.state.bazi.riZhu   = parts[2];
          store.state.bazi.shiZhu  = parts[3];
        } else {
          if (res.data.msg ==='次数已经用完') {
            store.state.showGetVIP = true;
          }
          alert(res.data.msg);
          // 清理数据
          store.state.result = "";
          store.state.name = "";
          store.state.sex = "";
          store.state.bazi.nianZhu = "";
          store.state.bazi.yueZhu = "";
          store.state.bazi.riZhu = "";
          store.state.bazi.shiZhu = "";
        }

        // getbazi(bazi_data.value).then((res) => {
        //   if (res.data.code == "0") {
        //     store.state.bazi.nianZhu = res.data.data.nianZhu;
        //     store.state.bazi.yueZhu = res.data.data.yueZhu;
        //     store.state.bazi.riZhu = res.data.data.riZhu;
        //     store.state.bazi.shiZhu = res.data.data.shiZhu;
        //   } else {
        //     if (res.data.msg ==='次数已经用完') {
        //       store.state.showGetVIP = true;
        //     }
        //     alert(res.data.msg);
        //   }
        // });

        console.log(store.state);
      } else {
        if (res.data.msg ==='次数已经用完') {
          store.state.showGetVIP = true;
        }
        alert(res.data.msg);
      }
    });
  }
};


const getganzhiValue = async (value) => {
  data.value.ganzhi = value;
};
const getSonValue = async (value) => {
  data.value.nian = value.year;
  data.value.yue = value.month;
  data.value.ri = value.day;
  data.value.shi = value.time;
  data.value.minutes = value.minutes;
};

const result = ref();
const name = ref("");


</script>

<style scoped>
@import url("../assets/css/origin.css");

/* 原命决策系统的特殊调整 */
@media screen and (max-width: 768px) {
  .YYL-top-unique {
    width: 80vw !important;
  }
}

.fontSize{
  font-size: 20px;
  font-weight: bold;
}

.radio{
  font-size: 20px;
  transform: scale(1.3);
  padding: 15px;

}

</style>
