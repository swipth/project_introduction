const systemsData = [
  {
    title: "千寻智能体平台",
    path: "千寻智能体平台",
    flagship: true,
    ai: true,
    architecture: "architecture/千寻智能体平台.svg",
    architectureNote: "按一次问答展开：企微或千寻 Web 进入，经统一认证和网关，再按意图进入 Skill、问数或知识库。CRM、访客、设备、文件、消息的 Skill 通过 MCP 调各自服务。",
    images: [
      { file: "千寻智能体平台/01-workbench.png", caption: "工作台：侧边栏按业务分组，直接进入智能体" },
      { file: "千寻智能体平台/02-market-insight.png", caption: "市场洞察：先看用法说明，再进入流式对话" },
      { file: "千寻智能体平台/03-menu.png", caption: "菜单管理：控制智能体与知识库入口是否开放" },
      { file: "千寻智能体平台/04-roles.png", caption: "角色管理：按角色决定谁能看到哪些菜单" }
    ],
    modules: []
  },
  {
    title: "多智能体",
    path: "多智能体",
    ai: true,
    architecture: "architecture/多智能体.svg",
    architectureNote: "门户提问后，调度器只做意图和路由，再调用知识问答、违规判定、风险评估、事故分析或报告生成。登录用本系统账号。",
    images: [
      { file: "多智能体/ui-workbench.png", caption: "工作台：待处理评测、执行中任务和当前可用智能体" },
      { file: "多智能体/ui-agents.png", caption: "Agent 配置：调度器只做路由，五个专业智能体可单独启用" },
      { file: "多智能体/ui-conversations.png", caption: "会话监控：查看用户、消息数、反馈和任务状态" },
      { file: "多智能体/ui-eval.png", caption: "智能体评测：用评测集检查自动路由是否命中期望关键词" },
      { file: "多智能体/ui-dataset.png", caption: "数据集：法规标准和操作规程题目，勾选后可导入评测" },
      { file: "多智能体/ui-route-memory.png", caption: "路由记忆：相同问题复用上次选中的智能体，停用后重新识别" },
      { file: "多智能体/ui-sensitive.png", caption: "敏感词：问题和回复都会检查，命中后拦截或打码" },
      { file: "多智能体/ui-feedback.png", caption: "问题反馈：门户提交的建议和异常，管理端标记处理结果" }
    ],
    modules: []
  },
  {
    title: "AI 网关",
    path: "AI网关",
    ai: true,
    architecture: "architecture/AI网关.svg",
    architectureNote: "千寻和各业务助手共用这一层调用模型。账号池保管上游密钥，智能路由、配额和合规在发出去之前完成。",
    images: [
      { file: "AI网关/ui-overview.png", caption: "概览：请求、Token 用量和活跃用户" },
      { file: "AI网关/ui-accounts.png", caption: "账号池：对话、向量和重排上游账号" },
      { file: "AI网关/ui-model-groups.png", caption: "模型组：按协议把模型编成可调用分组" },
      { file: "AI网关/ui-routing.png", caption: "智能路由：样本打标，相似度不够时按长度回退" },
      { file: "AI网关/ui-compliance.png", caption: "内容合规：拦截或审计敏感词" },
      { file: "AI网关/ui-masking.png", caption: "内容脱敏：请求发出前按规则处理敏感信息" }
    ],
    modules: []
  },
  {
    title: "SSO API 网关",
    path: "SSOAPI网关",
    architecture: "architecture/SSOAPI网关.svg",
    architectureNote: "业务请求先到这里。网关校验 SSO 凭证，注入用户身份，再按路由转发到设备、访客、文件、消息等服务。",
    images: [
      { file: "SSOAPI网关/workbench.png", caption: "管理台：服务路由、限流熔断、请求追踪和运行观测" }
    ],
    modules: []
  },
  {
    title: "CRM 客户关系",
    path: "CRM客户关系",
    ai: true,
    architecture: "architecture/CRM客户关系.svg",
    architectureNote: "线索、客户、商机和回款在 CRM。页内助手和 crm-assistant 用同一套规则结果，模型只改写结论和话术。MCP 只读，不写跟进。",
    images: [
      { file: "CRM客户关系/ui-workbench.png", caption: "工作台：今日行动、逾期跟进和待回款" },
      { file: "CRM客户关系/ui-dashboard.png", caption: "仪表盘：合同、回款和线索来源" },
      { file: "CRM客户关系/ui-leads.png", caption: "线索：按规则计算优先跟进" },
      { file: "CRM客户关系/ui-customers.png", caption: "客户：待回访名单" },
      { file: "CRM客户关系/ui-opportunities.png", caption: "商机：赢单风险和阶段" },
      { file: "CRM客户关系/ui-assistant.png", caption: "AI 助手：按规则结果写今日行动，不直接改业务" }
    ],
    modules: []
  },
  {
    title: "PLM 产品全生命周期",
    path: "PLM产品全生命周期",
    ai: true,
    architecture: "architecture/PLM产品全生命周期.svg",
    architectureNote: "文档、物料、BOM 和变更先算出事实。PLM 助手据此起草分类、评审意见、影响说明和通知，保存仍由人确认。",
    images: [
      { file: "PLM产品全生命周期/ui-home.png", caption: "工作台：文档、物料、在途变更和工单" },
      { file: "PLM产品全生命周期/ui-change.png", caption: "变更列表：草稿中的工程变更" },
      { file: "PLM产品全生命周期/ui-cad.png", caption: "CAD 属性映射：来源属性对应物料字段" },
      { file: "PLM产品全生命周期/ui-assistant.png", caption: "通知草稿：按变更事实生成说明，不批准、不升版" }
    ],
    modules: []
  },
  {
    title: "SRM 供应商关系",
    path: "SRM供应商关系",
    architecture: "architecture/SRM供应商关系.svg",
    architectureNote: "内部采购和供应商门户分开登录。寻源报价开标前密封，绩效和风险按规则预警，这一层当前不调用模型。",
    images: [
      { file: "SRM供应商关系/ui-dashboard.png", caption: "工作台：供应商、询价、订单和待处理预警" },
      { file: "SRM供应商关系/ui-suppliers.png", caption: "供应商档案：状态、等级和是否允许下单" },
      { file: "SRM供应商关系/ui-rfq.png", caption: "询比价：报价在开标前保持密封" },
      { file: "SRM供应商关系/ui-orders.png", caption: "采购订单：发布和确认交期" },
      { file: "SRM供应商关系/ui-alerts.png", caption: "风险预警：按规则扫描资质和征信，不调用模型" }
    ],
    modules: []
  },
  {
    title: "sso单点登录系统",
    path: "sso单点登录系统",
    architecture: "architecture/sso单点登录系统.svg",
    architectureNote: "千寻和各业务系统共用这一套登录。认证中心签发凭证，SSO API 网关校验后把身份交给下游。",
    images: [
      { file: "sso单点登录系统/ui-dashboard.png", caption: "工作台：注册客户端、用户、授权和今日登录" },
      { file: "sso单点登录系统/ui-clients.png", caption: "客户端：各业务系统的应用标识与状态" },
      { file: "sso单点登录系统/ui-grants.png", caption: "应用授权：用户可以进入哪些系统" },
      { file: "sso单点登录系统/ui-audit.png", caption: "登录审计：登录结果、方式和来源" },
      { file: "sso单点登录系统/ui-login.jpg", caption: "统一登录页：邮箱、手机号和账号登录" }
    ],
    modules: []
  },
  {
    title: "产品销售系统",
    path: "产品销售系统",
    architecture: "architecture/产品销售系统.svg",
    architectureNote: "产品门户经统一认证和网关访问目录服务，支撑检索、分类、推荐和多语言展示。",
    images: [
      "产品销售系统/ScreenShot_2026-04-09_134406_693.png",
      "产品销售系统/ScreenShot_2026-04-09_134433_058.png",
      "产品销售系统/ScreenShot_2026-04-09_134445_453.png",
      "产品销售系统/ScreenShot_2026-04-09_134500_241.png",
      "产品销售系统/ScreenShot_2026-04-09_134520_121.png"
    ],
    modules: []
  },
  {
    title: "消息发送和文件存储中间件",
    path: "消息发送和文件存储中间件",
    architecture: "architecture/消息发送和文件存储中间件.svg",
    architectureNote: "文件保存业务资料和知识附件，消息把通知送到企微、邮件等通道。file-assistant 与 message-assistant 经 MCP 调用：查询可直接进行，上传和发送必须确认。",
    images: [],
    modules: [
      {
        title: "文件管理",
        path: "消息发送和文件存储中间件/文件管理",
        images: [
          { file: "消息发送和文件存储中间件/文件管理/ui-dashboard.png", caption: "工作台：本地、RustFS、MinIO 和 OSS 的文件数量与入口" },
          { file: "消息发送和文件存储中间件/文件管理/ui-local.png", caption: "本地文件：上传、预览和按目录查看" },
          { file: "消息发送和文件存储中间件/文件管理/ui-oss.png", caption: "OSS 存储：按路径浏览对象，可上传和下载" },
          { file: "消息发送和文件存储中间件/文件管理/ui-share.png", caption: "文件分享：有效期、下载次数和分享链接" },
          { file: "消息发送和文件存储中间件/文件管理/ui-preview.png", caption: "文件预览：图片与 Office 文件，可查看元数据" }
        ]
      },
      {
        title: "消息发送平台",
        path: "消息发送和文件存储中间件/消息发送平台",
        images: [
          { file: "消息发送和文件存储中间件/消息发送平台/ui-dashboard.png", caption: "工作台：企微、邮件、短信和近 7 日发送情况" },
          { file: "消息发送和文件存储中间件/消息发送平台/ui-wecom.png", caption: "企微发送：选择应用、接收人和正文后再发出" },
          { file: "消息发送和文件存储中间件/消息发送平台/ui-templates.png", caption: "模板中心：按应用维护文本、Markdown 和卡片模板" },
          { file: "消息发送和文件存储中间件/消息发送平台/ui-scenes.png", caption: "场景模板：登录验证、告警等场景对应短信或邮件" },
          { file: "消息发送和文件存储中间件/消息发送平台/ui-email.png", caption: "邮件发送：选择发件账号和模板，右侧是最近发送结果" }
        ]
      }
    ]
  },
  {
    title: "智能访客系统",
    path: "智能访客系统",
    ai: true,
    architecture: "architecture/智能访客系统.svg",
    architectureNote: "预约、考试和签到在同一套访客服务。visit-assistant 只读问人数、门岗简报、审批摘要、拒绝说明和考试题草稿，不代替审批和签到。",
    images: [
      { file: "智能访客系统/ui-dashboard.png", caption: "工作台：待审批、在园人数、累计访客和近 7 日趋势" },
      { file: "智能访客系统/ui-visits.png", caption: "访问记录：预约、签到和审批状态，审批仍走原按钮" },
      { file: "智能访客系统/ui-questions.png", caption: "题库：园区安全题。生成草稿后需确认才入库" },
      { file: "智能访客系统/ui-exams.png", caption: "考试记录：分数与作答，不代替放行" },
      { file: "智能访客系统/ui-assistant.png", caption: "问数：按当日统计回答人数，不改预约和签到" },
      { file: "智能访客系统/ScreenShot_2026-04-09_133625_104.png", caption: "移动端首页：预约登记、施工登记、电子访客证和访问记录" },
      { file: "智能访客系统/ScreenShot_2026-04-09_133637_029.png", caption: "移动端预约：个人信息，下一步才进入访客信息和考试" },
      { file: "智能访客系统/ScreenShot_2026-04-09_133652_219.png", caption: "电子访客证：未授权时不能查看" },
      { file: "智能访客系统/ScreenShot_2026-04-09_133713_124.png", caption: "移动端访问记录：授权、拒绝和离园状态" },
      { file: "智能访客系统/ScreenShot_2026-04-09_133731_412.png", caption: "访客详情：审批通过后的入园二维码" }
    ],
    modules: []
  },
  {
    title: "知识问答系统",
    path: "知识问答系统",
    ai: true,
    architecture: "architecture/知识问答系统.svg",
    architectureNote: "先从知识库检索资料，再生成回答。统计看板用来看问题分布，方便继续补资料。",
    images: [
      "知识问答系统/ScreenShot_2026-04-09_134601_205.png",
      "知识问答系统/ScreenShot_2026-04-09_134616_119.png",
      "知识问答系统/ScreenShot_2026-04-09_134628_103.png",
      "知识问答系统/ScreenShot_2026-04-09_134646_221.png",
      "知识问答系统/ScreenShot_2026-04-09_134707_414.png",
      "知识问答系统/ScreenShot_2026-04-09_134821_634.png",
      "知识问答系统/ScreenShot_2026-04-09_134832_101.png",
      "知识问答系统/ScreenShot_2026-04-09_134844_348.png",
      "知识问答系统/ScreenShot_2026-04-09_134856_209.png",
      "知识问答系统/ScreenShot_2026-04-09_134918_011.png",
      "知识问答系统/ScreenShot_2026-04-09_134930_251.png",
      "知识问答系统/ScreenShot_2026-04-09_134938_812.png",
      "知识问答系统/ScreenShot_2026-04-09_134947_663.png",
      "知识问答系统/ScreenShot_2026-04-09_134958_783.png"
    ],
    modules: []
  },
  {
    title: "设备管理系统",
    path: "设备管理系统",
    ai: true,
    architecture: "architecture/设备管理系统.svg",
    architectureNote: "台账、报修、保养和审核仍在设备服务。dms-assistant 先出草稿；确认后只能写入校准、备件、巡检、点检、分类和派单。",
    images: [
      { file: "设备管理系统/ui-dashboard.png", caption: "工作台：设备、领用、报修和闲置的当前数量" },
      { file: "设备管理系统/ui-equipment.png", caption: "设备列表：在用、在库和报废台账" },
      { file: "设备管理系统/ui-repair.png", caption: "报修记录：派单、维修建议和验收" },
      { file: "设备管理系统/ui-maintenance.png", caption: "保养计划：周期、到期和点检草稿入口" },
      { file: "设备管理系统/ui-assistant.png", caption: "AI 建议：按运维事实写值班说明，确认前不写入" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133320_900.png", caption: "移动端：按资产管理部门查实验设备" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133329_803.png", caption: "移动端：按名称、编号或型号搜索" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133352_096.png", caption: "移动端：待领用设备列表" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133402_245.png", caption: "移动端：待维修报修单" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133428_391.png", caption: "移动端：设备详情，可领用、报修或发起闲置" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133440_769.png", caption: "移动端：填写设备报修" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133512_438.png", caption: "移动端：发起闲置申请" },
      { file: "设备管理系统/ScreenShot_2026-04-09_133522_565.png", caption: "移动端：确认领用" }
    ],
    modules: []
  }
];

const copyMap = {
  千寻智能体平台: {
    desc: "面向全员的企业智能体工作台。员工从企业微信或千寻网页进入同一套会话，按市场、财务、安全、知识库等分组唤起智能体，回答以流式方式返回。意图识别之后，分别进入 Skill、问数或知识库。CRM、访客、设备、文件和消息已做成 Skill，由 MCP 调各自服务。菜单和角色决定谁能使用哪些能力。",
    features: ["企微与网页同一套智能体", "意图识别后分发", "Skill 经 MCP 调业务", "流式返回答案", "菜单和角色控制可见范围"]
  },
  "多智能体": {
    desc: "面向安全合规的多智能体。员工在门户提问，调度器只识别意图并路由，不直接回答；再按授权调用知识问答、违规判定、风险评估、事故分析或报告生成。回答可以流式返回，需要报告时可下载 Word、Excel、PDF 或图片。管理端维护智能体、评测集、路由记忆和敏感词，并用角色与部门控制能调用哪些智能体。登录使用本系统账号，不走统一 SSO。",
    features: ["调度器只路由不答题", "五个专业智能体可并行", "流式回答与报告导出", "评测、路由记忆与敏感词", "角色和部门控制可用范围"]
  },
  "AI 网关": {
    desc: "全公司模型调用的统一出口。管理台维护账号池、模型组、用户配额、内容合规和调用日志；业务系统用 API Key 访问对话、嵌入和重排。智能路由用样本向量选模型，相似度不够时按文本长度回退。上游密钥加密后入库，不写进业务代码。",
    features: ["OpenAI 风格统一接口", "账号池与模型组", "配额与内容合规", "向量相似度智能路由", "调用日志可追溯"]
  },
  "SSO API 网关": {
    desc: "业务流量的统一入口，与模型网关分开。它校验 SSO 凭证，把用户身份交给设备、访客、文件、消息等下游，并提供路由、白名单、限流、熔断、调用轨迹和告警。管理台看的是服务健康和请求，不负责选模型。",
    features: ["SSO 凭证校验", "用户身份下发", "路由、限流与熔断", "调用轨迹与告警", "与 AI 网关职责分开"]
  },
  "CRM 客户关系": {
    desc: "销售主链路：线索、客户、商机、公海、合同、订单、回款和标讯。页内助手和 crm-assistant 先用业务规则算出优先级、原因和动作，模型只根据这些结果写结论；详情页可以把话术填进跟进，但不会自动保存。没配模型时仍返回规则结果。Skill 只允许调用只读 MCP，不能认领公海、登记回款或保存跟进。",
    features: ["规则先算优先级", "模型只写结论和话术", "未配置模型仍可用", "Skill 只调只读 MCP", "不认领、不登记、不保存跟进"]
  },
  "PLM 产品全生命周期": {
    desc: "管文档、物料、BOM、物料号和工程变更。助手只根据已有分类、差异行、齐套结果和变更记录给建议：文档归类、评审意见、变更缺项、影响说明、BOM 差异说明、齐套处理顺序、CAD 字段映射和通知草稿。建议需要人工确认，不能代替审批、升版或下发。",
    features: ["文档分类与评审草稿", "变更影响说明", "BOM 差异与齐套建议", "CAD 属性映射", "确认后才保存"]
  },
  "SRM 供应商关系": {
    desc: "采购端和供应商门户分开登录。覆盖准入、寻源定价、订单收货、对账和绩效风险。报价在开标前密封，到期询价和风险预警按规则定时检查。当前不调用模型，避免把投标和拆封交给生成式接口。",
    features: ["准入到对账闭环", "供应商门户分开会话", "报价开标前密封", "规则预警到期询价", "不把投标交给模型"]
  },
  sso单点登录系统: {
    desc: "千寻、业务系统和网关共用的身份中心。支持域账号、验证码、企微和微软扫码，一次登录后由网关把身份交给下游。它不生成业务答案，但决定谁能打开哪个智能体、哪套菜单。",
    features: ["一次登录多系统", "域账号与扫码", "角色与菜单授权", "登出后凭证失效", "为智能体提供身份"]
  },
  产品销售系统: {
    desc: "面向客户的产品门户，支持检索、分类导航、推荐展示和多语言访问。目录数据可被问数和知识检索引用，门户本身负责展示，不在页面里直接改写产品资料。",
    features: ["产品目录检索", "分类导航", "推荐位管理", "多语言对外展示"]
  },
  消息发送和文件存储中间件: {
    desc: "文件和消息是各业务与智能体共用的底座。文件承接资料、图纸和知识附件；消息负责企微、邮件、短信、钉钉、飞书和微信通知。智能体经 file-assistant、message-assistant 调用：可以查询，上传和发送必须确认后才执行。",
    features: ["文件与消息独立部署", "Skill 经 MCP 调用", "查询可直接进行", "上传和发送需确认"]
  },
  智能访客系统: {
    desc: "覆盖预约、考试、签到和现场管理。visit-assistant 只读：问当日人数、看门岗简报、概括一条申请的风险、整理拒绝说明、起草考试题。题目草稿不入库。未接通模型时仍返回统计数字。审批、签到和发短信仍由原按钮完成。",
    features: ["预约考试与签到", "Skill 只调只读 MCP", "门岗简报与问数", "题目草稿不入库", "不代替审批和放行"]
  },
  知识问答系统: {
    desc: "企业资料先入库，再按问题检索后生成回答。管理端维护知识、看提问统计，用来发现答不上的问题并补文档。它是千寻知识库能力的资料与问答入口。",
    features: ["资料入库", "先检索再回答", "提问统计", "答不上的问题可追踪"]
  },
  设备管理系统: {
    desc: "管设备台账、领用归还、报修、保养、耗材和资产看板。dms-assistant 给出报修步骤、巡检说明、档案问答、点检草稿、备件推荐、值班说明、分类建议、校准摘录和审核意见。这些默认是草稿。确认后只能写入校准、备件、巡检、点检、分类和派单；保养完成、领用和闲置的通过或驳回仍走原按钮。",
    features: ["台账报修与保养", "建议默认只出草稿", "确认后写入六类动作", "审核意见不代替审批", "保养和领用仍走原按钮"]
  },
  文件管理: {
    desc: "本地磁盘、MinIO、RustFS 和阿里云 OSS 统一管理上传、下载、分享和回收站，并支持大文件分片。file-assistant 可查本地文件和对象信息，不把文件内容读进对话；上传、签名、重命名、移动和放入回收站必须确认。知识库和 PLM 仍从这里取原件。",
    features: ["本地与对象存储", "MCP 查询不读内容", "改动必须确认", "给知识库和 PLM 提供原件"]
  },
  消息发送平台: {
    desc: "企微、邮件、短信、钉钉、飞书和微信的发送中枢，管模板、素材、发送日志和应用权限。message-assistant 先查可用通道和必填字段；确认接收人和正文后，才按通道聚合发送，或用已启用的场景模板渲染后发出。",
    features: ["多通道发送", "先查通道目录", "场景模板渲染", "确认后才真正发送"]
  }
};

const valueMetrics = [
  { value: "1", label: "千寻智能体工作台" },
  { value: "13", label: "纳入汇报的系统" },
  { value: "8", label: "已接入模型或检索的系统" },
  { value: "2", label: "网关：业务流量与模型调用分开" },
  { value: "5", label: "已接入的业务 Skill" },
  { value: "人工确认", label: "上传、发送和写入仍需确认" }
];

const categoryGroups = [
  {
    id: "ai-app",
    title: "AI 应用",
    note: "千寻、网关、多智能体和知识问答负责对话与模型。CRM、访客、设备、文件和消息的 Skill、MCP 也归在这一层。",
    titles: ["千寻智能体平台", "AI 网关", "多智能体", "知识问答系统"]
  },
  {
    id: "integration",
    title: "系统集成",
    titles: ["sso单点登录系统", "SSO API 网关", "消息发送和文件存储中间件"]
  },
  {
    id: "standard",
    title: "标准产品",
    titles: ["CRM 客户关系", "设备管理系统", "智能访客系统", "SRM 供应商关系", "PLM 产品全生命周期", "产品销售系统"]
  }
];

function groupedSystems() {
  const byTitle = new Map(systemsData.map((system) => [system.title, system]));
  return categoryGroups.map((group) => ({
    ...group,
    systems: group.titles.map((title) => byTitle.get(title)).filter(Boolean)
  }));
}

const relationModel = {
  core: "统一数字化平台",
  layers: [
    { title: "AI 应用", tags: ["千寻", "AI 网关", "多智能体", "知识问答", "MCP / Skill"] },
    { title: "系统集成", tags: ["SSO 单点登录", "SSO API 网关", "消息发送和文件存储中间件"] },
    { title: "标准产品", tags: ["CRM", "设备", "访客", "SRM", "PLM", "产品销售"] }
  ],
  flow: "统一登录 → SSO API 网关转发 → 业务系统给出事实 → AI 网关调用模型 → 草稿经人工确认后，才写入或通过消息发出。千寻里的 Skill 通过 MCP 调用 CRM、访客、设备、文件和消息：问数只读，设备写入、上传和发送必须确认。多智能体单独登录，由调度器编排专业智能体后直接回答。"
};

const timelineData = [
  { time: "阶段 1", title: "统一身份与 SSO API 网关", desc: "SSO 管登录，SSO API 网关校验凭证并把身份交给下游，各系统不再各自做一套入口。" },
  { time: "阶段 2", title: "核心业务系统", desc: "CRM、设备、访客、SRM、PLM 和产品销售分别覆盖销售、资产、接待、采购、研发和产品展示。" },
  { time: "阶段 3", title: "文件、消息与知识库", desc: "文件存原件，消息送通知，知识问答先检索资料再回答。" },
  { time: "阶段 4", title: "千寻工作台与业务 Skill", desc: "企微与网页进入同一套智能体，按意图连接 Skill、问数和知识库。CRM、访客、设备、文件、消息已发布 Skill 和 MCP：问数只读，设备写入、上传和发送需确认。" },
  { time: "阶段 5", title: "业务助手、多智能体与 AI 网关", desc: "CRM、设备、访客和 PLM 的助手只根据规则或事实写草稿。多智能体按意图协作回答安全合规问题，并用评测和敏感词约束路由与输出。模型账号、配额、合规和智能路由收口到 AI 网关。" }
];

const capabilityIntro = "MCP 是业务系统暴露给智能体的工具，Skill 是配套说明：能调哪些工具、结果以什么为准、什么动作必须等人确认。两者都归在 AI 应用。智能体按 Skill 选工具、读返回结果，再组织答复。目前接到 CRM、访客、设备、文件服务和消息平台。";

const capabilityCards = [
  {
    name: "CRM 助手",
    skill: "crm-assistant",
    boundary: "只读问数",
    scenes: [
      "问今天先跟谁，列出优先线索、待回访客户和赢单风险",
      "看公海该不该认领、哪笔回款要催、订单有没有交付风险",
      "看标讯截止时间和产品毛利",
      "点开一条线索、客户、商机或合同时，给出下一步和话术草稿"
    ],
    tech: [
      "Skill 只允许调用 CRM 助手的 MCP，金额、名单和日期以工具返回为准",
      "规则先算出优先级、原因和动作，模型只改写结论和话术",
      "问数可指定模块；单条线索、客户、商机、合同必须带记录 ID",
      "全程只读：不保存跟进、不认领公海、不登记回款"
    ],
    tools: [
      { name: "crm_health", label: "服务是否在线" },
      { name: "crm_scenes", label: "场景目录" },
      { name: "crm_chat", label: "自然语言问数" },
      { name: "crm_insight", label: "按场景给动作" }
    ]
  },
  {
    name: "文件助手",
    skill: "file-assistant",
    boundary: "确认后才改文件",
    scenes: [
      "按名称查找本地文件，或浏览上传目录",
      "查看 OSS、MinIO、RustFS 里有哪些对象，以及大小和类型",
      "确认后，把工作区里的文件上传到本地或对象存储",
      "确认后签发临时下载地址，或重命名、移动、放入回收站"
    ],
    tech: [
      "Skill 只允许调用文件助手的 MCP，不把文件内容读进对话",
      "列举、查信息和健康检查可以直接调用",
      "上传、签名、重命名、移动、删除必须确认；未确认时工具直接拒绝，不会请求文件服务",
      "删除进入回收站。上传限定在指定根目录，单文件不超过 50MB"
    ],
    tools: [
      { name: "file_health", label: "服务是否在线" },
      { name: "file_list", label: "本地文件" },
      { name: "file_directories", label: "本地目录" },
      { name: "file_objects", label: "对象列表" },
      { name: "file_info", label: "大小与类型" },
      { name: "file_upload", label: "确认后上传" },
      { name: "file_signed_url", label: "临时下载" },
      { name: "file_rename", label: "重命名" },
      { name: "file_move", label: "移动" },
      { name: "file_delete", label: "进回收站" }
    ]
  },
  {
    name: "消息助手",
    skill: "message-assistant",
    boundary: "确认后才发送",
    scenes: [
      "先看邮件、短信、企微、钉钉、飞书、微信哪些通道可用，以及必填字段",
      "确认接收人和正文后，按通道一次发送 1 到 20 条",
      "用已启用的场景模板，例如登录验证和告警，填入变量后发出",
      "部门群发前先说明范围，确认后再发"
    ],
    tech: [
      "Skill 只允许调用消息助手的 MCP，通道和字段以目录返回为准",
      "查通道不发送。发送必须确认；未确认时工具直接拒绝，不会请求消息服务",
      "场景编码用控制台里已启用的模板，不猜测，也不生成验证码",
      "接口成功只表示已调度，是否送达看返回结果"
    ],
    tools: [
      { name: "message_health", label: "服务是否在线" },
      { name: "message_channels", label: "通道目录" },
      { name: "message_send", label: "聚合发送" },
      { name: "message_send_by_scene", label: "按场景发送" }
    ]
  },
  {
    name: "访客助手",
    skill: "visit-assistant",
    boundary: "只读问数",
    scenes: [
      "问今天某厂区有多少人待到访、在场还没签退",
      "看南京、晖石、山东药石的当日门岗简报，可按闸口或施工等类型过滤",
      "点开一条申请，看审批摘要和风险，不改变审批结果",
      "把审核人已经写下的拒绝原因整理成说明，并起草入厂安全题"
    ],
    tech: [
      "Skill 只允许调用访客助手的 MCP，人数和摘要以工具返回为准，不另算比例",
      "问数最长 200 字。厂区和闸口留空表示全部",
      "门岗名单为空仍可能有超时未签退，以简报数字为准",
      "全程只读：不审批、不签到、不发短信。考试题一次 1 到 5 道，草稿不入库"
    ],
    tools: [
      { name: "visit_health", label: "服务是否在线" },
      { name: "visit_ask", label: "自然语言问数" },
      { name: "visit_gate_brief", label: "门岗简报" },
      { name: "visit_approve_brief", label: "审批摘要" },
      { name: "visit_reject_reason", label: "拒绝说明" },
      { name: "visit_question_draft", label: "考试题草稿" }
    ]
  },
  {
    name: "设备 AI 助手",
    skill: "dms-assistant",
    boundary: "确认后才写入",
    scenes: [
      "按报修给出处理步骤和备件，有历史维修人时才出现派单建议",
      "整理巡检说明，按设备档案回答，起草点检项和值班说明",
      "按设备名称建议分类，从证书文字摘出编号和日期",
      "为保养工单起草核对内容和完成说明，为领用或闲置起草审核意见"
    ],
    tech: [
      "Skill 只允许调用设备 AI 助手的 MCP，姓名、备件和日期以工具返回为准",
      "建议默认只给人看。没有 action 时不能写入",
      "确认某一条 action 后，才按原样内容写入。未确认不会请求设备服务",
      "可写入的只有校准、备件、巡检、点检、分类和派单。保养完成、领用和闲置的通过或驳回仍走管理端原按钮"
    ],
    tools: [
      { name: "dms_health", label: "服务是否在线" },
      { name: "dms_ai_repair", label: "维修建议" },
      { name: "dms_ai_inspection", label: "巡检说明" },
      { name: "dms_ai_profile", label: "档案问答" },
      { name: "dms_ai_maintenance", label: "点检草稿" },
      { name: "dms_ai_spare", label: "备件推荐" },
      { name: "dms_ai_dashboard", label: "值班说明" },
      { name: "dms_ai_category", label: "分类建议" },
      { name: "dms_ai_calibration", label: "证书摘录" },
      { name: "dms_ai_maintenance_order", label: "保养草稿" },
      { name: "dms_ai_review", label: "审核意见" },
      { name: "dms_ai_apply", label: "确认后写入" }
    ]
  }
];

const ACCESS_KEY = "116";
const ACCESS_PASS_KEY = "project_intro_access_passed";
const REPORT_MODE_KEY = "project_intro_report_mode";
const EXPORT_MODE_KEY = "project_intro_export_mode";
const COVER_META_KEY = "project_intro_cover_meta";

let reportModeButton = null;
let exportModeButton = null;

function slugify(input) {
  return input.toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function imageFile(item) {
  return typeof item === "string" ? item : item.file;
}

function imageUrl(relPath) {
  return encodeURI(`images/${relPath}`);
}

function fileName(path) {
  const parts = path.split("/");
  return parts[parts.length - 1];
}

function getTodayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDisplayDate(value) {
  if (!value) return "";
  return value.replace(/-/g, ".");
}

function getAllImageCount(system) {
  const moduleCount = system.modules.reduce((sum, mod) => sum + mod.images.length, 0);
  return system.images.length + moduleCount;
}

function getPrimaryImage(system) {
  if (system.images.length > 0) return imageFile(system.images[0]);
  for (const mod of system.modules) {
    if (mod.images.length > 0) return imageFile(mod.images[0]);
  }
  return null;
}

function getSectionId(system) {
  return `sys-${slugify(system.title)}`;
}

function renderNav() {
  const nav = document.getElementById("topNav");
  const fixedLinks = [
    { id: "value", text: "业务价值" },
    { id: "overview", text: "系统总览" },
    { id: "capabilities", text: "MCP 与 Skill" },
    { id: "relation", text: "系统关系图" },
    { id: "timeline", text: "建设里程碑" },
    { id: "systems", text: "系统详情" }
  ];

  fixedLinks.forEach((item) => {
    const link = document.createElement("a");
    link.href = `#${item.id}`;
    link.textContent = item.text;
    nav.appendChild(link);
  });

  const dropdown = document.createElement("details");
  dropdown.className = "system-nav-dropdown";
  const summary = document.createElement("summary");
  summary.textContent = "系统导航";
  dropdown.appendChild(summary);

  const menu = document.createElement("div");
  menu.className = "system-nav-dropdown-menu";
  groupedSystems().forEach((group) => {
    const label = document.createElement("p");
    label.className = "system-nav-label";
    label.textContent = group.title;
    menu.appendChild(label);
    group.systems.forEach((system) => {
      const link = document.createElement("a");
      link.href = `#${getSectionId(system)}`;
      link.textContent = system.title;
      menu.appendChild(link);
    });
  });
  dropdown.appendChild(menu);
  nav.appendChild(dropdown);
}

function renderValue() {
  const grid = document.getElementById("valueGrid");
  valueMetrics.forEach((metric) => {
    const card = document.createElement("article");
    card.className = "value-card";
    card.innerHTML = `<strong>${metric.value}</strong><span>${metric.label}</span>`;
    grid.appendChild(card);
  });
}

function renderOverview() {
  const grid = document.getElementById("overviewGrid");
  groupedSystems().forEach((group) => {
    const block = document.createElement("section");
    block.className = "category-block";
    const heading = document.createElement("h3");
    heading.className = "category-title";
    heading.textContent = group.title;
    block.appendChild(heading);

    if (group.note) {
      const note = document.createElement("p");
      note.className = "category-note";
      note.innerHTML = `${group.note} <a href="#capabilities">查看场景与调用方式</a>`;
      block.appendChild(note);
    }

    const cards = document.createElement("div");
    cards.className = "overview-grid";
    group.systems.forEach((system) => {
      const card = document.createElement("article");
      card.className = "overview-card";
      const cfg = copyMap[system.title];
      const imgCount = getAllImageCount(system);
      card.classList.toggle("is-flagship", Boolean(system.flagship));
      card.innerHTML = `
        <p class="overview-kicker">${group.title}</p>
        <h3>${system.title}</h3>
        <p class="overview-desc">${cfg ? cfg.desc : ""}</p>
        <p class="overview-meta">${imgCount} 张界面 · 含架构图</p>
      `;
      cards.appendChild(card);
    });
    block.appendChild(cards);
    grid.appendChild(block);
  });
}

function renderCapabilities() {
  const lead = document.getElementById("capabilityLead");
  const grid = document.getElementById("capabilityGrid");
  if (!lead || !grid) return;
  lead.textContent = capabilityIntro;

  capabilityCards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "capability-card";
    const scenes = card.scenes.map((item) => `<li>${item}</li>`).join("");
    const tech = card.tech.map((item) => `<li>${item}</li>`).join("");
    const tools = card.tools
      .map((tool) => `<span class="capability-tool"><code>${tool.name}</code>${tool.label}</span>`)
      .join("");
    article.innerHTML = `
      <div class="capability-head">
        <p class="capability-kicker">AI 应用 · ${card.boundary}</p>
        <h3>${card.name}</h3>
        <p class="capability-meta">Skill <code>${card.skill}</code></p>
      </div>
      <div class="capability-block">
        <h4>业务场景</h4>
        <ul>${scenes}</ul>
      </div>
      <div class="capability-block">
        <h4>技术应用</h4>
        <ul>${tech}</ul>
      </div>
      <div class="capability-tools">${tools}</div>
    `;
    grid.appendChild(article);
  });
}

