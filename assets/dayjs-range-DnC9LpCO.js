import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/DayjsRangeDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import isBetween from 'dayjs/plugin/isBetween'
import './example.css'

dayjs.extend(customParseFormat)
dayjs.extend(isBetween)

const start = shallowRef('2026-01-01')
const end = shallowRef('2026-01-31')
const target = shallowRef('2026-01-01')
const bounds = shallowRef<'[]' | '()' | '[)' | '(]'>('[]')
const parsed = computed(() => ({
  start: dayjs(start.value, 'YYYY-MM-DD', true),
  end: dayjs(end.value, 'YYYY-MM-DD', true),
  target: dayjs(target.value, 'YYYY-MM-DD', true),
}))
const valid = computed(() => Object.values(parsed.value).every((date) => date.isValid()) && !parsed.value.start.isAfter(parsed.value.end, 'day'))
const result = computed(() => {
  if (!valid.value) return '请填写有效日期，并确保开始日期不晚于结束日期'
  return parsed.value.target.isBetween(parsed.value.start, parsed.value.end, 'day', bounds.value) ? '目标日期在区间内' : '目标日期不在区间内'
})
const distance = computed(() => valid.value ? \`\${parsed.value.end.diff(parsed.value.start, 'day')} 天\` : '—')

function reset() {
  start.value = '2026-01-01'
  end.value = '2026-01-31'
  target.value = '2026-01-01'
  bounds.value = '[]'
}
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>日期是否落在指定区间？</h2><p>调整边界规则，观察恰好等于开始或结束日期时的判断。</p></div><button class="example-button" type="button" @click="reset">恢复默认</button></header>
    <div class="example-controls"><label class="example-field">开始日期<input v-model="start" type="date" /></label><label class="example-field">结束日期<input v-model="end" type="date" /></label><label class="example-field">目标日期<input v-model="target" type="date" /></label><label class="example-field">区间边界<select v-model="bounds"><option value="[]">[] 包含两端</option><option value="()">() 不包含两端</option><option value="[)">[) 包含开始</option><option value="(]">(] 包含结束</option></select></label></div>
    <div class="example-result"><span>按“天”判断</span><output aria-live="polite">{{ result }}</output></div>
    <div class="example-stats"><div class="example-stat"><h3>起止日期差值</h3><strong>{{ distance }}</strong><p>这里是差值，不是包含首尾两天的天数。</p></div><div class="example-stat"><h3>当前边界</h3><strong>{{ bounds }}</strong><p>方括号包含边界，圆括号排除边界。</p></div></div>
    <p class="example-note">日期仅为示例。业务中应先约定按日历日还是精确时间比较，以及是否包含结束日期。</p>
  </div>
</template>
`},e],guide:[{title:`适用场景`,paragraphs:[`活动日期判断、查询区间校验、日期范围筛选。相比直接比较展示字符串，使用明确的时间单位和边界规则更容易维护。`]},{title:`安装与接入`,paragraphs:[`在 Vue 3 + TypeScript 项目中安装 Day.js。复制组件与同目录的 example.css，源码内已注册所需插件。`],snippet:{name:`安装`,language:`bash`,code:`npm install dayjs@1.11.23`}},{title:`设计思路`,bullets:[`先用 customParseFormat 严格解析，排除无效日期。`,`先验证开始日期不晚于结束日期，再判断目标日期是否属于区间。`,`isBetween 的第三个参数明确为 day，第四个参数控制两端是否包含。`,`diff 返回起止差值，不等于“首尾都算上”的日历天数。`]},{title:`边界写法`,snippet:{name:`包含边界`,language:`typescript`,code:`target.isBetween(start, end, 'day', '[]') // 包含两端
target.isBetween(start, end, 'day', '[)') // 包含开始，排除结束`}},{title:`注意事项`,bullets:[`等于边界、起止相同、日期反向、空输入都应明确处理。`,`按日历日比较与按毫秒比较不是同一需求。`,`跨时区业务先统一时区，再进行区间判断；本例使用浏览器本地日期。`]}]};export{t as default};