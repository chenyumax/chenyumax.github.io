import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/DayjsTimezoneDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import './example.css'

dayjs.extend(customParseFormat)
dayjs.extend(utc)
dayjs.extend(timezone)

const input = shallowRef('2026-07-15T12:00')
const selected = shallowRef('Asia/Shanghai')
const zones = ['UTC', 'Asia/Shanghai', 'Europe/London', 'America/New_York']
const instant = computed(() => dayjs.utc(input.value, 'YYYY-MM-DDTHH:mm', true))
const rows = computed(() => zones.map((zone) => ({ zone, value: instant.value.isValid() ? instant.value.tz(zone).format('YYYY-MM-DD HH:mm:ss Z') : '无效时间' })))
const result = computed(() => instant.value.isValid() ? instant.value.tz(selected.value).format('YYYY-MM-DD HH:mm:ss Z') : '请填写有效的 UTC 时间')
function reset() { input.value = '2026-07-15T12:00'; selected.value = 'Asia/Shanghai' }
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>同一时刻，不同时区</h2><p>输入明确按 UTC 解析，再转换成目标地区的显示时间。</p></div><button class="example-button" type="button" @click="reset">恢复默认</button></header>
    <div class="example-controls"><label class="example-field">UTC 日期与时间<input v-model="input" type="datetime-local" step="60" /></label><label class="example-field">目标时区<select v-model="selected"><option v-for="zone in zones" :key="zone" :value="zone">{{ zone }}</option></select></label></div>
    <div class="example-result"><span>{{ selected }}</span><output aria-live="polite">{{ result }}</output></div>
    <div class="example-table"><table><thead><tr><th>时区</th><th>同一时刻的当地时间</th></tr></thead><tbody><tr v-for="row in rows" :key="row.zone"><td>{{ row.zone }}</td><td>{{ row.value }}</td></tr></tbody></table></div>
    <p class="example-note">时区规则由浏览器 Intl 提供，包含夏令时。这里转换显示时区，不使用 tz(zone, true) 改变实际时刻。</p>
  </div>
</template>
`},e],guide:[{title:`适用场景`,paragraphs:[`国际化应用、跨地区日程、服务端 UTC 时间回显。同一时刻在不同地区的时钟读数不同，但时间戳应保持一致。`]},{title:`安装与插件顺序`,paragraphs:[`复制组件与 example.css。timezone 依赖 utc，先注册 utc，再注册 timezone；严格解析还需要 customParseFormat。`],snippet:{name:`安装`,language:`bash`,code:`npm install dayjs@1.11.23`}},{title:`设计思路`,bullets:[`明确规定输入是 UTC，而不是猜测用户输入属于哪个时区。`,`先得到唯一的时刻，再使用 tz(zone) 转换显示。`,`使用 IANA 时区名称，不手动把纽约写死为 UTC-5，因为夏令时可能改变偏移。`]},{title:`转换与重新解释的区别`,snippet:{name:`保持同一时刻`,language:`typescript`,code:`const instant = dayjs.utc('2026-07-15T12:00', 'YYYY-MM-DDTHH:mm', true)
instant.tz('Asia/Shanghai').format('YYYY-MM-DD HH:mm:ss Z')
// tz(zone, true) 会保留墙上时间，含义不同，不用于这里的转换。`}},{title:`注意事项`,bullets:[`datetime-local 本身不包含时区，所以界面必须说明按什么时区解析。`,`示例依赖现代浏览器的 Intl 时区数据。`,`有夏令时的地区会出现重复或不存在的当地时间，服务端契约应优先传 UTC 或带偏移量的时间。`]}]};export{t as default};