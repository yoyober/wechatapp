
App({
  onLaunch() {
    console.log('智能导盲杖小程序启动')
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        // 此处填入你的环境ID
        env: 'cloud1-9gagemzndcb788c6',
        traceUser: true,
      });
    }
  }
})
