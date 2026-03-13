import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from 'node:url'
import Components from "unplugin-vue-components/vite";
import AutoImport from "unplugin-auto-import/vite";
export default defineConfig({
  server: {
    host: true,
    https: false,
    port: 5173,
    proxy: {
      // "/api": {
      //   target: "http://127.0.0.1:8080",
      //   changeOrigin: true,
      //   rewrite: (path) => path.replace(/^\/api/, ""),
      // },
      // "/schedule": {
      //   target: "http://chino.39nat.com/schedule",
      //   changeOrigin: true,
      //   rewrite: (path) => path.replace(/^\/schedule/, ""),
      // },
      // "/ipJson.jsp": {//IP获取接口跨域
      //   target: "http://whois.pconline.com.cn/ipJson.jsp",
      //   changeOrigin: true,
      //   rewrite: (path) => path.replace(/^\/ipJson.jsp/, ""),
      // },

      /** 数测人生用的代理 */
      '/api': {
        target: 'https://www.shandobako.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    }
  },
    define:{
      //destiny-map 子站路径，供 iframe 使用
        __DESTINY_MAP_IFRAME_URL__ : JSON.stringify(  '/destiny-map/')

    },
  plugins: [
    vue(),
    AutoImport({
      include: [/\.[tj]sx?$/, /\.vue$/, /\.vue\?vue/],
      dts: true,
      imports: ["vue", "vue-router", "pinia"],
    }),
	Components({
		dts: true,
		dirs: ['src/components'],
		extensions: ['vue', 'jsx', 'tsx', 'ts', 'js'],
		resolvers: [
		],
	})
  ]
});
