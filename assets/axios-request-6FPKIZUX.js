import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/AxiosRequestDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue'
import axios from 'axios'
import { localAdapter } from './axiosLocalAdapter'
import './example.css'

const client = axios.create({ adapter: localAdapter, timeout: 1200 })
const query = shallowRef('frontend')
const delay = shallowRef(700)
const scenario = shallowRef('success')
const loading = shallowRef(false)
const status = shallowRef('尚未发送')
const result = shallowRef('')
let controller: AbortController | undefined
let sequence = 0

async function send() {
  controller?.abort()
  controller = new AbortController()
  const id = ++sequence
  loading.value = true
  status.value = '请求中'
  result.value = ''
  try {
    const response = await client.get(\`/demo/\${scenario.value}\`, { signal: controller.signal, params: { query: query.value, delay: delay.value } })
    if (id !== sequence) return
    status.value = '请求成功'
    result.value = JSON.stringify(response.data, null, 2)
  } catch (error) {
    if (id !== sequence) return
    if (axios.isCancel(error)) status.value = '请求已取消'
    else if (axios.isAxiosError(error)) {
      status.value = error.code === 'ECONNABORTED' ? '请求超时' : '请求失败'
      result.value = JSON.stringify({ code: error.code, status: error.response?.status, data: error.response?.data }, null, 2)
    } else status.value = '发生未知错误'
  } finally {
    if (id === sequence) loading.value = false
  }
}

function cancel() { controller?.abort() }
onUnmounted(() => { sequence += 1; cancel() })
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>取消、超时与旧响应隔离</h2><p>本例通过本地 Axios 适配器模拟响应，不会访问真实后端。超时设为 1200ms。</p></div></header>
    <div class="example-controls"><label class="example-field">查询内容<input v-model="query" type="text" /></label><label class="example-field">响应场景<select v-model="scenario"><option value="success">成功响应</option><option value="error">模拟 HTTP 500</option></select></label><label class="example-field">响应延迟：{{ delay }}ms<input v-model.number="delay" type="range" min="200" max="2400" step="100" /></label></div>
    <div class="example-actions"><button class="example-button primary" type="button" @click="send">{{ loading ? '发起新请求' : '发送模拟请求' }}</button><button class="example-button" type="button" :disabled="!loading" @click="cancel">取消当前请求</button></div>
    <div class="example-result"><span>当前请求状态</span><output aria-live="polite">{{ status }}</output></div>
    <pre v-if="result" class="example-json">{{ result }}</pre>
    <p class="example-note">再次发送会取消上一个请求，并通过递增序号防止旧请求覆盖新结果。真实项目应使用实际接口，而不是这个教学适配器。</p>
  </div>
</template>
`},{name:`src/examples/frontend/axiosLocalAdapter.ts`,language:`typescript`,code:`import { AxiosError, CanceledError } from 'axios'
import type { AxiosAdapter, AxiosResponse } from 'axios'

// 可控的教学适配器：不会发送网络请求，不代表真实后端。
export const localAdapter: AxiosAdapter = (config) => new Promise((resolve, reject) => {
  const params = config.params as { delay?: number; query?: string }
  const delay = Math.max(0, Number(params?.delay) || 0)
  const failed = config.url?.endsWith('/error') ?? false
  const response: AxiosResponse = {
    config, status: failed ? 500 : 200, statusText: failed ? 'Internal Server Error' : 'OK',
    headers: { 'content-type': 'application/json' },
    data: { source: 'local-adapter', query: params?.query ?? '', message: failed ? '模拟服务异常' : '模拟请求成功' },
  }
  let settled = false
  let completion: ReturnType<typeof setTimeout> | undefined
  let timeout: ReturnType<typeof setTimeout> | undefined

  function finish(error?: AxiosError) {
    if (settled) return
    settled = true
    clearTimeout(completion)
    clearTimeout(timeout)
    config.signal?.removeEventListener?.('abort', abort)
    if (error) reject(error)
    else resolve(response)
  }
  function abort() { finish(new CanceledError('请求已取消', config)) }

  if (config.signal?.aborted) { abort(); return }
  config.signal?.addEventListener?.('abort', abort, { once: true })
  completion = setTimeout(() => {
    finish(failed ? new AxiosError('模拟 HTTP 500', AxiosError.ERR_BAD_RESPONSE, config, undefined, response) : undefined)
  }, delay)
  if (config.timeout && config.timeout > 0) {
    timeout = setTimeout(() => finish(new AxiosError('模拟请求超时', AxiosError.ECONNABORTED, config)), config.timeout)
  }
})
`},e],guide:[{title:`这个案例的范围`,paragraphs:[`演示请求取消、超时、错误反馈和旧响应隔离。为了稳定观察时序，使用明确标注的本地适配器，不会访问实际服务器。不要把这里的响应当成后端接口。`]},{title:`安装与接入`,paragraphs:[`复制 Vue 组件、axiosLocalAdapter.ts 与 example.css，三者保持同一目录。`],snippet:{name:`安装`,language:`bash`,code:`npm install axios@1.21.0`}},{title:`请求生命周期`,bullets:[`每次请求创建新的 AbortController，不复用已取消的 signal。`,`发起新请求前取消旧请求，再递增请求序号。`,`成功、失败和 finally 都核对序号，只有当前请求可以更新状态。`,`主动取消、超时和 HTTP 错误分别展示，不把取消当成普通失败弹窗。`,`卸载时取消请求并使旧序号失效。`]},{title:`为什么取消之外还保留序号`,paragraphs:[`取消机制能减少无效工作，但不能保证所有数据源都及时响应。序号检查是状态层保护，用于防止一个更早的结果覆盖当前搜索或选择。`]},{title:`适配器与真实请求的区别`,bullets:[`Axios 的内置适配器负责网络超时。本例替换了适配器，因此也明确实现了超时计时和 abort 监听。`,`恢复真实请求时，移除 localAdapter，使用真实 URL 和 Axios 内置适配器，不要把模拟路径发到业务服务。`,`示例不会自动重试。重试应结合幂等性、失败类型和次数上限设计，不能无条件重复提交。`]}]};export{t as default};