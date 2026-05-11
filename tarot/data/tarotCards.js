const tarotCards = [
  { name: '愚者', symbol: '0', image: '/images/tarot/fool.png', meaning: '新的开始、纯真、冒险', element: '风', planet: '天王星', keywords: ['新起点', '勇气', '直觉'] },
  { name: '魔术师', symbol: 'Ⅰ', image: '/images/tarot/magician.png', meaning: '创造力、技能、意志力', element: '风', planet: '水星', keywords: ['创造', '沟通', '技巧'] },
  { name: '女祭司', symbol: 'Ⅱ', image: '/images/tarot/priestess.png', meaning: '直觉、神秘、内在智慧', element: '水', planet: '月亮', keywords: ['直觉', '神秘', '智慧'] },
  { name: '皇后', symbol: 'Ⅲ', image: '/images/tarot/empress.png', meaning: '丰饶、母性、美丽', element: '土', planet: '金星', keywords: ['滋养', '美', '丰饶'] },
  { name: '皇帝', symbol: 'Ⅳ', image: '/images/tarot/emperor.png', meaning: '权威、结构、父性', element: '火', planet: '火星', keywords: ['权力', '结构', '领导'] },
  { name: '教皇', symbol: 'Ⅴ', image: '/images/tarot/hierophant.png', meaning: '传统、信仰、教导', element: '土', planet: '土星', keywords: ['传统', '信仰', '传承'] },
  { name: '恋人', symbol: 'Ⅵ', image: '/images/tarot/lovers.png', meaning: '爱情、和谐、选择', element: '风', planet: '金星', keywords: ['爱', '关系', '选择'] },
  { name: '战车', symbol: 'Ⅶ', image: '/images/tarot/chariot.png', meaning: '意志、胜利、勇气', element: '水', planet: '火星', keywords: ['胜利', '意志', '勇气'] },
  { name: '力量', symbol: 'Ⅷ', image: '/images/tarot/strength.png', meaning: '内在力量、勇气、耐心', element: '火', planet: '太阳', keywords: ['力量', '勇气', '耐心'] },
  { name: '隐士', symbol: 'Ⅸ', image: '/images/tarot/hermit.png', meaning: '内省、孤独、智慧', element: '土', planet: '水星', keywords: ['内省', '智慧', '独处'] },
  { name: '命运之轮', symbol: 'Ⅹ', image: '/images/tarot/wheel.png', meaning: '命运、转变、机遇', element: '火', planet: '木星', keywords: ['命运', '转变', '机遇'] },
  { name: '正义', symbol: 'Ⅺ', image: '/images/tarot/justice.png', meaning: '公正、真理、因果', element: '风', planet: '金星', keywords: ['公正', '真理', '平衡'] },
  { name: '倒吊人', symbol: 'Ⅻ', image: '/images/tarot/hanged.png', meaning: '牺牲、等待、新视角', element: '水', planet: '海王星', keywords: ['牺牲', '等待', '觉醒'] },
  { name: '死神', symbol: 'ⅩⅢ', image: '/images/tarot/death.png', meaning: '结束、转变、重生', element: '水', planet: '冥王星', keywords: ['结束', '重生', '蜕变'] },
  { name: '节制', symbol: 'ⅩⅣ', image: '/images/tarot/temperance.png', meaning: '平衡、耐心、调和', element: '火', planet: '木星', keywords: ['平衡', '调和', '耐心'] },
  { name: '恶魔', symbol: 'ⅩⅤ', image: '/images/tarot/devil.png', meaning: '诱惑、束缚、阴影', element: '土', planet: '土星', keywords: ['诱惑', '束缚', '阴影'] },
  { name: '塔', symbol: 'ⅩⅥ', image: '/images/tarot/tower.png', meaning: '突变、觉醒、崩塌', element: '火', planet: '火星', keywords: ['突变', '觉醒', '摧毁'] },
  { name: '星星', symbol: 'ⅩⅦ', image: '/images/tarot/star.png', meaning: '希望、灵感、宁静', element: '风', planet: '天王星', keywords: ['希望', '灵感', '治愈'] },
  { name: '月亮', symbol: 'ⅩⅧ', image: '/images/tarot/moon.png', meaning: '幻觉、直觉、潜意识', element: '水', planet: '月亮', keywords: ['直觉', '梦境', '潜意识'] },
  { name: '太阳', symbol: 'ⅩⅨ', image: '/images/tarot/sun.png', meaning: '喜悦、成功、活力', element: '火', planet: '太阳', keywords: ['喜悦', '成功', '活力'] },
  { name: '审判', symbol: 'ⅩⅩ', image: '/images/tarot/judgement.png', meaning: '重生、觉醒、召唤', element: '火', planet: '冥王星', keywords: ['重生', '觉醒', '召唤'] },
  { name: '世界', symbol: 'ⅩⅪ', image: '/images/tarot/world.png', meaning: '完成、整合、成就', element: '土', planet: '土星', keywords: ['完成', '整合', '成就'] }
]

module.exports = tarotCards