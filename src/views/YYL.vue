<template>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <div class="YYL-center1">

      <button class="b2"  type="button" value="bigy" @click="selectbz">
        {{ selectT }}
      </button>
      <button v-if="selectb" class="b2"  style="margin-left: 3px" type="button" value="bigy" @click="ganzhichange" >
        确认
      </button>
      <br>
      <div style="margin-bottom: 11px" v-if="selectb">

        <div class="YYLcard">
            <span class="YYL-unit">
                <span>年柱:</span>
                <select class="gcganzhi" v-model="bn_time.gan"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in ganarr" :key="item">{{ item }}</option>
                </select>

                <select class="gcganzhi"  v-model="bn_time.zhi"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in zhiarr" :key="item">{{ item }}</option>
                </select>
            </span>
          <span class="YYL-unit">
                <span>月柱:</span>
                <select class="gcganzhi" v-model="by_time.gan"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in ganarr" :key="item">{{ item }}</option>
                </select>

                <select class="gcganzhi" v-model="by_time.zhi"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in zhiarr" :key="item">{{ item }}</option>
                </select>
            </span>
        </div>

        <div class="YYLcard">
            <span class="YYL-unit">
                <span>日柱:</span>
                <select class="gcganzhi" v-model="br_time.gan"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in ganarr" :key="item">{{ item }}</option>
                </select>

                <select  class="gcganzhi" v-model="br_time.zhi"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in zhiarr" :key="item">{{ item }}</option>
                </select>
            </span>
          <span class="YYL-unit">
                <span>时柱:</span>
                <select class="gcganzhi" v-model="bs_time.gan"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in ganarr" :key="item">{{ item }}</option>
                </select>

                <select class="gcganzhi" v-model="bs_time.zhi" style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in zhiarr" :key="item">{{ item }}</option>
                </select>
            </span>
        </div>

        <div class="YYLcard">
          <span class="YYL-unit">
                <span>八字:</span>
                <select class="gcganzhi-shi" v-model="bztime.bz" @change="ganzhibzchange"  style="font-size: 10px;">
                  <option selected>请选择</option>
                  <option :value="item" v-for="item in ganzhibzarr.ganzhibzarr" :key="item">{{ item }}</option>
                </select>


            </span>
        </div>
        <p class="help is-info is-marginless" style="line-height: 20px;font-size: medium;">
          <span style="color: red;">* &nbsp;</span>选择年柱，月柱，日柱，时柱之后，请点击上方确认，再从八字中选择此八字的具体生辰。
        </p>

      </div>

      <br>
      <div>
        <span class="fontSize">出生时间：</span>
        <input  class="radio" type="radio"  name="yangLiOrYiLi" value="0" v-model="data.yangLiOrYiLi" @click="timeHideOrShow(0)"/> 公历
        <input class="radio"  type="radio"  name="yangLiOrYiLi" value="1" v-model="data.yangLiOrYiLi" @click="timeHideOrShow(1)" /> 阴历
      </div>


      <div class="YangLi" v-show="data.yangliShow">
<!--        <span>出生时间：</span>-->
<!--        <span>公历</span>-->
<!--        <br>-->
        <div class="YYLcard">
            <!--  公历年-->
            <span class="YYL-unit">
                <span class="fontSize2">年:</span>
                <select   @change="change_solarYear"  name="gcYear" id="gcYear" v-model="data.yangliArr.year" style="font-size: 15px;">
                <option  selected>请选择</option>
                    <option    fontSize2 v-for="item in yeararr" :key="item" :value="item" >{{ item }}</option>
                </select>
            </span>
            <!--  公历月-->
            <span class="YYL-unit">
                <span  class="fontSize2">月:</span>
                <select @change="change_solarMonth" name="gcMon" id="gcMon" v-model="data.yangliArr.month" style="font-size: 15px;">
                <option  selected>请选择</option>
                    <option :value="item" v-for="item in data.months">{{ item }}</option>
                </select>
            </span>
            <!--  公历日-->
            <span class="YYL-unit">
                <span  class="fontSize2">日:</span>
                <select @change="change_solarDay" name="gcDate" id="gcDate"  v-model="data.yangliArr.day" style="font-size: 15px;">
                <option  selected>请选择</option>
                    <option :value="item" v-for="item in data.days" :key="item">{{ item }}</option>
                </select>
            </span>
            <!--  公历时-->
            <span class="YYL-unit">
                <span  class="fontSize2">时:</span>
                <select  @change="change_solarHour" name="gcDate" id="gcDate" v-model="data.yangliArr.hour" style="font-size: 15px;">
                <option  selected>请选择</option>
                    <option v-for="(item, index) in data.hour" :key="item" :value="item">
                        {{ item }}
                    </option>
                </select>
            </span>
            <!--  公历分-->
            <span class="YYL-unit">
                  <span  class="fontSize2">分:</span>
                  <select @change="change_solarMinute"  name="gcDate" id="gcDate" v-model="data.yangliArr.minute" style="font-size: 15px;">
                        <option  selected>请选择</option>
                        <option v-for="(item, index) in data.minute" :key="item" :value="item">{{ item }}</option>
                  </select>
            </span>
        </div>
      </div>



      <div class="YinLi"  v-show="data.yinliShow">
