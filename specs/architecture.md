# 架构 — minisites

> **Purpose**：记录技术栈、系统边界与关键决策。页面要做什么写在 [`req-spec.md`](./req-spec.md)。待办与验收写在 [`product-backlog.md`](./product-backlog.md)。
> **Practices**：本文件是这份技术规格的唯一正文。

| 文档 | 作用 |
| --- | --- |
| [`req-spec.md`](./req-spec.md) | 各 mini site 的页面内容与行为 |
| [`product-backlog.md`](./product-backlog.md) | PBI、范围与验收 |
| `specs/design.md`、`specs/stories.md`、`specs/tests.md` | 这一个模块的设计、用户故事和测试。这三份文件还没有写。 |
| [`release.md`](./release.md) | 本地启动与上线顺序 |

## 1. 架构目标

这个 host 在香港野草云 3 上按主机名提供多个 mini site。每个 mini site 发布成静态文件。

| 目标 | 含义 |
| --- | --- |
| 一个 Host，多个站点 | 新增站点时增加 `web/sites/<site-id>/` 和其中的 `site.json`，构建后重载 Caddy。 |
| 一份构建，两个主机名 | 同一份 `dist/` 响应对外主机名和内部主机名。 |
| 页面请求由 Caddy 回答 | 访客打开页面时，回答请求的进程是 Caddy。Node.js 在构建和安装组件时运行。 |
| 密钥留在服务器环境 | `INTERNAL_ZONE` 和证书数据不写入仓库。 |

## 2. 产品形态

| 界面 | 角色 | 使用者 |
| --- | --- | --- |
| 静态页面 | 一个 mini site 的内容，以发布为主 | 访客 |
| Caddy 2 | 按主机名读取该站点的 `dist/` | 浏览器 |
| Vite | 本机编辑时提供正在改的页面 | 开发时的浏览器 |

Caddy 是这台机器上唯一对外的 Web 进程。

## 3. 一次访问怎么到达页面

```mermaid
flowchart LR
  Visitor[访客浏览器]
  Caddy[Caddy 2]
  Dist["web/sites/site-id/dist"]
  Visitor -->|主机名| Caddy
  Caddy --> Dist
```

1. 浏览器请求一个主机名。
2. Caddy 按 `Caddyfile` 把该主机名对应到该站点的 `dist/`。
3. Caddy 返回其中的文件。
4. 未登记的主机名得到 404。

必须遵守的原则：

1. 同一份构建结果响应两个主机名。
2. 对外主机名写在该站点的 `site.json` 字段 `publicHost`。
3. 内部主机名是 `{site-id}.{INTERNAL_ZONE}`，不在 `site.json` 里再写一遍。
4. `INTERNAL_ZONE` 配在服务器环境里，值不写入仓库。
5. JavaScript + CSS 是这个 host 的唯一 React Bits 口味。

### 部署与运行时

| 进程或服务 | 职责 | 部署形态 |
| --- | --- | --- |
| Caddy 2 | 按主机名返回 `web/sites/<site-id>/dist` | 野草云 3 上由 systemd 常驻，监听 80 和 443 |
| Vite | 本机前台提供正在编辑的页面 | `make dev` 时由 Caddy 在 `8080` 转到 Vite |
| Node.js | 构建静态文件，安装组件 | 构建和安装时运行，不回答访客请求 |

`Caddyfile` 由 `web/scripts/render-caddyfile` 从各站点的 `site.json` 生成。

#### 本机

- `make dev` 在前台启动该站点的 Vite，并用 Caddy 监听 `8080`。
- Caddy 把 `http://4businesses.localhost:8080` 和 `http://4businesses.internal.localhost:8080` 都转到这个 Vite。
- 两个地址看到同一份正在编辑的页面。

#### 野草云 3

- 发布前先在站点目录执行构建，生成 `dist/`。
- `make up` 启动 Caddy 的 systemd 服务。已在运行时再次执行保持为运行。
- `make down` 停止该服务。已停止时再次执行保持为停止。
- 公网域名的 DNS 指向这台服务器后，Caddy 为 `publicHost` 签发 HTTPS 证书。
- `INTERNAL_ZONE` 有公网 DNS 时，内部主机名同样由 Caddy 签发证书。该区域只在内网解析时，两个主机名仍然指向同一份 `dist/`。

