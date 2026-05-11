const config = require('../../config.js')

const mockResults = [
  '塔罗解读\n\n当前牌意\n你抽到的「命运之轮」正位，象征着命运的转折点即将到来。命运之轮代表着宇宙的规律和不可抗拒的变化，它的出现意味着你的生活即将迎来重大转变。\n\n深层含义\n正位的命运之轮暗示着积极的变化，可能是新的机会、意外的好运或重要的人生转折。这张牌提醒你要顺应自然规律，接受生活带来的变化，因为这些变化将引导你走向更好的方向。\n\n行动建议\n1. 保持开放心态，不要抗拒即将到来的变化\n2. 相信宇宙的安排，一切都是最好的安排\n3. 抓住眼前的机会，勇敢地迈出新的一步\n4. 保持乐观，积极面对挑战，好运正在降临\n\n注意事项\n命运之轮转动时也可能带来意想不到的挑战，但请记住，每一个挑战都是成长的机会。保持内心的平静和坚定，你将顺利度过这段时期。',
  '塔罗解读\n\n当前牌意\n你抽到的「女祭司」正位，这是一张代表智慧、直觉和内在力量的牌。女祭司坐在圣殿前，手持卷轴，象征着隐藏的知识和神秘的智慧。\n\n深层含义\n这张牌出现在你的占卜中，表明你需要倾听自己的直觉，相信内心的声音。女祭司代表着内在的智慧和精神层面的觉醒，暗示你正在经历一段自我探索和成长的时期。\n\n行动建议\n1. 花时间独处，进行冥想和自我反思\n2. 相信你的直觉，它会引导你做出正确的选择\n3. 探索内心世界，了解自己真正的需求和欲望\n4. 保持好奇心，学习新的知识，扩展你的视野\n\n注意事项\n女祭司提醒你，有些答案需要向内寻找。不要过于依赖外部的意见，学会相信自己的判断。在这个过程中，耐心是关键，真正的智慧需要时间来培养。',
  '塔罗解读\n\n当前牌意\n你抽到的「力量」正位，这是一张代表内在力量、勇气和意志力的牌。画面中的女子温柔地安抚着一头狮子，象征着真正的力量来自内心的平静和坚定。\n\n深层含义\n力量牌的出现表明你拥有足够的内在力量来面对当前的挑战。这不是外在的蛮力，而是源自内心的勇气、耐心和自信。你有能力克服困难，实现你的目标。\n\n行动建议\n1. 相信自己的能力，你比想象中更强大\n2. 保持耐心，温柔地对待自己和他人\n3. 勇敢面对挑战，不要轻易放弃\n4. 用爱和理解来化解冲突，而不是对抗\n\n注意事项\n真正的力量不在于控制他人，而在于掌控自己。学会控制自己的情绪和反应，你将发现解决问题的最佳方式。同时，也要学会在适当的时候寻求帮助，真正的强者懂得何时需要支持。',
  '塔罗解读\n\n当前牌意\n你抽到的「太阳」正位，这是一张充满光明和喜悦的牌。太阳照耀着整个世界，象征着成功、幸福和充满活力的生活。\n\n深层含义\n太阳牌代表着积极向上的能量，暗示你正处于一个充满希望和机遇的时期。你的努力即将得到回报，成功就在眼前。这张牌也代表着纯真、快乐和内心的平静。\n\n行动建议\n1. 保持积极乐观的心态，阳光总在风雨后\n2. 享受当下的美好时光，珍惜身边的人和事\n3. 相信你的努力会有收获，不要怀疑自己的能力\n4. 与他人分享你的快乐，传递正能量\n\n注意事项\n虽然太阳带来光明，但也要注意不要过于自负或忽视潜在的问题。保持谦逊和感恩之心，你的成功会更加持久。同时，记得在顺境中也要保持警惕，居安思危。',
  '塔罗解读\n\n当前牌意\n你抽到的「星星」正位，这是一张代表希望、灵感和治愈的牌。夜空中的星星闪耀着光芒，为迷路的人指引方向。\n\n深层含义\n星星牌代表着希望和梦想，暗示你正在经历一段疗愈和成长的时期。即使在黑暗中，也总有希望的光芒指引你前进。这张牌鼓励你保持信念，相信美好的未来。\n\n行动建议\n1. 保持希望，即使在困难时期也要相信光明\n2. 追随你的梦想，不要让现实磨灭你的热情\n3. 学会自我疗愈，关注身心健康\n4. 帮助他人，分享你的光和热\n\n注意事项\n星星的光芒虽然明亮，但也需要时间才能到达地球。同样，你的努力和梦想也需要时间才能实现。保持耐心和坚持，你终将看到成果。同时，也要注意区分现实和幻想，保持脚踏实地。'
]

