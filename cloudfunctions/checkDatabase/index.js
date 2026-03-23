// 诊断云函数 - 检查数据库状态
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

exports.main = async (event, context) => {
  try {
    // 查询 sensor_data 集合中的所有数据
    const res = await db.collection('sensor_data').get()
    
    const totalCount = res.data.length
    
    // 返回诊断信息
    return {
      status: 'ok',
      dataCount: totalCount,
      message: totalCount === 0 ? '数据库集合存在但为空，请先添加数据' : `数据库中有 ${totalCount} 条记录`,
      allData: res.data, // 返回所有数据用于调试
      latestData: totalCount > 0 ? res.data[0] : null
    }
  } catch (err) {
    return {
      status: 'error',
      message: '数据库集合不存在或无访问权限',
      errMsg: err.message,
      solution: '请在云开发控制台创建 sensor_data 集合'
    }
  }
}