## 4. 技术栈

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 对外服务 | Caddy 2 | 按主机名提供静态文件。 |
| 页面工程 | Vite、React、JavaScript | 每个 mini site 是一个工程。 |
| 样式 | 该站点自己的 CSS | 样式不跨站点共用。 |
| 动效组件 | React Bits 免费库 | 口味固定为 JavaScript + CSS。组件安装命令以 `-JS-CSS` 结尾。 |
| 站点登记 | 每个站点目录一份 `site.json` | 主机名清单由这些文件生成 `Caddyfile`。 |
| 本机命令 | `web/Makefile` | 目标是 `dev`、`up`、`down`。 |
| 数据 | 无应用数据库 | 页面内容写在该站点的 React 源码里。压缩包留在需求规格给出的下载地址上。 |

## 5. 设计原则

1. **页面内容写在站点源码里。** 访客看到的文字写在该站点的 React 页面里。`req-spec.md` 中的文字块是 4businesses.ai 四个页签的原文。
2. **页签和复制属于页面代码。** 页签切换和「复制」写在该站点的页面代码里。
3. **动效随静态页一起发布。** React Bits 以组件源码进入该站点，构建后出现在静态页面里。一个站点可以只使用页签和复制，也可以再挂上 React Bits 组件。两种页面都从同一个 `dist/` 发出去。
4. **下载地址沿用需求规格。** 下载链接使用需求规格里的现有地址。
5. **开发用的组件安装不面向访客。** 让代理安装组件的命令只在开发时使用。访客打开网站时不连接这个 MCP。

## 6. 非目标

- 这个 host 不安装 React Bits Pro。付费库使用另一套注册表。
- 这个 host 不使用 TypeScript 口味，也不使用 Tailwind 口味。
- 页签原文中的 `Bearer REPLACE_WITH_YOUR_KEY` 保持这串占位符。规格不记录 `INTERNAL_ZONE` 的值，也不记录 Caddy 在服务器上保存的证书数据。

## 7. 决策

**Decision: 用 Caddy 按主机名发布静态站点**

- 每个 mini site 用 Vite 和 React 构建出 `dist/`，由 Caddy 读取。
- 新增站点的登记单位是 `web/sites/<site-id>/site.json`。
- 仓库根目录的项目目录只有 `specs` 和 `web`。
- React Bits 只安装免费库的 JavaScript + CSS 口味。
- 这些决定写在本文件。尚未另写 ADR。

## 8. 模块 spec

这个产品只有一个模块。design、stories、tests 直接放在 `specs/` 下：`specs/design.md`、`specs/stories.md`、`specs/tests.md`。这三份文件还没有写。

本地启动与上线顺序见 [`release.md`](./release.md)。

## 9. 工程目录结构

工程目录只有 `specs` 和 `web`。规格放在 `specs`。代码放在 `web`。

### 根目录

| 路径 | 规定 |
| --- | --- |
| `specs/` | 规格资产。需求、架构、过程文件和模块规格都在这里。 |
| `web/` | 代码。站点工程、Caddy 配置、生成脚本和 Makefile 都在这里。 |
| `artifacts-map.json` | 路径配置。这个文件固定在工作区根目录。 |
| `.gitignore` | 忽略规则。 |
| `.git/` | 版本库。 |

根目录不再增加别的项目目录。

### 规格怎么放

- 规格文件直接放在 `specs/` 下。
- `specs/` 下允许的子目录只有路径配置里的 `adr` 和 `knowledge`。需要这些记录时再创建目录。
- 模块规格的文件名是 `specs/design.md`、`specs/stories.md`、`specs/tests.md`。

### 代码怎么放

```text
web/
  package.json
  package-lock.json
  sites/<site-id>/
    site.json
    package.json
    components.json
    index.html
    public/images/
    src/
      main.jsx
      App.jsx
      styles.css
      components/
    dist/
  scripts/render-caddyfile
  Caddyfile
  Makefile
```

