import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Project site: https://albegosu.github.io/unir-masterclass-albertoglez/
// GITHUB_ACTIONS is set by the Pages workflow. Local dev and preview stay at /.
const base = process.env.GITHUB_ACTIONS ? '/unir-masterclass-albertoglez/' : '/'

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [vue()],
})