<!--        <span>出生时间：</span>-->
<!--        <span>阴历</span>-->
<!--        <br>-->
        <div class="YYLcard">
            <span>
                <span class="fontSize2">年:</span>
                <select  @change="change_lunarYear" name="gcYear" id="gcYear" v-model="data.yinliArr.year"   style="font-size: 15px;">
                    <option  selected>请选择</option>
                    <option v-for="item in yeararr" :key="item" :value="item" >{{ item }}</option>
                </select>
            </span>


            <span>
                <span class="fontSize2">月:</span>
                <select  @change="change_lunarMonth"  name="gcMon" id="gcMon"  v-model="data.yinliArr.month" style="font-size: 15px;">
                    <option  selected>请选择</option>
                    <option :value="item" v-for="item in data.lunarMonths">{{ item }}</option>
                </select>

            </span>

            <span>
                <span class="fontSize2">日:</span>
                <select @change="change_lunarDay"  name="gcDate" id="gcDate"  v-model="data.yinliArr.day" style="font-size: 15px;">
                    <option  selected>请选择</option>
                    <option :value="item" v-for="item in data.lunarDays" :key="item">{{ item }}</option>
                </select>
            </span>

            <span>
                <span class="fontSize2">时:</span>
                <select @change="change_lunarHour"  name="gcDate" id="gcDate" v-model="data.yinliArr.hour" style="font-size: 15px;">
                    <option  selected>请选择</option>
                    <option v-for="(item, index) in data.lunarHour" :key="item" :value="item">{{ item }}</option>
                </select>
            </span>

            <span>
                <span class="fontSize2">分:</span>
                <select @change="change_minute" name="gcDate" id="gcDate" v-model="data.yinliArr.minute" style="font-size: 15px;">
                    <option  selected>请选择</option>
                    <option v-for="(item, index) in data.minute" :key="item" :value="item">{{ item }}</option>
                </select>
            </span>


        </div>
      </div>



    </div>
</template>

<script setup>
import { ref, watch, reactive } from 'vue'
import {SolarDay,SolarMonth,LunarYear,LunarMonth,LunarDay,LunarHour,EightChar,SolarTime} from 'tyme4ts';
import calendarFormatter from '../assets/js/dateChange.js'
import store from "../store/index.js";
import dayjs from "dayjs";
const emit = defineEmits(["getValue","getGanzhiValue"])

const data = ref({
  //阴历的月,日,时
  lunarMonths:['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬','腊'],	// 月份数据
  lunarDays:['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十','十一', '十二', '十三', '十四', '十五','十六', '十七', '十八', '十九', '二十','廿一', '廿二', '廿三', '廿四', '廿五','廿六', '廿七', '廿八', '廿九'],
  lunarHour:['00子','01丑','02丑','03寅','04寅','05卯','06卯','07辰','08辰','09巳','10巳','11午','12午','13未','14未','15申','16申','17酉','18酉','19戌','20戌','21亥','22亥','23子'],
  minute:['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59'],

  //公历数据
  months:['01','02','03','04','05','06','07','08','09','10','11','12'],
  days:['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','24','25','26','27','28','29','30','31'],  //日根据月再次计算
  hour:['00','01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23'],

  yangLiOrYiLi:0,    //选择阳历或者阴历.; 阳历:0   阴历:1   默认阳历
  yangliShow:true,    //默认阳历 显示
  yinliShow:false,     //默认阴历 隐藏
  isRun:false,        // 是否润月
  // 获取的阴历时间
  yinliArr:{
    year:'请选择',
    month:'请选择',
    day:'请选择',
    hour:'请选择',
    minute:'请选择',
  },
  // 获取到阳历时间
  yangliArr:{
    year:'请选择',
    month:'请选择',
    day:'请选择',
    hour:'请选择',
    minute:'请选择',
  }

})

let bn_time = reactive({
  gan: "请选择",
  zhi: "请选择",
})
let by_time = reactive({
  gan: "请选择",
  zhi: "请选择",
})
let br_time = reactive({
  gan: "请选择",
  zhi: "请选择",
})
let bs_time = reactive({
  gan: "请选择",
  zhi: "请选择",
})
let bztime = reactive({
  bz: "请选择",
})
const getSernchEnd =  ()  =>{
  const formattedTimeTemp = dayjs().format('YYYY-MM-DD-HH-mm');
  const dateTemp = formattedTimeTemp.split('-');
  return Number(dateTemp[0]) + 100;
}