function renderRelation() {
  const wrap = document.getElementById("relationBoard");
  const layerHtml = relationModel.layers
    .map((layer) => {
      const tags = layer.tags.map((tag) => `<span class="relation-tag">${tag}</span>`).join("");
      return `
        <article class="relation-column">
          <h3>${layer.title}</h3>
          <div class="relation-tags">${tags}</div>
        </article>
      `;
    })
    .join("");

  wrap.innerHTML = `
    <div class="relation-core">${relationModel.core}</div>
    <div class="relation-layers">${layerHtml}</div>
    <p class="relation-flow">${relationModel.flow}</p>
  `;
}

function renderTimeline() {
  const wrap = document.getElementById("timelineContainer");
  timelineData.forEach((item) => {
    const node = document.createElement("article");
    node.className = "timeline-item";
    node.innerHTML = `
      <div class="timeline-time">${item.time}</div>
      <p class="timeline-title">${item.title}</p>
      <p class="timeline-desc">${item.desc}</p>
    `;
    wrap.appendChild(node);
  });
}

function renderFeatureList(features) {
  const wrap = document.createElement("div");
  wrap.className = "feature-list";
  features.forEach((feature) => {
    const item = document.createElement("span");
    item.className = "feature-item";
    item.textContent = feature;
    wrap.appendChild(item);
  });
  return wrap;
}

