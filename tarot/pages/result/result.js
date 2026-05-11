const tarotCards = [
  { name: '愚者', symbol: '0', image: '/images/tarot/00-the-fool.jpg', meaning: '新的开始、纯真、冒险', element: '风', planet: '天王星', keywords: ['新起点', '勇气', '直觉'] },
  { name: '魔术师', symbol: 'Ⅰ', image: '/images/tarot/01-the-magician.jpg', meaning: '创造力、技能、意志力', element: '风', planet: '水星', keywords: ['创造', '沟通', '技巧'] },
  { name: '女祭司', symbol: 'Ⅱ', image: '/images/tarot/02-the-high-priestess.jpg', meaning: '直觉、神秘、内在智慧', element: '水', planet: '月亮', keywords: ['直觉', '神秘', '智慧'] },
  { name: '皇后', symbol: 'Ⅲ', image: '/images/tarot/03-the-empress.jpg', meaning: '丰饶、母性、美丽', element: '土', planet: '金星', keywords: ['滋养', '美', '丰饶'] },
  { name: '皇帝', symbol: 'Ⅳ', image: '/images/tarot/04-the-emperor.jpg', meaning: '权威、结构、父性', element: '火', planet: '火星', keywords: ['权力', '结构', '领导'] },
  { name: '教皇', symbol: 'Ⅴ', image: '/images/tarot/05-the-hierophant.jpg', meaning: '传统、信仰、教导', element: '土', planet: '土星', keywords: ['传统', '信仰', '传承'] },
  { name: '恋人', symbol: 'Ⅵ', image: '/images/tarot/06-the-lovers.jpg', meaning: '爱情、和谐、选择', element: '风', planet: '金星', keywords: ['爱', '关系', '选择'] },
  { name: '战车', symbol: 'Ⅶ', image: '/images/tarot/07-the-chariot.jpg', meaning: '意志、胜利、勇气', element: '水', planet: '火星', keywords: ['胜利', '意志', '勇气'] },
  { name: '力量', symbol: 'Ⅷ', image: '/images/tarot/08-strength.jpg', meaning: '内在力量、勇气、耐心', element: '火', planet: '太阳', keywords: ['力量', '勇气', '耐心'] },
  { name: '隐士', symbol: 'Ⅸ', image: '/images/tarot/09-the-hermit.jpg', meaning: '内省、孤独、智慧', element: '土', planet: '水星', keywords: ['内省', '智慧', '独处'] },
  { name: '命运之轮', symbol: 'Ⅹ', image: '/images/tarot/10-wheel-of-fortune.jpg', meaning: '命运、转变、机遇', element: '火', planet: '木星', keywords: ['命运', '转变', '机遇'] },
  { name: '正义', symbol: 'Ⅺ', image: '/images/tarot/11-justice.jpg', meaning: '公正、真理、因果', element: '风', planet: '金星', keywords: ['公正', '真理', '平衡'] },
  { name: '倒吊人', symbol: 'Ⅻ', image: '/images/tarot/12-the-hanged-man.jpg', meaning: '牺牲、等待、新视角', element: '水', planet: '海王星', keywords: ['牺牲', '等待', '觉醒'] },
  { name: '死神', symbol: 'ⅩⅢ', image: '/images/tarot/13-death.jpg', meaning: '结束、转变、重生', element: '水', planet: '冥王星', keywords: ['结束', '重生', '蜕变'] },
  { name: '节制', symbol: 'ⅩⅣ', image: '/images/tarot/14-temperance.jpg', meaning: '平衡、耐心、调和', element: '火', planet: '木星', keywords: ['平衡', '调和', '耐心'] },
  { name: '恶魔', symbol: 'ⅩⅤ', image: '/images/tarot/15-the-devil.jpg', meaning: '诱惑、束缚、阴影', element: '土', planet: '土星', keywords: ['诱惑', '束缚', '阴影'] },
  { name: '塔', symbol: 'ⅩⅥ', image: '/images/tarot/16-the-tower.jpg', meaning: '突变、觉醒、崩塌', element: '火', planet: '火星', keywords: ['突变', '觉醒', '摧毁'] },
  { name: '星星', symbol: 'ⅩⅦ', image: '/images/tarot/17-the-star.jpg', meaning: '希望、灵感、宁静', element: '风', planet: '天王星', keywords: ['希望', '灵感', '治愈'] },
  { name: '月亮', symbol: 'ⅩⅧ', image: '/images/tarot/18-the-moon.jpg', meaning: '幻觉、直觉、潜意识', element: '水', planet: '月亮', keywords: ['直觉', '梦境', '潜意识'] },
  { name: '太阳', symbol: 'ⅩⅨ', image: '/images/tarot/19-the-sun.jpg', meaning: '喜悦、成功、活力', element: '火', planet: '太阳', keywords: ['喜悦', '成功', '活力'] },
  { name: '审判', symbol: 'ⅩⅩ', image: '/images/tarot/20-judgement.jpg', meaning: '重生、觉醒、召唤', element: '火', planet: '冥王星', keywords: ['重生', '觉醒', '召唤'] },
  { name: '世界', symbol: 'ⅩⅪ', image: '/images/tarot/21-the-world.jpg', meaning: '完成、整合、成就', element: '土', planet: '土星', keywords: ['完成', '整合', '成就'] }
]