const ganzhichange = () => {
  ganzhibzarr.ganzhibzarr.splice(0, ganzhibzarr.ganzhibzarr.length);
  if (bn_time.zhi && bn_time.zhi !== '请选择' && bn_time.gan && bn_time.gan !== '请选择' &&
      by_time.zhi && by_time.zhi !== '请选择' && by_time.gan && by_time.gan !== '请选择' &&
      br_time.zhi && br_time.zhi !== '请选择' && br_time.gan && br_time.gan !== '请选择' &&
      bs_time.zhi && bs_time.zhi !== '请选择' && bs_time.gan && bs_time.gan !== '请选择') {
    let ganzhi = bn_time.gan + bn_time.zhi + ',' + by_time.gan + by_time.zhi + ',' + br_time.gan + br_time.zhi + ',' + bs_time.gan + bs_time.zhi
    let solarTimes= null;
    try {
      let  valuearr = ganzhi.split(',')
      solarTimes = new EightChar(valuearr[0], valuearr[1], valuearr[2], valuearr[3]).getSolarTimes(1801, getSernchEnd());
      // 如果上面的代码成功执行，你可以在这里处理 solarTimes 变量
    } catch (error) {

    }

    if(!solarTimes || solarTimes.length <=0){
      alert("您输入的八字不在可查询范围内，请重新选择哦~");
      return;
    }
    for(let i =0 ; i < solarTimes.length;i ++){
      let solarTime = solarTimes[i];
      let shijina = `${solarTime.getYear()}-${solarTime.getMonth()}-${solarTime.getDay()} ${solarTime.getHour()}:${solarTime.getMinute()}:${solarTime.getSecond()}`;
      shijina = dayjs(shijina).format('YYYY-MM-DD HH:mm:ss');
      ganzhibzarr.ganzhibzarr.push(shijina);
    }
    alert("八字已更新，请选择八字");
  }
}

const ganzhibzchange = () => {
    if (bztime.bz !=='' && bztime.bz !=='请选择') {
      g_time.year = bztime.bz.substring(0,4);
      g_time.month = bztime.bz.substring(5,7);
      g_time.day = bztime.bz.substring(8,10);
      let nongli = calendarFormatter.solar2lunar(parseFloat(g_time.year), parseFloat(g_time.month), parseFloat(g_time.day));
      y_time.year = nongli.lYear
      y_time.month = nongli.lMonth < 10 ? '0' + nongli.lMonth : nongli.lMonth
      y_time.day = nongli.lDay < 10 ? '0' + nongli.lDay : nongli.lDay
      getganzhishi(parseInt( bztime.bz.substring(11,13)));
    }
    emit("getGanzhiValue",  bn_time.gan + bn_time.zhi + ',' + by_time.gan + by_time.zhi + ',' + br_time.gan + br_time.zhi + ',' + bs_time.gan + bs_time.zhi);
    transValue();
}

let ganarr = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
let zhiarr = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
let ganzhibzarr = reactive({
  ganzhibzarr: []
});

let g_time = reactive({
    year: "请选择",
    month: "请选择",
    day: "请选择",
    time: "请选择",
    minutes: "请选择"
})

// 显示阳历 或者阴历
const timeHideOrShow=(item) =>{
  console.log("item==",item);
  // 阳历:0   阴历:1   默认阳历
  data.value.yangLiOrYiLi = item;
  if(item == 0){  // 阳历显示
    data.value.yangliShow = true;
    data.value.yinliShow = false;
  }
  if(item == 1){  // 阴历显示
    data.value.yinliShow = true;
    data.value.yangliShow = false;
  }
}

//1.阴历年改变,修改月的数据
const change_lunarYear = () => {
  // console.log("阴历年改变",  data.value.yinliArr.year)
  help.lnarYearForMonth(data.value.yinliArr.year);
  transValue();
}
//2.阴历月改变,修改日的数据
const change_lunarMonth = () => {
  // console.log("阴历月改变",  data.value.yinliArr.month)
  if(data.value.yinliArr.year == '请选择'){
    alert("请先选择年!")
    return;
  }
  help.lnarMonthForDay(data.value.yinliArr.year,data.value.yinliArr.month);
  transValue();
}
//3.阴历日改变
const change_lunarDay = () => {
  // console.log("阴历日改变",  data.value.yinliArr.day)
  transValue();
}
//4.阴历时改变
const change_lunarHour = () => {
  // console.log("阴历时改变",  data.value.yinliArr.hour)
  transValue();
}
//5.阴历分改变
const change_minute = () => {
  // console.log("阴历分改变",  data.value.yinliArr.minute)
  transValue();
}


