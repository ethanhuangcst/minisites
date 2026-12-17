# 技术规格

这个 host 在香港野草云 3 上用 Caddy 2 按主机名提供页面。每个 mini site 是一个 Vite + React 工程。发布时构建出静态文件，Caddy 读取构建结果。

访客打开页面时，回答请求的进程是 Caddy。Node.js 在构建和安装组件时运行。

## 选定的技术栈

- 对外服务：Caddy 2
- 页面工程：Vite、React、JavaScript
- 样式：该站点自己的 CSS
- 动效组件：React Bits 免费库，口味固定为 JavaScript + CSS
- 站点登记：每个站点目录一份 `site.json`
- 主机名清单：由 `site.json` 生成 `Caddyfile`
- 服务器常驻进程：systemd 里的 Caddy
- 本机命令：根目录 `Makefile` 的 `dev`、`up`、`down`

JavaScript + CSS 是这个 host 的唯一口味。组件安装命令以 `-JS-CSS` 结尾。

## 需求怎样落到这套结构

### 一个 Host，多个站点

- Caddy 是这台机器上唯一对外的 Web 进程。
- 新增一个 mini site 时，增加 `sites/<site-id>/` 和其中的 `site.json`，构建后重载 Caddy。

### 对外域名和内部子域名

- 同一份构建结果响应两个主机名。
- 对外主机名写在该站点的 `site.json` 字段 `publicHost`。
- 内部主机名是 `{site-id}.{INTERNAL_ZONE}`。
- `INTERNAL_ZONE` 配在服务器环境里，值不写入仓库。

### 内容发布

- 访客看到的文字写在该站点的 React 页面里。
- `specs/req-spec.md` 中 ```text 文字块是 4businesses.ai 四个页签的原文。
- 页签切换和「复制」写在该站点的页面代码里。
- 下载链接使用需求规格里的现有地址。压缩包留在那些地址上。

### React Bits 效果

- 效果以组件源码进入该站点，构建后出现在静态页面里。
- 一个站点可以只使用页签和复制，也可以再挂上 React Bits 组件。
- 两种页面都从同一个 `dist/` 发出去。

## 仓库目录

```text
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

`Caddyfile` 由脚本生成。Caddy 的站点根目录是 `sites/<site-id>/dist`。`src/components/` 存放拷入的 React Bits 源码。

## 站点登记

`sites/4businesses/site.json` 的字段：

- `id`：`4businesses`
- `publicHost`：`4businesses.ai`

内部主机名由 `id` 和 `INTERNAL_ZONE` 拼出，不在 `site.json` 里再写一遍。

## 一次访问怎么到达页面

1. 浏览器请求一个主机名。
2. Caddy 按 `Caddyfile` 把该主机名对应到该站点的 `dist/`。
3. Caddy 返回其中的文件。
4. 未登记的主机名得到 404。

## 运行方式

### 本机

- `make dev` 在前台启动该站点的 Vite，并用 Caddy 监听 `8080`。
- Caddy 把 `http://4businesses.localhost:8080` 和 `http://4businesses.internal.localhost:8080` 都转到这个 Vite。
- 两个地址看到同一份正在编辑的页面。

### 野草云 3

- 发布前先在站点目录执行构建，生成 `dist/`。
- `make up` 启动 Caddy 的 systemd 服务。已在运行时再次执行保持为运行。
- `make down` 停止该服务。已停止时再次执行保持为停止。
- 服务监听 80 和 443。
- 公网域名的 DNS 指向这台服务器后，Caddy 为 `publicHost` 签发 HTTPS 证书。
- `INTERNAL_ZONE` 有公网 DNS 时，内部主机名同样由 Caddy 签发证书。该区域只在内网解析时，两个主机名仍然指向同一份 `dist/`。

## 4businesses.ai 的页面文件

- `src/App.jsx` 是这一页的内容。
- `src/styles.css` 只服务这个站点。
- 四个页签按钮同一时间只显示一个面板。
- 每个可复制块的按钮文字是「复制」，点击后把该块原文写入剪贴板。
- 页头主标题是 `public/images/` 中的图片。
- 页脚使用微信二维码图片和需求规格中的版权文字。
- 开工链接、下载链接使用需求规格中的地址。
- 需要动效时，在这一页挂载已安装的 React Bits 组件。页头图片仍然是主标题。

## 页面语言

- 4businesses.ai 的正文是简体中文。
- 页头两行标题是英文。
- 这些文字都写在 `sites/4businesses/src/` 的页面里。
- 以后某个站点需要第二种语言时，在该站点目录中加一套页面文件。

## React Bits 的用法

这一节根据 2026-12-17 读取的三页文档写成：

- https://reactbits.dev/get-started/introduction
- https://reactbits.dev/get-started/installation
- https://reactbits.dev/get-started/mcp

React Bits 是拷进项目里的 React 组件库。免费库包含五类：文字动画、动画、组件、背景、微交互。每个组件有四种口味：JavaScript 或 TypeScript，再配普通 CSS 或 Tailwind。这个 host 只用 JavaScript + CSS。

许可是 MIT 加 Commons Clause。组件可以放进这个 host 的站点，包括商用站点。组件本身不出售、不再授权、不再分发。

付费的 React Bits Pro 使用另一套注册表。这个 host 只安装免费库。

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

这组命令只在开发时使用。访客打开网站时不连接这个 MCP。

## 仓库之外的配置

服务器环境提供这些名字，规格不记录它们的值：

- `INTERNAL_ZONE`
- Caddy 在服务器上保存的证书数据

页签原文中的 `Bearer REPLACE_WITH_YOUR_KEY` 保持这串占位符。

## 怎样确认这套结构可用

- 对外主机名和内部主机名打开的是同一份 4businesses.ai 页面。
- 四个页签都能切换，每次只显示一个案例。
- 「复制」写入剪贴板的文字与该块原文一致。
- 未登记的主机名得到 404。
- 一个 JavaScript + CSS 口味的 React Bits 组件能在构建后的页面里显示，并随指针变化。
