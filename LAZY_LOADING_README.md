# 微信小程序代码按需注入优化

## 概述

本项目实现了微信小程序的「按需注入」和「用时注入」特性，用于优化小程序启动时间和运行时内存占用。

## 功能特性

### 按需注入 (Lazy Code Loading)
- **配置位置**: `app.json`
- **配置内容**: `"lazyCodeLoading": "requiredComponents"`
- **效果**: 只注入当前访问页面所需的自定义组件和页面代码，未访问的页面和未声明的组件不会被加载

### 用时注入 (Component Placeholder)
- **配置位置**: 组件的 `component.json`
- **配置内容**: `"componentPlaceholder": { "sensor-card": "view" }`
- **效果**: 组件在真正渲染时才进行注入，减少启动时的代码量

## 文件结构

```
wechat_app/
├── app.json                    # 启用按需注入
├── components/
│   └── sensor-card/           # 自定义组件（用时注入）
│       ├── sensor-card.json   # 组件配置 + 占位组件
│       ├── sensor-card.wxml   # 组件模板
│       ├── sensor-card.wxss   # 组件样式
│       └── sensor-card.js     # 组件逻辑
└── pages/
    └── index/
        ├── index.json         # 页面组件声明
        ├── index.wxml         # 使用 sensor-card 组件
        ├── index.wxss         # 页面样式
        └── index.js           # 页面逻辑
```

## 技术要求

- **基础库版本**: 2.11.1 及以上（按需注入）
- **基础库版本**: 2.11.2 及以上（用时注入）
- **开发者工具**: 1.05.2111300 及以上
- **调试基础库**: 2.20.1 及以上

## 配置说明

### 1. 全局配置 (app.json)
```json
{
  "lazyCodeLoading": "requiredComponents"
}
```

### 2. 组件配置 (sensor-card.json)
```json
{
  "component": true,
  "componentPlaceholder": {
    "sensor-card": "view"
  }
}
```

### 3. 页面配置 (index.json)
```json
{
  "usingComponents": {
    "sensor-card": "../../components/sensor-card/sensor-card"
  }
}
```

## 优化效果

- **启动时间**: 减少未使用代码的注入时间
- **内存占用**: 降低运行时内存使用
- **加载性能**: 按需加载，提高首屏渲染速度

## 注意事项

1. 启用按需注入后，未访问的页面和未声明的组件不会被加载
2. 建议及时移除 JSON 中未使用的自定义组件声明
3. 插件包和扩展库暂不支持按需注入
4. 全局声明的使用率低的组件会影响优化效果

## 测试验证

1. 打开微信开发者工具
2. 编译小程序
3. 观察控制台输出，确认组件按需加载
4. 使用开发者工具的性能面板验证优化效果

## 毕业设计应用

本优化功能适用于智能导盲杖小程序的性能优化，特别是在设备资源有限的情况下，通过减少启动时间和内存占用，提升用户体验。