//1.阳历年改变
const change_solarYear = () => {
  // console.log("阳历年改变",  data.value.yangliArr.year)
  transValue();
}
//2.阳历月改变
const change_solarMonth = () => {
  // console.log("阳历月改变",  data.value.yangliArr.month)
  if(data.value.yangliArr.year == '请选择'){
    alert("请先选择年!")
    return;
  }
  help.monthForDay(data.value.yangliArr.year,data.value.yangliArr.month);

  transValue();
}
//3.阳历日改变
const change_solarDay = () => {
  // console.log("阳历日改变",  data.value.yangliArr.day)
  transValue();
}
//4.阳历时改变
const change_solarHour = () => {
  // console.log("阳历时改变",  data.value.yangliArr.hour)
  transValue();
}
//5.阳历分改变
const change_solarMinute = () => {
  // console.log("阳历分改变",  data.value.yangliArr.minute)
  transValue();
}





var help = {
  //阴历根据[年]获取到[月]  传入年份  例如:2024年
  lnarYearForMonth(year){
    data.value.lunarMonths = [];  // 先清空月数组
    // console.log("当前的年份是:",year);
    const isMonth = false;  //是否润月标识: true
    const lunarYear = LunarYear.fromYear(year);
    let months = lunarYear.getMonths();
    for(let i=0 ; i < months.length;i++ ){
      const lunarMonth = months[i];
      const month = lunarMonth.getMonthWithLeap();
      data.value.lunarMonths.push(help.monthHander(month))
    }

    //判断当年是否有闰月
    const leapMonth = lunarYear.getLeapMonth();
    if(leapMonth==0){
      // console.log(year,"年没有闰月");
    }
    if(leapMonth !=0){
      // console.log(year,"有闰月,闰月是:",leapMonth);
      const str = help.monthHander(leapMonth);
      data.value.lunarMonths.splice(leapMonth,1,"润"+str);
    }
    // console.log(data.value.lunarMonths);

    // const month = lunarMonth.getMonthWithLeap();

  },
  //阴历根据[月]获取到[日] 传入年和月  2024 '润七'
  lnarMonthForDay(year,month){
    // year = Number(year)
    // month = Number(month)
    // console.log("得到的年,月",year,month);
    //农历年，支持从-1到9999年；参数农历月，支持1到12，如果为闰月的，使用负数，即-3代表闰三月。
    if(month.indexOf('润') === -1){
      month = help.monthHanderRe(month)
      console.log("不是闰月",year,month);
      const lunarMonth = LunarMonth.fromYm(year, month);
      help.lnarMonthForDayList(lunarMonth);
    }else{
      const monthStr = month.replace("润","");
      month = help.monthHanderRe(monthStr)
      console.log("是闰月",monthStr,year,-month);
      // 闰月传负数
      const lunarMonth = LunarMonth.fromYm(year, -month);
      help.lnarMonthForDayList(lunarMonth);
    }
  },
  // 根据农历月, 获取当月的天数
  lnarMonthForDayList(lunarMonth){
    data.value.lunarDays = [];
    const dayList = lunarMonth.getDays();
    for(let i =1 ; i <= dayList.length; i++){
      const lunarDay = dayList[i-1];
      const day = lunarDay.getDay();
      if(i == 1){data.value.lunarDays.push("初一")}
      if(i == 2){data.value.lunarDays.push("初二")}
      if(i == 3){data.value.lunarDays.push("初三")}
      if(i == 4){data.value.lunarDays.push("初四")}
      if(i == 5){data.value.lunarDays.push("初五")}
      if(i == 6){data.value.lunarDays.push("初六")}
      if(i == 7){data.value.lunarDays.push("初七")}
      if(i == 8){data.value.lunarDays.push("初八")}
      if(i == 9){data.value.lunarDays.push("初九")}
      if(i == 10){data.value.lunarDays.push("初十")}
      if(i == 11){data.value.lunarDays.push("十一")}
      if(i == 12){data.value.lunarDays.push("十二")}
      if(i == 13){data.value.lunarDays.push("十三")}
      if(i == 14){data.value.lunarDays.push("十四")}
      if(i == 15){data.value.lunarDays.push("十五")}
      if(i == 16){data.value.lunarDays.push("十六")}
      if(i == 17){data.value.lunarDays.push("十七")}
      if(i == 18){data.value.lunarDays.push("十八")}
      if(i == 19){data.value.lunarDays.push("十九")}
      if(i == 20){data.value.lunarDays.push("二十")}
      if(i == 21){data.value.lunarDays.push("廿一")}
      if(i == 22){data.value.lunarDays.push("廿二")}
      if(i == 23){data.value.lunarDays.push("廿三")}
      if(i == 24){data.value.lunarDays.push("廿四")}
      if(i == 25){data.value.lunarDays.push("廿五")}
      if(i == 26){data.value.lunarDays.push("廿六")}
      if(i == 27){data.value.lunarDays.push("廿七")}
      if(i == 28){data.value.lunarDays.push("廿八")}
      if(i == 29){data.value.lunarDays.push("廿九")}
      if(i == 30){data.value.lunarDays.push("三十")}
    }
  },

  // 阴历确认时间
  yinliQueRen(){
    // 阴历数据完成: 2033 五 初七 04寅 05
    // console.log("阴历数据完成:",data.value.yinliArr.year,data.value.yinliArr.month,data.value.yinliArr.day,data.value.yinliArr.hour,data.value.yinliArr.minute)
    let monthTemp = data.value.yinliArr.month
    if(monthTemp.indexOf('润') === -1){
      data.value.isRun = false;
    }else{
      monthTemp =  monthTemp.replace("润","");
      data.value.isRun = true;  //是否闰月
    }
    //1. 获取到阴历数据
    const year =  data.value.yinliArr.year
    let months = help.monthHanderRe(monthTemp);
    const days = help.lnarDayRe(data.value.yinliArr.day);
    const hour = String(data.value.yinliArr.hour).substring(0, 2)
    const minute =  data.value.yinliArr.minute
    const queRenShiJian =`${year}-${months}-${days} ${hour}:${minute}:00`;
    console.log("阴历数据:",queRenShiJian)
    // 处理润月
    if(data.value.isRun){
      months = -Number(months)
    }

    //2. 获取到阳历数据
    const lunarHour = LunarHour.fromYmdHms(Number(year), months, Number(days), Number(hour), Number(minute), 0);
    let solarTime = lunarHour.getSolarTime();
    let yangli = `${solarTime.getYear()}-${solarTime.getMonth()}-${solarTime.getDay()} ${solarTime.getHour()}:${solarTime.getMinute()}:${solarTime.getSecond()}`
    yangli = dayjs(yangli).format('YYYY-MM-DD HH:mm:ss');

    console.log("阳历数据:",yangli)
    // 安装阳历年 的数据
    g_time.year = solarTime.getYear()
    g_time.month = solarTime.getMonth()
    g_time.day = solarTime.getDay()
    g_time.time = solarTime.getHour()
    g_time.minutes = solarTime.getMinute()

    // 安装阴历年 的数据
    y_time.year = year
    y_time.month = months
    y_time.day = days
    y_time.time = hour
    y_time.minutes = minute
  },
  // 阳历确认时间
  yangliQueRen(){
    console.log("阴历数据完成:",data.value.yangliArr.year,data.value.yangliArr.month,data.value.yangliArr.day,data.value.yangliArr.hour,data.value.yangliArr.minute)
    const solarTime =SolarTime.fromYmdHms(data.value.yangliArr.year,data.value.yangliArr.month,data.value.yangliArr.day,data.value.yangliArr.hour,data.value.yangliArr.minute,0);
    const lunarHour = solarTime.getLunarHour()
    //一. 获取阴历数据
    //处理润月
    let month = Number(lunarHour.getMonth())
    let monthTemp="";
    if(month < 0){
      month = Math.abs(month);
      data.value.isRun=true;
      monthTemp = monthTemp+"润"
    }else{
      data.value.isRun=false;
    }
    monthTemp = monthTemp+help.monthHander(Number(month));
    let dayTemp = help.lnarDay(Number(lunarHour.getDay()));
    let hourTemp = help.hourHander(lunarHour.getHour());
    let yinli = `${lunarHour.getYear()}年-${monthTemp}月-${dayTemp} ${hourTemp}时:${lunarHour.getMinute()}分:${lunarHour.getSecond()}秒`

    console.log("阴历:",yinli)


    // 安装阳历年 的数据  g_time   y_time
    g_time.year = data.value.yangliArr.year
    g_time.month = data.value.yangliArr.month
    g_time.day = data.value.yangliArr.day
    g_time.time = data.value.yangliArr.hour
    g_time.minutes = data.value.yangliArr.minute

    // 安装阴历年 的数据
    y_time.year = lunarHour.getYear()
    y_time.month = monthTemp
    y_time.day = dayTemp
    y_time.time = hourTemp
    y_time.minutes = lunarHour.getMinute()


    // console.log(g_time,y_time)

  },

  //[阳历]月,根据月获取到当月的天数
  monthForDay(year,month){
    console.log("获取的年和月是：",year,month);
    const solarMonth = SolarMonth.fromYm(Number(year), Number(month));
    const dayCount = solarMonth.getDayCount();  //获取当月的天数
    // console.log("当月天数：",dayCount,year,month);
    data.value.days = []  //清空天的数组
    // 获取每个月的天数 ，并补0
    for (let i = 1; i <= dayCount; i++) {
      data.value.days.push(String(i).padStart(2, '0'))
    }
  },
  lnarDay(i){
    if(i == 1){return "初一"}
    else if(i == 2){return "初二"}
    else if(i == 3){return "初三"}
    else if(i == 4){return "初四"}
    else if(i == 5){return "初五"}
    else if(i == 6){return "初六"}
    else if(i == 7){return "初七"}
    else if(i == 8){return "初八"}
    else if(i == 9){return "初九"}
    else if(i == 10){return "初十"}
    else if(i == 11){return "十一"}
    else if(i == 12){return "十二"}
    else if(i == 13){return "十三"}
    else if(i == 14){return "十四"}
    else if(i == 15){return "十五"}
    else if(i == 16){return "十六"}
    else if(i == 17){return "十七"}
    else if(i == 18){return "十八"}
    else if(i == 19){return "十九"}
    else if(i == 20){return "二十"}
    else if(i == 21){return "廿一"}
    else if(i == 22){return "廿二"}
    else if(i == 23){return "廿三"}
    else if(i == 24){return "廿四"}
    else if(i == 25){return "廿五"}
    else if(i == 26){return "廿六"}
    else if(i == 27){return "廿七"}
    else if(i == 28){return "廿八"}
    else if(i == 29){return "廿九"}
    else if(i == 30){return "三十"}

  },
  lnarDayRe(i){
    if(i == '初一'){return 1}
    else if(i == '初二'){return 2}
    else if(i == '初三'){return 3}
    else if(i == '初四'){return 4}
    else if(i == '初五'){return 5}
    else if(i == '初六'){return 6}
    else if(i == '初七'){return 7}
    else if(i == '初八'){return 8}
    else if(i == '初九'){return 9}
    else if(i == '初十'){return 10}
    else if(i == '十一'){return 11}
    else if(i == '十二'){return 12}
    else if(i == '十三'){return 13}
    else if(i == '十四'){return 14}
    else if(i == '十五'){return 15}
    else if(i == '十六'){return 16}
    else if(i == '十七'){return 17}
    else if(i == '十八'){return 18}
    else if(i == '十九'){return 19}
    else if(i == '二十'){return 20}
    else if(i == '廿一'){return 21}
    else if(i == '廿二'){return 22}
    else if(i == '廿三'){return 23}
    else if(i == '廿四'){return 24}
    else if(i == '廿五'){return 25}
    else if(i == '廿六'){return 26}
    else if(i == '廿七'){return 27}
    else if(i == '廿八'){return 28}
    else if(i == '廿九'){return 29}
    else if(i == '三十'){return 30}

  },

  hourHander(hour){

    if(hour == 0){return '00子'}
    else if(hour == 1){return '01丑'}
    else if(hour == 2){return '02丑'}
    else if(hour == 3){return '03寅'}
    else if(hour == 4){return '04寅'}
    else if(hour == 5){return '05卯'}
    else if(hour == 6){return '06卯'}
    else if(hour == 7){return '07辰'}
    else if(hour == 8){return '08辰'}
    else if(hour == 9){return '09巳'}
    else if(hour == 10){return '10巳'}
    else if(hour == 11){return '11午'}
    else if(hour == 12){return '12午'}
    else if(hour == 13){return '13未'}
    else if(hour == 14){return '14未'}
    else if(hour == 15){return '15申'}
    else if(hour == 16){return '16申'}
    else if(hour == 17){return '17酉'}
    else if(hour == 18){return '18酉'}
    else if(hour == 19){return '19戌'}
    else if(hour == 20){return '20戌'}
    else if(hour == 21){return '21亥'}
    else if(hour == 22){return '22亥'}
    else if(hour == 23){return '23子'}


  },

  // 进行翻转
  monthHanderRe(month){
    let result = ""
    if(month == '正'){
      result = 1;
    }else if(month == '二'){
      result = 2;
    }else if(month == '三'){
      result = 3;
    }else if(month == '四'){
      result = 4;
    }else if(month == '五'){
      result = 5;
    }else if(month == '六'){
      result = 6
    }else if(month == '七'){
      result = 7;
    }else if(month == '八'){
      result = 8;
    }else if(month == '九'){
      result = 9;
    }else if(month == '十'){
      result = 10;
    }else if(month == '冬'){
      result = 11;
    }else if(month == '腊'){
      result = 12;
    }else{
      result = month;
    }
    return result;
  },

  monthHander(month){
    let result = "";
    if(month == 1){
      result = '正';
    }else if(month == 2){
      result = '二';
    }else if(month == 3){
      result = '三';
    }else if(month == 4){
      result = '四'
    }else if(month == 5){
      result = '五';
    }else if(month == 6){
      result = '六'
    }else if(month == 7){
      result = '七'
    }else if(month == 8){
      result = '八'
    }else if(month == 9){
      result = '九'
    }else if(month == 10){
      result = '十'
    }else if(month == 11){
      result = '冬'
    }else if(month == 12){
      result = '腊'
    }else{
      result = month;
    }
    return result;
  },

}




