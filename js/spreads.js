// Popular Tarot Spreads (热门塔罗牌阵)
// Focused on 3-card spreads (主打三张牌阵) & single-card draws, plus classic multi-card spreads.
window.TAROT_SPREADS = [
  // ===== 三张主打 =====
  {
    id: 'three-timeline',
    name: '时间流牌阵',
    subtitle: '过去 · 现在 · 未来',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['经典必抽', '趋势发展', '通用'],
    description: '最经典的韦特三张牌阵，快速梳理一件事的来龙去脉与自然演变方向。',
    sampleQuestions: ['这件事接下来会如何发展？', '我目前的整体运势走向？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '过去', short: '过去', hint: '已经发生的影响因素、问题根源或铺垫经验。' },
      { index: 1, label: '现在', short: '现在', hint: '当下正处的核心处境、真实状态与主要课题。' },
      { index: 2, label: '未来', short: '未来', hint: '若沿当前轨迹推进，最可能出现的阶段结果。' }
    ]
  },
  {
    id: 'three-situation-advice',
    name: '现状 · 建议 · 结果',
    subtitle: '实操万能三张',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['行动指南', '决策参考', '高频'],
    description: '比起单纯看未来，更侧重给出可执行建议的热门三张牌阵，适合迷茫时定位行动方向。',
    sampleQuestions: ['面对目前的工作情况，我该怎么做？', '这件事怎样处理对我最有利？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '现状', short: '现状', hint: '你当前面对的客观局面与内在态度。' },
      { index: 1, label: '建议', short: '建议', hint: '最值得采取的心态调整、沟通方式或具体行动。' },
      { index: 2, label: '结果', short: '结果', hint: '参考建议后可能迎来的转化与进展。' }
    ]
  },
  {
    id: 'three-triangle',
    name: '圣三角牌阵',
    subtitle: '问题 · 障碍 · 突破',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['卡点诊断', '破局思路'],
    description: '网上热门的三角形问题拆解阵，聚焦阻碍本质与破局钥匙。',
    sampleQuestions: ['为什么这件事一直推进不顺？', '我当前的瓶颈和突破口在哪里？'],
    layoutType: 'triangle',
    positions: [
      { index: 0, label: '问题核心', short: '核心', hint: '真正驱动这件事发生的底层症结。' },
      { index: 1, label: '主要障碍', short: '障碍', hint: '正在拖慢或干扰你的外部阻力或心理盲点。' },
      { index: 2, label: '突破方向', short: '突破', hint: '解开僵局、迈向新阶段的关键力量。' }
    ]
  },
  {
    id: 'three-love',
    name: '感情三张阵',
    subtitle: '你 · 对方 · 关系走向',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['恋爱感情', '关系互动'],
    description: '简洁直观的关系扫描阵，适合查看暧昧、恋爱、友情或合作中双方的状态与联结。',
    sampleQuestions: ['我和TA接下来的关系会如何发展？', '这段互动里我们各自是什么状态？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '你的状态', short: '你', hint: '你在这段关系中的真实需求、投入度与期待。' },
      { index: 1, label: '对方状态', short: '对方', hint: '对方展现出来的能量、顾虑与对待方式。' },
      { index: 2, label: '关系走向', short: '走向', hint: '两人能量交汇后，近期可能呈现的互动节奏。' }
    ]
  },
  {
    id: 'three-mind-body-spirit',
    name: '身心灵牌阵',
    subtitle: '身体 · 情绪 · 灵魂',
    category: 'three',
    categoryLabel: '三张主打',
    featured: false,
    count: 3,
    tags: ['自我觉察', '能量校准'],
    description: '向内观照的三张牌阵，当你感到疲惫或情绪复杂时，帮助定位需要安抚的层面。',
    sampleQuestions: ['我最近的内在能量状态如何？', '我需要重点照顾自己的哪一部分？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '身 · 现实能量', short: '身', hint: '你的精力、作息、现实压力与行动状态。' },
      { index: 1, label: '心 · 情绪想法', short: '心', hint: '潜意识中流动的情绪起伏、牵挂与思虑。' },
      { index: 2, label: '灵 · 内在指引', short: '灵', hint: '更高视角给予你的觉察、启发与成长课题。' }
    ]
  },

  // ===== 单张抽取 =====
  {
    id: 'single-daily',
    name: '每日一牌',
    subtitle: '单张直觉指引',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: true,
    count: 1,
    tags: ['每日必抽', '灵感提示'],
    description: '最轻量却极具力量的抽牌方式，用一张韦特塔罗开启今日觉察，或获得当下即时提醒。',
    sampleQuestions: ['今天有什么需要特别留意的？', '此时此刻给我一个核心提醒'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '核心指引', short: '指引', hint: '今日或当下最值得聚焦的主题、提醒与能量。' }
    ]
  },
  {
    id: 'single-yes-no',
    name: '是与否快测',
    subtitle: '单张正逆位参考',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: false,
    count: 1,
    tags: ['快速决策', '直觉倾向'],
    description: '围绕一个明确的是非问题抽一张牌：正位通常倾向积极推进，逆位提示暂缓或重新审视。',
    sampleQuestions: ['现在是主动联系的好时机吗？', '这个方案值得我现在投入吗？'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '倾向答复', short: '答复', hint: '结合牌面正逆位与关键词，感受当下最真实的倾向提示（仅供参考）。' }
    ]
  },

  // ===== 进阶热门牌阵 =====
  {
    id: 'choice-five',
    name: '二选一牌阵',
    subtitle: 'V 字路径对比 · 5张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: true,
    count: 5,
    tags: ['选择困难', '工作学业'],
    description: '全网超热门的抉择牌阵，清晰对比选项 A 与选项 B 各自的发展过程及可能结果。',
    sampleQuestions: ['继续留在这里还是换新机会？', 'A方案和B方案各自的发展如何？'],
    layoutType: 'v-five',
    positions: [
      { index: 0, label: '当前处境', short: '现状', hint: '你做决定前的核心状态与考量出发点。' },
      { index: 1, label: 'A 的过程', short: 'A 过程', hint: '选择路径 A 后将经历的体验与课题。' },
      { index: 2, label: 'B 的过程', short: 'B 过程', hint: '选择路径 B 后将经历的体验与课题。' },
      { index: 3, label: 'A 的结果', short: 'A 结果', hint: '沿着路径 A 发展可能到达的阶段结果。' },
      { index: 4, label: 'B 的结果', short: 'B 结果', hint: '沿着路径 B 发展可能到达的阶段结果。' }
    ]
  },
  {
    id: 'relationship-six',
    name: '关系洞察阵',
    subtitle: '双向视角剖析 · 6张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 6,
    tags: ['情感深度', '双向视角'],
    description: '深入观察双方的想法、隐藏阻碍与相处建议，适合需要全面复盘一段关系时使用。',
    sampleQuestions: ['我们这段关系目前存在哪些卡点？', '如何改善我们之间的沟通？'],
    layoutType: 'rel-six',
    positions: [
      { index: 0, label: '你的看法', short: '你', hint: '你如何看待这段关系及自己的位置。' },
      { index: 1, label: '对方看法', short: '对方', hint: '对方视角下对这段关系的感受与衡量。' },
      { index: 2, label: '关系现状', short: '现状', hint: '目前互动中真实发生的动态氛围。' },
      { index: 3, label: '潜在阻碍', short: '阻碍', hint: '容易造成误会或距离的隐藏因素。' },
      { index: 4, label: '相处建议', short: '建议', hint: '能提升信任与和谐度的可行做法。' },
      { index: 5, label: '近期走向', short: '走向', hint: '双方互动接下来最可能呈现的趋势。' }
    ]
  },
  {
    id: 'horseshoe-seven',
    name: '马蹄铁牌阵',
    subtitle: '全景趋势解析 · 7张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 7,
    tags: ['全景梳理', '中期运势'],
    description: '经典马蹄形七张牌阵，兼顾内在盲点与外部环境影响，比三张牌阵更具层次感。',
    sampleQuestions: ['未来三个月我的事业发展如何？', '推进这个目标需要注意什么？'],
    layoutType: 'horseshoe-7',
    positions: [
      { index: 0, label: '过去背景', short: '过去', hint: '影响当前局面的过往经历。' },
      { index: 1, label: '当下状况', short: '现在', hint: '你目前正处的核心阶段。' },
      { index: 2, label: '隐藏影响', short: '隐藏', hint: '尚未完全浮出水面的潜台词或变数。' },
      { index: 3, label: '主要障碍', short: '障碍', hint: '需要直面或绕开的阻力所在。' },
      { index: 4, label: '外部环境', short: '环境', hint: '周围人、资源或大环境的态度。' },
      { index: 5, label: '行动建议', short: '建议', hint: '塔罗推荐你采取的最优策略。' },
      { index: 6, label: '最终倾向', short: '结果', hint: '综合各方力量后的阶段性落点。' }
    ]
  },
  {
    id: 'celtic-cross',
    name: '凯尔特十字',
    subtitle: '塔罗殿堂经典 · 10张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 10,
    tags: ['深度全景', '经典大师'],
    description: '流传最广的十张经典牌阵，从核心、阻碍、潜意识、环境、期望到最终走向立体拆解。',
    sampleQuestions: ['请全面解析我目前面对的重大人生课题', '这个长期规划的整体走向是什么？'],
    layoutType: 'celtic-10',
    positions: [
      { index: 0, label: '核心现状', short: '现状', hint: '事件当下最核心的能量与焦点。' },
      { index: 1, label: '横跨挑战', short: '挑战', hint: '与现状正面交汇的阻力或考验（横置）。' },
      { index: 2, label: '意识目标', short: '目标', hint: '你头脑中期待或理想的方向。' },
      { index: 3, label: '潜意识根基', short: '根基', hint: '更深层的情感基础与过往印记。' },
      { index: 4, label: '刚过去的事', short: '过去', hint: '正在退场但仍有余波的影响。' },
      { index: 5, label: '即将到来', short: '近期', hint: '接下来很快会出现的变化或机会。' },
      { index: 6, label: '你的态度', short: '自身', hint: '你在这件事中的真实立场与准备度。' },
      { index: 7, label: '外界影响', short: '外界', hint: '他人与环境对你造成的助推或牵制。' },
      { index: 8, label: '希望与恐惧', short: '心境', hint: '你最渴望发生的事，或暗自担心的点。' },
      { index: 9, label: '最终结果', short: '结果', hint: '所有牌面因素汇合后的长远趋势。' }
    ]
  }
];
