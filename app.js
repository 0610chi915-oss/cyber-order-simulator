const catalog = {
  food: {
    title: "今晚吃点假的",
    subtitle: "美团感外卖链路，香味负责想象，热量负责消失。",
    searchPlaceholder: "搜索炸鸡、奶茶、烧烤",
    categories: ["全部", "夜宵", "奶茶", "主食", "甜点"],
    checkout: "虚拟支付",
    noteLabel: "备注",
    notePlaceholder: "少葱、多辣、让骑手骑慢点，我在戒冲动。",
    unit: "分钟",
    maxEta: 50,
    etaPrefix: "约",
    vehicle: "🛵",
    startPin: "🍳",
    endPin: "🏠",
    stages: [
      ["已下单", "商家收到你的赛博胃口，锅已经在精神层面热了。"],
      ["商家接单", "老板点头：这单很香，但不会真的出餐。"],
      ["骑手取餐", "骑手拿起空气保温箱，仪式感很足。"],
      ["配送中", "虚拟骑手正在穿过深夜街区。"],
      ["已送达", "门口没有外卖，但钱包留下来了。"],
    ],
    items: [
      {
        id: "fried-chicken",
        name: "深夜炸鸡双拼",
        merchant: "月亮炸物研究所",
        tag: "夜宵",
        price: 39,
        calories: 860,
        icon: "🍗",
        colors: ["#ffb347", "#ff6a00"],
      },
      {
        id: "bbq",
        name: "灵魂烧烤套餐",
        merchant: "楼下烟火气",
        tag: "夜宵",
        price: 52,
        calories: 1120,
        icon: "🍢",
        colors: ["#ef6351", "#f7b267"],
      },
      {
        id: "milk-tea",
        name: "三倍快乐奶茶",
        merchant: "咕嘟咕嘟糖水铺",
        tag: "奶茶",
        price: 21,
        calories: 520,
        icon: "🧋",
        colors: ["#d9a066", "#ffe8c2"],
      },
      {
        id: "noodles",
        name: "加蛋牛肉面",
        merchant: "凌晨面馆",
        tag: "主食",
        price: 34,
        calories: 740,
        icon: "🍜",
        colors: ["#f6d365", "#fda085"],
      },
      {
        id: "burger",
        name: "芝士瀑布汉堡",
        merchant: "碳水补给站",
        tag: "主食",
        price: 46,
        calories: 980,
        icon: "🍔",
        colors: ["#ffcc33", "#d64545"],
      },
      {
        id: "cake",
        name: "被窝小蛋糕",
        merchant: "甜梦烘焙",
        tag: "甜点",
        price: 28,
        calories: 430,
        icon: "🍰",
        colors: ["#fbc2eb", "#a6c1ee"],
      },
    ],
  },
  shop: {
    title: "买点不存在的",
    subtitle: "淘宝感网购链路，优惠券可用，快递永远在路上。",
    searchPlaceholder: "搜索耳机、拖鞋、收纳盒",
    categories: ["全部", "数码", "居家", "穿搭", "小玩意"],
    checkout: "模拟付款",
    noteLabel: "优惠券",
    unit: "天",
    maxEta: 5,
    etaPrefix: "约",
    vehicle: "📦",
    startPin: "🏭",
    endPin: "🏠",
    stages: [
      ["已下单", "系统确认你拥有一次不花钱的购买快乐。"],
      ["商家接单", "客服已发送一个非常礼貌的虚拟微笑。"],
      ["仓库打包", "纸箱正在练习成为纸箱。"],
      ["物流中", "快递穿过想象中的中转站。"],
      ["已签收", "你收到了：没有包裹，以及一笔留下的钱。"],
    ],
    items: [
      {
        id: "headphones",
        name: "降噪耳机 Pro Max",
        merchant: "耳朵度假旗舰店",
        tag: "数码",
        price: 59,
        icon: "🎧",
        colors: ["#79c7ff", "#0a8f9d"],
      },
      {
        id: "slippers",
        name: "云朵踩屎感拖鞋",
        merchant: "宅家装备局",
        tag: "居家",
        price: 26,
        icon: "🩴",
        colors: ["#81ecec", "#55efc4"],
      },
      {
        id: "storage",
        name: "桌面收纳宇宙",
        merchant: "整洁幻觉工厂",
        tag: "居家",
        price: 33,
        icon: "🧺",
        colors: ["#c9d6ff", "#e2e2e2"],
      },
      {
        id: "hoodie",
        name: "显瘦连帽卫衣",
        merchant: "明天开始穿搭",
        tag: "穿搭",
        price: 58,
        icon: "🧥",
        colors: ["#b8c6db", "#f5f7fa"],
      },
      {
        id: "lamp",
        name: "氛围感小夜灯",
        merchant: "睡前五分钟",
        tag: "小玩意",
        price: 44,
        icon: "💡",
        colors: ["#ffd86f", "#fc6262"],
      },
      {
        id: "keyboard",
        name: "奶油机械键盘",
        merchant: "咔哒咔哒数码",
        tag: "数码",
        price: 60,
        icon: "⌨️",
        colors: ["#fdfbfb", "#ebedee"],
      },
    ],
  },
};

