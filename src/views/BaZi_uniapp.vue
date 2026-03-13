<template>

  
      <!-- 内嵌页面 -->
      <iframe 
        src="https://www.shandobako.com/destiny-map/#/pages/bazi/Home"
        frameborder="0"
        class="iframe-content"
      ></iframe>


  </template>
  
  <script>
  export default {
    name: 'BaZi_uniapp'
  }
  </script>
  
  <style scoped>
  .iframe-content {
    width: 100%;
    height: calc(100vh); /* 根据导航栏/底部栏高度调整 */
  }
  </style>