Page({
  data: {
    birthday: '',
    gender: '',
    city: '',
    question: ''
  },

  onBirthdayChange(e) {
    this.setData({
      birthday: e.detail.value
    })
  },

  onGenderChange(e) {
    this.setData({
      gender: e.detail.value
    })
  },

  onCityInput(e) {
    this.setData({
      city: e.detail.value
    })
  },

  onQuestionInput(e) {
    this.setData({
      question: e.detail.value
    })
  },

  onSubmit() {
    const { birthday, gender, city, question } = this.data

    if (!birthday) {
      wx.showToast({ title: '请选择生日', icon: 'none' })
      return
    }
    if (!gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' })
      return
    }
    if (!city) {
      wx.showToast({ title: '请输入出生城市', icon: 'none' })
      return
    }
    if (!question) {
      wx.showToast({ title: '请输入占卜问题', icon: 'none' })
      return
    }

    const accessToken = this.getAccessToken()
    const workflowId = config.coze.workflow_id
    const mockMode = config.coze.mock_mode || false

    if (!mockMode && (accessToken === 'YOUR_ACCESS_TOKEN' || workflowId === 'YOUR_WORKFLOW_ID')) {
      wx.showModal({
        title: '配置提示',
        content: '请先在 config.js 中配置 access_token 和 workflow_id',
        showCancel: false
      })
      return
    }

    wx.showLoading({ title: '占卜中...' })

    const params = {
      birthday: birthday,
      sex: gender === 'male' ? '男' : '女',
      city: city,
      query: question
    }

    console.log('=== 请求参数 ===')
    console.log('birthday:', params.birthday)
    console.log('sex:', params.sex)
    console.log('city:', params.city)
    console.log('query:', params.query)
    console.log('workflow_id:', workflowId)
    console.log('mock_mode:', mockMode)

    if (mockMode) {
      setTimeout(() => {
        wx.hideLoading()
        const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)]
        
        wx.setStorageSync('divinationResult', randomResult)
        wx.showToast({ title: '占卜完成', icon: 'success' })
        
        setTimeout(() => {
          wx.navigateTo({
            url: '../result/result'
          })
        }, 1500)
      }, 2000)
      return
    }

    wx.request({
      url: 'https://api.coze.cn/v1/workflow/run',
      method: 'POST',
      header: {
        'Authorization': 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      },
      data: {
        workflow_id: workflowId,
        parameters: JSON.stringify(params),
        connector_id: '10000127'
      },
      success: (res) => {
        wx.hideLoading()
        
        console.log('=== 完整响应 ===')
        console.log('HTTP状态码:', res.statusCode)
        console.log('响应头:', res.header)
        console.log('响应数据:', res.data)
        
        if (res.data.code === 0) {
          let resultData = res.data.data
          
          console.log('原始data字段:', resultData)
          console.log('data类型:', typeof resultData)
          
          if (typeof resultData === 'string') {
            try {
              const parsed = JSON.parse(resultData)
              console.log('解析后的data:', parsed)
              if (typeof parsed === 'object' && parsed !== null) {
                resultData = parsed.output || parsed.result || parsed.text || parsed.content || parsed.response || JSON.stringify(parsed)
              } else {
                resultData = parsed
              }
            } catch (e) {
              console.log('JSON解析失败，使用原始字符串:', e.message)
            }
          } else if (typeof resultData === 'object' && resultData !== null) {
            resultData = resultData.output || resultData.result || resultData.text || resultData.content || resultData.response || JSON.stringify(resultData)
          }
          
          const finalResult = typeof resultData === 'string' ? resultData : JSON.stringify(resultData)
          
          console.log('=== 最终结果 ===')
          console.log(finalResult)
          
          wx.setStorageSync('divinationResult', finalResult)
          wx.showToast({ title: '占卜完成', icon: 'success' })
          
          if (res.data.debug_url) {
            console.log('调试链接:', res.data.debug_url)
          }
          
          setTimeout(() => {
            wx.navigateTo({
              url: '../result/result'
            })
          }, 1500)
        } else {
          console.error('工作流执行失败:', res.data.code, res.data.msg)
          wx.showModal({
            title: '占卜失败',
            content: res.data.msg || '未知错误\n错误码: ' + res.data.code,
            showCancel: false
          })
        }
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('=== 请求失败 ===')
        console.error(err)
        
        let errorMsg = '网络请求失败'
        if (err.errMsg && err.errMsg.includes('url not in domain list')) {
          errorMsg = '域名未配置，请在开发工具中关闭域名校验'
        }
        
        wx.showModal({
          title: '请求失败',
          content: errorMsg + '\n\n错误信息: ' + (err.errMsg || '未知错误'),
          confirmText: '使用模拟数据',
          cancelText: '取消',
          success: (modalRes) => {
            if (modalRes.confirm) {
              config.coze.mock_mode = true
              this.onSubmit()
            }
          }
        })
      }
    })
  },

  getAccessToken() {
    return wx.getStorageSync('access_token') || config.coze.access_token
  }
})