const coupons = [
  { id: "none", label: "不使用优惠券", discount: 0 },
  { id: "late", label: "深夜清醒券 -8元", discount: 8 },
  { id: "wallet", label: "钱包保命券 -12元", discount: 12 },
];

const state = {
  scene: "food",
  screen: "home",
  search: "",
  category: "全部",
  cart: [],
  remark: "",
  coupon: "none",
  notifications: [],
  currentOrder: null,
  modal: "splash",
  modalPayload: null,
  timer: null,
  totals: {
    saved: 0,
    calories: 0,
    orders: 0,
  },
};

const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");

function money(value) {
  return value.toFixed(0);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function currentCatalog() {
  return catalog[state.scene];
}

function cartTotal() {
  const subtotal = state.cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);
  const discount = state.scene === "shop" ? coupons.find((coupon) => coupon.id === state.coupon).discount : 0;
  return {
    subtotal,
    discount: Math.min(discount, subtotal),
    total: Math.max(0, subtotal - discount),
    calories:
      state.scene === "food" ? state.cart.reduce((sum, line) => sum + line.item.calories * line.qty, 0) : 0,
  };
}

function pushNotice(title, text) {
  state.notifications = [
    {
      title,
      text,
      time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    },
    ...state.notifications,
  ].slice(0, 8);
}

function setScene(scene, screen = "catalog") {
  clearTimer();
  state.scene = scene;
  state.screen = screen;
  state.search = "";
  state.category = "全部";
  state.cart = [];
  state.remark = "";
  state.coupon = "none";
  state.currentOrder = null;
  render();
}

function goHome() {
  clearTimer();
  state.screen = "home";
  state.currentOrder = null;
  render();
}

function addItem(id) {
  const item = currentCatalog().items.find((entry) => entry.id === id);
  const existing = state.cart.find((line) => line.item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ item, qty: 1 });
  }
  render();
}

function removeItem(id) {
  state.cart = state.cart
    .map((line) => (line.item.id === id ? { ...line, qty: line.qty - 1 } : line))
    .filter((line) => line.qty > 0);
  render();
}

function placeOrder() {
  if (!state.cart.length) return;
  const spec = currentCatalog();
  const totals = cartTotal();
  const eta = randomInt(state.scene === "food" ? 18 : 2, spec.maxEta);
  state.currentOrder = {
    id: `CYB${Date.now().toString().slice(-6)}`,
    scene: state.scene,
    items: state.cart.map((line) => ({ ...line })),
    remark: state.remark,
    coupon: state.coupon,
    subtotal: totals.subtotal,
    discount: totals.discount,
    total: totals.total,
    calories: totals.calories,
    eta,
    stage: 0,
    completed: false,
  };
  state.screen = "status";
  state.notifications = [];
  pushNotice(spec.stages[0][0], spec.stages[0][1]);
  startSimulation();
  render();
}

function startSimulation() {
  clearTimer();
  state.timer = window.setInterval(() => {
    const order = state.currentOrder;
    if (!order) return;
    const spec = currentCatalog();
    if (order.stage < spec.stages.length - 1) {
      order.stage += 1;
      pushNotice(spec.stages[order.stage][0], spec.stages[order.stage][1]);
      render();
      return;
    }
    clearTimer();
    order.completed = true;
    showSavings("completed");
  }, 1450);
}

function clearTimer() {
  if (state.timer) {
    window.clearInterval(state.timer);
    state.timer = null;
  }
}

function showSavings(type) {
  const order = state.currentOrder;
  const saved = randomInt(15, 60);
  const calories = state.scene === "food" ? randomInt(300, 1200) : 0;
  state.totals.saved += saved;
  if (state.scene === "food") {
    state.totals.calories += calories;
  }
  state.totals.orders += 1;
  state.modal = type;
  state.modalPayload = { saved, calories, orderTotal: order?.total ?? 0 };
  render();
}

