import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/LodashTimingDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { onUnmounted, shallowRef, watch } from 'vue'
import { debounce, throttle } from 'lodash-es'
import './example.css'

const text = shallowRef('')
const wait = shallowRef(500)
const inputs = shallowRef(0)
const debouncedRuns = shallowRef(0)
const throttledRuns = shallowRef(0)
const debouncedText = shallowRef('尚未执行')
const throttledText = shallowRef('尚未执行')
let debounced = debounce((value: string) => { debouncedRuns.value += 1; debouncedText.value = value || '空字符串' }, wait.value)
let throttled = throttle((value: string) => { throttledRuns.value += 1; throttledText.value = value || '空字符串' }, wait.value)

function cancel() { debounced.cancel(); throttled.cancel() }
function rebuild() {
  cancel()
  debounced = debounce((value: string) => { debouncedRuns.value += 1; debouncedText.value = value || '空字符串' }, wait.value)
  throttled = throttle((value: string) => { throttledRuns.value += 1; throttledText.value = value || '空字符串' }, wait.value)
}
function change(event: Event) {
  text.value = (event.target as HTMLInputElement).value
  inputs.value += 1
  debounced(text.value)
  throttled(text.value)
}
function reset() {
  cancel()
  text.value = ''
  inputs.value = debouncedRuns.value = throttledRuns.value = 0
  debouncedText.value = throttledText.value = '尚未执行'
}
function flush() { debounced.flush(); throttled.flush() }
watch(wait, rebuild)
onUnmounted(cancel)
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>防抖和节流，有什么不同？</h2><p>连续输入文字，再停下来，比较两种处理方式的执行次数。</p></div><button class="example-button" type="button" @click="reset">清空记录</button></header>
    <div class="example-controls"><label class="example-field">连续输入<input :value="text" type="text" placeholder="试着连续输入几个字符" @input="change" /></label><label class="example-field">等待间隔：{{ wait }} ms<input v-model.number="wait" type="range" min="100" max="1500" step="100" /></label></div>
    <div class="example-actions"><button class="example-button" type="button" @click="flush">立即执行待处理调用</button><button class="example-button" type="button" @click="cancel">取消待处理调用</button></div>
    <div class="example-stats"><div class="example-stat"><h3>原始输入事件</h3><strong>{{ inputs }}</strong><p>{{ text || '尚未输入' }}</p></div><div class="example-stat"><h3>防抖 debounce</h3><strong aria-live="polite">{{ debouncedRuns }}</strong><p>{{ debouncedText }}</p></div><div class="example-stat"><h3>节流 throttle</h3><strong aria-live="polite">{{ throttledRuns }}</strong><p>{{ throttledText }}</p></div></div>
    <p class="example-note">防抖默认在停止输入后执行；节流默认开启 leading 和 trailing。改变间隔、清空或卸载时会取消旧任务。</p>
  </div>
</template>
`},e],guide:[{title:`什么时候选择防抖或节流`,bullets:[`搜索框：通常希望用户停止输入后再执行，适合防抖。`,`滚动位置、拖拽进度：通常希望高频过程中定期执行，适合节流。`,`按钮防重复提交不能只靠防抖，仍需请求状态、幂等性等业务约束。`]},{title:`安装与接入`,paragraphs:[`示例使用可按需导入的 lodash-es；复制组件与 example.css。`],snippet:{name:`安装`,language:`bash`,code:`npm install lodash-es@4.18.1
npm install -D @types/lodash-es@4.17.12`}},{title:`设计思路`,bullets:[`包装函数只创建一次，不要每次输入都重新调用 debounce。`,`把最新参数传给包装函数，避免闭包读取到不符合预期的旧值。`,`改变等待间隔前 cancel 旧任务，再创建新的包装函数。`,`组件卸载时取消延迟任务，防止离开页面后继续写状态。`]},{title:`取消与立即执行`,snippet:{name:`任务控制`,language:`typescript`,code:`const search = debounce((keyword: string) => { /* 执行业务 */ }, 500)
search('vue')
search.cancel() // 取消待处理调用
search.flush()  // 有待处理调用时立即执行`}},{title:`观察演示`,paragraphs:[`快速输入后停顿：防抖次数会明显少于原始事件。节流默认包含 leading 和 trailing，因此可能在开始与最后一次补执行。本例只统计本地事件，不请求接口。`]}]};export{t as default};