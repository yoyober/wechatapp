// 云函数入口文件
const cloud = require('wx-server-sdk')

// 初始化 cloud
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  console.log('getSensorData 云函数被调用', event)
  
  const wxContext = cloud.getWXContext()
  console.log('wxContext:', wxContext)

  try {
    // 从数据库中查询最新的传感器数据
    console.log('开始查询数据库...')
    const res = await db.collection('sensor_data')
      .orderBy('createTime', 'desc')
      .limit(1)
      .get()

    console.log('数据库查询结果:', res)
    
    let sensorData = null
    
    if (res.data && res.data.length > 0) {
      // 数据库中有数据，使用真实数据
      const doc = res.data[0]
      sensorData = {
        temp: doc.temp,
        humidity: doc.humidity,
        light: doc.light,
        infrared: doc.infrared,
        abnormal: doc.abnormal,
        gps: doc.gps,
        updateTime: doc.createTime
      }
      console.log('返回真实数据:', sensorData)
      
      return {
        code: 0,
        message: '获取成功',
        sensorData: sensorData,
        openid: wxContext.OPENID
      }
    } else {
      // 数据库为空，返回提示
      console.log('数据库无数据')
      return {
        code: -1,
        message: '数据库中无数据，请先添加传感器数据记录',
        sensorData: null,
        openid: wxContext.OPENID
      }
    }
  } catch (err) {
    console.error('数据库查询错误：', err)
    return {
      code: -1,
      message: '数据库查询失败：' + err.message,
      sensorData: null,
      openid: wxContext.OPENID
    }
  }
}