function abandonOrder() {
  clearTimer();
  pushNotice("算了，不要了", state.scene === "food" ? "骑手正在体面返航。" : "快递盒决定继续当一张纸。");
  showSavings("abandoned");
}

function resetForNext(scene = state.scene, screen = "catalog") {
  clearTimer();
  state.modal = null;
  state.modalPayload = null;
  state.scene = scene;
  state.screen = screen;
  state.search = "";
  state.category = "全部";
  state.cart = [];
  state.remark = "";
  state.coupon = "none";
  state.currentOrder = null;
  render();
}

function filteredItems() {
  const keyword = state.search.trim().toLowerCase();
  return currentCatalog().items.filter((item) => {
    const categoryOk = state.category === "全部" || item.tag === state.category;
    const keywordOk =
      !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.merchant.toLowerCase().includes(keyword) ||
      item.tag.toLowerCase().includes(keyword);
    return categoryOk && keywordOk;
  });
}

function renderTopbar() {
  const spec = currentCatalog();
  return `
    <header class="topbar">
      <button class="brand ghost" type="button" data-action="home" aria-label="回到首页">
        <span class="brand-mark">🥞</span>
        <span>
          <span class="brand-name">赛博大饼</span>
          <span class="brand-sub">画饼充饥公司</span>
        </span>
      </button>
      <label class="searchbar">
        <span>⌕</span>
        <input data-action="search" value="${escapeHtml(state.search)}" placeholder="${spec.searchPlaceholder}" />
        <button type="button" data-action="searchButton">搜一下</button>
      </label>
      <div class="top-actions">
        <div class="scene-switch" aria-label="购买场景">
          <button type="button" class="${state.scene === "food" ? "active" : ""}" data-scene="food">外卖</button>
          <button type="button" class="${state.scene === "shop" ? "active" : ""}" data-scene="shop">网购</button>
        </div>
      </div>
    </header>
  `;
}

function renderHome() {
  return `
    ${renderTopbar()}
    <main class="full-layout">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">今晚的冲动，先走个流程</div>
          <h1>赛博大饼</h1>
          <p>一个专门画饼充饥的数字食堂。下单、等待、送达都安排上，只有付款和长胖被温柔拦截。</p>
          <div class="hero-actions">
            <button class="primary" type="button" data-start="food">开始点单</button>
            <button class="ghost" type="button" data-start="shop">逛逛商店</button>
          </div>
        </div>
        <div class="entry-grid">
          <button class="entry-card" type="button" data-start="food">
            <span>
              <strong>外卖档口</strong>
              <span>烧烤、炸鸡、奶茶都能点，备注也能认真写。</span>
            </span>
            <span class="entry-art">🛵</span>
          </button>
          <button class="entry-card" type="button" data-start="shop">
            <span>
              <strong>深夜商店</strong>
              <span>加入购物车、用券、等物流，快乐到签收为止。</span>
            </span>
            <span class="entry-art">📦</span>
          </button>
        </div>
      </section>
    </main>
  `;
}

function renderCatalog() {
  const spec = currentCatalog();
  const items = filteredItems();
  return `
    ${renderTopbar()}
    <main class="layout">
      <section>
        <div class="catalog-head">
          <div class="catalog-title">
            <h2>${spec.title}</h2>
            <p>${spec.subtitle}</p>
          </div>
          <button class="ghost" type="button" data-action="home">换个入口</button>
        </div>
        <div class="category-row">
          ${spec.categories
            .map(
              (category) => `
                <button class="pill-button ${state.category === category ? "active" : ""}" type="button" data-category="${category}">
                  ${category}
                </button>
              `,
            )
            .join("")}
        </div>
        <div class="grid">
          ${items.map(renderItem).join("") || `<div class="panel empty">没搜到，可能你的欲望已经先下班了。</div>`}
        </div>
      </section>
      ${renderCart()}
    </main>
  `;
}

function renderItem(item) {
  return `
    <article class="item-card">
      <div class="item-visual">
        <img src="./assets/products/${item.id}.jpg" alt="${item.name} ${item.icon}" loading="lazy" />
      </div>
      <div class="item-body">
        <div>
          <h3>${item.name}</h3>
          <div class="item-meta">
            <span>${item.merchant}</span>
            <span>${item.tag}</span>
          </div>
        </div>
        <div class="price-row">
          <span class="price">¥${money(item.price)}</span>
          <button class="tiny-button" type="button" data-add="${item.id}" aria-label="加入 ${item.name}">+</button>
        </div>
      </div>
    </article>
  `;
}

