var e=`package com.chenyu.examples.validation.web;

import com.chenyu.examples.validation.dto.ProfilePreview;
import com.chenyu.examples.validation.dto.ProfileRequest;
import com.chenyu.examples.validation.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {
    private final ProfileService service;

    public ProfileController(ProfileService service) {
        this.service = service;
    }

    @PostMapping("/preview")
    public ApiResponse<ProfilePreview> preview(@Valid @RequestBody ProfileRequest request) {
        return ApiResponse.success(service.preview(request));
    }
}
`,t=`package com.chenyu.examples.validation.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ProfileRequest(
        @NotBlank(message = "姓名不能为空")
        @Size(max = 40, message = "姓名不能超过40个字符")
        String name,

        @NotBlank(message = "邮箱不能为空")
        @Email(message = "邮箱格式不正确")
        String email,

        @NotNull(message = "年龄不能为空")
        @Min(value = 1, message = "年龄不能小于1")
        @Max(value = 120, message = "年龄不能大于120")
        Integer age
) {
}
`,n=`package com.chenyu.examples.validation.dto;

public record ProfilePreview(String name, String email, int age) {
}
`,r=`package com.chenyu.examples.validation.service;

import com.chenyu.examples.validation.dto.ProfilePreview;
import com.chenyu.examples.validation.dto.ProfileRequest;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {
    public ProfilePreview preview(ProfileRequest request) {
        // 仅返回标准化后的预览，不保存数据，也不创建真实账号。
        return new ProfilePreview(request.name().strip(), request.email(), request.age());
    }
}
`,i=`package com.chenyu.examples.validation.web;

public record ApiResponse<T>(String code, String message, T data) {
    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<>("OK", "请求成功", data);
    }

    public static <T> ApiResponse<T> failure(String code, String message, T data) {
        return new ApiResponse<>(code, message, data);
    }
}
`,a=`package com.chenyu.examples.validation.web;

import java.util.Map;
import java.util.TreeMap;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ValidationAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> invalidFields(
            MethodArgumentNotValidException exception) {
        Map<String, String> errors = new TreeMap<>();
        for (FieldError error : exception.getBindingResult().getFieldErrors()) {
            errors.putIfAbsent(error.getField(), error.getDefaultMessage());
        }
        return ResponseEntity.badRequest()
                .body(ApiResponse.failure("INVALID_ARGUMENT", "参数校验失败", errors));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> invalidBody(
            HttpMessageNotReadableException exception) {
        return ResponseEntity.badRequest().body(ApiResponse.failure(
                "INVALID_BODY", "请求体缺失、JSON不合法或字段类型不匹配", Map.of()));
    }
}
`,o=`package com.chenyu.examples.validation;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ValidationApplication {
    public static void main(String[] args) {
        SpringApplication.run(ValidationApplication.class, args);
    }
}
`,s=`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.5.7</version>
    <relativePath />
  </parent>
  <groupId>com.chenyu.examples</groupId>
  <artifactId>parameter-validation</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <name>parameter-validation</name>
  <description>参数校验与统一响应的独立学习示例</description>
  <properties>
    <java.version>17</java.version>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
`,c=`spring.application.name=parameter-validation
server.port=8080
spring.jackson.deserialization.accept-float-as-int=false
`,l=`{
  "name": "  示例用户  ",
  "email": "demo@example.com",
  "age": 20
}
`,u=`{
  "name": "",
  "email": "not-an-email",
  "age": 0
}
`,d=`# Spring Boot 参数校验与统一响应

独立学习示例：通过 \`POST /api/profiles/preview\` 校验资料并返回标准化预览。**不创建账号、不写数据库、不提供线上服务。**

## 环境

- JDK 17 或更高的兼容版本
- Maven 3.6.3+
- Spring Boot 3.5.7，依赖由父 POM 统一管理

## 手动运行

在本目录打开终端：

\`\`\`bash
mvn spring-boot:run
\`\`\`

默认端口 8080，可在 \`src/main/resources/application.properties\` 修改。

另开终端，仍位于本目录。Windows PowerShell 使用 \`curl.exe\` 避免同名别名：

\`\`\`powershell
curl.exe --request POST "http://localhost:8080/api/profiles/preview" --header "Content-Type: application/json" --data-binary "@request.json"

curl.exe --request POST "http://localhost:8080/api/profiles/preview" --header "Content-Type: application/json" --data-binary "@invalid-request.json"
\`\`\`

macOS / Linux 将 \`curl.exe\` 替换为 \`curl\` 即可。JSON 文件使用 UTF-8，文件方式发送避免终端引号转义差异。

## 处理链路

1. Jackson 将 JSON 绑定到 \`ProfileRequest\`。
2. Controller 的 \`@Valid\` 触发 Jakarta Validation。
3. 合法请求交给 \`ProfileService\`，移除姓名首尾空白并返回预览。
4. \`ApiResponse\` 包装成功结果。
5. 校验失败由 \`ValidationAdvice\` 返回 HTTP 400 与字段错误；缺少或无法解析的请求体返回 \`INVALID_BODY\`。

## 字段约束

| 字段 | 约束 |
| --- | --- |
| name | 非空白，最多 40 个字符 |
| email | 非空白，满足 Email 约束 |
| age | 不为空，1–120 的整数 |

每个字段返回一条错误消息。错误对象字段顺序不应作为客户端业务判断依据。

## 范围与边界

- 只统一本例的成功、字段校验和请求体解析结果。未知路由、方法不支持等其他错误仍使用框架默认行为。
- 没有开放跨域、登录或数据库。这个示例不要直接当作生产账号服务使用。
- 网站中看到的响应是文档示例，不是对 localhost 或线上接口的真实调用。
- 本次提供源码与运行步骤，未执行 Maven 编译、启动或功能测试。
`,f=`src/main/java/com/chenyu/examples/validation`,p={sources:[{name:`${f}/web/ProfileController.java`,language:`java`,code:e},{name:`${f}/dto/ProfileRequest.java`,language:`java`,code:t},{name:`${f}/dto/ProfilePreview.java`,language:`java`,code:n},{name:`${f}/service/ProfileService.java`,language:`java`,code:r},{name:`${f}/web/ApiResponse.java`,language:`java`,code:i},{name:`${f}/web/ValidationAdvice.java`,language:`java`,code:a},{name:`${f}/ValidationApplication.java`,language:`java`,code:o},{name:`pom.xml`,language:`xml`,code:s},{name:`src/main/resources/application.properties`,language:`text`,code:c},{name:`request.json`,language:`json`,code:l},{name:`invalid-request.json`,language:`json`,code:u},{name:`README.md`,language:`text`,code:d}],api:{method:`POST`,path:`/api/profiles/preview`,description:`接收资料，校验通过后去除姓名首尾空白并返回预览。不保存数据、不创建账号。请求 Content-Type 为 application/json。`,fields:[{name:`name`,type:`string`,rule:`必填，非空白，最多 40 个字符`},{name:`email`,type:`string`,rule:`必填，满足 Email 约束`},{name:`age`,type:`integer`,rule:`必填，范围 1–120`}],samples:[{title:`合法请求`,status:`HTTP 200`,request:l,response:JSON.stringify({code:`OK`,message:`请求成功`,data:{name:`示例用户`,email:`demo@example.com`,age:20}},null,2)},{title:`字段校验失败`,status:`HTTP 400`,request:u,response:JSON.stringify({code:`INVALID_ARGUMENT`,message:`参数校验失败`,data:{age:`年龄不能小于1`,email:`邮箱格式不正确`,name:`姓名不能为空`}},null,2)},{title:`字段类型不匹配`,status:`HTTP 400`,request:JSON.stringify({name:`示例用户`,email:`demo@example.com`,age:`many`},null,2),response:JSON.stringify({code:`INVALID_BODY`,message:`请求体缺失、JSON不合法或字段类型不匹配`,data:{}},null,2)}]},guide:[{title:`准备环境与源码`,paragraphs:[`使用 JDK 17+、Maven 3.6.3+。示例目录为 examples/backend/spring-boot-validation，Spring Boot 固定为 3.5.7。`,`本页「源码实现」包含项目文件和请求 JSON。若手动复制，请以示例目录为根，保留每个文件的相对路径。`],bullets:[`只需 spring-boot-starter-web 和 spring-boot-starter-validation。`,`不需要数据库、Redis、账号、密钥或其他后台服务。`,`本站没有运行此服务；本次提供源码，未执行 Maven 编译、启动或功能测试。`]},{title:`在本地启动`,paragraphs:[`在项目根目录的终端进入示例目录，然后执行下面的命令。默认端口为 8080。`],snippet:{name:`手动启动命令`,language:`bash`,code:`cd examples/backend/spring-boot-validation
mvn spring-boot:run`}},{title:`发送合法请求`,paragraphs:[`另开终端并进入同一示例目录。Windows 使用 curl.exe，JSON 从 UTF-8 文件读取，避免命令行转义差异。macOS / Linux 可将 curl.exe 换为 curl。`],snippet:{name:`读取 request.json 发送请求`,language:`bash`,code:`curl.exe --request POST "http://localhost:8080/api/profiles/preview" --header "Content-Type: application/json" --data-binary "@request.json"`}},{title:`观察校验失败的结果`,paragraphs:[`使用项目中的 invalid-request.json。期望 HTTP 400，data 是字段名到错误消息的映射。这里的期望结果用于说明接口约定，不是本站实时返回值。`],snippet:{name:`读取 invalid-request.json 发送请求`,language:`bash`,code:`curl.exe --request POST "http://localhost:8080/api/profiles/preview" --header "Content-Type: application/json" --data-binary "@invalid-request.json"`}},{title:`理解处理链路`,bullets:[`@RequestBody 将 JSON 转成 DTO，@Valid 触发 Jakarta Validation。`,`Controller 只负责入口和响应包装，Service 承接本例的标准化逻辑。`,`MethodArgumentNotValidException 对应字段规则不通过。`,`HttpMessageNotReadableException 对应缺少请求体、非法 JSON 或类型转换失败。`,`未知路由、方法不支持等其他错误保留框架默认行为；这个示例没有声称统一所有生产异常。`,`接口错误状态仍使用 HTTP 400，不把所有失败都包装成 HTTP 200。`]}]};export{p as default};