var e={sources:[{name:`src/examples/frontend/EchartsLineDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from 'vue'
import { init, use } from 'echarts/core'
import type { ComposeOption, EChartsType } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import type { LineSeriesOption } from 'echarts/charts'
import { GridComponent, TooltipComponent, AriaComponent } from 'echarts/components'
import type { GridComponentOption, TooltipComponentOption, AriaComponentOption } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([LineChart, GridComponent, TooltipComponent, AriaComponent, CanvasRenderer])
type ChartOption = ComposeOption<LineSeriesOption | GridComponentOption | TooltipComponentOption | AriaComponentOption>

const datasets = {
  week: { label: '一周示例', labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], values: [24, 38, 32, 57, 46, 68, 62] },
  month: { label: '半年示例', labels: ['1月', '2月', '3月', '4月', '5月', '6月'], values: [36, 52, 41, 75, 63, 88] },
}
const dataset = shallowRef<keyof typeof datasets>('week')
const smooth = shallowRef(false)
const filled = shallowRef(false)
const current = computed(() => datasets[dataset.value])
const rows = computed(() => current.value.labels.map((label, index) => ({ label, value: current.value.values[index] })))
const container = useTemplateRef<HTMLDivElement>('chart')
let chart: EChartsType | undefined
let resizeObserver: ResizeObserver | undefined
let themeObserver: MutationObserver | undefined
let motion: MediaQueryList | undefined
let frame: number | undefined

function renderChart() {
  if (!chart || !container.value) return
  const style = getComputedStyle(container.value)
  const color = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
  const ink = color('--muted', '#5d6b82')
  const accent = color('--accent', '#3766c6')
  const line = color('--line', '#dbe2ec')
  const option: ChartOption = {
    animation: !motion?.matches,
    animationDuration: 350,
    animationDurationUpdate: 300,
    backgroundColor: 'transparent',
    aria: { enabled: true },
    grid: { left: 45, right: 22, top: 25, bottom: 40 },
    tooltip: { trigger: 'axis', renderMode: 'richText', backgroundColor: color('--surface', '#fff'), borderColor: line, textStyle: { color: ink }, confine: true },
    xAxis: { type: 'category', data: current.value.labels, boundaryGap: false, axisLabel: { color: ink }, axisLine: { lineStyle: { color: line } }, axisTick: { show: false } },
    yAxis: { type: 'value', axisLabel: { color: ink }, splitLine: { lineStyle: { color: line, type: 'dashed' } } },
    series: [{ name: '示例数值', type: 'line', data: current.value.values, smooth: smooth.value, symbolSize: 7, lineStyle: { width: 3 }, itemStyle: { color: accent }, areaStyle: filled.value ? { opacity: 0.14 } : undefined }],
  }
  chart.setOption(option, { notMerge: true })
}

function resizeChart() {
  if (frame !== undefined) return
  frame = requestAnimationFrame(() => {
    frame = undefined
    if (!container.value?.clientWidth || !container.value.clientHeight) return
    if (!chart) {
      chart = init(container.value, undefined, { renderer: 'canvas' })
      renderChart()
    } else chart.resize()
  })
}

function reset() {
  dataset.value = 'week'
  smooth.value = false
  filled.value = false
}

watch([dataset, smooth, filled], renderChart)
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', renderChart)
  if (container.value) {
    resizeObserver = new ResizeObserver(resizeChart)
    resizeObserver.observe(container.value)
  }
  themeObserver = new MutationObserver(renderChart)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })
  resizeChart()
})
onUnmounted(() => {
  if (frame !== undefined) cancelAnimationFrame(frame)
  resizeObserver?.disconnect()
  themeObserver?.disconnect()
  motion?.removeEventListener('change', renderChart)
  chart?.dispose()
})
<\/script>

<template>
  <div class="chart-demo">
    <div class="chart-heading"><div><h2>一张折线图，从配置到变化</h2><p>下面的数值仅用于演示，不是真实访问量或个人数据。</p></div><button class="reset" type="button" @click="reset">恢复默认</button></div>
    <div class="chart-controls"><label>数据集<select v-model="dataset"><option v-for="(item, key) in datasets" :key="key" :value="key">{{ item.label }}</option></select></label><label class="checkbox"><input v-model="smooth" type="checkbox" />平滑曲线</label><label class="checkbox"><input v-model="filled" type="checkbox" />面积填充</label></div>
    <div ref="chart" class="chart-canvas" role="img" aria-label="示例数值折线图，数值可在下方数据表中查看"></div>
    <details class="data-details"><summary>查看图表数据</summary><div class="data-table"><table><thead><tr><th>类别</th><th>示例数值</th></tr></thead><tbody><tr v-for="row in rows" :key="row.label"><td>{{ row.label }}</td><td>{{ row.value }}</td></tr></tbody></table></div></details>
    <p class="chart-note">图表随容器尺寸与全站配色更新，离开组件时释放实例；系统减少动态效果设置也会同步应用。</p>
  </div>
</template>

<style scoped>
.chart-demo { min-width: 0; color: var(--ink, #23324b); }
.chart-heading { display: flex; align-items: start; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
.chart-heading h2 { margin: 0; font-size: 22px; font-weight: 550; }
.chart-heading p { margin-block: 10px 0; color: var(--muted, #5d6b82); font-size: 13px; line-height: 1.9; }
.reset { min-height: 40px; padding: 8px 13px; border: 1px solid var(--line, #ddd); border-radius: 8px; color: var(--accent, #3766c6); background: var(--surface, #fff); font: inherit; font-size: 12px; cursor: pointer; }
.chart-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 15px 23px; margin-block: 22px; }
.chart-controls label { display: flex; align-items: center; gap: 10px; color: var(--muted, #5d6b82); font-size: 13px; }
.chart-controls select { max-width: 100%; min-height: 40px; padding: 8px 12px; border: 1px solid var(--line, #ddd); border-radius: 8px; color: var(--ink, #23324b); background: var(--paper, #f4f7fb); font: inherit; }
.checkbox { min-height: 40px; cursor: pointer; }
.checkbox input { width: 17px; height: 17px; accent-color: var(--accent, #3766c6); }
.chart-canvas { width: 100%; min-width: 0; height: 340px; border: 1px solid var(--line, #ddd); border-radius: 12px; background: var(--paper, #f4f7fb); }
.data-details { margin-top: 18px; }
.data-details summary { min-height: 40px; color: var(--accent, #3766c6); font-size: 13px; cursor: pointer; }
.data-table { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 9px 12px; border-bottom: 1px solid var(--line, #ddd); text-align: left; }
.chart-note { margin-top: 17px; color: var(--muted, #5d6b82); font-size: 12px; line-height: 1.9; }
button:focus-visible, select:focus-visible, input:focus-visible, summary:focus-visible { outline: 2px solid var(--accent, #3766c6); outline-offset: 3px; }
@media (max-width: 640px) { .chart-canvas { height: 280px; } .chart-heading h2 { font-size: 20px; } }
</style>
`}],guide:[{title:`这个案例解决什么问题`,paragraphs:[`在 Vue 页面里绘制基础折线图，通过控件更改数据、平滑曲线与面积填充。数据固定且明确标注为演示数据，不是实际业务访问量。`]},{title:`安装与按需加载`,paragraphs:[`示例依赖 Vue 3.5+ 和 ECharts 6.1.0。复制「源码实现」中的组件到现有 Vue + TypeScript 项目即可接入。`],snippet:{name:`安装依赖`,language:`bash`,code:`npm install echarts@6.1.0`},bullets:[`从 echarts/core 导入 init/use，而不是在首页加载整个图表库。`,`显式注册 LineChart、GridComponent、TooltipComponent、AriaComponent 和 CanvasRenderer。`,`新增其他图形或组件时，需要同时注册对应实现，只有 TypeScript 类型导入不会注册运行时功能。`]},{title:`配置与更新`,bullets:[`xAxis.data 与 series.data 使用相同长度的标签和值。`,`smooth 控制平滑曲线，areaStyle 控制面积填充。`,`此示例使用 setOption(option, { notMerge: true })，避免关闭面积填充时遗留上一次的配置。`,`实际大数据场景可以采用稳定的 series.id 和有针对性的合并更新，而不是照搬本例的全量配置。`]},{title:`处理容器尺寸与生命周期`,bullets:[`容器必须有确定的宽高。隐藏页签宽度为 0 时，等容器可见后再初始化。`,`ResizeObserver 监听容器变化，通过单帧调度调用 resize()，不仅监听浏览器窗口大小。`,`组件卸载时断开 ResizeObserver、MutationObserver 和媒体监听，并调用 dispose()。`,`不要重复在同一个 DOM 节点上创建未销毁的实例。`]},{title:`主题与可访问性`,paragraphs:[`颜色来自 CSS 变量，并提供独立使用时的默认色。本站主题写入文档根节点，因此示例监听根节点 style 变化后刷新图表；移植到其他主题系统时应调整这一处订阅。`],bullets:[`tooltip 使用 Canvas richText 并限制在图表内，不插入自定义 HTML。`,`图表启用 Aria 组件，同时提供可展开的数据表。`,`系统要求减少动态效果时，将 ECharts 的 animation 关闭。`,`这只是图表配置演示，没有请求远程数据。`]}]};export{e as default};