function renderCart() {
  const spec = currentCatalog();
  const totals = cartTotal();
  const coupon = coupons.find((entry) => entry.id === state.coupon);
  return `
    <aside class="cart">
      <div class="cart-head">
        <strong>${state.scene === "food" ? "外卖袋" : "购物车"}</strong>
        <span class="muted">${state.cart.reduce((sum, line) => sum + line.qty, 0)} 件</span>
      </div>
      <div class="cart-body">
        ${
          state.cart.length
            ? state.cart
                .map(
                  (line) => `
                    <div class="cart-line">
                      <div>
                        <strong>${line.item.name}</strong>
                        <div class="qty">¥${money(line.item.price)} × ${line.qty}</div>
                      </div>
                      <button class="remove" type="button" data-remove="${line.item.id}">少点</button>
                    </div>
                  `,
                )
                .join("")
            : `<div class="empty">先挑点让大脑开心的东西。</div>`
        }
        ${
          state.scene === "food"
            ? `
              <div class="field">
                <label for="remark">${spec.noteLabel}</label>
                <textarea id="remark" data-action="remark" placeholder="${spec.notePlaceholder}">${escapeHtml(state.remark)}</textarea>
              </div>
            `
            : `
              <div class="field">
                <label for="coupon">${spec.noteLabel}</label>
                <select id="coupon" data-action="coupon">
                  ${coupons
                    .map(
                      (entry) =>
                        `<option value="${entry.id}" ${entry.id === coupon.id ? "selected" : ""}>${entry.label}</option>`,
                    )
                    .join("")}
                </select>
              </div>
            `
        }
        <div class="summary">
          <div><span>商品合计</span><strong>¥${money(totals.subtotal)}</strong></div>
          <div><span>快乐折扣</span><strong>-¥${money(totals.discount)}</strong></div>
          <div><span>模拟支付</span><strong>¥${money(totals.total)}</strong></div>
        </div>
        <button class="primary" type="button" data-action="placeOrder" ${state.cart.length ? "" : "disabled"}>${spec.checkout}</button>
      </div>
    </aside>
  `;
}

function renderStatus() {
  const order = state.currentOrder;
  const spec = currentCatalog();
  const progress = Math.min(1, order.stage / (spec.stages.length - 1));
  const dotX = 9 + progress * 70;
  const dotY = 21 + Math.sin(progress * Math.PI) * 28 + progress * 46;
  return `
    ${renderTopbar()}
    <main class="full-layout status-layout">
      <section class="status-board">
        <div class="map-scene">
          <div class="route"></div>
          <div class="pin start">${spec.startPin}</div>
          <div class="pin end">${spec.endPin}</div>
          <div class="moving-dot" style="--dot-x:${dotX}%;--dot-y:${dotY}%">${spec.vehicle}</div>
        </div>
        <div class="status-content">
          <div class="status-top">
            <div>
              <p class="eyebrow">订单 ${order.id}</p>
              <h2>${spec.stages[order.stage][0]}</h2>
              <p class="muted">${spec.stages[order.stage][1]}</p>
            </div>
            <div class="eta">
              <span>${spec.etaPrefix}</span>
              <strong>${order.eta}</strong>
              <span>${spec.unit}${state.scene === "food" ? "送达" : "送达"}</span>
            </div>
          </div>
          <div class="timeline">
            ${spec.stages
              .map(
                (stage, index) => `
                  <div class="step ${index < order.stage ? "done" : ""} ${index === order.stage ? "active" : ""}">
                    <span class="step-dot">${index < order.stage ? "✓" : index + 1}</span>
                    <span>
                      <strong>${stage[0]}</strong>
                      <span class="muted">${stage[1]}</span>
                    </span>
                  </div>
                `,
              )
              .join("")}
          </div>
          ${
            order.stage < spec.stages.length - 1
              ? `<button class="soft-link" type="button" data-action="abandon">算了，不要了</button>`
              : ""
          }
        </div>
      </section>
      ${renderNotifications()}
    </main>
  `;
}

function renderNotifications() {
  return `
    <aside class="notification-dock">
      <div class="dock-head">
        <strong>通知</strong>
        <span class="muted">模拟旅程可见</span>
      </div>
      <div class="notification-list">
        ${
          state.notifications
            .map(
              (notice) => `
                <div class="notice">
                  <time>${notice.time}</time>
                  <strong>${notice.title}</strong>
                  <div class="muted">${notice.text}</div>
                </div>
              `,
            )
            .join("") || `<div class="empty">下单后，这里会开始热闹。</div>`
        }
      </div>
    </aside>
  `;
}

