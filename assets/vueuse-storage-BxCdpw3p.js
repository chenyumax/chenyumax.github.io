import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/VueUseStorageDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { useStorage } from '@vueuse/core'
import './example.css'

interface Preferences { nickname: string; density: 'comfortable' | 'compact'; showHint: boolean }
const defaults: Preferences = { nickname: '访客', density: 'comfortable', showHint: true }
const storageError = shallowRef('')
const preferences = useStorage<Preferences>('chenyu.example.preferences', { ...defaults }, undefined, {
  mergeDefaults: true,
  onError: () => { storageError.value = '浏览器存储暂不可用，当前修改仅保留在内存中。' },
})
const preview = computed(() => JSON.stringify(preferences.value, null, 2))
function reset() { preferences.value = { ...defaults } }
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>让偏好设置跨刷新保留</h2><p>使用独立的示例存储键，不修改网站主题，也不会上传你的输入。</p></div><button class="example-button" type="button" @click="reset">恢复默认</button></header>
    <div class="example-controls"><label class="example-field">显示昵称<input v-model="preferences.nickname" type="text" maxlength="30" /></label><label class="example-field">列表密度<select v-model="preferences.density"><option value="comfortable">宽松</option><option value="compact">紧凑</option></select></label></div>
    <label class="example-switch"><input v-model="preferences.showHint" type="checkbox" />显示提示文字</label>
    <div class="settings-preview" :class="{ compact: preferences.density === 'compact' }"><h3>你好，{{ preferences.nickname || '访客' }}</h3><p v-if="preferences.showHint">刷新本页后，昵称、列表密度和此开关会从本地存储恢复。</p><ul><li>组件封装</li><li>接口联调</li><li>样式整理</li></ul></div>
    <pre class="example-json">{{ preview }}</pre>
    <p v-if="storageError" class="example-error" role="status">{{ storageError }}</p>
    <p class="example-note">存储键：chenyu.example.preferences。不要用本地存储保存密码或其他敏感信息。</p>
  </div>
</template>

<style scoped>
.settings-preview { margin-top: 17px; padding: 20px; border: 1px solid var(--line, #ddd); border-radius: 12px; background: var(--paper, #f4f7fb); }
.settings-preview h3 { margin: 0; font-size: 18px; font-weight: 500; overflow-wrap: anywhere; }
.settings-preview p { margin: 10px 0 0; color: var(--muted, #5d6b82); font-size: 13px; line-height: 1.9; }
.settings-preview ul { display: grid; gap: 12px; margin: 16px 0 0; padding: 0; list-style: none; }
.settings-preview li { padding: 14px 16px; border: 1px solid var(--line, #ddd); border-radius: 8px; background: var(--surface, #fff); font-size: 14px; }
.settings-preview.compact ul { gap: 6px; }
.settings-preview.compact li { padding-block: 7px; }
</style>
`},e],guide:[{title:`适用场景`,paragraphs:[`本地显示偏好、列表密度和非敏感草稿。useStorage 将响应式状态与浏览器存储连接起来，避免到处手动调用 JSON.stringify 和 setItem。`]},{title:`安装与接入`,paragraphs:[`复制组件和 example.css。VueUse API 从 @vueuse/core 导入，Vue 的 computed/shallowRef 仍从 vue 导入。`],snippet:{name:`安装`,language:`bash`,code:`npm install @vueuse/core@14.4.0`}},{title:`设计思路`,bullets:[`使用独立存储键 chenyu.example.preferences，避免覆盖全站主题或其他功能。`,`通过 mergeDefaults 合并新版本默认字段，减少配置结构扩展时的缺失字段。`,`展示设置预览，让数据变化和 UI 变化对应起来，而不是只展示一段 JSON。`,`存储不可用时使用 onError 给出提示，当前状态仍能在内存中使用。`]},{title:`持久化不等于安全存储`,bullets:[`不要把密码、长期凭证或敏感个人数据放进 localStorage。`,`存储内容可被用户或同源脚本修改，复杂配置应额外做结构校验和版本迁移。`,`此示例使用默认深度监听；数据量很大时应考虑写入频率和存储容量。`,`恢复默认会保存默认值，不等于清除所有浏览器数据。`]}]};export{t as default};