const cardDeepMeanings = {
  '愚者': '象征新起点与无畏冒险。代表你过去敢于尝试，带着纯真信念出发，这段经历赋予你宝贵的勇气。',
  '魔术师': '象征创造力与意志力。代表你具备实现愿望的能力，资源与技能都已就绪，只需相信自己。',
  '女祭司': '象征直觉与内在智慧。代表你内心深处藏有答案，需要静心倾听直觉，相信内在的指引。',
  '皇后': '象征丰饶与滋养。代表你拥有母性的包容力，善于照顾他人，创造温馨和谐的环境。',
  '皇帝': '象征权威与结构。代表你具备领导才能，做事有条理，能够建立稳定的秩序与安全感。',
  '教皇': '象征传统与传承。代表你重视知识与信仰，善于从传统中汲取智慧，指导人生方向。',
  '恋人': '象征爱情与选择。代表关系中的和谐或需要做出重要抉择，听从内心真实的声音。',
  '战车': '象征胜利与意志。代表你拥有坚定的决心，能够克服障碍，朝着目标奋勇前进。',
  '力量': '象征内在力量与勇气。代表你具备温柔而强大的内心，能够以爱与耐心战胜挑战。',
  '隐士': '象征内省与智慧。代表你需要独处反思，从内心寻找答案，积累人生智慧。',
  '命运之轮': '象征命运与转变。代表重大的转折点即将到来，顺应宇宙规律，迎接新的机遇。',
  '正义': '象征公正与真理。代表因果循环，你将得到应有的结果，保持正直与平衡。',
  '倒吊人': '象征牺牲与新视角。代表暂时的放下与等待，换个角度看问题，将获得觉醒。',
  '死神': '象征结束与重生。代表旧事物的终结，新的开始即将到来，勇敢面对蜕变。',
  '节制': '象征平衡与调和。代表需要耐心与适度，在不同事物间找到平衡点，稳步前进。',
  '恶魔': '象征诱惑与束缚。代表需要警惕物质欲望的陷阱，突破束缚，找回自由。',
  '塔': '象征突变与觉醒。代表突如其来的冲击打破旧有模式，带来觉醒与新生。',
  '星星': '象征希望与灵感。代表即使在黑暗中也有希望之光，保持信念，终将治愈与成长。',
  '月亮': '象征直觉与潜意识。代表需要关注梦境与直觉，探索内心深处的真实需求。',
  '太阳': '象征喜悦与成功。代表光明、活力与成就，你的努力将得到丰厚回报。',
  '审判': '象征重生与召唤。代表灵魂的觉醒，听从内心的召唤，迎接新的人生阶段。',
  '世界': '象征完成与整合。代表一个阶段的圆满结束，你已获得成长，准备迎接新旅程。'
}

function shuffleArray(array) {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}



Page({
  data: {
    result: '',
    drawnCards: [],
    isDrawing: false,
    showResult: false,
    cardsAnalysis: ''
  },

  onLoad(options) {
    const result = wx.getStorageSync('divinationResult')
    
    console.log('读取到的占卜结果:', result)
    
    let displayResult = result
    if (typeof result === 'object') {
      displayResult = JSON.stringify(result, null, 2)
    }
    
    this.setData({
      result: displayResult
    })
    
    this.startDrawing()
  },

  startDrawing() {
    this.setData({
      isDrawing: true,
      drawnCards: [],
      showResult: false
    })
    
    const shuffled = shuffleArray(tarotCards)
    const selectedCards = shuffled.slice(0, 3)
    
    const cardsWithDelay = selectedCards.map((card, index) => ({
      ...card,
      visible: false,
      index: index,
      animationDelay: index * 0.25,
      position: ['过去', '现在', '未来'][index]
    }))
    
    this.setData({
      drawnCards: cardsWithDelay
    })
    
    setTimeout(() => {
      this.flipAllCards()
    }, 600)
    
    setTimeout(() => {
      this.analyzeCards(selectedCards)
      this.setData({
        isDrawing: false,
        showResult: true
      })
    }, 2000)
  },

  flipAllCards() {
    const updatedCards = this.data.drawnCards.map(card => ({
      ...card,
      visible: true
    }))
    this.setData({
      drawnCards: updatedCards
    })
  },

  analyzeCards(cards) {
    const elements = cards.map(c => c.element)
    
    const elementCount = {}
    elements.forEach(e => {
      elementCount[e] = (elementCount[e] || 0) + 1
    })
    
    const analysisParts = []
    
    analysisParts.push('🃏 过去 · 「' + cards[0].name + '」')
    analysisParts.push(cardDeepMeanings[cards[0].name] || cards[0].meaning)
    analysisParts.push('')
    
    analysisParts.push('🔮 现在 · 「' + cards[1].name + '」')
    analysisParts.push(cardDeepMeanings[cards[1].name] || cards[1].meaning)
    analysisParts.push('')
    
    analysisParts.push('✨ 未来 · 「' + cards[2].name + '」')
    analysisParts.push(cardDeepMeanings[cards[2].name] || cards[2].meaning)
    analysisParts.push('')
    
    const elementMeanings = {
      '火': '充满热情与行动力，近期适合主动出击',
      '土': '务实稳重，需要耐心耕耘，注重实际成果',
      '风': '思维活跃，适合学习沟通，想法多变',
      '水': '情感丰富，直觉敏锐，需要关注内心感受'
    }
    
    if (elementCount['火'] > 1) {
      analysisParts.push('🔥 火元素偏重：行动能量充沛，注意避免冲动行事')
    }
    if (elementCount['土'] > 1) {
      analysisParts.push('🌍 土元素偏重：务实稳重，注意避免固执保守')
    }
    if (elementCount['风'] > 1) {
      analysisParts.push('💨 风元素偏重：思维活跃，注意避免思虑过多')
    }
    if (elementCount['水'] > 1) {
      analysisParts.push('💧 水元素偏重：情感丰富，注意避免情绪波动')
    }
    
    this.setData({
      cardsAnalysis: analysisParts.join('\n')
    })
  },

  onBack() {
    wx.navigateBack()
  },

  reDraw() {
    this.startDrawing()
  }
})