// 点击事件触发emit，去调用我们注册的自定义事件getValue,并传递value参数至父组件
const transValue = () => {
   // console.log("-111-->",data.value)
  // console.log("阴历数据完成:",data.value.yinliArr.year,data.value.yinliArr.month,data.value.yinliArr.day,data.value.yinliArr.hour,data.value.yinliArr.minute)

  if(data.value.yangLiOrYiLi == 1){ // 阴历    // 阳历:0   阴历:1   默认阳历
    if(data.value.yinliArr.year == '请选择' || data.value.yinliArr.month == '请选择'  || data.value.yinliArr.day == '请选择' || data.value.yinliArr.hour == '请选择' || data.value.yinliArr.minute == '请选择' ){
      return;
    }
    help.yinliQueRen();  // 确认到阴历的数据

  }
  if(data.value.yangLiOrYiLi == 0){ // 阳历    // 阳历:0   阴历:1   默认阳历
    if(data.value.yangliArr.year == '请选择' || data.value.yangliArr.month == '请选择'  || data.value.yangliArr.day == '请选择' || data.value.yangliArr.hour == '请选择' || data.value.yangliArr.minute == '请选择' ){
      return;
    }
    help.yangliQueRen();  // 确认到阳历的数据

  }


    emit("getValue", g_time);

    store.state.yingli=y_time.year+'年' + y_time.month + '月' + y_time.day + '日'
    store.state.yangli=g_time.year+'年' + g_time.month + '月' + g_time.day + '日'
}

