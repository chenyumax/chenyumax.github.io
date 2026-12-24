import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/CssGridDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import './example.css'

const width = shallowRef(100)
const minimum = shallowRef(160)
const gap = shallowRef(16)
const cards = ['组件示例', '接口方案', '一段比较长的标题也应该正常换行', '样式布局', '状态设计', '可访问性']
const style = computed(() => ({ width: \`\${width.value}%\`, '--card-min': \`\${minimum.value}px\`, gap: \`\${gap.value}px\` }))
const rule = computed(() => \`grid-template-columns: repeat(auto-fit, minmax(min(100%, \${minimum.value}px), 1fr));\`)
function reset() { width.value = 100; minimum.value = 160; gap.value = 16 }
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>让列数跟随容器，而不是猜设备</h2><p>改变预览容器宽度与卡片最小宽度，观察列数如何自然变化。</p></div><button class="example-button" type="button" @click="reset">恢复默认</button></header>
    <div class="example-controls"><label class="example-field">容器宽度：{{ width }}%<input v-model.number="width" type="range" min="40" max="100" step="5" /></label><label class="example-field">卡片最小宽度：{{ minimum }}px<input v-model.number="minimum" type="range" min="120" max="300" step="10" /></label><label class="example-field">间距：{{ gap }}px<input v-model.number="gap" type="range" min="8" max="28" step="2" /></label></div>
    <div class="grid-stage"><div class="grid-preview" :style="style"><article v-for="(card, index) in cards" :key="card"><span>{{ String(index + 1).padStart(2, '0') }}</span><h3>{{ card }}</h3><p>这是布局演示内容，不是业务统计。</p></article></div></div>
    <pre class="example-json">{{ rule }}</pre>
    <p class="example-note">min(100%, 最小宽度) 让极窄容器也不被撑开。auto-fit 会折叠空轨道；需要按断点精确指定列数时可结合容器查询。</p>
  </div>
</template>

<style scoped>
.grid-stage { width: 100%; min-width: 0; padding-block: 12px; }
.grid-preview { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--card-min)), 1fr)); max-width: 100%; margin-inline: auto; padding: 12px; border: 1px dashed var(--accent, #3766c6); border-radius: 12px; background: var(--paper, #f4f7fb); }
.grid-preview article { min-width: 0; padding: 17px; border: 1px solid var(--line, #ddd); border-radius: 9px; background: var(--surface, #fff); }
.grid-preview span { color: var(--accent, #3766c6); font-family: var(--font-mono, monospace); font-size: 12px; }
.grid-preview h3 { margin-block: 11px 8px; font-size: 15px; font-weight: 500; overflow-wrap: anywhere; }
.grid-preview p { margin: 0; color: var(--muted, #5d6b82); font-size: 12px; line-height: 1.8; overflow-wrap: anywhere; }
</style>
`},e],guide:[{title:`什么时候用这种布局`,paragraphs:[`卡片数量和容器宽度不固定时，让 CSS 计算可以容纳几列，比在 JavaScript 中读取窗口尺寸再手动分配列数更直接。`]},{title:`如何使用`,paragraphs:[`本例不需要第三方布局依赖。复制 Vue 组件和 example.css 到现有 Vue + TypeScript 项目。滑块只是帮助观察变化，真实页面通常由父容器直接决定宽度。`]},{title:`关键规则`,snippet:{name:`自适应轨道`,language:`css`,code:`.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  gap: 16px;
}
.card {
  min-width: 0;
  overflow-wrap: anywhere;
}`}},{title:`设计思路`,bullets:[`auto-fit 自动安排列，并折叠没有内容的空轨道。`,`minmax 定义最小可接受列宽和剩余空间分配方式。`,`min(100%, 最小列宽) 避免小于最小列宽的容器被强行撑开。`,`min-width: 0 允许网格子项收缩；长标题需要独立安排换行策略。`,`需要明确一列、两列、三列的阅读节奏时，使用容器查询比只看 viewport 更合适。`]},{title:`边界`,bullets:[`不要用 overflow-x: hidden 掩盖布局尺寸错误。`,`复杂表格和代码通常应在自己的容器内横向滚动，而不是强制拆字。`,`本例卡片文字属于布局演示，不是实际业务列表。`]}]};export{t as default};