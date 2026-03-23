// 云函数入口文件
const cloud = require('wx-server-sdk')

// 初始化 cloud
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 添加传感器数据到数据库
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  try {
    // 从事件中获取传感器数据
    const { temp, humidity, light, infrared, abnormal, gps } = event

    // 数据验证
    if (temp === undefined || humidity === undefined || light === undefined || 
        infrared === undefined || abnormal === undefined || gps === undefined) {
      return {
        code: -1,
        message: '参数不完整，缺少必要字段'
      }
    }

    // 向数据库插入数据
    const result = await db.collection('sensor_data').add({
      data: {
        temp: temp,
        humidity: humidity,
        light: light,
        infrared: infrared,
        abnormal: abnormal,
        gps: gps,
        createTime: db.serverDate(), // 服务器时间
        openid: wxContext.OPENID
      }
    })

    return {
      code: 0,
      message: '数据添加成功',
      id: result._id
    }
  } catch (err) {
    console.error('数据库插入错误：', err)
    return {
      code: -1,
      message: '数据添加失败：' + err.message
    }
  }
}
