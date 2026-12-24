var e={sources:[{name:`src/examples/frontend/DayjsFormatDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import 'dayjs/locale/zh-cn'

dayjs.extend(customParseFormat)

const initialDate = '2026-01-15T14:30'
const initialFormat = 'YYYY-MM-DD HH:mm:ss'
const dateInput = shallowRef(initialDate)
const format = shallowRef(initialFormat)
const presets = [
  { label: '完整日期时间', value: 'YYYY-MM-DD HH:mm:ss' },
  { label: '中文日期与星期', value: 'YYYY年M月D日 dddd' },
  { label: '斜线日期', value: 'YYYY/MM/DD' },
]
const date = computed(() => dayjs(dateInput.value, 'YYYY-MM-DDTHH:mm', true).locale('zh-cn'))
const valid = computed(() => date.value.isValid())
const result = computed(() => {
  if (!valid.value) return '请选择一个有效的日期和时间'
  if (!format.value.trim()) return '请输入格式模板'
  return date.value.format(format.value)
})
const facts = computed(() => [
  { label: '毫秒时间戳', value: valid.value ? String(date.value.valueOf()) : '—' },
  { label: '秒时间戳', value: valid.value ? String(date.value.unix()) : '—' },
  { label: '本地时区偏移', value: valid.value ? date.value.format('Z') : '—' },
])

function reset() {
  dateInput.value = initialDate
  format.value = initialFormat
}
<\/script>

<template>
  <div class="date-demo">
    <div class="demo-heading"><h2>让日期按需要显示</h2><button type="button" class="reset" @click="reset">恢复默认</button></div>
    <p class="demo-description">选择日期，或切换下面的格式模板，结果会实时更新。</p>
    <div class="date-controls"><label>日期与时间<input v-model="dateInput" type="datetime-local" step="60" /></label><label>格式模板<input v-model="format" type="text" placeholder="例如 YYYY-MM-DD" spellcheck="false" /></label></div>
    <div class="presets" role="group" aria-label="日期格式预设"><button v-for="preset in presets" :key="preset.value" type="button" :aria-pressed="format === preset.value" @click="format = preset.value">{{ preset.label }}</button></div>
    <div class="date-result"><span>格式化结果</span><output aria-live="polite" aria-atomic="true">{{ result }}</output></div>
    <dl class="date-facts"><div v-for="fact in facts" :key="fact.label"><dt>{{ fact.label }}</dt><dd>{{ fact.value }}</dd></div></dl>
    <p class="demo-note">使用浏览器本地时区，不进行时区转换。初始日期仅为演示数据；不支持的格式标记会按 Day.js 自身规则处理。</p>
  </div>
</template>

<style scoped>
.date-demo { min-width: 0; color: var(--ink, #23324b); }
.demo-heading { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 15px; }
.demo-heading h2 { margin: 0; font-size: 22px; font-weight: 550; }
.reset { min-height: 40px; padding: 8px 13px; border: 1px solid var(--line, #ddd); border-radius: 8px; color: var(--accent, #3766c6); background: var(--surface, #fff); font: inherit; font-size: 12px; cursor: pointer; }
.demo-description { margin-block: 12px 22px; color: var(--muted, #5d6b82); font-size: 14px; line-height: 1.9; }
.date-controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 17px; }
.date-controls label { display: flex; flex-direction: column; gap: 8px; min-width: 0; color: var(--muted, #5d6b82); font-size: 13px; }
.date-controls input { box-sizing: border-box; width: 100%; min-width: 0; min-height: 46px; padding: 10px 13px; border: 1px solid var(--line, #ddd); border-radius: 9px; color: var(--ink, #23324b); background: var(--paper, #f4f7fb); font: inherit; font-size: 15px; }
.presets { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.presets button { min-height: 38px; padding: 8px 12px; border: 1px solid var(--line, #ddd); border-radius: 7px; color: var(--muted, #5d6b82); background: transparent; font: inherit; font-size: 12px; cursor: pointer; }
.presets button[aria-pressed='true'] { border-color: var(--accent, #3766c6); color: var(--accent, #3766c6); background: var(--soft-accent, #edf2fa); }
.date-result { margin-top: 25px; padding: 22px; border: 1px solid var(--card-line, #d6e0ee); border-radius: 13px; background: var(--soft-accent, #edf2fa); }
.date-result > span { color: var(--muted, #5d6b82); font-size: 12px; }
.date-result output { display: block; margin-top: 10px; color: var(--accent, #3766c6); font-size: clamp(20px, 3vw, 30px); font-weight: 550; line-height: 1.6; overflow-wrap: anywhere; }
.date-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 15px; margin: 23px 0 0; }
.date-facts > div { min-width: 0; padding: 16px; border: 1px solid var(--line, #ddd); border-radius: 10px; }
.date-facts dt { color: var(--muted, #5d6b82); font-size: 12px; }
.date-facts dd { margin: 7px 0 0; font-family: var(--font-mono, monospace); font-size: 14px; overflow-wrap: anywhere; }
.demo-note { margin-top: 20px; color: var(--muted, #5d6b82); font-size: 12px; line-height: 1.9; }
button:focus-visible, input:focus-visible { outline: 2px solid var(--accent, #3766c6); outline-offset: 3px; }
</style>
`}],guide:[{title:`这个案例解决什么问题`,paragraphs:[`把同一时间按不同的展示需求格式化，例如列表中的短日期、详情页的完整日期时间，以及带中文星期的显示。演示区的日期只是固定示例，不代表真实记录。`]},{title:`安装与使用`,paragraphs:[`在 Vue 3.5+、TypeScript 项目中安装 Day.js。将「源码实现」中的组件复制到项目后，通过常规 Vue 组件导入方式使用。`],snippet:{name:`安装依赖`,language:`bash`,code:`npm install dayjs@1.11.23`}},{title:`格式标记与本地化`,bullets:[`YYYY 是四位年份，MM 是月份，DD 是日期。`,`HH 是 24 小时制小时，mm 是分钟，ss 是秒；月份 MM 和分钟 mm 不要混淆。`,`dddd 使用当前实例的语言显示星期。先导入 zh-cn 语言包，再调用实例的 locale("zh-cn")，不改动全局语言设置。`,`使用方括号保留字面量，例如 [日期：]YYYY-MM-DD。未启用插件的扩展标记不会自动生效。`]},{title:`严格解析输入`,paragraphs:[`datetime-local 输入按 YYYY-MM-DDTHH:mm 解析。customParseFormat 插件让格式参数与 strict=true 生效；isValid() 为 false 时，不把 Invalid Date 当作正常结果展示。`],snippet:{name:`严格解析与格式化`,language:`typescript`,code:`const date = dayjs(input, 'YYYY-MM-DDTHH:mm', true).locale('zh-cn')
const result = date.isValid() ? date.format('YYYY年M月D日 dddd') : '无效时间'`}},{title:`时间戳和时区边界`,bullets:[`valueOf() 返回毫秒，unix() 返回秒。向接口传值前必须约定单位。`,`本例使用浏览器本地时区，不执行 UTC 或指定时区转换。不同地区的用户可能得到不同时间戳。`,`跨时区业务应另行约定 UTC、偏移量或时区标识，并按需使用 utc/timezone 插件。`,`原始 Day.js 对象通常不可变；格式化只生成展示字符串，不应把展示格式当作数据库日期格式。`]}]};export{e as default};