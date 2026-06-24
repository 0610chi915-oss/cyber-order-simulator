# 赛博大饼

一个用于缓解深夜冲动消费的模拟下单前端原型。用户可以模拟点外卖或网购，体验从浏览、下单、接单、配送/物流到收货的完整链路，但不会真实消费。

## 当前版本

- 纯静态多文件项目：`HTML + CSS + JS`
- 可直接打开 `index.html` 预览
- 外卖场景：商品浏览、备注、模拟支付、骑手配送、完成/反悔弹窗
- 网购场景：商品浏览、优惠券、模拟付款、物流进度、完成/反悔弹窗
- 真实感商品图：位于 `assets/products/`
- 弹窗逻辑：
  - 外卖：展示节省金额 + 少摄入卡路里
  - 网购：只展示节省金额

## 本地预览

方式一：直接双击打开：

```text
index.html
```

方式二：启动本地静态服务：

```bash
python3 -m http.server 5179
```

然后访问：

```text
http://127.0.0.1:5179/index.html
```

## 文件结构

```text
.
├── index.html
├── styles.css
├── app.js
├── assets/
│   └── products/
│       ├── fried-chicken.jpg
│       ├── bbq.jpg
│       ├── milk-tea.jpg
│       ├── noodles.jpg
│       ├── burger.jpg
│       ├── cake.jpg
│       ├── headphones.jpg
│       ├── slippers.jpg
│       ├── storage.jpg
│       ├── hoodie.jpg
│       ├── lamp.jpg
│       └── keyboard.jpg
├── HANDOFF.md
└── 赛博下单模拟器 prd.md
```

## 后续建议

- 改成 Vite/React 或保留静态结构都可以
- 部署优先选 GitHub Pages、Vercel 或 Netlify
- 如果继续扩大商品池，建议把商品数据从 `app.js` 抽到独立 JSON
- 如果做真实移动端体验，建议增加底部 Tab、订单历史、累计省钱页