let y_time = reactive({
    year: "请选择",
    month: "请选择",
    day: "请选择",
    time: "请选择",
    minutes: "请选择"
})

let isrun = ref(false)

const fn = (year) => {
    var a1 = (year % 4 == 0) && (year % 100 != 0) //条件1
    var a2 = (year % 400 == 0) //条件2

    if (a1 || a2) {
        return true
    } else {
        return false
    }
}







const isiOSDevice = ()  => {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  return /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
}

let dayarr = ref([])
let ydayarr = ref([])

watch(() => g_time.month, (newval, oldval) => {

    dayarr.value = []
    let num = new Date(parseFloat(g_time.year), parseFloat(newval), 0).getDate();

    for (let i = 0; i < num; i++) {
        dayarr.value.push(String(i + 1));
    }
})
watch(() => y_time.month, (newval, oldval) => {

    ydayarr.value = []
    let num = new Date(parseFloat(y_time.year), parseFloat(newval), 0).getDate();

    for (let i = 0; i < num; i++) {
        ydayarr.value.push(i + 1)
    }
})


const getYearBetween = (start, end) => {
    var result = [];
    if (isiOSDevice()) {
      start = start.replace(/-/g, '/');
      end = end.replace(/-/g, '/');
    }
    //使用传入参数的时间
    var startTime = new Date(start);
    var endTime = new Date(end);

    while (endTime - startTime >= 0) {
        //获取年:份
        let year = String(startTime.getFullYear());
        //加入数组
        result.push(year);
        //更新日:期
        startTime.setFullYear(startTime.getFullYear() + 1);
    }
    return result;
}
let yeararr = getYearBetween('1900-1-1', (new Date().getFullYear() + 10) + '-' + parseInt(new Date().getMonth() + 1) + '-' + new Date().getDate()).reverse();




