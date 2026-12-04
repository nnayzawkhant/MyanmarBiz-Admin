import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET || 'https://myanmarbiz-back.wasmer.app',
          changeOrigin: true,
        },
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'mui-icons', test: /node_modules[\\/]@mui[\\/]icons-material[\\/]/, priority: 10 },
              { name: 'mui-x-grid', test: /node_modules[\\/]@mui[\\/]x-data-grid[\\/]/, priority: 8 },
              { name: 'charts', test: /node_modules[\\/](recharts|d3-[^\\/]+)[\\/]/, priority: 7 },
              { name: 'mui', test: /node_modules[\\/]@mui[\\/]/, priority: 5 },
              { name: 'framework', test: /node_modules[\\/](react|react-dom|scheduler|react-redux|@reduxjs[\\/])/, priority: 3 },
            ],
          },
        },
      },
    },
  }
})
