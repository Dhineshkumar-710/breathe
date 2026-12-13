import { defineConfig } from 'vitest/config'; import react from '@vitejs/plugin-react';
export default defineConfig({base:'/breathe/',plugins:[react()],test:{environment:'jsdom'}});
