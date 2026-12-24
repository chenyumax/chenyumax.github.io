import{t as e}from"./example-style-BHpXuQZ7.js";var t={sources:[{name:`src/examples/frontend/ZodFormDemo.vue`,language:`xml`,code:`<script setup lang="ts">
import { reactive, shallowRef } from 'vue'
import { z } from 'zod'
import './example.css'

const schema = z.object({
  name: z.string().trim().min(2, '姓名至少 2 个字符').max(30, '姓名最多 30 个字符'),
  email: z.string().trim().pipe(z.email('邮箱格式不正确')),
  age: z.coerce.number().int('年龄必须是整数').min(18, '年龄不能小于 18').max(120, '年龄不能大于 120'),
})
const form = reactive({ name: '', email: '', age: '20' })
const errors = shallowRef<Record<string, string>>({})
const result = shallowRef<z.infer<typeof schema>>()

function validate() {
  const parsed = schema.safeParse(form)
  errors.value = {}
  result.value = undefined
  if (parsed.success) result.value = parsed.data
  else {
    const next: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0])
      if (!next[field]) next[field] = issue.message
    }
    errors.value = next
  }
}
function reset() { form.name = ''; form.email = ''; form.age = '20'; errors.value = {}; result.value = undefined }
<\/script>

<template>
  <div class="example-demo">
    <header class="example-heading"><div><h2>用 Schema 描述表单规则</h2><p>演示提交时校验、错误映射，以及校验通过后的类型转换。不发送表单数据。</p></div><button class="example-button" type="button" @click="reset">恢复默认</button></header>
    <form novalidate @submit.prevent="validate">
      <div class="example-controls"><label class="example-field">姓名<input v-model="form.name" type="text" :aria-invalid="Boolean(errors.name)" aria-describedby="zod-name-error" /><span id="zod-name-error" class="example-error">{{ errors.name }}</span></label><label class="example-field">邮箱<input v-model="form.email" type="email" :aria-invalid="Boolean(errors.email)" aria-describedby="zod-email-error" /><span id="zod-email-error" class="example-error">{{ errors.email }}</span></label><label class="example-field">年龄<input v-model="form.age" type="number" :aria-invalid="Boolean(errors.age)" aria-describedby="zod-age-error" /><span id="zod-age-error" class="example-error">{{ errors.age }}</span></label></div>
      <div class="example-actions"><button class="example-button primary" type="submit">验证表单</button></div>
    </form>
    <div v-if="result" class="example-result" role="status"><span>校验通过，以下为转换后的数据</span><pre class="example-json">{{ JSON.stringify(result, null, 2) }}</pre></div>
    <p v-else-if="Object.keys(errors).length" class="example-error" role="alert">校验未通过，请根据字段提示调整。</p>
    <p class="example-note">trim 会移除首尾空白，coerce.number 会把年龄输入转换成数字。前端校验只改善体验，服务端仍必须独立校验。</p>
  </div>
</template>
`},e],guide:[{title:`为什么用 Schema`,paragraphs:[`把数据形状、校验规则和清洗步骤集中维护，而不是在每个输入框事件里散落 if 判断。Schema 可以用于表单、接口响应和配置解析，但各层的可信边界仍需独立检查。`]},{title:`安装与接入`,paragraphs:[`本例使用 Zod 4。复制 Vue 组件与同目录的 example.css。`],snippet:{name:`安装`,language:`bash`,code:`npm install zod@4.6.7`}},{title:`设计思路`,bullets:[`safeParse 返回成功或失败结果，不需要把普通校验失败当成异常处理。`,`trim 与 coerce 都可能改变输出值，业务应使用 parsed.data，而不是仍然提交原始 form。`,`错误 issues 的 path 用来映射字段提示；本例每个字段显示第一条错误。`,`表单使用 novalidate，让示例统一显示 Schema 产生的消息。`]},{title:`类型推导`,snippet:{name:`输出类型`,language:`typescript`,code:`type Payload = z.infer<typeof schema>
const parsed = schema.safeParse(form)
if (parsed.success) {
  const payload: Payload = parsed.data
  // age 已经是 number，name/email 已处理首尾空白
}`}},{title:`注意事项`,bullets:[`coerce.number 会把空字符串转换成 0，本例通过最小年龄 18 拦截；其他业务应明确空值策略。`,`前端校验用于改善体验，不能替代服务端校验。`,`这个案例没有提交接口，也不保存用户输入。`]}]};export{t as default};