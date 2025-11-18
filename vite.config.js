import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Use styled-components as MUI's styling engine instead of the default emotion
      '@mui/styled-engine': '@mui/styled-engine-sc'
    }
  },
})
