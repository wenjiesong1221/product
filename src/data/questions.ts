export interface Question {
  id: number
  type: 'single' | 'multiple'
  content: string
  options: { key: string; value: string }[]
  answer: string[]
  analysis: string
  category: string
  difficulty: number
}

export interface WrongRecord {
  questionId: number
  wrongCount: number
  lastWrongTime: number
}

export const questions: Question[] = [
  {
    id: 1,
    type: 'single',
    content: '在项目管理中，WBS（工作分解结构）的主要作用是什么？',
    options: [
      { key: 'A', value: '明确项目的组织结构' },
      { key: 'B', value: '将项目可交付成果和工作分解成较小的、更易于管理的组成部分' },
      { key: 'C', value: '制定项目进度计划' },
      { key: 'D', value: '分配项目资源' }
    ],
    answer: ['B'],
    analysis: 'WBS（Work Breakdown Structure）即工作分解结构，是项目管理中非常重要的工具。它的主要作用是将项目可交付成果和工作分解成较小的、更易于管理的组成部分。通过WBS，可以把项目分解成具体的工作包，便于进度安排、成本估算、资源分配和责任落实。选项A是组织分解结构（OBS）的作用，选项C是进度计划的任务，选项D是资源管理的内容。',
    category: '项目管理',
    difficulty: 1
  },
  {
    id: 2,
    type: 'single',
    content: '以下关于项目章程的描述，正确的是？',
    options: [
      { key: 'A', value: '项目章程由项目经理制定' },
      { key: 'B', value: '项目章程是项目正式授权的文件' },
      { key: 'C', value: '项目章程包含详细的项目计划' },
      { key: 'D', value: '项目章程在项目执行阶段制定' }
    ],
    answer: ['B'],
    analysis: '项目章程是正式批准项目存在的文件，它授权项目经理动用组织资源开展项目活动。项目章程通常由项目发起人或高级管理层制定，而不是项目经理（选项A错误）。项目章程包含项目的高层级信息，而非详细计划（选项C错误）。项目章程在项目启动阶段制定（选项D错误）。',
    category: '项目管理',
    difficulty: 1
  },
  {
    id: 3,
    type: 'single',
    content: '在项目管理过程中，哪个过程组包含制定项目管理计划？',
    options: [
      { key: 'A', value: '启动过程组' },
      { key: 'B', value: '规划过程组' },
      { key: 'C', value: '执行过程组' },
      { key: 'D', value: '监控过程组' }
    ],
    answer: ['B'],
    analysis: '项目管理五大过程组包括：启动、规划、执行、监控、收尾。制定项目管理计划是规划过程组的核心工作。启动过程组主要是制定项目章程和识别相关方；执行过程组是执行项目计划；监控过程组是监督和控制项目进展。',
    category: '项目管理',
    difficulty: 1
  },
  {
    id: 4,
    type: 'multiple',
    content: '以下哪些是项目管理的十大知识领域？（多选）',
    options: [
      { key: 'A', value: '项目整合管理' },
      { key: 'B', value: '项目范围管理' },
      { key: 'C', value: '项目质量管理' },
      { key: 'D', value: '项目财务管理' }
    ],
    answer: ['A', 'B', 'C'],
    analysis: '项目管理十大知识领域包括：整合管理、范围管理、进度管理、成本管理、质量管理、资源管理、沟通管理、风险管理、采购管理、相关方管理。选项D的"项目财务管理"不属于十大知识领域，成本管理才是。',
    category: '项目管理',
    difficulty: 2
  },
  {
    id: 5,
    type: 'single',
    content: 'CPM（关键路径法）中，关键路径上活动的总浮动时间是？',
    options: [
      { key: 'A', value: '大于零' },
      { key: 'B', value: '等于零' },
      { key: 'C', value: '小于零' },
      { key: 'D', value: '不确定' }
    ],
    answer: ['B'],
    analysis: '关键路径是项目网络图中最长的路径，决定了项目的最短完成时间。关键路径上的活动没有浮动时间（总浮动时间为零），任何延误都会直接导致项目整体延误。非关键路径上的活动才有正的浮动时间。',
    category: '项目管理',
    difficulty: 2
  },
  {
    id: 6,
    type: 'single',
    content: '在信息系统项目中，以下哪个不是常见的组织结构类型？',
    options: [
      { key: 'A', value: '职能型组织' },
      { key: 'B', value: '项目型组织' },
      { key: 'C', value: '矩阵型组织' },
      { key: 'D', value: '网络型组织' }
    ],
    answer: ['D'],
    analysis: '常见的项目组织结构包括：职能型、项目型和矩阵型（包括弱矩阵、平衡矩阵、强矩阵）。网络型组织不是标准的项目组织结构类型。在职能型组织中，项目成员仍属于各自职能部门；项目型组织中，项目团队独立于职能部门；矩阵型组织则是两者的结合。',
    category: '项目管理',
    difficulty: 1
  },
  {
    id: 7,
    type: 'multiple',
    content: '以下哪些属于项目变更管理的流程？（多选）',
    options: [
      { key: 'A', value: '提出变更请求' },
      { key: 'B', value: '评估变更影响' },
      { key: 'C', value: '实施变更' },
      { key: 'D', value: '验证变更结果' }
    ],
    answer: ['A', 'B', 'C', 'D'],
    analysis: '项目变更管理的完整流程包括：1.提出变更请求；2.评估变更的影响（范围、进度、成本、质量等）；3.获得变更批准；4.实施变更；5.验证变更结果；6.更新项目文档。所有选项都是变更管理流程的组成部分。',
    category: '项目管理',
    difficulty: 2
  },
  {
    id: 8,
    type: 'single',
    content: '在软件项目估算中，COCOMO模型主要用于估算什么？',
    options: [
      { key: 'A', value: '项目工期' },
      { key: 'B', value: '项目成本' },
      { key: 'C', value: '代码行数' },
      { key: 'D', value: '缺陷数量' }
    ],
    answer: ['B'],
    analysis: 'COCOMO（Constructive Cost Model）是一种用于估算软件项目成本的模型。它由Barry Boehm提出，根据代码规模估算工作量和成本。COCOMO模型有基本版、中级版和详细版，可以根据项目的复杂度和细节程度选择使用。',
    category: '软件工程',
    difficulty: 2
  },
  {
    id: 9,
    type: 'single',
    content: '以下关于软件测试的描述，正确的是？',
    options: [
      { key: 'A', value: '白盒测试不需要了解程序内部结构' },
      { key: 'B', value: '黑盒测试主要关注程序的内部逻辑' },
      { key: 'C', value: '单元测试是在模块级别进行的测试' },
      { key: 'D', value: '验收测试由开发人员完成' }
    ],
    answer: ['C'],
    analysis: '单元测试是对软件中的最小可测试单元进行检查和验证，通常在模块级别进行。白盒测试需要了解程序内部结构（选项A错误），黑盒测试不关注内部逻辑，只关注输入输出（选项B错误），验收测试通常由用户或客户完成（选项D错误）。',
    category: '软件工程',
    difficulty: 1
  },
  {
    id: 10,
    type: 'single',
    content: '在面向对象设计中，以下哪个原则表示"高内聚、低耦合"？',
    options: [
      { key: 'A', value: '单一职责原则' },
      { key: 'B', value: '开闭原则' },
      { key: 'C', value: '依赖倒置原则' },
      { key: 'D', value: '接口隔离原则' }
    ],
    answer: ['A'],
    analysis: '单一职责原则（SRP）要求一个类只负责一项职责，这有助于实现"高内聚、低耦合"。开闭原则（OCP）是对扩展开放、对修改关闭；依赖倒置原则（DIP）是依赖抽象而非具体实现；接口隔离原则（ISP）是使用多个专门的接口而非单一的总接口。',
    category: '软件工程',
    difficulty: 2
  },
  {
    id: 11,
    type: 'single',
    content: 'TCP/IP协议栈中，哪个层负责端到端的可靠数据传输？',
    options: [
      { key: 'A', value: '网络层' },
      { key: 'B', value: '传输层' },
      { key: 'C', value: '应用层' },
      { key: 'D', value: '数据链路层' }
    ],
    answer: ['B'],
    analysis: 'TCP/IP协议栈中，传输层负责端到端的可靠数据传输。TCP（传输控制协议）是传输层的核心协议，提供面向连接的、可靠的、有序的数据传输服务。网络层负责路由选择（如IP协议），应用层提供应用服务（如HTTP、FTP），数据链路层负责物理介质上的数据传输。',
    category: '网络技术',
    difficulty: 1
  },
  {
    id: 12,
    type: 'single',
    content: '以下哪个IP地址属于私有地址？',
    options: [
      { key: 'A', value: '192.168.1.100' },
      { key: 'B', value: '202.103.24.68' },
      { key: 'C', value: '172.32.1.5' },
      { key: 'D', value: '10.256.1.1' }
    ],
    answer: ['A'],
    analysis: '私有IP地址范围包括：10.0.0.0-10.255.255.255、172.16.0.0-172.31.255.255、192.168.0.0-192.168.255.255。选项A属于192.168.x.x范围，是私有地址。选项B是公网地址，选项C超出了172.16-31的范围，选项D的256超出了IP地址的有效范围（0-255）。',
    category: '网络技术',
    difficulty: 1
  },
  {
    id: 13,
    type: 'multiple',
    content: '以下哪些是常见的网络攻击类型？（多选）',
    options: [
      { key: 'A', value: 'DDoS攻击' },
      { key: 'B', value: 'SQL注入' },
      { key: 'C', value: '跨站脚本攻击（XSS）' },
      { key: 'D', value: '端口扫描' }
    ],
    answer: ['A', 'B', 'C', 'D'],
    analysis: 'DDoS（分布式拒绝服务）攻击通过大量请求使目标服务器瘫痪；SQL注入通过在输入中插入SQL语句攻击数据库；XSS（跨站脚本攻击）通过注入恶意脚本窃取用户信息；端口扫描是探测目标主机开放端口的攻击手段。这些都是常见的网络攻击类型。',
    category: '网络技术',
    difficulty: 2
  },
  {
    id: 14,
    type: 'single',
    content: '在数据库设计中，第三范式（3NF）的要求是？',
    options: [
      { key: 'A', value: '消除非主属性对码的部分函数依赖' },
      { key: 'B', value: '消除非主属性对码的传递函数依赖' },
      { key: 'C', value: '消除主属性对码的部分函数依赖' },
      { key: 'D', value: '消除多值依赖' }
    ],
    answer: ['B'],
    analysis: '第三范式（3NF）要求在满足第二范式的基础上，消除非主属性对码的传递函数依赖。选项A是第二范式（2NF）的要求，选项D是第四范式（4NF）的要求。第三范式有助于减少数据冗余和更新异常。',
    category: '数据库',
    difficulty: 2
  },
  {
    id: 15,
    type: 'single',
    content: '以下关于云计算的描述，错误的是？',
    options: [
      { key: 'A', value: 'IaaS是基础设施即服务' },
      { key: 'B', value: 'PaaS是平台即服务' },
      { key: 'C', value: 'SaaS是软件即服务' },
      { key: 'D', value: 'DaaS是数据即服务' }
    ],
    answer: ['D'],
    analysis: '云计算的三种主要服务模式是：IaaS（基础设施即服务）、PaaS（平台即服务）、SaaS（软件即服务）。选项D的"DaaS"并不是标准的云计算服务模式，可能是干扰项。常见的还有FaaS（函数即服务）等，但DaaS不是标准术语。',
    category: '计算机基础',
    difficulty: 1
  },
  {
    id: 16,
    type: 'single',
    content: '在IT服务管理中，ITIL的核心流程不包括以下哪一项？',
    options: [
      { key: 'A', value: '服务级别管理' },
      { key: 'B', value: '问题管理' },
      { key: 'C', value: '变更管理' },
      { key: 'D', value: '软件测试管理' }
    ],
    answer: ['D'],
    analysis: 'ITIL（IT Infrastructure Library）是IT服务管理的最佳实践框架，核心流程包括服务级别管理、问题管理、变更管理、配置管理、事件管理等。软件测试管理属于软件工程领域，不属于ITIL的核心流程。',
    category: '计算机基础',
    difficulty: 2
  },
  {
    id: 17,
    type: 'single',
    content: '以下哪个不是项目风险的应对策略？',
    options: [
      { key: 'A', value: '规避' },
      { key: 'B', value: '转移' },
      { key: 'C', value: '接受' },
      { key: 'D', value: '监控' }
    ],
    answer: ['D'],
    analysis: '项目风险的主要应对策略包括：规避（消除风险源）、转移（将风险转移给第三方）、减轻（降低风险概率或影响）、接受（被动或主动接受风险）。监控是风险控制的过程，而不是应对策略本身。',
    category: '项目管理',
    difficulty: 1
  },
  {
    id: 18,
    type: 'multiple',
    content: '以下哪些是项目沟通管理的关键要素？（多选）',
    options: [
      { key: 'A', value: '沟通计划' },
      { key: 'B', value: '信息分发' },
      { key: 'C', value: '绩效报告' },
      { key: 'D', value: '利害关系者管理' }
    ],
    answer: ['A', 'B', 'C', 'D'],
    analysis: '项目沟通管理包括：沟通计划编制（确定沟通需求和方式）、信息分发（及时提供所需信息）、绩效报告（收集和发布绩效信息）、利害关系者管理（管理与项目相关方的沟通）。这些都是沟通管理的关键要素。',
    category: '项目管理',
    difficulty: 2
  },
  {
    id: 19,
    type: 'single',
    content: '在项目成本管理中，挣值分析（EVA）中，CPI<1表示什么？',
    options: [
      { key: 'A', value: '成本超支' },
      { key: 'B', value: '成本节约' },
      { key: 'C', value: '进度超前' },
      { key: 'D', value: '进度落后' }
    ],
    answer: ['A'],
    analysis: 'CPI（成本绩效指数）= EV（挣值）/ AC（实际成本）。当CPI<1时，表示实际成本超过挣值，即成本超支；当CPI>1时，表示成本节约。进度绩效由SPI（进度绩效指数）衡量，SPI<1表示进度落后。',
    category: '项目管理',
    difficulty: 2
  },
  {
    id: 20,
    type: 'single',
    content: '以下关于敏捷开发的描述，正确的是？',
    options: [
      { key: 'A', value: '敏捷开发强调文档驱动' },
      { key: 'B', value: '敏捷开发采用瀑布模型' },
      { key: 'C', value: '敏捷开发强调迭代和增量交付' },
      { key: 'D', value: '敏捷开发不需要需求文档' }
    ],
    answer: ['C'],
    analysis: '敏捷开发强调迭代和增量交付，注重响应变化和客户协作。选项A错误，敏捷强调工作软件而非详尽文档；选项B错误，敏捷与瀑布模型是对立的；选项D错误，敏捷仍需要需求，但以用户故事等轻量形式存在，而非传统的厚重文档。',
    category: '软件工程',
    difficulty: 1
  }
]

export const categories = [
  { id: 'all', name: '全部', count: questions.length },
  { id: '项目管理', name: '项目管理', count: questions.filter(q => q.category === '项目管理').length },
  { id: '软件工程', name: '软件工程', count: questions.filter(q => q.category === '软件工程').length },
  { id: '网络技术', name: '网络技术', count: questions.filter(q => q.category === '网络技术').length },
  { id: '数据库', name: '数据库', count: questions.filter(q => q.category === '数据库').length },
  { id: '计算机基础', name: '计算机基础', count: questions.filter(q => q.category === '计算机基础').length }
]