function renderModal() {
  if (!state.modal) {
    modalRoot.innerHTML = "";
    return;
  }

  if (state.modal === "splash") {
    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <section class="modal" role="dialog" aria-modal="true" aria-labelledby="splash-title">
          <div class="modal-visual">🥞</div>
          <div class="modal-body">
            <h2 id="splash-title">欢迎来到赛博大饼</h2>
            <p>一个专门画饼充饥的数字食堂。在这里，你尽管下单，尽情享受等外卖的期待感，但永远收不到货，也永远不会长胖。</p>
            <div class="modal-actions">
              <button class="primary" type="button" data-start="food">开始点单</button>
              <button class="ghost" type="button" data-start="shop">逛逛商店</button>
            </div>
          </div>
        </section>
      </div>
    `;
    return;
  }

  const payload = state.modalPayload;
  const isDone = state.modal === "completed";
  const isFood = state.scene === "food";
  const resultCopy = getSavingsCopy(isDone, payload, isFood);
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="savings-title">
        <div class="modal-visual">${isDone ? "🏦" : "😂"}</div>
        <div class="modal-body">
          <h2 id="savings-title">${isDone ? "虚拟订单已送达！" : cancelTitle()}</h2>
          <p>${resultCopy}</p>
          <div class="toast-stat ${isFood ? "" : "single"}">
            <div class="stat"><span>累计省下</span><b>¥${state.totals.saved}</b></div>
            ${isFood ? `<div class="stat"><span>累计少摄入</span><b>${state.totals.calories}</b></div>` : ""}
          </div>
          <div class="modal-actions">
            <button class="primary" type="button" data-next="${state.scene}">${isDone ? "再下一单" : "再逛逛"}</button>
            <button class="ghost" type="button" data-start="${state.scene === "food" ? "shop" : "food"}">
              ${state.scene === "food" ? "去商店看看" : "去点外卖"}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function cancelTitle() {
  return state.scene === "food" ? "骑手白跑一趟" : "快递半路醒悟";
}

function cancelCopy() {
  return state.scene === "food"
    ? "骑手白跑一趟，正在骂骂咧咧地返回商家。"
    : "快递单刚打印出来，仓库同事决定把胶带省下来。";
}

function getSavingsCopy(isDone, payload, isFood) {
  if (isDone && isFood) {
    return `这一单，你为自己省下了 <strong>${payload.saved} 元</strong>，少摄入了约 <strong>${payload.calories} 大卡</strong>。`;
  }
  if (isDone) {
    return `这一单，你为自己省下了 <strong>${payload.saved} 元</strong>。没有包裹抵达，但钱包轻轻松了口气。`;
  }
  if (isFood) {
    return `${cancelCopy()}<br />不过没关系，这一单你又为自己省下了 <strong>${payload.saved} 元</strong>！少摄入了约 <strong>${payload.calories} 大卡</strong>。`;
  }
  return `${cancelCopy()}<br />不过没关系，这一单你又为自己省下了 <strong>${payload.saved} 元</strong>！`;
}

function render() {
  if (state.screen === "home") {
    app.innerHTML = renderHome();
  } else if (state.screen === "status" && state.currentOrder) {
    app.innerHTML = renderStatus();
  } else {
    app.innerHTML = renderCatalog();
  }
  renderModal();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  const start = target.dataset.start;
  if (start) {
    state.modal = null;
    resetForNext(start, "catalog");
    return;
  }

  const next = target.dataset.next;
  if (next) {
    resetForNext(next, "catalog");
    return;
  }

  const scene = target.dataset.scene;
  if (scene) {
    setScene(scene);
    return;
  }

  const category = target.dataset.category;
  if (category) {
    state.category = category;
    render();
    return;
  }

  const add = target.dataset.add;
  if (add) {
    addItem(add);
    return;
  }

  const remove = target.dataset.remove;
  if (remove) {
    removeItem(remove);
    return;
  }

  const action = target.dataset.action;
  if (action === "home") goHome();
  if (action === "searchButton") render();
  if (action === "placeOrder") placeOrder();
  if (action === "abandon") abandonOrder();
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.dataset.action === "search") {
    state.search = target.value;
  }
  if (target.dataset.action === "remark") {
    state.remark = target.value;
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.dataset.action === "coupon") {
    state.coupon = target.value;
    render();
  }
});

render();