const selectb = ref(false);
const selectT = ref("选择八字");
const selectbz =  ()  =>{
  selectb.value =!selectb.value;
  selectT.value =  selectb.value ? "取消八字" : "选择八字";
  if (!selectb.value) {
    bn_time.gan = '请选择';
    by_time.gan = '请选择';
    br_time.gan = '请选择';
    bs_time.gan = '请选择';

    bn_time.zhi = '请选择';
    by_time.zhi = '请选择';
    br_time.zhi = '请选择';
    bs_time.zhi = '请选择';
  }
}

const getganzhishi =  (ganzhishi)  =>{
  if (ganzhishi >=1 && ganzhishi< 3) {
    y_time.time = 1;
  }
  if (ganzhishi >=3 && ganzhishi< 5) {
    y_time.time = 3;
  }
  if (ganzhishi >=5 && ganzhishi< 7) {
    y_time.time = 5;
  }
  if (ganzhishi >=7 && ganzhishi< 9) {
    y_time.time = 7;
  }
  if (ganzhishi >=9 && ganzhishi< 11) {
    y_time.time = 9;
  }
  if (ganzhishi >=11 && ganzhishi< 13) {
    y_time.time = 11;
  }
  if (ganzhishi >=13 && ganzhishi< 15) {
    y_time.time = 13;
  }
  if (ganzhishi >=15 && ganzhishi< 17) {
    y_time.time = 15;
  }
  if (ganzhishi >=17 && ganzhishi< 19) {
    y_time.time = 17;
  }
  if (ganzhishi >=19 && ganzhishi< 21) {
    y_time.time = 19;
  }
  if (ganzhishi >=21 && ganzhishi< 23) {
    y_time.time = 21;
  }
  if (ganzhishi >=23  || ganzhishi< 1) {
    y_time.time = 23;
  }
}
</script>

