import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,vue}'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  js.configs.recommended,
  pluginVue.configs['flat/recommended'],
  {
    rules: {
      // Se conservan los nombres del proyecto original (Characters, Pagination)
      'vue/multi-word-component-names': 'off',
    },
  },
])
