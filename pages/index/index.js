Page({
  data: {
    temp: '--',
    humidity: '--',
    light: '--',
    infrared: '--',
    abnormal: false,
    gps: '--',
    error: ''
  },

  onLoad() {
    this.fetchData()
    this.timer = setInterval(() => this.fetchData(), 5000)
  },

  onUnload() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },

  fetchData() {
    const self = this
    self.setData({ error: '' })
    wx.showLoading({ title: '获取中...' })

    wx.cloud.callFunction({
      name: 'getSensorData',
      data: {},
      success: res => {
        console.log('云函数调用成功', res)
        console.log('result 完整数据:', JSON.stringify(res.result, null, 2))
        if (res.result && res.result.code === 0 && res.result.sensorData) {
          const d = res.result.sensorData
          self.setData({
            temp: d.temp ?? '--',
            humidity: d.humidity ?? '--',
            light: d.light ?? '--',
            infrared: d.infrared ?? '--',
            abnormal: d.abnormal === true,
            gps: d.gps ?? '--'
          })
        } else {
          const errMsg = res.result?.message || '数据为空或格式错误'
          self.setData({ error: errMsg })
        }
      },
      fail: err => {
        console.error('云函数调用失败', err)
        self.setData({ error: '云函数调用失败: ' + (err.errMsg || '') })
      },
      complete: () => {
        wx.hideLoading()
      }
    })
  },

  testCloudFunction() {
    const self = this
    wx.showLoading({ title: '测试中...' })
    wx.cloud.callFunction({
      name: 'getSensorData',
      data: { test: true },
      success: res => {
        console.log('测试云函数成功', res)
        wx.showModal({
          title: '测试成功',
          content: '云函数返回: ' + JSON.stringify(res.result, null, 2),
          showCancel: false
        })
      },
      fail: err => {
        console.error('测试云函数失败', err)
        wx.showModal({
          title: '测试失败',
          content: '错误: ' + (err.errMsg || ''),
          showCancel: false
        })
      },
      complete: () => {
        wx.hideLoading()
      }
    })
  },

  simulateData() {
    const mockData = {
      temp: (20 + Math.random() * 15).toFixed(1),
      humidity: (40 + Math.random() * 40).toFixed(1),
      light: Math.round(Math.random() * 1000),
      infrared: Math.round(50 + Math.random() * 200),
      abnormal: Math.random() > 0.8,
      gps: `${(39.9 + Math.random() * 0.1).toFixed(4)},${(116.4 + Math.random() * 0.1).toFixed(4)}`
    }
    this.setData(mockData)
    wx.showToast({
      title: '模拟数据已加载',
      icon: 'success',
      duration: 1500
    })
  },

  addDataToCloud() {
    const { temp, humidity, light, infrared, abnormal, gps } = this.data
    
    // 检查是否有有效数据
    if (temp === '--' || humidity === '--') {
      wx.showToast({
        title: '请先加载数据',
        icon: 'error'
      })
      return
    }

    wx.showLoading({ title: '保存中...' })
    
    wx.cloud.callFunction({
      name: 'addSensorData',
      data: {
        temp: parseFloat(temp),
        humidity: parseFloat(humidity),
        light: parseInt(light),
        infrared: parseInt(infrared),
        abnormal: abnormal,
        gps: gps
      },
      success: res => {
        console.log('数据保存成功', res)
        if (res.result && res.result.code === 0) {
          wx.showToast({
            title: '数据已保存到数据库',
            icon: 'success',
            duration: 2000
          })
        } else {
          wx.showToast({
            title: res.result?.message || '保存失败',
            icon: 'error'
          })
        }
      },
      fail: err => {
        console.error('保存失败', err)
        wx.showToast({
          title: '保存失败：' + (err.errMsg || ''),
          icon: 'error'
        })
      },
      complete: () => {
        wx.hideLoading()
      }
    })
  },

  checkDatabase() {
    wx.showLoading({ title: '诊断中...' })
    
    wx.cloud.callFunction({
      name: 'checkDatabase',
      data: {},
      success: res => {
        console.log('诊断结果', res)
        const result = res.result
        
        if (result.status === 'ok') {
          if (result.dataCount === 0) {
            wx.showModal({
              title: '数据库诊断 - 无数据',
              content: result.message + '\n\n解决方法：\n1. 点击"模拟数据"生成数据\n2. 点击"保存数据"添加到数据库\n3. 再试试"手动刷新"',
              showCancel: false
            })
          } else {
            wx.showModal({
              title: '数据库正常',
              content: `找到 ${result.dataCount} 条记录\n最新数据: ${JSON.stringify(result.latestData, null, 2)}`,
              showCancel: false
            })
          }
        } else {
          wx.showModal({
            title: '数据库错误',
            content: result.message + '\n\n' + result.solution,
            showCancel: false
          })
        }
      },
      fail: err => {
        console.error('诊断失败', err)
        wx.showModal({
          title: '诊断失败',
          content: '错误: ' + (err.errMsg || '') + '\n\n请确保已部署 checkDatabase 云函数',
          showCancel: false
        })
      },
      complete: () => {
        wx.hideLoading()
      }
    })
  }
})