- `<site-id>` 与该站点 `site.json` 的 `id` 相同。新站点只加在 `web/sites/<site-id>/`。
- 一个站点的页面、样式、图片和 React Bits 源码都在该站点目录内。
- `src/components/` 只放拷入的 React Bits 源码。
- `public/images/` 放该站点的图片。页头主标题图放在这里。
- `dist/` 是该站点的构建结果。Caddy 读取这个目录。
- `web/package.json` 记录代码目录的工具依赖。站点自己的依赖写在 `web/sites/<site-id>/package.json`。`package-lock.json` 与对应的 `package.json` 放在一起。
- `node_modules/` 由安装产生，留在对应的 `package.json` 旁边，不提交。
- `web/Caddyfile` 由 `web/scripts/render-caddyfile` 根据各站点的 `site.json` 生成。
- `web/Makefile` 提供 `dev`、`up`、`down`。

规格不放在 `web/`。站点代码不放在 `specs/`。

## 10. 站点登记

`web/sites/4businesses/site.json` 的字段：

- `id`：`4businesses`
- `publicHost`：`4businesses.ai`

内部主机名由 `id` 和 `INTERNAL_ZONE` 拼出。

## 11. 4businesses.ai 的页面

- `src/App.jsx` 是这一页的内容。
- `src/styles.css` 只服务这个站点。
- 四个页签按钮同一时间只显示一个面板。
- 每个可复制块的按钮文字是「复制」，点击后把该块原文写入剪贴板。
- 页头主标题是 `public/images/` 中的图片。
- 页脚使用微信二维码图片和需求规格中的版权文字。
- 开工链接、下载链接使用需求规格中的地址。
- 需要动效时，在这一页挂载已安装的 React Bits 组件。页头图片仍然是主标题。

### 页面语言

- 4businesses.ai 的正文是简体中文。
- 页头两行标题是英文。
- 这些文字都写在 `web/sites/4businesses/src/` 的页面里。
- 以后某个站点需要第二种语言时，在该站点目录中加一套页面文件。

## 12. React Bits 的用法

这一节根据 2026-12-17 读取的三页文档写成：

- https://reactbits.dev/get-started/introduction
- https://reactbits.dev/get-started/installation
- https://reactbits.dev/get-started/mcp

React Bits 是拷进项目里的 React 组件库。免费库包含五类：文字动画、动画、组件、背景、微交互。每个组件有四种口味：JavaScript 或 TypeScript，再配普通 CSS 或 Tailwind。这个 host 只用 JavaScript + CSS。

许可是 MIT 加 Commons Clause。组件可以放进这个 host 的站点，包括商用站点。组件本身不出售、不再授权、不再分发。

### 安装一个组件

在该站点目录执行。把 `TechText` 换成组件页上的 PascalCase 名字。

```text
npx shadcn@latest add @react-bits/TechText-JS-CSS
```

命令把源码拷进站点。页面里导入该组件并渲染。组件页若列出 GSAP、Motion、three.js 或 ogl，按该页安装这些依赖。TechText 的绘制在组件内部完成，页面只传入文字和参数。

也可以打开组件页的 Code 页，选择 JavaScript 和 CSS，把文件拷进 `src/components/`，再安装该页列出的依赖。

### 让代理能安装组件

站点的 `components.json` 写入：

```text
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Cursor 里执行：

```text
npx shadcn@latest mcp init --client cursor
```

然后在 Cursor 设置里启用 shadcn MCP server。之后用普通句子说明要哪个组件，例如把某个背景加到页面上。

## 13. 仓库之外的配置

服务器环境提供这些名字，规格不记录它们的值：

- `INTERNAL_ZONE`
- Caddy 在服务器上保存的证书数据

## 14. 怎样确认这套结构可用

- 对外主机名和内部主机名打开的是同一份 4businesses.ai 页面。
- 四个页签都能切换，每次只显示一个案例。
- 「复制」写入剪贴板的文字与该块原文一致。
- 未登记的主机名得到 404。
- 一个 JavaScript + CSS 口味的 React Bits 组件能在构建后的页面里显示，并随指针变化。
