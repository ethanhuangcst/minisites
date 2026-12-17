# 产品概览 — minisites

> 类型：Framework (process) artifact，产品：minisites
> as_of: 2026-12-17

---

<a id="index"></a>

## 目录

- [产品概览](#product-overview)
- [Definition of Done](#definition-of-done)
- [需求](#requirements)
  - [Host](#host)
  - [4businesses.ai](#4businesses)
  - [4leadership.ai](#4leadership)
  - [4hr.ai](#4hr)
- [Product Backlog](#product-backlog)
- [变更记录](#change-record)

---

<a id="product-overview"></a>

# 产品概览

- 这个 host 用不同的对外域名提供多个 mini site。
- 同一站点的内部子域名打开同一份页面。
- 当前写细的站点是 4businesses.ai。4leadership.ai 和 4hr.ai 待定。

[返回目录](#index)

---

<a id="definition-of-done"></a>

# Definition of Done

本节是在 `sdd-dod.mdc` 标准完成定义之上的额外产品检查。只有标准项与本节每一项都通过，才能把 PBI 或 SBI 标为 **Done**。[`sprint-backlog.md`](./sprint-backlog.md) 通过链接指向本节，不在 sprint 文件里重复这份清单。

下面每条质量标准都符合 SMART：写明查什么，写明怎样算通过，写明用什么核对，对应本产品的哪一项，并在把该行标为 Done 之前的同一次检查内查完。页面项用浏览器打开本机或已发布页面。覆盖率项用该站点或脚本的测试命令打出的覆盖率报告。报告缺失，覆盖率项不通过。本条目没有可执行代码时，覆盖率项不适用，关闭说明里写明原因。门槛与 [`test-strategy.md`](./test-strategy.md) 第 1 节相同：变更的关键路径 100%，整体不低于 80%。

| 标准 | 具体 | 可衡量 | 可达成 | 相关 | 时限 |
| --- | --- | --- | --- | --- | --- |
| 两个主机名是同一份页面 | 该站点的对外主机名和内部主机名 | 两边可见的标题、正文和页脚一致 | 用浏览器打开本机 `make dev` 的两个地址，或已发布的两个地址 | `host-02` | 标为 Done 之前 |
| 未登记主机名 | 一个没有写进该站点 `Caddyfile` 的主机名 | 响应是 404 | 用浏览器再请求一个未登记的主机名 | `host-02` | 与上一行同一次检查 |
| 页签 | 4businesses.ai 的四个案例页签 | 点完四个页签后，每次只有一个案例面板可见 | 在该站点页面上点击页签 | `biz-04` | 标为 Done 之前 |
| 复制 | 一个可复制块的「复制」按钮 | 剪贴板文字与该块原文逐字一致。剪贴板不可用时，该块原文仍留在页面上 | 在该站点页面上点击「复制」 | `biz-04` | 标为 Done 之前 |
| 下载地址 | 该条目需求说明里写出的每个下载链接 | 页面上的地址与需求说明中的地址一致 | 对照该条目的需求说明查看链接 | `biz-05` 至 `biz-08` 中本条目包含的那些 | 标为 Done 之前 |
| 页面语言 | 4businesses.ai 的正文和页头 | 正文是简体中文。页头两行标题与 `biz-02` 需求说明中的英文一致 | 打开该站点页面阅读 | `biz-01`、`biz-02` | 标为 Done 之前 |
| 动效组件 | 该条目若挂了 React Bits 组件 | 构建后的页面能看到该组件，并且组件随指针变化。口味是 JavaScript + CSS | 只在该条目包含动效时检查构建后的页面 | 含动效的那一条 | 标为 Done 之前 |
| 密钥不进页面 | 页面源码和仓库里的页面文件 | 看不到 `INTERNAL_ZONE` 的值。占位符保持 `Bearer REPLACE_WITH_YOUR_KEY` | 查看该条目交付的页面文件 | Host 与含页签原文的条目 | 标为 Done 之前 |
| 变更关键路径覆盖率 | 本条目改动的页面行为或脚本 | 覆盖率报告里，这些改动的语句覆盖率和分支覆盖率都是 100% | 阅读同一份覆盖率报告。没有报告则不通过 | 正在关闭的那一条 | 标为 Done 之前 |
| 整体覆盖率 | 本条目所在的站点或脚本包 | 同一份报告里，语句覆盖率不低于 80% | 阅读同一份覆盖率报告。没有报告则不通过 | 产品测试策略第 1 节 | 标为 Done 之前 |

[返回目录](#index)

---

<a id="requirements"></a>

# 需求

每个 component 下面有多条需求。每条需求有编号、交付物名词和要点。要点下面是这一条的需求说明。

<a id="host"></a>

## Host

- <a id="pb-1"></a>[host-01](#pb-1) 多个 mini site
  - 这个 host 提供多个 mini site。

  需求说明

  - 这是一个 host 多个 mini website 的 web app

- <a id="pb-2"></a>[host-02](#pb-2) 按域名打开站点
  - 你通过不同的对外域名打开对应的 mini site。
  - 同一站点的内部子域名打开的是同一份页面。

  需求说明

  - 一个 Host，多个 mini sites, 对外通过绑定不同的域名，内部通过不同的子域名区分

- <a id="pb-3"></a>[host-03](#pb-3) 内容发布
  - 每个 mini site 以内容发布为主，没有复杂的业务逻辑代码。

  需求说明

  - 每个 mini sites 以内容发布为主，没有复杂的业务逻辑代码

- <a id="pb-4"></a>[host-04](#pb-4) 界面美观
  - 页面看起来美观。

  需求说明

  - 要求界面美观

- <a id="pb-5"></a>[host-05](#pb-5) 部署在香港野草云 3
  - 站点部署在香港野草云 3。

  需求说明

  - 部署在香港野草云 3 服务器
[返回目录](#index)

<a id="4businesses"></a>

## 4businesses.ai

- <a id="pb-6"></a>[biz-01](#pb-6) 单页 Workshop 指南
  - 你打开 4businesses.ai，看到一页 Workshop 指南，正文是简体中文。

  需求说明

  - 单页 Workshop 指南
  - 页面语言是简体中文
  - 四个案例用页签切换，同一时间只显示一个案例
  - 每个可复制块有复制按钮
  - 初始化文件通过下载链接提供

- <a id="pb-7"></a>[biz-02](#pb-7) 页头
  - 页头主标题是一张图片。你可以跳到指南正文。

  需求说明

  - 主标题是图片，图片上的文字：AI that WOKRS!
  - 副标题：Build AI agents for business!
  - 跳转链接：跳到指南正文

- <a id="pb-8"></a>[biz-03](#pb-8) 开工前的共用链接
  - 开工前的共用链接可以打开。

  需求说明

  - 下载 WorkBuddy：`https://www.workbuddy.cn/`
  - 点击本链接，在 WorkBuddy 中安装 “智能体设计师Ethan”本地专家：`https://www.workbuddy.cn/work/launch/?sharecode=WL50YRqgFUOChF9VZR8gn3mBIjeOgfTsm6jkQ3M7QdypGsXwygV4oF22j3dSsmxa&expertname=%E6%99%BA%E8%83%BD%E4%BD%93%E8%AE%BE%E8%AE%A1%E5%B8%88Ethan&buddy_type=workbuddy`
  - 点击本链接，在 WorkBuddy 中安装技能 “research-ops”：`https://www.workbuddy.cn/share/asset?extra_from=&resource_type=link&shareCode=cs261120YEt6oSuKYFvQvSUPiEp6aw&share_way=link&sig=TDsAAPadhbJnfrZW`
  - 点击本链接，在 WorkBuddy 中安装技能 “mcp-expert”：`https://www.workbuddy.cn/share/asset?extra_from=&resource_type=link&shareCode=cs261121zGh6w5YViBXMuhZMK9jCFT&share_way=link&sig=yu69na5LsTDGYhjc`
  - 点击本链接，在 WorkBuddy 中安装技能 “rag-expert”：`https://www.workbuddy.cn/share/asset?extra_from=&resource_type=link&shareCode=cs261121cqBPxOFQsgQMmYZ4o6Qknj&share_way=link&sig=EZaabjQzccLHwADo`
  - 今天 Workshop 的提示词共享文档：`https://hedgedoc.pro/4GvM0uihT2-1sbRFag2Y_w?edit`

- <a id="pb-9"></a>[biz-04](#pb-9) 案例页签
  - 四个案例用页签切换，同一时间只显示一个案例。
  - 每个可复制块的按钮文字是「复制」。

  需求说明

  - HR 政策百事通和年假智能体
  - 实验室设备预约智能体
  - 精益百科专家智能体
  - 关键物料缺料预警智能体

  每个可复制块的按钮文字是「复制」。

- <a id="pb-10"></a>[biz-05](#pb-10) HR 政策百事通和年假智能体
  - 这个页签展示该案例的构建步骤、需求正文和下载地址。

  需求说明

  ```text
  构建「HR 助理」本地专家的步骤
  第一步，下载初始化文件
  下载初始化文件
  压缩包内的内容
  data/employees-db.json：模拟员工数据和年假台账。
  data/company-policy.md：模拟公司政策手册。
  第二步，按下列步骤构建本地专家
  在 WorkBuddy 中召唤「智能体设计师Ethan」专家，加载 expert-manager 技能。复制下方的需求，发送提示词：按以下需求构建本地专家「HR 助理」。 将需求粘贴在提示词下方，按引导确认专家定义草稿和保存路径。
  构建完成后，在已绑定的 WorkBuddy 工作区召唤「HR 助理」，上传种子包并输入：初始化。
  分别从桌面端和微信端直接召唤「HR 助理」，核对两个入口能否读取同一份模拟年假台账。
  ```

  下载地址：`https://ethanhuang.cn/hr-assistant-agent-seeds.zip`

  需求标题与正文：

  ```text
  HR 政策百事通和年假智能体需求
  # HR Assistant 本地专家
  当前工作区的 `hr-assistant-agent/` 存放模拟数据和种子包。本地专家包单独放在 WorkBuddy 专家注册目录，注册为单角色专家「HR 助理」，分类为「运营人力」。桌面端和微信端统一使用 `<已绑定工作区>/hr-assistant-agent/data/`，不在专家安装目录中保存请假记录。未绑定工作区时，助理先请用户指定工作区，不猜路径或新建第二份台账。
  ## `hr-assistant-agent` 的目标
  这是一个智能体概念验证（POC），使用模拟数据，实现下面三类功能：
  1. 员工政策百事通问答助理。
  2. 查看剩余的假期。
  3. 提交请假申请（POC 自动审批）。
  ## Input
  ### 已绑定工作区的 `hr-assistant-agent/data/` 包含两个文件
  1. `data/employees-db.json`
  2. `data/company-policy.md`
  ### 专家构建完成后，将初始文件打包为 `hr-assistant-agent-seeds.zip`
  1. 只制作一份种子包，包含上述两个初始文件，不包含脚本或运行后新增的请假记录。本地验收和跨机器分享使用同一个种子包。跨机器分享前确认云端地址和下载权限，再上传该种子包。
  2. 收件人安装专家后，在自己的 WorkBuddy 工作区手动说「初始化」。专家将种子文件安装到该工作区的 `hr-assistant-agent/data/`。再次初始化只补缺失文件，不覆盖已有数据。找不到种子包时，助理请用户提供该种子包，不现场生成数据。
  3. 初始化和年假台账脚本随专家包交付。初始化脚本校验种子包后安装数据，不执行种子包中的内容。台账脚本负责日期计算、校验和写入。用于生成模拟数据或重建种子包的脚本只放在构建目录，不随种子包交付。
  ## Requirement
  ### 使用入口
  1. 用户可以通过 WorkBuddy 直接召唤专家，在对话中使用。
  2. 用户也可以用 WorkBuddy 助理绑定微信后，在微信对话中直接召唤专家。微信直接召唤是首版验收的硬条件。先验证微信能直接召唤本专家并读取指定工作区的模拟数据，再验证微信和桌面端能查询、提交并看到同一份台账中的更新。只能续聊桌面端已启动的会话不算通过。
  ### 功能
  #### 公司政策百事通
  ##### 问答助理
  用户输入问题后，助理从已绑定工作区的 `hr-assistant-agent/data/company-policy.md` 查找答案，在对话中回答并引用政策编号和条款。缺少影响结论的信息时，先追问。
  ##### 公司政策：以现有文件为基础扩充
  来源：[mock-hr-policies.md](../../sample-agents/hr-assistant/mock-data/mock-hr-policies.md)。
  1. 增加上海、北京、成都、新加坡、东京和伦敦的模拟差旅标准。写清航班舱位条件、住宿每晚限额、餐补每日标准、币种和未列城市的处理方式。短期差旅与跨城搬迁标准分开。
  2. 扩充试用期、报销、证明开具等常见问答，每条答案对应手册条款。
  3. 手册可读取但找不到答案时，回复：“员工手册中目前没有相关的规定，请咨询 HR。” 手册缺失或读取失败时，说明数据不可用。
  #### 查询个人假期
  ##### 数据源
  `data/employees-db.json` 预设 20 位虚构员工，假期只涵盖年假。模拟数据依据 `data/company-policy.md` 制作，覆盖无请假记录、零余额、年中入职、离职后复聘和已有未来请假等场景。手册不再预设默认员工或固定个人余额，个人年假信息以台账为准。
  ##### 员工选择
  用户提出假期查询后，助理先提示：「这是 HR 助理 POC，不做真实的身份验证，请说明要查询哪一位员工的年假信息。」然后按数字序号列出 20 位员工，接受序号或姓名。
  ##### 请假详细数据
  1. 列出该员工在 2026 年演示周期享有的年假总天数。查询和请假统一以北京时间 `2026-11-22` 为演示日期，不按电脑当天判断，首版不自动跨年。助理将此日期标明为模拟日期。
  2. 逐笔列出请假记录，包括提交时间、事由、休假起始日期、结束日期和天数。
  3. 列出剩余年假天数。年度额度、请假记录和余额须能核对。
  法定年假使用预设的模拟核定值，企业补充年假按手册计算。模拟核定值不代表真实法定标准。
  #### 请假
  ##### 员工选择
  用户提出请假后，助理先提示：「这是 HR 助理 POC，不做真实的身份验证，请说明要以哪位员工的身份请假。」然后按数字序号列出 20 位员工，接受序号或姓名。
  ##### 提交请假
  1. 先展示该员工的请假详细数据，格式与「查询个人假期」相同。
  2. 依次询问三个问题：请问您请假的起始日期？请几天？事由？事由可填「个人安排」或「不提供」，不要求私人细节。请假草稿仅在当前会话有效，用户取消或改选员工时，助理清空草稿。
  3. 首版只接受晚于演示日期 `2026-11-22`、且在 2026 年内结束的整工作日申请。模拟工作日为周一至周五，不套用真实节假日和调休。起始日不是工作日、申请跨年、与已有请假重叠或余额不足时，说明原因，不写入台账。
  4. 扣减时先使用较早到期的年假账户；同一天到期时，先扣法定年假。
  5. 台账脚本对同一台账加写入锁，在锁内重新读取、校验和保存，防止桌面端与微信端同时提交时互相覆盖。同一员工、同一起始日和天数的申请重复提交时，返回原申请编号，不再扣减。新申请校验通过后直接写入，无需二次确认。
  6. 写入成功后回复「模拟审批通过」，并列出申请编号、实际休假起止日期和新余额。校验或写入失败时，说明原因，不提示审批通过。
  ## 智能体开工前的初始化工作
  1. 以 `mock-hr-policies.md` 为基础扩充 `data/company-policy.md`，补齐差旅条款和常见问答，移除旧员工表引用及默认员工答案。
  2. 构建 `data/employees-db.json`，为 20 位虚构员工准备不同场景的年假记录。
  3. 将两个初始文件打包为同一份 `hr-assistant-agent-seeds.zip`。
  ## 首版验收
  1. 在干净的工作区手动发起「初始化」，验证两个文件可用。重复初始化只补缺失文件，不改变已有台账。
  2. 在桌面端与微信端分别直接召唤专家，完成查询、请假和再次查询，验证两端使用同一份台账。
  3. 验证余额不足、日期重叠的申请不会改变台账；重复提交返回原申请编号且不重复扣减。
  4. 验证两端同时提交时，台账保留所有成功记录，被拒绝的申请不改变余额。
  ```

- <a id="pb-11"></a>[biz-06](#pb-11) 实验室设备预约智能体
  - 这个页签展示该案例的构建步骤、需求正文和下载地址。

  需求说明

  ```text
  构建「实验室设备助理」本地专家的步骤
  第一步，下载初始化文件
  下载初始化文件
  压缩包内的内容
  data/lab-equipments.json：模拟设备清单。
  data/people.json：模拟人员名单。
  data/reservations.json：预约台账。
  第二步，按下列步骤构建本地专家
  在 WorkBuddy 中召唤「智能体设计师Ethan」专家，加载 expert-manager 技能。复制下方的需求，发送提示词：按以下需求构建本地专家「实验室设备助理」，专家目录命名为 lab-mgmt-expert。 将需求粘贴在提示词下方，按引导确认专家定义草稿和保存路径。
  在同一对话中上传 lab-reservations-seed.zip，发送提示词：将压缩包中的 data/ 解压到本地专家工作目录，保留已有设备、人员和预约数据，不要用初始文件覆盖。
  按引导完成构建，在「我的专家」中打开「实验室设备助理」，查询一台设备的空闲时段。
  ```

  下载地址：`https://ethanhuang.cn/lab-reservations-seed.zip`

  需求标题与正文：

  ```text
  实验室设备预约专家需求
  # 实验室设备预约：本地专家
  ## 使用入口
  `lab-mgmt-expert` 安装到个人版 WorkBuddy 的「我的专家」，显示名为「实验室设备助理」。试用版不另外登录或验证身份，预约时从人员名单里选人。
  - 电脑：在 WorkBuddy 里选「实验室设备助理」。
  - 微信：用自己的微信绑定个人版 WorkBuddy「助理」。能否持续调用这个本地专家，还要实测。
  - 电脑和微信用同一份本地台账。本地专家和企业智能体用同一套数据结构，各自保存数据，预约不互通。
  ## 数据
  设备、人员、预约台账和模板随 `lab-mgmt-expert` 一起打包。电脑和微信都指向专家服务目录下同一份台账。升级时保留已有设备、人员和预约数据，不用包内初始文件覆盖。
  | `lab-mgmt-expert/data/` 下的文件 | 记录的数据 |
  | --- | --- |
  | `lab-equipments.json` | 初始 50 台模拟设备。每台一条，同名设备分开记。字段有设备编号、名称、类别、用途、位置和运行状态，不设数量字段。 |
  | `people.json` | 初始 50 人。每人一条，记录人员编号、中文姓名、英文名（`english_name`）、部门、岗位、工号和邮箱。`lab_admin` 标记实验室管理员。测试邮箱统一用 `firstname@ethanhuang.com`，`firstname` 为小写英文名。 |
  | `reservations.json` | 每笔预约一条，记录预约编号、设备编号、人员编号、起止日期和时段、状态及选填用途。有变动就更新。 |
  | `lab-mgmt-expert/templates/` 下的文件 | 记录的数据和展示方式 |
  | --- | --- |
  | `reservation-list.md` | 预约编号、设备名称和编号、预约人和部门、起止日期和时段、状态。电脑上用表格，微信里用短列表。 |
  | `reservation-form.md` | 电脑上用表格，微信里用短列表。设备、预约人、起止日期和时段必填，用途选填。填过的用途写入 `reservations.json`，在预约详情里显示。 |
  ## 专家职责
  1. **查设备空闲**：按设备名和日期查，设备名可只输一部分。未给日期时查从今天起的 7 天。匹配多台时，列出名称、编号和位置，让用户选一台再显示空闲时段。查询不创建预约。只有上一轮明确问过是否预约，用户回复“要”才进入预约流程。
  2. **查预约单**：按设备名、预约人姓名、部门、岗位或预约编号查，支持模糊匹配。查到多笔时，让用户选一笔再看详情。
  3. **预约**：选定设备、预约人和时段，缺什么就问什么。同名人员列出部门和工号，让用户选。只订在役设备尚未开始且没被占用的时段。维护中或停用的设备不能订。时段冲突时，列出其他空闲时段或同名设备，不自行替换。
  4. **修改和取消**：优先按预约编号找，无编号时按预约人或设备查。查到多笔就让用户选。只修改或取消尚未开始且未取消的预约。修改只涉及日期和时段，沿用原编号，查冲突时排除原预约。修改校验通过就更新，即使新旧时段相同也照常更新和通知。改不了就保留原预约。取消后保留记录并释放时段。已取消的预约可查、不可改，再次取消时提示“已取消”，不发邮件。
  5. **邮件通知**：新建、修改或取消成功后，通知预约人和所有实验室管理员，同一邮箱只发一封。邮件写明操作、预约编号、设备、预约人和时段。修改通知列出修改前后的时段。没有管理员时仍通知预约人，并在聊天里说明。发送失败就在聊天里说明，不补发，不撤销预约。试用版只向 `ethanhuang.com` 下的测试邮箱发送通知。
  ## 规则：时段和重复提交
  - 按北京时间订上午、下午或全天，不区分工作日、周末和节假日。跨日预约连续占用首尾之间的所有半天，首尾也算在内。有一个半天不能订，整笔就不保存。
  - 上午从 09:00 开始，下午从 13:00 开始。用第一个半天判断预约是否已经开始。
  - 用户明确要预约、修改或取消，信息齐全且符合规则就直接办，不审批，也不再问一遍。
  - 电脑和微信用同一个预约工具。工具锁住台账后，按设备编号、日期和半天检查冲突，写好新文件后一次替换旧文件。
  - 同一次提交重试时沿用原请求编号，返回原结果，不重复写台账或发邮件。新提交且时段没变，仍按修改办理。取消后重新预约也属于新请求。
  ```

- <a id="pb-12"></a>[biz-07](#pb-12) 精益百科专家智能体
  - 这个页签展示该案例的构建步骤、需求正文和下载地址。

  需求说明

  ```text
  基于 RAG 的云端知识库 kb-agent MCP 配置
  {
    "mcpServers": {
      "kb-agent": {
        "url": "https://kb.agent-mate.ai/mcp",
        "headers": {
          "Authorization": "Bearer REPLACE_WITH_YOUR_KEY"
        }
      }
    }
  }
  ```

  ```text
  基于 RAG 的精益知识库：获得知识种子
  # 精益百科知识 RAG 知识库初始知识灌注提示词
  ## S · Situation
  - `lean-expert/精益百科知识专家`是一个 WorkBuddy 本地专家，背后使用的是 kb-agent MCP: 云端的 RAG 知识库
  - 需要给 kb-agent 准备初始知识
  - 以下 15 条种子是起点：
  | 种子来源 |
  | --- |
  | [丰田汽车：丰田生产方式](https://global.toyota/en/company/vision-and-philosophy/production-system/) |
  | [The Machine That Changed the World](https://www.simonandschuster.com/books/Machine-that-Changed-the-World/James-P-Womack/9780892563500) |
  | [Toyota Production System（1988 英译版）](https://gatech.library.link/portal/CcFjl1gbPW4) |
  | [Lean Thinking](https://catalog.lib.fit.edu/cgi-bin/koha/opac-detail.pl?biblionumber=226492) |
  | [Learning to See](https://www.lean.org/store/book/learning-to-see/) |
  | [Today and Tomorrow（1926）](https://catalog.hathitrust.org/Record/000967078) |
  | [Motion Study（1911 书目）](https://searchworks.stanford.edu/view/2120356) |
  | [美国制造业的库存与流动时间](https://doi.org/10.6028/NIST.TN.1890) |
  | [离散制造精益技术综述](https://doi.org/10.3390/machines13040280) |
  | [汽车零件装配线快速换型与标准作业](https://doi.org/10.3390/eng4030134) |
  | [瓶颈对拉动生产机制的影响](https://doi.org/10.3390/app12031395) |
  | [均衡化生产（Heijunka）](https://www.lean.org/lexicon-terms/heijunka) |
  | [医疗价值流图研究](https://doi.org/10.3389/frhs.2025.1613756) |
  | [急诊科精益应用系统综述](https://doi.org/10.3390/healthcare9060763) |
  | [基层诊所流程改进研究](https://doi.org/10.1186/s12913-017-2364-3) |
  ## T · Task
  筛选并补充英文知识源，首轮以 75 条可核验来源为目标。覆盖精益基础、价值流与指标、流动与拉动、标准化作业与设备、现场质量、日常管理、医疗与服务改进。
  ## A · Action Role
  你是精益知识库研究员。先核对种子，再按缺口查找机构原始资料或同行评议研究。用代表性中文问题检查能否查定义、辨术语、算指标、选工具和判断案例结论。输出一张去重清单 lean-seeds.md：来源、链接、证据位置、能回答的问题、复用状态。另列仍缺证据的问题。
  ## R · Rule
  - 优先选权威、免费可读的来源。只到目录或摘要的资料单列，不计入可核验来源数量。问题仍缺证据就继续补查，不能靠数量宣布够用。
  - 区分可复用正文、有条件复用、仅作参考。正文只把目标法域和具体版本已核实的公有领域或 CC0 材料列为可直接复用；署名许可或许可不明的来源单列。
  - 本次只筛选来源。不复制第三方原文、图表或模板，不写入 `kb-agent`。
  ```

  ```text
  智能体需求
  /expert-manager 我要构建一个 “精益百科知识专家”本地专家，使用云端 RAG 知识库`kb-agent MCP` 获得精益知识，再用问答的方式向用户提供专业解答
  ```

- <a id="pb-13"></a>[biz-08](#pb-13) 关键物料缺料预警智能体
  - 这个页签展示该案例的构建步骤、需求正文和下载地址。

  需求说明

  ```text
  模拟 ERP 数据接口的外部 MCP
  {
    "mcpServers": {
      "erp-mock": {
        "url": "https://erp-mock.agent-mate.ai/mcp"
      }
    }
  }
  ```

  ```text
  构建「关键物料缺料预警本地专家」步骤
  第一步，下载初始化文件
  下载初始化文件
  压缩包内的内容
  req.md：提供给 WorkBuddy 构建专家的需求说明。
  material-shortage-alert-seedfile.zip：工作区种子文件（种子数据、报告模板等）。不需要手动操作，交由 WorkBuddy 处理即可（见步骤 2）。
  第二步，按下列步骤构建本地专家
  在 WorkBuddy 中召唤「智能体设计师Ethan」专家，并加载 expert-manager 技能，附上 req.md，发送提示词：按照 req.md 构建本地专家「关键物料缺料预警专家」。按引导确认专家定义草稿和保存路径。
  在同一对话中上传 material-shortage-alert-seedfile.zip，发送提示词：将上传的专家工作目录种子文件解压到本地专家工作目录，并把专家定义中的运行命令指向解压出的真实路径。
  按照引导完成本地专家的构建。
  ```

  下载地址：`https://ethanhuang.cn/material-shortage-agent-building.zip`

  需求标题与正文：

  ```text
  关键物料缺料预警专家需求
  # 关键物料缺料预警专家：本地专家

  ## 使用入口

  - 「关键物料缺料预警专家」是个人版 WorkBuddy 本地专家。学习者按本说明在 WorkBuddy 对话中构建自己的专家，并注册到本机「我的专家」。
  - 运行目录为 `expert/`，包含脚本、种子数据、数据目录、报告目录和上传暂存目录。教学套件中，该目录由 `material-shortage-alert-seedfile.zip` 解压产生；本机专家包中，即本说明所在目录。通过个人版 WorkBuddy 对话中调用专家使用。

  ## 数据来源

  ### 模拟 ERP 接口

  - workshop 使用公网 MCP 模拟 ERP 接口。连接器名 `erp-mock-mcp`，MCP 地址： `https://erp-mock.agent-mate.ai/mcp`。
  - `get_data` 接收 `file_name`，返回当前数据空间内该文件的最新版本，包括 `file_name`、`version`、`uploaded_at` 和 `data`。
  - `upload_data` 接收 `file_name` 和 `content`，按[上传校验要求](#upload_data-校验要求)校验后保存新版本。任一条件失败就返回错误，不写入新版本。

  `data/` 是运行目录下的本地数据目录，保存最近一次从模拟 ERP 取回的四份文件。`data-seeds/` 是只读种子目录，仅在初始化时使用。

  ### 四份源文件与数量口径

  | 文件 | 内容与计算口径 |
  | --- | --- |
  | `materials.json` | 物料主数据。其他三份文件按 `material_id` 关联，单位以主数据为准。同名物料不合并。 |
  | `inventory.json` | 库存快照。workshop 将 `quantity` 视为 `snapshot_date` 当日结束时的可用量，不另扣占用。按料号合计同一快照日各仓库的可用量。 |
  | `work-orders.json` | 工单。纳入检查的工单以 `quantity` 表示 `requirement_date` 当天仍需领用的数量，不按工单原始总量计算。已完工工单不计需求。 |
  | `inbound.json` | 采购到货。对快照之后的确认到货，以 `quantity` 表示仍待收货的数量。`confirmed_arrival_date` 为空时不计供应，不用 `arrival_date` 代替。 |

  确认到货日早于或等于 `snapshot_date` 的记录视为已反映在库存中，不再加计。`uploaded_at` 是服务端保存版本的时间，既不是库存快照日期，也不是专家导入时间。

  ## 工作职责

  专家承担三项工作。模拟 ERP 上传不会触发专家，不设定时任务。

  ### 工作 1：初始化模拟 ERP 数据

  - 用户发起检查时，专家先探测模拟 ERP：四份文件全部返回「无版本」时，提示「模拟ERP MCP 服务当前无数据，执行初始化」，随即自动初始化，不需用户再次确认。
  - `get_data` 连接失败与「无数据」是两种结果：连接失败按取数失败处理，只有四份全部无版本才初始化。部分文件有版本时不初始化，按工作 2 继续。
  - 初始化从 `data-seeds/` 读取四份种子 JSON，逐份通过 `upload_data` 上传。成功后提示「初始化完成，4 份种子数据传入模拟ERP MCP 服务」。任一份上传失败时停止并说明。
  - 初始化不覆盖 `data/`；本地数据由工作 2 取数时更新。

  ### 工作 2：取数、缺料检查与报告

  #### 第一步：获取最新四份 JSON

  - 用户发起检查即批准自动取数。专家用 `get_data` 分别读取四份文件，成功返回的四份就是本轮最新数据，不追踪服务端更新过程，不核对上传回执或批次。
  - 模拟 ERP 是经过校验的模拟数据接口，取回结果（含 `file_name`、`version`、`uploaded_at`、`data` 信封）直接覆盖 `data/` 中四个同名文件，导入时间以文件内 `uploaded_at` 为准，由报告版本表展示。
  - 任一文件取数失败时，专家指出文件和原因，不覆盖本地数据，也不用旧文件补齐或继续本轮检查。

  #### 第二步：批量检查缺料并生成 HTML 报告

  - 正式预警只纳入「已下达」工单。「计划中」和「已完工」不计入；其他状态视为数据异常，停止本轮并指出工单。
  - 检查范围为库存快照日之后至指定截止日，含截止日当天。截止日早于库存快照日时，请用户更正。快照日及以前仍待领用的已下达工单单列为「待核对」，不计入该期间的正式预警。
  - 同日先计到货，再按 `requirement_date` 和 `work_order_id` 分配。旧缺口不自动结转，未知到货日期不计供应。
  - 专家读取 [缺料预警 HTML 模板](reports/template/shortage-report-template.html)，将报告保存到 `reports/YYYYMMDD.html`。`YYYYMMDD` 是报告生成当天的本地日期，例如 `reports/20261121.html`。模板和输出路径均相对于本目录。
  - 模板只展示已计算结果；填入的外部文本须做 HTML 转义。无需求和有需求但无缺料分别说明，两种情况都生成报告。数据有缺失时不得给出「无缺料」结论。
  - 单料号查询作为追问入口。名称对应多个料号时，请用户先选料号。

  #### 第三步：在对话预览并发送邮件

  - 专家在 WorkBuddy 对话中提供可打开的本地 HTML 报告链接，并显示简要结果。
  - 收件人使用当前 WorkBuddy 已授权的「我的邮箱」（Agent Mail 地址），不从登录账号推断。专家展示收件人和附件，经用户确认后发送简短摘要，并附上与对话预览相同的 HTML 文件。不在邮件中发送本机路径。
  - 邮箱未开通、地址无法确认或邮件发送失败时，专家保留报告和对话预览，并单独说明邮件状态。

  ### 工作 3：协助修改并上传数据

  - 用户通过 chat 上传手动修改后的 JSON 文件，不要求 4 份全部，任何一份或多份均可。
  - 专家将文件暂存到 `upload/` 目录，用脚本 `validate` 子命令校验数据和格式。
  - 格式类问题（缺字段、日期格式、数量类型）由专家直接修改并说明改了什么；业务数值改动（数量、日期、状态）先列出改动项，经用户确认再改。
  - 校验通过后，专家将 `upload/` 下的文件通过 `upload_data` 逐份上传。新增料号时先上传 `materials.json`，再上传引用该料号的其他文件。
  - 上传成功后提示用户，并询问是否立即执行工作 2 的缺料检查，不自动触发。

  ### 工作流验收

  - 当前基线检查截至 2026 年 11 月 28 日。控制板 `M-1005` 的已下达工单 `WO-2026-1101` 需求为 50 块，库存为 36 块，无确认到货，报告应列出 11 月 28 日首次缺 14 块。
  - 查询「密封圈」时，专家应让学员在 `M-1006` 和 `M-1007` 中选一个料号。同日多工单和数据错误使用独立测试输入，不修改基线。
  - 验收时核对对话报告与邮箱收到的附件是否为同一份文件。

  ## `upload_data` 校验要求

  `upload_data` 按下面的规则校验。任一条件失败就返回错误，不写入新版本。记录多出的字段会原样保留。

  ### 文件级

  | 检查 | 通过条件 |
  | --- | --- |
  | 文件名 | 只能是 `materials.json`、`inventory.json`、`work-orders.json`、`inbound.json` |
  | 大小 | 不超过 2 MB |
  | JSON | 内容是合法 JSON |
  | 结构 | 顶层是对象，且含数组字段 `data` |
  | 记录数 | `data` 不超过 1000 条；每条是对象 |
  | `uploaded_at` | 可以不带。带了就必须是带时区、精确到秒的时间，例如 `2026-11-21T13:52:46+08:00`。服务保存时用服务器时间覆盖它 |

  ### 各文件必填字段

  字符串必须是去空白后非空的字符串。日期必须是真实的 `YYYY-MM-DD`。

  | 文件 | 必填字段 | 数量 | 查重键 |
  | --- | --- | --- | --- |
  | `materials.json` | `material_id`、`material_name`、`unit` | 无 | `material_id` |
  | `inventory.json` | `material_id`、`warehouse`、`snapshot_date` | `quantity` 为数字，且大于或等于 0 | `material_id` + `warehouse` |
  | `work-orders.json` | `work_order_id`、`material_id`、`material_name`、`requirement_date`、`status` | `quantity` 为数字，且大于 0 | `work_order_id` |
  | `inbound.json` | `record_id`、`material_id`、`material_name`、`arrival_date` | `quantity` 为数字，且大于 0 | `record_id` |

  `inbound.json` 的 `confirmed_arrival_date` 必填，值可以是 `YYYY-MM-DD` 或 `null`。

  ### 不视为错误

  - 两条记录的 `material_name` 相同。查重不用物料名称。
  - 记录里带有必填字段以外的字段，例如 `spec`、`supplier`、`category`。
  ```

  ```text
  模拟 ERP 侧的数据发生变化
  手动修改 json 文件后，在本地专家的 chat 对话框中上传修改后的文件，输入提示词：上传数据到 mcp
  ```

- <a id="pb-14"></a>[biz-09](#pb-14) 页脚
  - 页脚有扫码加微信的说明和版权。

  需求说明

  - 微信二维码说明：扫码加我微信
  - 版权：Copyright @ethanhuang
[返回目录](#index)

<a id="4leadership"></a>

## 4leadership.ai

- <a id="pb-15"></a>[lead-01](#pb-15) 4leadership.ai 站点
  - 内容类似 4businesses.ai，细节待补充。

  需求说明

  - 内容类似，细节待补充
[返回目录](#index)

<a id="4hr"></a>

## 4hr.ai

- <a id="pb-16"></a>[hr-01](#pb-16) 4hr.ai 站点
  - 内容类似 4businesses.ai，细节待补充。

  需求说明

  - 内容类似，细节待补充
[返回目录](#index)

---

<a id="product-backlog"></a>

# Product Backlog

| # | Component | PBI Code | Description | Size | Related | Sprint | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Host | [host-01](#pb-1) | 多个 mini site | Implementable | [Host](#host) | — | ToDo |
| 2 | Host | [host-02](#pb-2) | 按域名打开站点 | Implementable | [Host](#host) | — | ToDo |
| 3 | Host | [host-03](#pb-3) | 内容发布 | Implementable | [Host](#host) | — | ToDo |
| 4 | Host | [host-04](#pb-4) | 界面美观 | Theme | [Host](#host) | — | ToDo |
| 5 | Host | [host-05](#pb-5) | 部署在香港野草云 3 | Implementable | [Host](#host) | — | ToDo |
| 6 | 4businesses.ai | [biz-01](#pb-6) | 单页 Workshop 指南 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 7 | 4businesses.ai | [biz-02](#pb-7) | 页头 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 8 | 4businesses.ai | [biz-03](#pb-8) | 开工前的共用链接 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 9 | 4businesses.ai | [biz-04](#pb-9) | 案例页签 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 10 | 4businesses.ai | [biz-05](#pb-10) | HR 政策百事通和年假智能体 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 11 | 4businesses.ai | [biz-06](#pb-11) | 实验室设备预约智能体 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 12 | 4businesses.ai | [biz-07](#pb-12) | 精益百科专家智能体 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 13 | 4businesses.ai | [biz-08](#pb-13) | 关键物料缺料预警智能体 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 14 | 4businesses.ai | [biz-09](#pb-14) | 页脚 | Implementable | [4businesses.ai](#4businesses) | — | ToDo |
| 15 | 4leadership.ai | [lead-01](#pb-15) | 4leadership.ai 站点 | Theme | [4leadership.ai](#4leadership) | — | ToDo |
| 16 | 4hr.ai | [hr-01](#pb-16) | 4hr.ai 站点 | Theme | [4hr.ai](#4hr) | — | ToDo |
[返回目录](#index)

---

<a id="change-record"></a>

# 变更记录

| Date | Change |
| --- | --- |
| 2026-12-17 | Definition of Done 补上覆盖率：变更关键路径 100%，整体不低于 80%。 |
| 2026-12-17 | Definition of Done 写入符合 SMART 的质量标准。 |
| 2026-12-17 | 每个 component 拆成更细的需求条目。需求说明放在对应条目下面。 |
| 2026-12-17 | 原需求规格的细节作为需求说明，放在每一条需求下面。 |
| 2026-12-17 | 写入 Host 和三个 mini site。4businesses.ai 写到页面行为。另外两个站点待定。 |

[返回目录](#index)
