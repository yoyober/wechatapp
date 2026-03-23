# 云数据库配置说明

## 1. 创建数据库集合

### 步骤：
1. 打开微信开发者工具 → 云开发
2. 进入 **数据库** 标签
3. 点击 **创建集合**
4. 填入集合名称：`sensor_data`
5. 点击确定

## 2. 手动添加测试数据

### 在云开发控制台添加：
1. 选择 `sensor_data` 集合
2. 点击 **添加记录**
3. 添加如下字段（JSON格式）：

```json
{
  "temp": 26.5,
  "humidity": 55.2,
  "light": 350,
  "infrared": 120,
  "abnormal": false,
  "gps": "39.9042,116.4074",
  "createTime": 1711270471000,
  "openid": "test_user_001"
}
```

### 字段说明：
| 字段 | 类型 | 说明 | 例值 |
|------|------|------|------|
| temp | Number | 温度(℃) | 26.5 |
| humidity | Number | 湿度(%) | 55.2 |
| light | Number | 光照(lx) | 350 |
| infrared | Number | 红外测距(cm) | 120 |
| abnormal | Boolean | 是否异常 | false |
| gps | String | GPS坐标 | "39.9042,116.4074" |
| createTime | Timestamp | 创建时间 | 自动生成 |
| openid | String | 用户ID | 自动生成 |

## 3. 通过小程序添加数据

### 方式1：本地模拟后保存
1. 小程序运行
2. 点击 **模拟数据** 按钮 → 生成随机数据
3. 点击 **保存数据** 按钮 → 保存到云数据库

### 方式2：通过云函数添加
直接调用 `addSensorData` 云函数：
```javascript
wx.cloud.callFunction({
  name: 'addSensorData',
  data: {
    temp: 26.5,
    humidity: 55.2,
    light: 350,
    infrared: 120,
    abnormal: false,
    gps: '39.9042,116.4074'
  }
})
```

## 4. 查看数据

### 在小程序中查看：
1. 点击 **手动刷新** → 从数据库获取最新数据
2. 详细信息在控制台 Console 中

### 在云开发控制台查看：
1. 云开发 → 数据库 → sensor_data
2. 查看所有记录

## 注意事项

✅ 必须先创建 `sensor_data` 集合
✅ 字段类型要对应（Number, Boolean, String, Timestamp）
✅ 推荐使用现在的时间戳作为 createTime
✅ GPS 格式为字符串 "纬度,经度"
✅ 温度、湿度建议合理范围内（温度 0-50 ℃，湿度 0-100 %）