function renderGallery(images, titlePrefix, featured) {
  const gallery = document.createElement("div");
  gallery.className = featured ? "gallery gallery-feature" : "gallery";
  images.forEach((item, idx) => {
    const file = imageFile(item);
    const caption = typeof item === "object" && item.caption
      ? item.caption
      : `${titlePrefix} · 界面 ${idx + 1}`;
    const fig = document.createElement("figure");
    fig.innerHTML = `
      <img src="${imageUrl(file)}" alt="${caption}" data-caption="${caption}">
      <figcaption title="${fileName(file)}">${caption}</figcaption>
    `;
    gallery.appendChild(fig);
  });
  return gallery;
}

function renderArchitecture(system) {
  if (!system.architecture) return null;
  const caption = `${system.title}架构图`;
  const figure = document.createElement("figure");
  figure.className = "arch-panel";
  figure.innerHTML = `
    <div class="arch-head">
      <h4>架构图</h4>
      <span>点击放大</span>
    </div>
    <img src="${imageUrl(system.architecture)}" alt="${caption}" data-caption="${caption}">
    <figcaption>${system.architectureNote || ""}</figcaption>
  `;
  return figure;
}

function renderSystems() {
  const container = document.getElementById("systemsContainer");

  groupedSystems().forEach((group) => {
    const groupSection = document.createElement("section");
    groupSection.className = "systems-category";
    groupSection.id = `cat-${group.id}`;
    const heading = document.createElement("h3");
    heading.className = "category-title";
    heading.textContent = group.title;
    groupSection.appendChild(heading);

  group.systems.forEach((system) => {
    const cfg = copyMap[system.title] || { desc: "系统介绍待补充。", features: [] };
    const article = document.createElement("article");
    article.className = system.flagship ? "system-section is-flagship" : "system-section";
    article.id = getSectionId(system);

    article.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-title">
            <h3>${system.title}</h3>
            <span class="badge">${system.flagship ? "重点汇报" : group.title}</span>
          </div>
          <p class="description">${cfg.desc}</p>
        </div>
      </div>
    `;

    article.appendChild(renderFeatureList(cfg.features));
    const architecture = renderArchitecture(system);
    if (architecture) article.appendChild(architecture);

    const primaryImage = getPrimaryImage(system);
    if (primaryImage) {
      const keyShot = document.createElement("figure");
      keyShot.className = "key-shot";
      keyShot.innerHTML = `
        <img src="${imageUrl(primaryImage)}" alt="${system.title} 关键主图" data-caption="${system.title} · 关键主图">
        <p>关键主图（汇报模式展示）</p>
      `;
      article.appendChild(keyShot);
    }

    if (system.images.length > 0) {
      article.appendChild(renderGallery(system.images, system.title, system.flagship));
    }

    if (system.modules.length > 0) {
      system.modules.forEach((mod) => {
        const modCfg = copyMap[mod.title] || { desc: "子模块介绍待补充。", features: [] };
        const block = document.createElement("section");
        block.className = "module-block";
        block.innerHTML = `
          <h4>${mod.title}</h4>
          <p class="description">${modCfg.desc}</p>
        `;
        block.appendChild(renderFeatureList(modCfg.features));
        block.appendChild(renderGallery(mod.images, `${system.title} / ${mod.title}`));
        article.appendChild(block);
      });
    }

    groupSection.appendChild(article);
    });
    container.appendChild(groupSection);
  });
}

function bindLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLImageElement)) return;
    if (!target.closest(".gallery, .arch-panel, .key-shot")) return;
    lightboxImg.src = target.src;
    lightboxCaption.textContent = target.dataset.caption || target.alt || "";
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
  });

  const close = () => {
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function bindBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!(btn instanceof HTMLButtonElement)) return;

  const updateVisibility = () => {
    const threshold = Math.max(260, window.innerHeight * 0.6);
    if (window.scrollY > threshold) btn.classList.add("show");
    else btn.classList.remove("show");
  };

  updateVisibility();
  window.addEventListener("scroll", () => {
    updateVisibility();
  });
  window.addEventListener("resize", updateVisibility);
  btn.addEventListener("click", () => {
    btn.classList.add("is-jumping");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => btn.classList.remove("is-jumping"), 440);
  });
}

function bindNavActive() {
  const sections = [
    ...["value", "overview", "capabilities", "relation", "timeline", "systems"]
      .map((id) => document.getElementById(id))
      .filter(Boolean),
    ...document.querySelectorAll(".system-section")
  ];
  const links = [...document.querySelectorAll(".top-nav a")];
  const sectionById = new Map(sections.map((sec) => [sec.id, sec]));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.remove("active"));
        const id = entry.target.id;
        const active = links.find((l) => l.getAttribute("href") === `#${id}`);
        if (active) active.classList.add("active");
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.1 }
  );

  sectionById.forEach((sec) => observer.observe(sec));
}

function bindMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("topNav");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLAnchorElement) {
      nav.classList.remove("open");
      const dropdown = nav.querySelector(".system-nav-dropdown");
      if (dropdown instanceof HTMLDetailsElement) dropdown.open = false;
    }
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(".system-nav-dropdown")) return;
    const dropdown = nav.querySelector(".system-nav-dropdown");
    if (dropdown instanceof HTMLDetailsElement) dropdown.open = false;
  });
}