<style lang="scss" scoped>
/* 原命决策系统的特殊调整 */
@media screen and (max-width: 768px) {
  .YYL-unit {
    margin-top: 10px;
  }
}

.YYLcard {
    display: flex;
    flex-direction: row;
    margin: 0 auto;
    @media only screen and (max-width: 1030px) {
    flex-direction: column;
    }
}
.YYL-unit{
    color: black;
  display: flex;
  flex-direction: row;
}
.YYL-unit-select{
    font-size: 1px;
}
.b2 {
  position: relative;
  display: inline-block;
  margin: 0 auto;
  padding: 3px 9px;
  text-align: center;
  font-family: SYHT;
  font-size: 16px;
  letter-spacing: 1px;
  text-decoration: none;
  color: #fefefe;
  background: #6694e1;
  cursor: pointer;
  transition: ease-out 0.5s;
  border: 2px solid #6694e1;
  border-radius: 25px;
  box-shadow: inset 0 0 0 0 #5bdee3;
}

.b2:hover {
  color: white;
  box-shadow: inset 0 -100px 0 0 #5bdee3;

  border: 2px solid #5bdee3;
  border-radius: 25px;
}

.b2:active {
  transform: scale(0.9);
}

.YYL-center1{
    width: 544px;
  }

@media screen and (max-width: 700px) {
  .YYL-center1{
    width: auto;
  }
}

#gcYear {
    background-color: azure;
    width: 70px;
    height: 30px;
    border-radius: 10px;
    border: 2px dashed lightcoral;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;
}

#gcYear:hover {
    background-color: aquamarine;

}

.gcganzhi {
  background-color: azure;
  width: 70px;
  height: 30px;
  border-radius: 10px;
  border: 2px dashed lightcoral;
  margin-right: 9px;
  margin-top: 12px;
  margin-left: 10px;
}

.gcganzhi:hover {
  background-color: aquamarine;

}

.gcganzhi-shi {
  background-color: azure;
  border-radius: 10px;
  height: 30px;
  width: 150px;
  border: 2px dashed lightcoral;
  margin-top: 10px;
  margin-left: 10px;
  margin-bottom: 10px;

}

.gcTime-shi:hover {
  background-color: aquamarine;
}


#gcMon {
    background-color: azure;
    border-radius: 10px;
    height: 30px;
    border: 2px dashed lightcoral;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;

}

#gcMon:hover {
    background-color: aquamarine;
}


#gcDate {
    background-color: azure;
    width: 70px;
    border-radius: 10px;
    height: 30px;
    border: 2px dashed lightcoral;
    margin-top: 5px;
    margin-right: 10px;
    margin-left: 5px;

}

#gcDate:hover {
    background-color: aquamarine;
}

#gcTime {
    background-color: azure;
    border-radius: 10px;
    height: 30px;
    width: 150px;
    border: 2px dashed lightcoral;
    margin-top: 5px;
    margin-left: 5px;

}

#gcTime:hover {
    background-color: aquamarine;
}

#lcYear {
    background-color: cornsilk;
    width: 70px;
    height: 30px;
    border-radius: 10px;
    border: 2px dashed lightcoral;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;

}

#lcYear:hover {
    background-color: mistyrose;
}

#lcMon {
    background-color: cornsilk;
    border-radius: 10px;
    height: 30px;
    border: 2px dashed lightcoral;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;

}

#lcMon:hover {
    background-color: mistyrose;
}

#lcDate {
    background-color: cornsilk;
    width: 70px;
    height: 30px;
    border-radius: 10px;
    border: 2px dashed lightcoral;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;

}

#lcDate:hover {
    background-color: mistyrose;
}

#lcTime {
    background-color: cornsilk;
    border-radius: 10px;
    height: 30px;
    border: 2px dashed lightcoral;
    width: 150px;
    margin-right: 10px;
    margin-top: 5px;
    margin-left: 5px;

}

#lcTime:hover {
    background-color: mistyrose;
}

.fontSize{
  font-size: 20px;
  font-weight: bold;
}
.fontSize2{
  //width: 60px;
  font-weight: bold;
  padding-top: 10px;
  display:inline-block;
  text-align:center;
}

.fontSize3{
  font-size: 30px;
}

.radio{
  font-size: 20px;
  transform: scale(1.3);
  padding: 15px;

}
</style>