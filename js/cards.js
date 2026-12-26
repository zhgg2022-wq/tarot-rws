// Full 78-card Rider-Waite-Smith (1909) Tarot Deck Data
// Includes popular Chinese keywords, upright/reversed core interpretations, elements & astrology.
window.TAROT_DECK = [
  // ==================== 大阿卡纳 Major Arcana (0-21) ====================
  {
    id: 'ar00', name: '愚者', en: 'The Fool', numeral: '0', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '风', astro: '天王星', img: 'cards/00_Fool.jpg',
    upright: { keywords: ['新的开始', '纯真自由', '勇敢跃迁', '冒险精神', '无限可能'], summary: '一段全新旅程正在展开，邀请你放下过度担忧与束缚，带着好奇心和信任迈出第一步。' },
    reversed: { keywords: ['鲁莽冲动', '犹豫不决', '忽视风险', '缺乏规划', '逃避现实'], summary: '可能因过于莽撞或缺乏准备而踩坑，也可能因为害怕未知而在悬崖边停滞不前，需要多看清脚下。' }
  },
  {
    id: 'ar01', name: '魔术师', en: 'The Magician', numeral: 'I', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '风', astro: '水星', img: 'cards/01_Magician.jpg',
    upright: { keywords: ['显化能力', '资源齐备', '主动创造', '行动力', '沟通技巧'], summary: '你手中已经掌握了把想法变为现实的全部工具，现在是最适合聚焦意志、主动出击的时刻。' },
    reversed: { keywords: ['能量分散', '缺乏自信', '操纵欺瞒', '空想拖延', '技巧误用'], summary: '能力可能没有用在刀刃上，或者怀疑自己而错失时机；也要留意外界是否存在夸大或误导。' }
  },
  {
    id: 'ar02', name: '女祭司', en: 'The High Priestess', numeral: 'II', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '水', astro: '月亮', img: 'cards/02_High_Priestess.jpg',
    upright: { keywords: ['直觉智慧', '潜意识', '静观其变', '神秘秘密', '内在平静'], summary: '答案不在嘈杂的外界，而在你的直觉与沉默之中。此时适合退后一步观察，暂缓草率表态。' },
    reversed: { keywords: ['忽略直觉', '情绪压抑', '信息隐瞒', '表象迷惑', '内心浮躁'], summary: '可能过度依赖理性而忽视了内心的违和感，或周围存在尚未说透的真相，先别急着做结论。' }
  },
  {
    id: 'ar03', name: '皇后', en: 'The Empress', numeral: 'III', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '土', astro: '金星', img: 'cards/03_Empress.jpg',
    upright: { keywords: ['丰盛滋养', '爱与包容', '创造力', '自然成长', '舒适富足'], summary: '能量温暖而富有生命力，关系、项目或自我状态都在自然孕育和增长，善待自己会吸引更多丰盛。' },
    reversed: { keywords: ['过度付出', '情感依赖', '创意枯竭', '忽视自我', '停滞拖延'], summary: '容易在照顾他人或追求完美中耗竭自己，也可能因放纵安逸而缺乏推进动力，需要重新设定边界。' }
  },
  {
    id: 'ar04', name: '皇帝', en: 'The Emperor', numeral: 'IV', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '白羊座', img: 'cards/04_Emperor.jpg',
    upright: { keywords: ['秩序权威', '稳固结构', '自律掌控', '责任担当', '理性边界'], summary: '现在需要建立清晰的规则、计划与边界，用稳健理性的执行力把局面牢牢稳住。' },
    reversed: { keywords: ['专断固执', '控制欲强', '规则僵化', '权威冲突', '缺乏主见'], summary: '可能表现得过于强硬、缺乏弹性，引发对抗；或相反，在关键责任上回避退缩、缺少框架。' }
  },
  {
    id: 'ar05', name: '教皇', en: 'The Hierophant', numeral: 'V', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '土', astro: '金牛座', img: 'cards/05_Hierophant.jpg',
    upright: { keywords: ['传统规范', '导师指引', '学习成长', '信念共识', '体制认可'], summary: '遵循成熟的方法、向有经验的前辈请教，或借助制度与团队的力量，能为你带来稳妥进展。' },
    reversed: { keywords: ['打破常规', '拒绝盲从', '理念分歧', '教条束缚', '另辟蹊径'], summary: '旧有的规则或他人期待可能不再适合你，适合倾听独立思考，但也要避免为了叛逆而叛逆。' }
  },
  {
    id: 'ar06', name: '恋人', en: 'The Lovers', numeral: 'VI', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '风', astro: '双子座', img: 'cards/06_Lovers.jpg',
    upright: { keywords: ['真诚联结', '灵魂契合', '重要选择', '价值观一致', '合作共鸣'], summary: '不仅象征动人的情感吸引与和谐关系，也提示你面临一次需要忠于内心价值观的重要抉择。' },
    reversed: { keywords: ['关系失衡', '犹豫摇摆', '沟通错位', '诱惑干扰', '逃避承诺'], summary: '可能在感情或选择中出现分歧与拉扯，彼此期待不对称，需先厘清自己真正珍视的是什么。' }
  },
  {
    id: 'ar07', name: '战车', en: 'The Chariot', numeral: 'VII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '水', astro: '巨蟹座', img: 'cards/07_Chariot.jpg',
    upright: { keywords: ['意志胜利', '全力推进', '克服阻力', '自律聚焦', '目标达成'], summary: '凭借坚定的意志与集中火力，你有能力驾驭相互拉扯的矛盾力量，朝着既定目标强势突破。' },
    reversed: { keywords: ['失去方向', '精力内耗', '急躁冒进', '控制失灵', '中途受阻'], summary: '内心可能同时存在两股相反的冲动，导致原地打转或用力过猛；先重新校准目标再出发。' }
  },
  {
    id: 'ar08', name: '力量', en: 'Strength', numeral: 'VIII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '狮子座', img: 'cards/08_Strength.jpg',
    upright: { keywords: ['以柔克刚', '内在勇气', '耐心包容', '情绪驯服', '坚定温柔'], summary: '真正的力量不是硬碰硬，而是用镇定、善意与耐心去安抚恐惧和本能冲动，局面会顺势软化。' },
    reversed: { keywords: ['自我怀疑', '情绪失控', '信心不足', '隐忍耗竭', '急于求成'], summary: '面对压力容易失去耐心或怀疑自己的承受力，与其逼迫自己硬扛，不如先稳定内在情绪。' }
  },
  {
    id: 'ar09', name: '隐士', en: 'The Hermit', numeral: 'IX', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '土', astro: '处女座', img: 'cards/09_Hermit.jpg',
    upright: { keywords: ['独处自省', '寻求真理', '沉淀思考', '内在明灯', '暂缓社交'], summary: '现在更适合暂时远离喧嚣，给自己一段独处沉淀的空间，内在的智慧会慢慢照亮下一步。' },
    reversed: { keywords: ['孤立封闭', '过度钻牛角尖', '回避沟通', '迷失方向', '害怕独处'], summary: '可能把“冷静”演变成了逃避与疏离，一直独自闷想反而越陷越深，适度交流能带来光亮。' }
  },
  {
    id: 'ar10', name: '命运之轮', en: 'Wheel of Fortune', numeral: 'X', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '木星', img: 'cards/10_Wheel_of_Fortune.jpg',
    upright: { keywords: ['转机到来', '顺势而为', '好运循环', '关键节点', '意外契机'], summary: '局势正在迎来自然转折，外部机会与周期变化向你倾斜，保持开放灵活就能抓住顺风期。' },
    reversed: { keywords: ['暂时逆风', '计划变数', '重复循环', '抗拒改变', '时机未到'], summary: '运势处在波动调整阶段，越想强行掌控越易受挫；放慢节奏、总结规律，等待下一波转机。' }
  },
  {
    id: 'ar11', name: '正义', en: 'Justice', numeral: 'XI', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '风', astro: '天秤座', img: 'cards/11_Justice.jpg',
    upright: { keywords: ['公平公正', '因果平衡', '理性判断', '合约结果', '诚实承担'], summary: '一分耕耘一分收获，事情会朝着客观、公正与透明的方向发展，请以事实为依据做判断。' },
    reversed: { keywords: ['失衡偏颇', '逃避责任', '沟通不公', '判断失准', '权衡困难'], summary: '局面可能存在隐情、偏见或付出不对等；先核实客观信息，同时检视自己是否逃避了某些责任。' }
  },
  {
    id: 'ar12', name: '倒吊人', en: 'The Hanged Man', numeral: 'XII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '水', astro: '海王星', img: 'cards/12_Hanged_Man.jpg',
    upright: { keywords: ['换位思考', '主动暂停', '放下执念', '静待蜕变', '以退为进'], summary: '目前看似停滞，实则是让你倒转视角重新理解局势的珍贵空窗期，放下硬推反而会豁然开朗。' },
    reversed: { keywords: ['无谓僵持', '抗拒放下', '盲目牺牲', '停滞焦躁', '不愿变通'], summary: '可能困在某种明知消耗却舍不得放手的状态里，是时候识别哪些等待值得、哪些该松手了。' }
  },
  {
    id: 'ar13', name: '死神', en: 'Death', numeral: 'XIII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '水', astro: '天蝎座', img: 'cards/13_Death.jpg',
    upright: { keywords: ['彻底结束', '旧局落幕', '深度蜕变', '断舍离', '重生序幕'], summary: '并非可怕的厄运，而是某个旧周期的自然终结。唯有告别已经枯萎的过去，新生才能真正进入。' },
    reversed: { keywords: ['抗拒结束', '拖延告别', '死灰复燃', '恐惧改变', '转型卡顿'], summary: '内心虽然清楚某件事已经翻篇，却因留恋或恐惧迟迟不肯放手，拉长了本可干脆完成的蜕变。' }
  },
  {
    id: 'ar14', name: '节制', en: 'Temperance', numeral: 'XIV', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '射手座', img: 'cards/14_Temperance.jpg',
    upright: { keywords: ['平衡调和', '循序渐进', '情绪疗愈', '适度融合', '温和推进'], summary: '最好的状态藏在“恰到好处”的中庸里，耐心地调和不同需求与节奏，事情会逐渐步入正轨。' },
    reversed: { keywords: ['失去平衡', '极端情绪', '节奏失调', '过度消耗', '缺乏耐心'], summary: '可能偏向了某个极端（过急、过冷、过劳），需要主动收一收，重新找回舒适稳定的比例。' }
  },
  {
    id: 'ar15', name: '恶魔', en: 'The Devil', numeral: 'XV', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '土', astro: '摩羯座', img: 'cards/15_Devil.jpg',
    upright: { keywords: ['欲望束缚', '执念沉迷', '不健康依赖', '物质诱惑', '自我设限'], summary: '提示你留意是什么让你明知消耗却难以抽身——很多时候锁住人的并非外界，而是心底的执念。' },
    reversed: { keywords: ['觉察松绑', '摆脱依赖', '看清幻象', '重获自由', '面对阴影'], summary: '正是一个打破恶性循环、取下隐形枷锁的好时机，只要你愿意承认真相并迈出一步，就能脱困。' }
  },
  {
    id: 'ar16', name: '高塔', en: 'The Tower', numeral: 'XVI', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '火星', img: 'cards/16_Tower.jpg',
    upright: { keywords: ['突发剧变', '真相揭露', '旧构崩塌', '打破幻想', '觉醒重塑'], summary: '原本不稳固的假设或关系可能迎来猛烈震荡。虽然冲击来得突然，但它是在清掉迟早会倒的假象。' },
    reversed: { keywords: ['逃避巨变', '内部震荡', '延迟危机', '余波消化', '险中避祸'], summary: '或许正在尽力掩盖早已存在的裂缝，或刚经历完一场风波进入收拾残局与重建心绪的阶段。' }
  },
  {
    id: 'ar17', name: '星星', en: 'The Star', numeral: 'XVII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '风', astro: '水瓶座', img: 'cards/17_Star.jpg',
    upright: { keywords: ['希望曙光', '温柔疗愈', '信心恢复', '灵感涌现', '长远愿景'], summary: '风暴过后迎来了清澈宁静的星光。放下焦虑、保持信任，事情正朝着更纯净明亮的方向修复。' },
    reversed: { keywords: ['信心动摇', '短暂迷茫', '期望落空', '自我否定', '灵感低谷'], summary: '可能因为期待迟迟未兑现而感到灰心，其实希望并未熄灭，只是此刻的你需要先补充心理能量。' }
  },
  {
    id: 'ar18', name: '月亮', en: 'The Moon', numeral: 'XVIII', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '水', astro: '双鱼座', img: 'cards/18_Moon.jpg',
    upright: { keywords: ['迷雾不安', '潜意识波动', '错觉猜测', '情绪敏感', '信息不明'], summary: '许多细节仍隐藏在夜色之下，容易因脑补而放大恐惧。此刻别急着下定论，先等雾气散开。' },
    reversed: { keywords: ['迷雾渐散', '真相浮现', '走出焦虑', '克服心魔', '看清错觉'], summary: '困扰你的模糊猜忌正在慢慢明朗，情绪逐步落地，你开始能分辨哪些是现实、哪些只是想象。' }
  },
  {
    id: 'ar19', name: '太阳', en: 'The Sun', numeral: 'XIX', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '太阳', img: 'cards/19_Sun.jpg',
    upright: { keywords: ['光明成功', '真诚喜悦', '活力满满', '一切明朗', '收获认可'], summary: '塔罗中最温暖明亮的一张牌！疑虑散尽、前景清晰，你的真实与热情会吸引美好的成果与支持。' },
    reversed: { keywords: ['光芒暂掩', '短暂失落', '过度乐观', '精力疲惫', '延迟兑现'], summary: '好事与积极结果并非消失，只是暂时被云层遮挡了一点节奏；避免盲目急进，保持坦诚乐观即可。' }
  },
  {
    id: 'ar20', name: '审判', en: 'Judgement', numeral: 'XX', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '火', astro: '冥王星', img: 'cards/20_Judgement.jpg',
    upright: { keywords: ['觉醒召唤', '阶段复盘', '宽恕释怀', '焕然新生', '重要回响'], summary: '过去的努力或选择正在迎来关键回响，是时候回应内心更深层的召唤，与旧自己温柔和解并升级。' },
    reversed: { keywords: ['自我苛责', '逃避面对', '错失召唤', '滞留过去', '迟疑不前'], summary: '可能反复沉溺在后悔与自责中，不肯原谅自己或害怕跨出转型的一步；先放下批判才能往前走。' }
  },
  {
    id: 'ar21', name: '世界', en: 'The World', numeral: 'XXI', arcana: 'major', suit: 'major', suitName: '大阿卡纳',
    element: '土', astro: '土星', img: 'cards/21_World.jpg',
    upright: { keywords: ['圆满达成', '阶段收官', '融会贯通', '完整成就', '新阶启程'], summary: '一个重要周期正在画上完美句点，你收获的不只是外在结果，更是内在的整合与成熟，值得庆祝。' },
    reversed: { keywords: ['差临门一脚', '尚未收尾', '寻求圆满', '循环未完', '延后完成'], summary: '整体已经走了很远，但还有一点遗留细节需要补齐；耐心收尾、放下完美主义，就能完成闭环。' }
  },

  // ==================== 权杖 Wands (火元素 · 行动与热情) ====================
  {
    id: 'wa01', name: '权杖王牌', en: 'Ace of Wands', numeral: 'A', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '火元素本源', img: 'cards/Wands01.jpg',
    upright: { keywords: ['热情点燃', '新机遇', '行动力', '灵感爆发', '大胆尝试'], summary: '一股鲜活的新动力正在出现，非常适合启动新计划、表达心意或尝试一直想做的事。' },
    reversed: { keywords: ['动力不足', '延迟启动', '热情受阻', '方向模糊', '错失火花'], summary: '想法不错但行动跟不上，或者时机略显仓促；先理清第一步，再点燃持续的火焰。' }
  },
  {
    id: 'wa02', name: '权杖二', en: 'Two of Wands', numeral: '2', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '火星·白羊', img: 'cards/Wands02.jpg',
    upright: { keywords: ['远见规划', '走出舒适圈', '前景探索', '权衡布局', '雄心勃勃'], summary: '你已站在一个不错的基础上眺望更远的世界，适合制定长远蓝图，准备迎接更大的舞台。' },
    reversed: { keywords: ['害怕未知', '计划停滞', '安于现状', '缺乏远见', '犹豫不决'], summary: '可能因顾虑风险而迟迟不敢迈出舒适区，或规划过于草率，需要务实评估下一步。' }
  },
  {
    id: 'wa03', name: '权杖三', en: 'Three of Wands', numeral: '3', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '太阳·白羊', img: 'cards/Wands03.jpg',
    upright: { keywords: ['拓展视野', '等待回音', '合作顺畅', '进展可期', '远方机会'], summary: '前期布局已经起航，接下来适合扩大视野、寻找合作或远方机会，耐心迎接好消息到来。' },
    reversed: { keywords: ['进展延误', '视野受限', '期望落空', '协调不畅', '缺乏准备'], summary: '等待的结果比预期更慢，或者合作中出现步调不一致，需要及时调整策略与预期。' }
  },
  {
    id: 'wa04', name: '权杖四', en: 'Four of Wands', numeral: '4', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '金星·白羊', img: 'cards/Wands04.jpg',
    upright: { keywords: ['欢庆喜悦', '稳固阶段', '归属感', '和谐聚会', '阶段成果'], summary: '值得庆祝的稳定节点！关系升温、团队默契或小目标达成，让你感受到安心、温暖与支持。' },
    reversed: { keywords: ['稳定松动', '缺乏归属', '筹备波折', '沟通摩擦', '难获支持'], summary: '原本期待的和谐氛围出现小插曲，或内在总觉得缺少踏实感，多沟通对齐期待会有帮助。' }
  },
  {
    id: 'wa05', name: '权杖五', en: 'Five of Wands', numeral: '5', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '土星·狮子', img: 'cards/Wands05.jpg',
    upright: { keywords: ['意见冲突', '竞争角力', '意见不一', '磨合碰撞', '内耗喧嚣'], summary: '周围出现多种声音和竞争摩擦，虽然热闹且消耗精力，但往往属于无恶意的磨合与立场碰撞。' },
    reversed: { keywords: ['冲突缓和', '避开争执', '压抑不满', '内部混乱', '妥协和解'], summary: '表面争吵逐渐平息，但也可能只是把分歧压到了水面下；找到共同规则才能真正结束内耗。' }
  },
  {
    id: 'wa06', name: '权杖六', en: 'Six of Wands', numeral: '6', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '木星·狮子', img: 'cards/Wands06.jpg',
    upright: { keywords: ['胜利凯旋', '获得肯定', '自信提升', '公开认可', '顺利推进'], summary: '你的努力正被看见并赢得掌声，自信心显著回升，非常适合展示成果或乘胜追击。' },
    reversed: { keywords: ['掌声延迟', '自我怀疑', '骄傲自满', '期待落差', '私下受挫'], summary: '可能暂时没得到预期的赞赏，或过于在意他人的眼光而产生落差；稳住内在节奏最重要。' }
  },
  {
    id: 'wa07', name: '权杖七', en: 'Seven of Wands', numeral: '7', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '火星·狮子', img: 'cards/Wands07.jpg',
    upright: { keywords: ['坚守立场', '迎难而上', '占据高地', '捍卫原则', '勇于抵抗'], summary: '尽管面临质疑或外部竞争，你依然占据有利位置，保持坚定与清醒就能守住自己的成果。' },
    reversed: { keywords: ['感到招架不住', '妥协放弃', '过度防御', '疲惫退让', '信心动摇'], summary: '四面受压的感觉让你身心俱疲，甚至开始草木皆兵；分清哪些值得硬扛、哪些可以放手。' }
  },
  {
    id: 'wa08', name: '权杖八', en: 'Eight of Wands', numeral: '8', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '水星·射手', img: 'cards/Wands08.jpg',
    upright: { keywords: ['进展飞速', '迅速消息', '行动落实', '势头正旺', '出行顺畅'], summary: '拖沓的局面突然提速，信息、机会或关系推进得非常快，顺势而上、保持响应即可。' },
    reversed: { keywords: ['延迟卡顿', '误解急躁', '节奏混乱', '消息落空', '操之过急'], summary: '事情可能临时减速、改期或因为沟通太快而产生误会，放缓一点反而能少出错。' }
  },
  {
    id: 'wa09', name: '权杖九', en: 'Nine of Wands', numeral: '9', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '月亮·射手', img: 'cards/Wands09.jpg',
    upright: { keywords: ['韧性坚持', '警惕防备', '最后冲刺', '带伤前行', '意志顽强'], summary: '经历了不少考验后你略显疲惫但依然坚守阵地，距离终点已不远，保持戒备同时给自己留口气。' },
    reversed: { keywords: ['彻底疲惫', '固执防御', '草木皆兵', '防线松懈', '难以撑住'], summary: '紧绷太久可能已经耗尽余力，或者对并不存在的威胁过度防备；适当卸下防备、寻求支援吧。' }
  },
  {
    id: 'wa10', name: '权杖十', en: 'Ten of Wands', numeral: '10', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '土星·射手', img: 'cards/Wands10.jpg',
    upright: { keywords: ['重担在肩', '压力超载', '咬牙硬扛', '事必躬亲', '终点在望'], summary: '你独自揽下了太多责任和任务，虽然离完成不远，但沉重的负担已遮挡了你前行的视线。' },
    reversed: { keywords: ['学会减负', '卸下包袱', '委派分担', '崩盘边缘', '拒绝多余'], summary: '是时候重新分配任务、说出“我做不到全部”了，松掉不必要的责任才能找回轻松感。' }
  },
  {
    id: 'wa11', name: '权杖侍从', en: 'Page of Wands', numeral: '侍从', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '风·火', img: 'cards/Wands11.jpg',
    upright: { keywords: ['好奇探索', '好消息', '热忱新人', '大胆试水', '创意火花'], summary: '带着青春活力和好奇心去探索新点子或新消息，哪怕经验尚浅，那股真诚的热情也很打动人。' },
    reversed: { keywords: ['三分钟热度', '冲动鲁莽', '缺乏耐性', '消息延迟', '心浮气躁'], summary: '容易一时兴起又迅速放弃，或者说话行动缺少深思熟虑；把大点子拆小一步步落地更稳妥。' }
  },
  {
    id: 'wa12', name: '权杖骑士', en: 'Knight of Wands', numeral: '骑士', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '火·火', img: 'cards/Wands12.jpg',
    upright: { keywords: ['果敢冲刺', '魅力热情', '说干就干', '冒险闯荡', '热烈主动'], summary: '极具感染力与爆发力的行动能量，锁定目标便立刻出发，但也要留意沿途的细节与续航。' },
    reversed: { keywords: ['急躁冲动', '虎头蛇尾', '鲁莽发怒', '精力空耗', '缺乏稳定'], summary: '可能因为太过心急或情绪上头做出草率举动，热情来得快去得也快，先冷静三秒再行动。' }
  },
  {
    id: 'wa13', name: '权杖王后', en: 'Queen of Wands', numeral: '王后', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '水·火', img: 'cards/Wands13.jpg',
    upright: { keywords: ['自信耀眼', '温暖独立', '号召力', '乐观坦率', '专注创造'], summary: '你散发着独立、温暖又有魅力的能量，相信自己的光芒、积极表达想法，自然会吸引好运与贵人。' },
    reversed: { keywords: ['情绪急躁', '妒忌好胜', '信心受挫', '控制他人', '精力透支'], summary: '可能因为害怕失去焦点或被超越而变得敏感好胜，回归自我滋养、放下对比就会重新舒展。' }
  },
  {
    id: 'wa14', name: '权杖国王', en: 'King of Wands', numeral: '国王', arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火', astro: '火·风', img: 'cards/Wands14.jpg',
    upright: { keywords: ['远见领袖', '魄力决断', '成熟热情', '驾驭全局', '鼓舞人心'], summary: '兼具激情与大局观的领导力，适合站出来拍板方向、统筹资源，用笃定的态度带动周围人。' },
    reversed: { keywords: ['专横急躁', '期望过高', '独断专行', '傲慢固执', '动力熄火'], summary: '可能对结果过度强求或难以听进不同意见，稍微放低姿态、尊重他人节奏会走得更远。' }
  },

  // ==================== 圣杯 Cups (水元素 · 情感与直觉) ====================
  {
    id: 'cu01', name: '圣杯王牌', en: 'Ace of Cups', numeral: 'A', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '水元素本源', img: 'cards/Cups01.jpg',
    upright: { keywords: ['爱意萌芽', '情感敞开', '直觉丰沛', '心灵治愈', '温暖连结'], summary: '一段充满善意与柔情的新情感体验正在流淌，适合敞开心扉去爱、去感受或展开创意表达。' },
    reversed: { keywords: ['情绪封闭', '爱意压抑', '感到空虚', '情感错位', '自我消耗'], summary: '可能因为怕受伤而把心关起来，或忽略了自己的情绪需求；先温柔地盛满自己那一杯水吧。' }
  },
  {
    id: 'cu02', name: '圣杯二', en: 'Two of Cups', numeral: '2', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '金星·巨蟹', img: 'cards/Cups02.jpg',
    upright: { keywords: ['双向奔赴', '平等合作', '互相吸引', '默契和谐', '真诚和解'], summary: '极其美好的对等连结！无论是爱情、友情还是合作关系，彼此都在尊重与理解中靠近。' },
    reversed: { keywords: ['关系失衡', '沟通隔阂', '误解疏远', '单方付出', '信任动摇'], summary: '双方的步调或付出可能出现落差，别靠猜测揣摩，坦诚聊开往往能消除不必要的距离。' }
  },
  {
    id: 'cu03', name: '圣杯三', en: 'Three of Cups', numeral: '3', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '水星·巨蟹', img: 'cards/Cups03.jpg',
    upright: { keywords: ['欢聚庆祝', '友谊支持', '团队喜悦', '轻松社交', '共享成果'], summary: '分享让快乐翻倍！适合与朋友相聚、借助社群或团队的力量共同庆祝与成长。' },
    reversed: { keywords: ['社交疲惫', '流言八卦', '小团体排挤', '第三者干扰', '独处需求'], summary: '人群热闹却让你感到抽离，或关系中夹杂了过多外界声音；退回一点空间辨清真心。' }
  },
  {
    id: 'cu04', name: '圣杯四', en: 'Four of Cups', numeral: '4', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '月亮·巨蟹', img: 'cards/Cups04.jpg',
    upright: { keywords: ['倦怠冷感', '陷入沉思', '错过眼前', '兴致缺缺', '情绪饱和'], summary: '对现状感到提不起劲或挑剔不满，容易盯着缺失而忽略了面前已经递过来的新机会。' },
    reversed: { keywords: ['重新醒悟', '抓住机会', '走出低落', '主动回应', '换个视角'], summary: '内耗和麻木正在退去，你开始愿意抬头看看新选项，试着迈出一步去回应外界的善意。' }
  },
  {
    id: 'cu05', name: '圣杯五', en: 'Five of Cups', numeral: '5', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '火星·天蝎', img: 'cards/Cups05.jpg',
    upright: { keywords: ['遗憾悲伤', '沉溺失去', '失望情绪', '忽视尚存', '需要哀悼'], summary: '允许自己为洒掉的杯子难过一会儿，但别忘了转身——你身后仍有完整未倒的希望等待被看见。' },
    reversed: { keywords: ['逐步释怀', '接受遗憾', '重拾希望', '走出低谷', '看见余温'], summary: '你开始放下对过去的反复纠结，情绪慢慢转向眼前仍拥有的资源与新的可能。' }
  },
  {
    id: 'cu06', name: '圣杯六', en: 'Six of Cups', numeral: '6', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '太阳·天蝎', img: 'cards/Cups06.jpg',
    upright: { keywords: ['纯真怀旧', '善意回忆', '故人重逢', '温暖给予', '回到初心'], summary: '带着温柔回忆与单纯善意的能量，可能联系上旧友，或在回望初心时获得抚慰与力量。' },
    reversed: { keywords: ['沉溺过去', '不愿长大', '美化回忆', '准备向前', '放下滤镜'], summary: '过去的滤镜可能让你难以拥抱当下的现实，带着美好记忆前行，而不是停留在回忆里。' }
  },
  {
    id: 'cu07', name: '圣杯七', en: 'Seven of Cups', numeral: '7', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '金星·天蝎', img: 'cards/Cups07.jpg',
    upright: { keywords: ['选择众多', '幻想诱惑', '眼花缭乱', '白日梦境', '需要甄别'], summary: '眼前浮现了许多诱人的可能，但并非每个都是真的。落地检验、锁定一个真正切实的方向吧。' },
    reversed: { keywords: ['看清幻象', '收敛心神', '做出抉择', '清醒务实', '幻灭落地'], summary: '雾里看花的阶段正在结束，你开始能舍弃不切实际的念头，把注意力收回到真正可行的路上。' }
  },
  {
    id: 'cu08', name: '圣杯八', en: 'Eight of Cups', numeral: '8', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '土星·双鱼', img: 'cards/Cups08.jpg',
    upright: { keywords: ['主动离开', '追寻更深意义', '断舍离', '告别空虚', '踏上内寻'], summary: '即便已有的事物看起来不算太糟，内心却知道它不再滋养你；鼓起勇气转身去寻找更高共鸣。' },
    reversed: { keywords: ['犹豫留恋', '害怕离开', '无目的游走', '勉强维持', '反复回头'], summary: '理智想离开但情感还舍不得放手，来回拉扯最为消耗；诚实问自己究竟在等待什么。' }
  },
  {
    id: 'cu09', name: '圣杯九', en: 'Nine of Cups', numeral: '9', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '木星·双鱼', img: 'cards/Cups09.jpg',
    upright: { keywords: ['愿望成真', '满足惬意', '自我丰盛', '享受成果', '好运加持'], summary: '著名的“许愿牌”！心愿有望达成，当前非常适合珍惜当下、享受生活中的小确幸与成就感。' },
    reversed: { keywords: ['短暂空虚', '贪心不足', '表面光鲜', '愿望延后', '忽略内在'], summary: '即便得到了想要的，内心仍可能觉得少了点什么；真正的满足来自内在平衡而非外在堆砌。' }
  },
  {
    id: 'cu10', name: '圣杯十', en: 'Ten of Cups', numeral: '10', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '火星·双鱼', img: 'cards/Cups10.jpg',
    upright: { keywords: ['情感圆满', '家庭和美', '长久幸福', '深深满足', '归属和平'], summary: '情感世界里温暖完整的彩虹画面，象征深层次的和谐、支持与长期的情感满足感。' },
    reversed: { keywords: ['理想落差', '家庭摩擦', '沟通疏离', '各自期待', '表面和谐'], summary: '现实关系可能不如理想画面那样完美无缺，多些坦诚体谅与现实磨合，才能重建温暖。' }
  },
  {
    id: 'cu11', name: '圣杯侍从', en: 'Page of Cups', numeral: '侍从', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '风·水', img: 'cards/Cups11.jpg',
    upright: { keywords: ['温柔直觉', '浪漫消息', '纯粹表达', '创意灵感', '示好邀约'], summary: '一份带着真诚与柔软气息的灵感、邀约或道歉正在靠近，用开放轻盈的心态去接住它吧。' },
    reversed: { keywords: ['情绪敏感', '逃避现实', '玻璃心', '创意阻塞', '不成熟依恋'], summary: '容易沉浸在情绪起伏或幻想里，把小事无限放大；先给情绪一点安抚，再理性看待事实。' }
  },
  {
    id: 'cu12', name: '圣杯骑士', en: 'Knight of Cups', numeral: '骑士', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '水·火', img: 'cards/Cups12.jpg',
    upright: { keywords: ['浪漫追求', '温和体贴', '情感邀请', '跟随心意', '艺术气息'], summary: '充满浪漫与优雅气质的推进能量，适合真诚表达爱意、追求心中的理想与美好体验。' },
    reversed: { keywords: ['情绪化', '承诺空洞', '不切实际', '忽冷忽热', '过度美化'], summary: '警惕只停留在好听话语和气氛里的推进，多看长期实际的行动，避免被浪漫滤镜蒙蔽。' }
  },
  {
    id: 'cu13', name: '圣杯王后', en: 'Queen of Cups', numeral: '王后', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '水·水', img: 'cards/Cups13.jpg',
    upright: { keywords: ['同理共情', '温柔洞察', '直觉敏锐', '情绪稳定', '心灵港湾'], summary: '你的感受力与包容力正是此刻最大的天赋，既能细腻体察他人，也能安稳托住自己的情绪。' },
    reversed: { keywords: ['情绪泛滥', '过度共情', '失去边界', '自我牺牲', '情绪压抑'], summary: '容易把别人的情绪也背在自己身上导致耗竭；学会温柔地画清边界，先照顾好自己的心。' }
  },
  {
    id: 'cu14', name: '圣杯国王', en: 'King of Cups', numeral: '国王', arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水', astro: '火·水', img: 'cards/Cups14.jpg',
    upright: { keywords: ['情感成熟', '稳重包容', '处变不惊', '善意智慧', '情绪掌控'], summary: '内心如大海般深沉而平稳，懂得在情绪与理性之间取得平衡，适合以成熟温和的态度化解风波。' },
    reversed: { keywords: ['情绪操控', '冷漠压抑', '阴晴不定', '逃避冲突', '边界失控'], summary: '表面看似平静，内心可能暗流汹涌甚至用沉默施压；诚实表达感受比硬装无事更健康。' }
  },

  // ==================== 宝剑 Swords (风元素 · 思想与沟通) ====================
  {
    id: 'sw01', name: '宝剑王牌', en: 'Ace of Swords', numeral: 'A', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '风元素本源', img: 'cards/Swords01.jpg',
    upright: { keywords: ['洞察真相', '思维清晰', '果断决策', '理念突破', '直击核心'], summary: '一道锋利的清明之光劈开迷雾，非常适合理清思路、坦诚沟通、下定决心并说出真相。' },
    reversed: { keywords: ['思路混乱', '沟通误解', '言语伤人', '犹疑不决', '真相不明'], summary: '可能一时看清不了核心，或者说话过于犀利造成误会；先收集完整事实再开口与拍板。' }
  },
  {
    id: 'sw02', name: '宝剑二', en: 'Two of Swords', numeral: '2', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '月亮·天秤', img: 'cards/Swords02.jpg',
    upright: { keywords: ['僵持平衡', '两难抉择', '刻意回避', '理智封锁', '暂缓表态'], summary: '你蒙住双眼握紧两把剑，试图避免面对那个棘手的选择，但越回避僵局就拖得越久。' },
    reversed: { keywords: ['僵局打破', '情绪涌出', '信息过载', '被迫选择', '摘下眼罩'], summary: '继续装作没看见已经很难维持，是时候正视真实感受与客观条件，走出骑虎难下的状态。' }
  },
  {
    id: 'sw03', name: '宝剑三', en: 'Three of Swords', numeral: '3', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '土星·天秤', img: 'cards/Swords03.jpg',
    upright: { keywords: ['心碎失落', '痛彻真相', '情感受伤', '失望分离', '情绪释放'], summary: '一段刺痛的现实或话语正冲击内心。哭泣与难过是正常的排毒过程，痛过后才能迎来真正的愈合。' },
    reversed: { keywords: ['逐渐疗愈', '原谅释放', '拒绝再痛', '隐忍未发', '走出阴霾'], summary: '最尖锐的痛感正在慢慢消退；如果此前一直强颜欢笑，现在可以允许自己彻底放下伤口。' }
  },
  {
    id: 'sw04', name: '宝剑四', en: 'Four of Swords', numeral: '4', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '木星·天秤', img: 'cards/Swords04.jpg',
    upright: { keywords: ['休养生息', '暂停充能', '沉淀恢复', '冷静撤退', '安神睡眠'], summary: '现在不需要继续冲锋了！允许自己安心躺平休息、清空大脑，短暂的停顿是为了更好的重启。' },
    reversed: { keywords: ['准备苏醒', '焦虑难眠', '过度疲惫', '强行复工', '烦躁不安'], summary: '身体需要休息但脑海还在停不下来地转，或者正准备在休整后重新回到行动轨道。' }
  },
  {
    id: 'sw05', name: '宝剑五', en: 'Five of Swords', numeral: '5', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '金星·水瓶', img: 'cards/Swords05.jpg',
    upright: { keywords: ['两败俱伤', '口舌之争', '自私胜负', '关系裂痕', '及时止损'], summary: '就算赢了嘴上的辩论，也可能会输掉彼此的信任与体面；思考一下这场争执是否真的值得。' },
    reversed: { keywords: ['放下执拗', '寻求和解', '吸取教训', '避免恶化', '走出积怨'], summary: '开始厌倦无意义的针锋相对，愿意主动降温止损、化解尴尬，或者把重心移回自己的生活。' }
  },
  {
    id: 'sw06', name: '宝剑六', en: 'Six of Swords', numeral: '6', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '水星·水瓶', img: 'cards/Swords06.jpg',
    upright: { keywords: ['渡过难关', '平稳过渡', '离开风浪', '逐步好转', '转换环境'], summary: '最颠簸的水域正在留在身后，虽然心里仍有一丝淡淡的余波，但你正平稳驶向更安静的彼岸。' },
    reversed: { keywords: ['难以启程', '反复回头', '过渡阻力', '带着包袱', '改变受阻'], summary: '明明想向前走，却总被旧情绪或未了结的琐事拖慢船速；先清掉不必要的行李再出发。' }
  },
  {
    id: 'sw07', name: '宝剑七', en: 'Seven of Swords', numeral: '7', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '月亮·水瓶', img: 'cards/Swords07.jpg',
    upright: { keywords: ['策略迂回', '隐瞒保留', '独自行动', '小聪明', '留意诚实'], summary: '提示你留意沟通中是否有所隐瞒或投机取巧；正面硬刚未必最优，灵活讲究策略但也别违背底线。' },
    reversed: { keywords: ['真相曝光', '坦白承认', '放弃套路', '自我反思', '重拾坦诚'], summary: '靠遮掩维持的局面难以持续，主动摊开或诚实面对问题，反而能卸下提心吊胆的心理负担。' }
  },
  {
    id: 'sw08', name: '宝剑八', en: 'Eight of Swords', numeral: '8', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '木星·双子', img: 'cards/Swords08.jpg',
    upright: { keywords: ['自我设限', '陷入困局', '无力感', '思维牢笼', '害怕行动'], summary: '看似无路可走，其实束缚你的更多是焦虑与固有的假设；只要摘下思维的眼罩，就能发现出口。' },
    reversed: { keywords: ['挣脱束缚', '看见出路', '重拾掌控', '破除焦虑', '自我释放'], summary: '你正在意识到自己并非毫无选择，曾经吓住你的限制正在松动，勇敢迈出第一步吧。' }
  },
  {
    id: 'sw09', name: '宝剑九', en: 'Nine of Swords', numeral: '9', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '火星·双子', img: 'cards/Swords09.jpg',
    upright: { keywords: ['深夜焦虑', '过度担忧', '失眠内耗', '心理压力', '自责懊悔'], summary: '噩梦往往比现实更吓人。你的大脑正在循环放大最坏的可能，把担心写下来或找人聊聊会轻很多。' },
    reversed: { keywords: ['焦虑缓解', '直面恐惧', '走出失眠', '寻求倾诉', '看清虚惊'], summary: '最煎熬的心理暗夜正在过去，你开始看清很多担忧其实并不会发生，黎明已经不远了。' }
  },
  {
    id: 'sw10', name: '宝剑十', en: 'Ten of Swords', numeral: '10', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '太阳·双子', img: 'cards/Swords10.jpg',
    upright: { keywords: ['彻底触底', '痛感终结', '无可再坏', '彻底死心', '黎明将至'], summary: '最糟糕的阶段已经走到尽头，无需再纠结挽救已经彻底结束的事；抬头看，天际已经泛白。' },
    reversed: { keywords: ['触底反弹', '缓慢恢复', '抗拒放手', '惊险幸存', '伤口愈合'], summary: '正在从极度疲惫和打击中一点点站起来，虽仍需时间休养，但最黑暗的章节已经翻过去了。' }
  },
  {
    id: 'sw11', name: '宝剑侍从', en: 'Page of Swords', numeral: '侍从', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '风·风', img: 'cards/Swords11.jpg',
    upright: { keywords: ['机敏好奇', '观察收集', '直言不讳', '头脑灵活', '警惕试探'], summary: '思维敏锐且善于捕捉信息，适合调研、学习与理清细节；但在表达时注意语气别太冲。' },
    reversed: { keywords: ['口舌是非', '草率发言', '疑神疑鬼', '散漫分心', '信息失真'], summary: '容易听到片面消息就急着表态或胡乱猜测，先核实来源、少卷入无意义的八卦争论。' }
  },
  {
    id: 'sw12', name: '宝剑骑士', en: 'Knight of Swords', numeral: '骑士', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '火·风', img: 'cards/Swords12.jpg',
    upright: { keywords: ['雷厉风行', '直奔主题', '犀利果断', '高效推进', '头脑风暴'], summary: '如风般迅速果断的行动力，非常擅长快速攻克难题与推进谈判，但记得照顾身边人的感受。' },
    reversed: { keywords: ['鲁莽急躁', '言辞尖锐', '缺乏计划', '冲动冲突', '精力耗尽'], summary: '速度太快容易忽视关键细节或直接撞上人际冲突；先踩一脚刹车，把思路理顺再出击。' }
  },
  {
    id: 'sw13', name: '宝剑王后', en: 'Queen of Swords', numeral: '王后', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '水·风', img: 'cards/Swords13.jpg',
    upright: { keywords: ['清醒独立', '客观理智', '界限清晰', '直白坦率', '洞察力强'], summary: '不盲从情绪、看透本质的清醒力量，适合在此刻果断设立边界、理性沟通并做出客观判断。' },
    reversed: { keywords: ['冷漠苛刻', '心防过厚', '过度挑剔', '怨念未消', '沟通生硬'], summary: '可能因受过伤而用冷硬逻辑包裹自己，说话无意间伤到他人；在清醒之外也留一点温度。' }
  },
  {
    id: 'sw14', name: '宝剑国王', en: 'King of Swords', numeral: '国王', arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风', astro: '火·风', img: 'cards/Swords14.jpg',
    upright: { keywords: ['逻辑权威', '公正判断', '专业洞察', '冷静决断', '清晰战略'], summary: '高度理性、严谨且公允的决策能量，适合处理合约、策略分析、专业谈判或需要冷静拍板的事。' },
    reversed: { keywords: ['冷酷独断', '滥用理性', '语言压制', '缺乏同理', '立场偏颇'], summary: '过度强调对错与逻辑可能忽略了人的真实处境，甚至显得苛刻强势；结合共情会更有力量。' }
  },

  // ==================== 星币 Pentacles (土元素 · 现实与物质) ====================
  {
    id: 'pe01', name: '星币王牌', en: 'Ace of Pentacles', numeral: 'A', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '土元素本源', img: 'cards/Pents01.jpg',
    upright: { keywords: ['务实机遇', '财运起步', '稳固根基', '资源到位', '长期潜力'], summary: '一颗实打实的黄金种子落到手里！工作、收入、健康或长期关系正迎来值得耕耘的新机会。' },
    reversed: { keywords: ['机会错过', '准备不足', '财务延迟', '缺乏规划', '根基不稳'], summary: '现实机会可能擦肩而过或回报周期比预期更长；先打磨好自身条件与理财习惯再推进。' }
  },
  {
    id: 'pe02', name: '星币二', en: 'Two of Pentacles', numeral: '2', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '木星·摩羯', img: 'cards/Pents02.jpg',
    upright: { keywords: ['灵活平衡', '多线程应对', '节奏调整', '收支周转', '轻盈适应'], summary: '需要在工作与生活、多个任务或资金安排间灵活调度；只要保持节奏与弹性，就能游刃有余。' },
    reversed: { keywords: ['手忙脚乱', '精力失衡', '入不敷出', '过度透支', '顾此失彼'], summary: '同时抛接太多事情让你快接不住了，是时候精简优先级、放掉非必要的杂务。' }
  },
  {
    id: 'pe03', name: '星币三', en: 'Three of Pentacles', numeral: '3', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '火星·摩羯', img: 'cards/Pents03.jpg',
    upright: { keywords: ['团队协作', '专业精进', '获得认可', '稳步打磨', '共创成果'], summary: '独行快、众行远。你的专业度正在被看见，借助分工合作与认真打磨细节，能做出扎实作品。' },
    reversed: { keywords: ['配合不畅', '缺乏认可', '质量下滑', '各自为战', '沟通缺位'], summary: '合作中容易出现分工不清、理念不合或努力不被重视的情况，先重新明确标准与角色。' }
  },
  {
    id: 'pe04', name: '星币四', en: 'Four of Pentacles', numeral: '4', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '太阳·摩羯', img: 'cards/Pents04.jpg',
    upright: { keywords: ['守成稳健', '抓紧不放', '安全感需求', '节俭积累', '边界保守'], summary: '注重守住已有的财务、位置或关系，带来安全感的同时，也可能因攥得太紧而错失流动与成长。' },
    reversed: { keywords: ['学会放手', '慷慨流动', '过度吝啬', '安全焦虑', '破财提醒'], summary: '或许正在尝试松开过度控制的执念，或者需要留意冲动花销与边界失守带来的财务压力。' }
  },
  {
    id: 'pe05', name: '星币五', en: 'Five of Pentacles', numeral: '5', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '水星·金牛', img: 'cards/Pents05.jpg',
    upright: { keywords: ['匮乏焦虑', '艰难时刻', '孤立无援', '现实压力', '忽视援手'], summary: '可能正经历物质、精力或情感上的寒冬感。其实温暖的教堂灯光就在身边，试着开口寻求帮助吧。' },
    reversed: { keywords: ['寒冬回暖', '财务改善', '重拾希望', '接受帮助', '走出低谷'], summary: '最困难的压力正在缓缓消退，你开始看到转机与外部支持，信心和状态会逐步恢复。' }
  },
  {
    id: 'pe06', name: '星币六', en: 'Six of Pentacles', numeral: '6', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '月亮·金牛', img: 'cards/Pents06.jpg',
    upright: { keywords: ['公平互助', '善意回流', '资源分享', '贵人相助', '收支平衡'], summary: '付出与收获正在良性循环，无论你是给予帮助还是接受支援，都记得保持平等与感恩之心。' },
    reversed: { keywords: ['付出失衡', '附加条件', '债务拖累', '单方索取', '权衡失公'], summary: '留意关系或合作中的不对等，避免因一味讨好而耗竭自己，或接受附带隐性代价的“帮助”。' }
  },
  {
    id: 'pe07', name: '星币七', en: 'Seven of Pentacles', numeral: '7', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '土星·金牛', img: 'cards/Pents07.jpg',
    upright: { keywords: ['耐心等待', '阶段复盘', '长期投入', '评估回报', '持续耕耘'], summary: '你已播种并付出不少努力，现在适合停下来看看长势、微调方向，给事物自然成熟的时间。' },
    reversed: { keywords: ['缺乏耐心', '回报低迷', '盲目忙碌', '急于收割', '调整止损'], summary: '可能觉得付出和回报不成正比，是时候重新评估方向是否正确，而不是继续机械地加码投入。' }
  },
  {
    id: 'pe08', name: '星币八', en: 'Eight of Pentacles', numeral: '8', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '太阳·处女', img: 'cards/Pents08.jpg',
    upright: { keywords: ['匠心打磨', '专注学习', '技能提升', '勤勉扎实', '精益求精'], summary: '当下最靠谱的捷径就是沉下心打磨硬本事。持续专注的重复练习，终会换来无可替代的底气。' },
    reversed: { keywords: ['机械重复', '动力倦怠', '敷衍草率', '缺乏方向', '过度完美'], summary: '可能陷入盲目忙碌或因完美主义拖慢节奏，记得抬头看看大方向，让努力真正产生价值。' }
  },
  {
    id: 'pe09', name: '星币九', en: 'Nine of Pentacles', numeral: '9', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '金星·处女', img: 'cards/Pents09.jpg',
    upright: { keywords: ['独立丰盛', '自律收获', '优雅享受', '财务安稳', '自给自足'], summary: '靠自己的努力与智慧换来的从容生活！你值得安心享受这份独立、舒适、富足与品质感。' },
    reversed: { keywords: ['过度劳累', '依赖焦虑', '消费失衡', '忽略生活', '孤独感'], summary: '也许表面体面却内心紧绷，或者在独立与依赖之间摇摆；适度犒赏自己并建立真实的财务底气。' }
  },
  {
    id: 'pe10', name: '星币十', en: 'Ten of Pentacles', numeral: '10', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '水星·处女', img: 'cards/Pents10.jpg',
    upright: { keywords: ['长久富足', '家族根基', '稳固传承', '事业圆融', '安心落脚'], summary: '着眼于长周期的稳定与积累，象征踏实的财富成果、可靠的团队或家庭支持与长远的安全感。' },
    reversed: { keywords: ['家庭分歧', '财务波动', '短期视角', '传统束缚', '稳固受挑战'], summary: '现实利益、家庭观念或长期规划可能出现小摩擦，以稳妥沟通和长远布局来化解波动。' }
  },
  {
    id: 'pe11', name: '星币侍从', en: 'Page of Pentacles', numeral: '侍从', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '风·土', img: 'cards/Pents11.jpg',
    upright: { keywords: ['踏实起步', '好学务实', '新机会消息', '认真规划', '脚踏实地'], summary: '带着认真、靠谱、愿意慢慢学的心态迈出第一步，非常适合备考、学习新技能或开启务实计划。' },
    reversed: { keywords: ['三心二意', '拖延懈怠', '缺乏落地', '忽略细节', '进展缓慢'], summary: '光有打算却迟迟不落实行动，或者被眼前的琐事分散注意力；先做完今天最核心的一小步。' }
  },
  {
    id: 'pe12', name: '星币骑士', en: 'Knight of Pentacles', numeral: '骑士', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '火·土', img: 'cards/Pents12.jpg',
    upright: { keywords: ['稳步推进', '极其靠谱', '坚持到底', '务实责任', '滴水穿石'], summary: '速度不快但一步一个脚印、言出必行。在需要耐心和执行力的事情上，这种稳重是最强的优势。' },
    reversed: { keywords: ['停滞刻板', '过于保守', '拖延僵化', '缺乏灵感', '厌倦重复'], summary: '可能因过度求稳而错失变化窗口，或卡在枯燥的惯性里；试着引入一点点新尝试打破僵局。' }
  },
  {
    id: 'pe13', name: '星币王后', en: 'Queen of Pentacles', numeral: '王后', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '水·土', img: 'cards/Pents13.jpg',
    upright: { keywords: ['温暖务实', '妥善照顾', '理财有道', '身心安稳', '丰盛管家'], summary: '既能把现实生活打理得井井有条，也能给自己与身边人带来踏实的关怀与滋养感。' },
    reversed: { keywords: ['忽视自我', '焦虑失衡', '过度操劳', '财务紧绷', '物质依赖'], summary: '忙着照顾一切却唯独忘了照顾自己，或者对现实稳定感到焦虑；先回到规律作息与自我关爱。' }
  },
  {
    id: 'pe14', name: '星币国王', en: 'King of Pentacles', numeral: '国王', arcana: 'minor', suit: 'pentacles', suitName: '星币', element: '土', astro: '火·土', img: 'cards/Pents14.jpg',
    upright: { keywords: ['事业有成', '富足稳健', '资源掌控', '可靠后盾', '长远丰收'], summary: '凭借长期积累与务实判断建立起的稳固地位与丰沛资源，象征可靠的保障与成熟的商业智慧。' },
    reversed: { keywords: ['固执守财', '贪婪短视', '过度看重物质', '财务风险', '失信风险'], summary: '留意是否把价值感全部绑定在物质和输赢上，或在投资合作中过于冒险/过于僵化。' }
  }
];