function bindCoverMeta() {
  const projectInput = document.getElementById("coverProject");
  const presenterInput = document.getElementById("coverPresenter");
  const dateInput = document.getElementById("coverDate");
  const versionInput = document.getElementById("coverVersion");
  const saveBtn = document.getElementById("coverSaveBtn");

  const displayProject = document.getElementById("coverDisplayProject");
  const displayPresenter = document.getElementById("coverDisplayPresenter");
  const displayDate = document.getElementById("coverDisplayDate");
  const displayVersion = document.getElementById("coverDisplayVersion");

  if (
    !(projectInput instanceof HTMLInputElement) ||
    !(presenterInput instanceof HTMLInputElement) ||
    !(dateInput instanceof HTMLInputElement) ||
    !(versionInput instanceof HTMLInputElement) ||
    !(saveBtn instanceof HTMLButtonElement)
  ) {
    return;
  }

  const defaults = {
    project: "企业数字化平台与千寻智能体汇报",
    presenter: "项目团队",
    date: getTodayISO(),
    version: "v1.0"
  };

  let saved = {};
  try {
    saved = JSON.parse(window.localStorage.getItem(COVER_META_KEY) || "{}");
  } catch {
    saved = {};
  }

  const model = {
    project: saved.project || defaults.project,
    presenter: saved.presenter || defaults.presenter,
    date: saved.date || defaults.date,
    version: saved.version || defaults.version
  };

  const render = () => {
    projectInput.value = model.project;
    presenterInput.value = model.presenter;
    dateInput.value = model.date;
    versionInput.value = model.version;
    if (displayProject) displayProject.textContent = model.project;
    if (displayPresenter) displayPresenter.textContent = model.presenter;
    if (displayDate) displayDate.textContent = formatDisplayDate(model.date);
    if (displayVersion) displayVersion.textContent = model.version;
  };

  const persist = () => {
    window.localStorage.setItem(COVER_META_KEY, JSON.stringify(model));
  };

  render();

  saveBtn.addEventListener("click", () => {
    model.project = projectInput.value.trim() || defaults.project;
    model.presenter = presenterInput.value.trim() || defaults.presenter;
    model.date = dateInput.value || defaults.date;
    model.version = versionInput.value.trim() || defaults.version;
    persist();
    render();
    saveBtn.textContent = "已保存";
    window.setTimeout(() => {
      saveBtn.textContent = "保存封面信息";
    }, 1300);
  });
}

function bindReportMode() {
  reportModeButton = document.getElementById("reportModeToggle");
  if (!reportModeButton) return;

  const applyMode = (isOn, persist = true) => {
    document.body.classList.toggle("report-mode", isOn);
    reportModeButton.classList.toggle("is-on", isOn);
    reportModeButton.textContent = `汇报模式：${isOn ? "开" : "关"}`;
    reportModeButton.setAttribute("aria-pressed", String(isOn));
    if (persist) window.localStorage.setItem(REPORT_MODE_KEY, isOn ? "1" : "0");
  };

  window.__applyReportMode = applyMode;
  const cached = window.localStorage.getItem(REPORT_MODE_KEY) === "1";
  applyMode(cached, false);

  reportModeButton.addEventListener("click", () => {
    const nowOn = !document.body.classList.contains("report-mode");
    applyMode(nowOn, true);
  });
}

function bindExportMode() {
  exportModeButton = document.getElementById("exportModeToggle");
  const printBtn = document.getElementById("printPdfBtn");
  if (!exportModeButton) return;

  const applyExportMode = (isOn, persist = true) => {
    document.body.classList.toggle("export-mode", isOn);
    exportModeButton.classList.toggle("is-on", isOn);
    exportModeButton.textContent = `导出版式：${isOn ? "开" : "关"}`;
    exportModeButton.setAttribute("aria-pressed", String(isOn));
    if (persist) window.localStorage.setItem(EXPORT_MODE_KEY, isOn ? "1" : "0");

    const applyReportMode = window.__applyReportMode;
    if (typeof applyReportMode === "function") {
      if (isOn) {
        applyReportMode(true, false);
      } else {
        const reportCached = window.localStorage.getItem(REPORT_MODE_KEY) === "1";
        applyReportMode(reportCached, false);
      }
    }
  };

  const cached = window.localStorage.getItem(EXPORT_MODE_KEY) === "1";
  applyExportMode(cached, false);

  exportModeButton.addEventListener("click", () => {
    const nowOn = !document.body.classList.contains("export-mode");
    applyExportMode(nowOn, true);
  });

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      if (!document.body.classList.contains("export-mode")) {
        applyExportMode(true, true);
      }
      window.print();
    });
  }
}

function bindAccessGate() {
  const gate = document.getElementById("accessGate");
  const form = document.getElementById("accessForm");
  const input = document.getElementById("accessKey");
  const error = document.getElementById("accessError");
  if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;

  const unlock = () => {
    document.body.classList.remove("is-gated");
    window.sessionStorage.setItem(ACCESS_PASS_KEY, "1");
    if (gate) gate.setAttribute("aria-hidden", "true");
  };

  if (window.sessionStorage.getItem(ACCESS_PASS_KEY) === "1") {
    unlock();
    return;
  }

  window.setTimeout(() => input.focus(), 0);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim() === ACCESS_KEY) {
      if (error) error.hidden = true;
      unlock();
      return;
    }
    if (error) error.hidden = false;
    input.select();
  });
}

function bootstrap() {
  bindAccessGate();
  renderNav();
  renderValue();
  renderOverview();
  renderCapabilities();
  renderRelation();
  renderTimeline();
  renderSystems();
  bindLightbox();
  bindBackToTop();
  bindNavActive();
  bindMobileNav();
  bindCoverMeta();
  bindReportMode();
  bindExportMode();
}

bootstrap();
