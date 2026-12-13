          const APP_CHANGELOG = [
      {
        version: "v3.0.1",
        date: "2026.12.13",
        changes: [
          "前日比をタップした際に変動内訳の円グラフと増減リストを表示する機能を追加",
          "今月の家計簿の月選択ボタンを正円デザインに変更し、履歴ボタンの配置を調整",
          "履歴モーダルから編集を開いてキャンセルした際に履歴一覧へ戻るよう改善",
          "予算管理タブのヘッダーデザインを他のタブと統一",
          "下部タブバーと右下の追加（＋）ボタンの配色・レイアウトを刷新"
        ]
      },
      {
        version: "v3.0.0",
        date: "2026.12.13",
        changes: [
          "取引履歴をホーム画面「今月の家計簿」右上の履歴ボタンへ統合",
          "タブバーに「予算管理」タブを追加し、目標管理機能と年間支出予定を移植",
          "年間支出予定のレイアウトをドーナツグラフ（左）＋ 3本プログレスバー（右）の横並び構成に刷新",
          "アプリ起動時のパスワード（PIN）＆ Face ID / Touch ID（パスキー）ロック機能を追加",
          "設定画面にセキュリティ・ロック設定（自動再ロック時間・生体認証登録）を追加"
        ]
      },
      {
        version: "v2.1.0",
        date: "2026.12.12",
        changes: [
          "タブバーにiOS Liquid Glass風の指追従スライド・レンズアニメーションを実装",
          "クレジットカードの分割払い設定（回数指定・月別引き落とし自動按分）を追加",
          "ヘッダーのアカウント切り替えピルを完全な丸型（ピル形状）に調整",
          "Geminiチャットの複数行入力（改行）・思考中の送信停止ボタン・送信済みメッセージの編集機能を追加"
        ]
      },
      {
        version: "v2.0.0",
        date: "2026.12.11",
        changes: [
          "設定画面に「通知・予測設定」タブを追加",
          "予算の8割到達・100%超過時のアプリ内通知＆LINE自動通知を実装",
          "過去データからのカテゴリー別月平均＆年間支出予測を実装",
          "毎月末のAI自動まとめ＆100点満点採点レポート機能を追加",
          "クレジットカード・負債の引き落とし日における銀行口座残高の自動減算に対応"
        ]
      },
      {
        version: "v1.5.0",
        date: "2026.12.09",
        changes: [
          "日別の資産スナップショット履歴（assetHistory）と資産変動ログを追加",
          "口座間移動（チャージ・引き出し・送金）で前日比がズレないよう計算ロジックを改善"
        ]
      },
      {
        version: "v1.0.0",
        date: "2026.12.01",
        changes: [
          "家計簿Webアプリ初期リリース（スプレッドシート連携・予算管理・Gemini AI相談・レシート読み取り）"
        ]
      }
    ];

    const LEGACY_CONFIG_KEY = "kakeibo_gas_config_v1";

    const LEGACY_CACHE_KEY = "kakeibo_gas_cache_v1";
    const LEGACY_META_KEY = "kakeibo_app_meta_v2";

    const ACCOUNTS_KEY = "kakeibo_accounts_v1";
    const ACTIVE_ACCOUNT_ID_KEY = "kakeibo_active_account_id_v1";

    const BANK_DEDUCT_CATEGORIES = new Set(["PayPayチャージ", "現金引き出し", "送金"]);

    const PALETTE = [
      "#ef4444", "#f97316", "#f59e0b", "#10b981", "#06b6d4", "#3b82f6",
      "#6366f1", "#8b5cf6", "#ec4899", "#14b8a6", "#84cc16", "#64748b"
    ];

    const DEFAULT_META = {
      expenseCategories: [
        { id: "cat_food", name: "食費", color: "#ef4444" },
        { id: "cat_daily", name: "日用品", color: "#f97316" },
        { id: "cat_trans", name: "交通費", color: "#3b82f6" },
        { id: "cat_eatout", name: "交際・外食費", color: "#ec4899" },
        { id: "cat_hobby", name: "趣味・娯楽", color: "#8b5cf6" },
        { id: "cat_cloth", name: "衣服・美容", color: "#06b6d4" },
        { id: "cat_sub", name: "通信・サブスク", color: "#6366f1" },
        { id: "cat_med", name: "医療・健康", color: "#10b981" },
        { id: "cat_book", name: "書籍・学び", color: "#f59e0b" },
        { id: "cat_paypay_charge", name: "PayPayチャージ", color: "#ef4444" },
        { id: "cat_cash_withdraw", name: "現金引き出し", color: "#14b8a6" },
        { id: "cat_transfer", name: "送金", color: "#06b6d4" },
        { id: "cat_other", name: "その他支出", color: "#64748b" }
      ],
      incomeCategories: [
        { id: "icat_salary", name: "給与・バイト代", color: "#10b981" },
        { id: "icat_bonus", name: "臨時収入", color: "#3b82f6" },
        { id: "icat_allowance", name: "お小遣い・仕送り", color: "#f59e0b" },
        { id: "icat_other", name: "その他収入", color: "#64748b" }
      ],
      bankBalances: [
        { id: "bank_main", name: "メイン銀行口座", color: "#3b82f6", amount: 0 }
      ],
      paymentMethods: [
        { id: "pay_paypay", name: "PayPay", color: "#ef4444" },
        { id: "pay_cash", name: "現金", color: "#10b981" },
        { id: "pay_bank", name: "銀行口座・その他", color: "#6366f1" }
      ],
      creditCards: [],
      prevCardOverrides: {},
      totalBudgetLimit: 0,
      budgets: [
        { id: "b_food", categoryName: "食費", amount: 30000 }
      ],
      otherBudget: 20000,
      assets: [
        { id: "ast_cash", name: "現金", color: "#10b981", amount: 0 }
      ],
         debts: [],
    fixedCosts: [
      { id: "fix_phone", name: "スマホ・通信費", color: "#6366f1", amount: 3000, payment: "", history: [{ effectiveMonth: "2000-01", amount: 3000 }] }
    ],
       dailyBaseHistory: {},
    assetHistory: {},
    assetChangeLogs: [],
    annualPlans: {},
    savingGoals: [],
          assetSettings: {
      deductDebtFromTotal: false,
      includeDebtInBudgetChart: false,
      includeDebtInAnnualPlan: false
    },
    notifyPredictSettings: {
      lineEnabled: false,
      lineChannelToken: "",
      lineUserId: "",
      forecastMonths: "3"
    },
    notifications: [],
    notifiedBudgetFlags: {},
    monthlyReports: []
  };



    // 日付文字列生成
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayStr = `${yyyy}-${mm}-${dd}`;

    const yesterdayDate = new Date(yyyy, today.getMonth(), today.getDate() - 1);
    const yesterdayStr = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;

    function initAccountsState() {
      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      } catch (e) { list = []; }

      if (!Array.isArray(list) || list.length === 0) {
        let legacyCfg = { url: "", token: "" };
        try {
          legacyCfg = JSON.parse(localStorage.getItem(LEGACY_CONFIG_KEY) || '{"url":"","token":""}');
        } catch (e) {}

        const defaultAcc = {
          id: "acc_" + Date.now(),
          name: "個人用",
          url: legacyCfg.url || "",
          token: legacyCfg.token || ""
        };
        list = [defaultAcc];
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
        localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, defaultAcc.id);

        const legacyTx = localStorage.getItem(LEGACY_CACHE_KEY);
        if (legacyTx) localStorage.setItem(getCacheKey(defaultAcc.id), legacyTx);
        const legacyMeta = localStorage.getItem(LEGACY_META_KEY);
        if (legacyMeta) localStorage.setItem(getMetaKey(defaultAcc.id), legacyMeta);
      }

      let activeId = localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
      if (!activeId || !list.some(a => a.id === activeId)) {
        activeId = list[0].id;
        localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, activeId);
      }

      return { accounts: list, activeAccountId: activeId };
    }

    function getCacheKey(accId) { return `kakeibo_cache_${accId}`; }
    function getMetaKey(accId) { return `kakeibo_meta_${accId}`; }
    function getChatKey(accId) { return `kakeibo_gemini_chats_${accId}`; }

    let { accounts, activeAccountId } = initAccountsState();

    function getActiveAccount() {
      return accounts.find(a => a.id === activeAccountId) || accounts[0];
    }

    function saveAccountsStorage() {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, activeAccountId);
    }

    function normalizeMeta(saved) {
      if (!saved || typeof saved !== "object") {
        return JSON.parse(JSON.stringify(DEFAULT_META));
      }

      let expenseCategories = Array.isArray(saved.expenseCategories) && saved.expenseCategories.length > 0
        ? [...saved.expenseCategories]
        : JSON.parse(JSON.stringify(DEFAULT_META.expenseCategories));

      expenseCategories = expenseCategories.filter(c => c.name !== "現金引き出し・送金");
      if (!expenseCategories.some(c => c.name === "PayPayチャージ")) {
        expenseCategories.push({ id: "cat_paypay_charge", name: "PayPayチャージ", color: "#ef4444" });
      }
      if (!expenseCategories.some(c => c.name === "現金引き出し")) {
        expenseCategories.push({ id: "cat_cash_withdraw", name: "現金引き出し", color: "#14b8a6" });
      }
      if (!expenseCategories.some(c => c.name === "送金")) {
        expenseCategories.push({ id: "cat_transfer", name: "送金", color: "#06b6d4" });
      }

      let bankBalances = Array.isArray(saved.bankBalances) ? saved.bankBalances : null;
      if (!bankBalances) {
        if (Array.isArray(saved.incomeSources) && saved.incomeSources.length > 0) {
          bankBalances = saved.incomeSources.map(s => ({
            id: s.id || ("bank_" + Date.now()),
            name: s.name || "メイン銀行口座",
            color: s.color || "#3b82f6",
            amount: Number(s.amount || 0)
          }));
        } else {
          bankBalances = JSON.parse(JSON.stringify(DEFAULT_META.bankBalances));
        }
      }

      const incomeCategories = Array.isArray(saved.incomeCategories) && saved.incomeCategories.length > 0
        ? saved.incomeCategories
        : JSON.parse(JSON.stringify(DEFAULT_META.incomeCategories));

           const creditCards = (Array.isArray(saved.creditCards) ? saved.creditCards : []).map(c => ({
        id: c.id,
        name: c.name,
        color: c.color || "#3b82f6",
        closingDay: c.closingDay !== undefined ? Number(c.closingDay) : 0,
        paymentMonthOffset: c.paymentMonthOffset !== undefined ? Number(c.paymentMonthOffset) : 1,
              paymentDay: c.paymentDay !== undefined ? Number(c.paymentDay) : 27,
        paymentBankId: c.paymentBankId || "",
        lastDeductedMonth: c.lastDeductedMonth || "",
        allowInstallments: Boolean(c.allowInstallments)
      }));

      const fixedCosts = (Array.isArray(saved.fixedCosts) ? saved.fixedCosts : DEFAULT_META.fixedCosts).map(f => ({
        ...f,
        history: Array.isArray(f.history) && f.history.length > 0
          ? f.history
          : [{ effectiveMonth: "2000-01", amount: Number(f.amount || 0) }]
      }));

          const debts = (Array.isArray(saved.debts) ? saved.debts : []).map(d => ({
        ...d,
        repaymentDay: d.repaymentDay !== undefined ? Number(d.repaymentDay) : 27,
        paymentBankId: d.paymentBankId || "",
        lastProcessedMonth: d.lastProcessedMonth || "",
        repaymentHistory: Array.isArray(d.repaymentHistory) ? d.repaymentHistory : []
      }));

      return {
        ...DEFAULT_META,
        ...saved,
        totalBudgetLimit: Number(saved.totalBudgetLimit || 0),
        expenseCategories,
        bankBalances,
        incomeCategories,
        creditCards,
        fixedCosts,
        debts,
                   prevCardOverrides: (saved.prevCardOverrides && typeof saved.prevCardOverrides === "object") ? saved.prevCardOverrides : {},
            dailyBaseHistory: (saved.dailyBaseHistory && typeof saved.dailyBaseHistory === "object") ? saved.dailyBaseHistory : {},
      assetHistory: (saved.assetHistory && typeof saved.assetHistory === "object") ? saved.assetHistory : {},
      assetChangeLogs: Array.isArray(saved.assetChangeLogs) ? saved.assetChangeLogs : [],
        assetChangeLogs: Array.isArray(saved.assetChangeLogs) ? saved.assetChangeLogs : [],
      annualPlans: (saved.annualPlans && typeof saved.annualPlans === "object") ? saved.annualPlans : {},
      savingGoals: Array.isArray(saved.savingGoals) ? saved.savingGoals : [],
              assetSettings: {
        deductDebtFromTotal: Boolean(saved.assetSettings?.deductDebtFromTotal),
        includeDebtInBudgetChart: Boolean(saved.assetSettings?.includeDebtInBudgetChart),
        includeDebtInAnnualPlan: Boolean(saved.assetSettings?.includeDebtInAnnualPlan)
      },
      notifyPredictSettings: {
        lineEnabled: Boolean(saved.notifyPredictSettings?.lineEnabled),
        lineChannelToken: String(saved.notifyPredictSettings?.lineChannelToken || ""),
        lineUserId: String(saved.notifyPredictSettings?.lineUserId || ""),
        forecastMonths: String(saved.notifyPredictSettings?.forecastMonths || "3")
      },
      notifications: Array.isArray(saved.notifications) ? saved.notifications : [],
      notifiedBudgetFlags: (saved.notifiedBudgetFlags && typeof saved.notifiedBudgetFlags === "object") ? saved.notifiedBudgetFlags : {},
      monthlyReports: Array.isArray(saved.monthlyReports) ? saved.monthlyReports : []
    };
  }


  // iOS風トグルスイッチCSS注入＆ヘルパー関数
  (function injectIosToggleStyle() {
    if (document.getElementById("iosToggleStyle")) return;
    const st = document.createElement("style");
    st.id = "iosToggleStyle";
    st.textContent = `
      .ios-switch { position: relative; display: inline-block; width: 50px; height: 30px; flex-shrink: 0; }
      .ios-switch input { opacity: 0; width: 0; height: 0; }
      .ios-slider { position: absolute; cursor: pointer; inset: 0; background-color: #e5e7eb; transition: .25s; border-radius: 999px; }
      .ios-slider:before { position: absolute; content: ""; height: 26px; width: 26px; left: 2px; bottom: 2px; background-color: #ffffff; transition: .25s; border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.22); }
           .ios-switch input:checked + .ios-slider { background-color: #34c759; }
            .ios-switch input:checked + .ios-slider:before { transform: translateX(20px); }
        #headerAccountSwitchBtn {
        width: 36px !important;
        height: 36px !important;
        padding: 0 !important;
        border-radius: 50% !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        flex-shrink: 0;
      }
      #fabInputBtn {
        position: fixed !important;
        right: max(12px, calc((100vw - 560px) / 2)) !important;
        bottom: calc(86px + env(safe-area-inset-bottom)) !important;
        width: 58px !important;
        height: 58px !important;
        border-radius: 50% !important;
        background: rgba(219, 234, 254, 0.72) !important;
        backdrop-filter: blur(20px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        color: #2563eb !important;
        border: 1px solid rgba(191, 219, 254, 0.9) !important;
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.85), 0 8px 20px rgba(37, 99, 235, 0.2) !important;
        z-index: 45 !important;
      }
      #fabInputBtn svg {
        width: 26px !important;
        height: 26px !important;
        stroke: #2563eb !important;
      }
      .bottom-nav-wrap, .bottom-nav, nav.bottom-nav {
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        padding: 0 12px max(10px, env(safe-area-inset-bottom)) !important;
        display: flex !important;
        justify-content: center !important;
        background: none !important;
        background-color: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }
      .bottom-nav-inner {
        width: 100% !important;
        max-width: 560px !important;
        min-height: 62px !important;
        margin: 0 !important;
        border-radius: 999px !important;
        background: rgba(255, 255, 255, 0.65) !important;
        backdrop-filter: blur(22px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(180%) !important;
        border: 1px solid rgba(255, 255, 255, 0.85) !important;
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 8px 24px rgba(15, 23, 42, 0.1) !important;
        padding: 5px 6px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        box-sizing: border-box !important;
      }
      .bottom-nav-inner .nav-item {
        flex: 1 1 0 !important;
        min-width: 0 !important;
        height: 50px !important;
        padding: 4px 2px !important;
      }
      #navGlassPill {
        top: 5px !important;
        bottom: 5px !important;
        height: calc(100% - 10px) !important;
        border-radius: 999px !important;
        background: rgba(255, 255, 255, 0.55) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        border: 1px solid rgba(255, 255, 255, 0.85) !important;
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 2px 10px rgba(37, 99, 235, 0.12) !important;
      }

      .modal.no-anim, .modal.no-anim .modal-dialog, .modal.no-anim .modal-card, .modal.no-anim > div {
        transition: none !important;
        animation: none !important;
        transform: none !important;
      }

      .chat-msg-wrap { display: flex; align-items: flex-end; gap: 6px; max-width: 100%; }
      .chat-msg-wrap.user { justify-content: flex-end; }
      .chat-msg-wrap.ai { justify-content: flex-start; }
      .chat-edit-pencil {
        width: 24px; height: 24px; border-radius: 999px; border: 1px solid var(--border);
        background: #ffffff; color: var(--muted); display: inline-flex; align-items: center;
        justify-content: center; cursor: pointer; flex-shrink: 0; padding: 0;
      }
      .chat-edit-pencil:hover { color: var(--primary); border-color: var(--primary); }
    `;
    document.head.appendChild(st);
  })();


    function getAssetSettings() {
    if (!meta.assetSettings || typeof meta.assetSettings !== "object") {
      meta.assetSettings = {
        deductDebtFromTotal: false,
        includeDebtInBudgetChart: false,
        includeDebtInAnnualPlan: false
      };
    }
    return meta.assetSettings;
  }

  function getNotifyPredictSettings() {
    if (!meta.notifyPredictSettings || typeof meta.notifyPredictSettings !== "object") {
      meta.notifyPredictSettings = {
        lineEnabled: false,
        lineChannelToken: "",
        lineUserId: "",
        forecastMonths: "3"
      };
    }
    return meta.notifyPredictSettings;
  }

  function getMonthlyDebtTotal() {
    if (!Array.isArray(meta.debts)) return 0;
    return meta.debts.reduce((sum, d) => {
      const mAmt = Number(d.monthlyPayment ?? d.monthlyAmount ?? d.monthly ?? d.paymentAmount ?? d.payAmount ?? 0);
      return sum + (isNaN(mAmt) ? 0 : mAmt);
    }, 0);
  }



    let transactions = JSON.parse(localStorage.getItem(getCacheKey(activeAccountId)) || "[]");
    let meta = normalizeMeta(JSON.parse(localStorage.getItem(getMetaKey(activeAccountId)) || "null"));
    let chatSessions = JSON.parse(localStorage.getItem(getChatKey(activeAccountId)) || "[]");
    let currentChatSessionId = chatSessions[0]?.id || null;

    function saveTransactionsLocal() {
      localStorage.setItem(getCacheKey(activeAccountId), JSON.stringify(transactions));
    }

    function saveMetaLocalAndCloud() {
      localStorage.setItem(getMetaKey(activeAccountId), JSON.stringify(meta));
      const acc = getActiveAccount();
      if (acc && acc.url && acc.token) {
        postToGas({ action: "save_meta", meta }).catch(() => {});
      }
    }

     function saveChatsLocal() {
      const trimmed = chatSessions.slice(0, 20).map(s => ({
        ...s,
        messages: Array.isArray(s.messages) ? s.messages.slice(-30) : []
      }));
      localStorage.setItem(getChatKey(activeAccountId), JSON.stringify(trimmed));
      const acc = getActiveAccount();
      if (acc && acc.url && acc.token) {
        postToGas({ action: "save_chats", chats: trimmed }).catch(() => {});
      }
    }


    async function switchAccount(newAccountId) {
      if (!newAccountId || newAccountId === activeAccountId) return;
      const target = accounts.find(a => a.id === newAccountId);
      if (!target) return;

      transactions = [];
      meta = JSON.parse(JSON.stringify(DEFAULT_META));
      chatSessions = [];
      currentChatSessionId = null;

      activeAccountId = newAccountId;
      saveAccountsStorage();

      transactions = JSON.parse(localStorage.getItem(getCacheKey(activeAccountId)) || "[]");
      meta = normalizeMeta(JSON.parse(localStorage.getItem(getMetaKey(activeAccountId)) || "null"));
      chatSessions = JSON.parse(localStorage.getItem(getChatKey(activeAccountId)) || "[]");
      currentChatSessionId = chatSessions[0]?.id || null;

      selectedCategoryName = meta.expenseCategories[0]?.name || "食費";
      selectedPaymentName = getAllPaymentOptions()[0]?.name || "PayPay";
      selectedSourceBankId = meta.bankBalances[0]?.id || "";

      processScheduledUpdates();
      renderAll();
      showToast(`「${target.name}」に切り替えました`);
      await fetchFromGas(true);
    }

    function getAllPaymentOptions() {
      const cards = meta.creditCards || [];
      const baseMethods = (meta.paymentMethods || []).filter(p => {
        if (cards.length > 0 && p.name === "クレジットカード") return false;
        return true;
      });
      const cardItems = cards.map(c => ({
        id: c.id,
        name: c.name,
        color: c.color || "#3b82f6",
        isCard: true,
        cardRef: c
      }));
      if (cards.length === 0 && !baseMethods.some(p => p.name === "クレジットカード")) {
        baseMethods.push({ id: "pay_card_fallback", name: "クレジットカード", color: "#3b82f6", isCard: true });
      }
      return [...baseMethods, ...cardItems];
    }

    // 状態変数
    let selectedMonth = `${yyyy}-${mm}`;
    let activeMainTab = "home";
    let inputType = "expense";
    let selectedCategoryName = meta.expenseCategories[0]?.name || "食費";
       let selectedPaymentName = getAllPaymentOptions()[0]?.name || "PayPay";
    let selectedSourceBankId = meta.bankBalances[0]?.id || "";
    let assetMode = "asset";
    let selectedPlanYear = String(today.getFullYear());
    let isAnnualPlanOpen = false;
    let openPlanMonths = {};

    // ユーティリティ
    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("show");
      setTimeout(() => el.classList.remove("show"), 2300);
    }

    function formatYen(num) {
      const sign = num < 0 ? "-" : "";
      return `${sign}¥${Math.abs(Math.round(num)).toLocaleString()}`;
    }

    function formatSignedYen(num) {
      const rounded = Math.round(num);
      if (rounded > 0) return `+¥${rounded.toLocaleString()}`;
      if (rounded < 0) return `-¥${Math.abs(rounded).toLocaleString()}`;
      return "¥0";
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, m => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[m]));
    }

    function formatDateJa(dateStr) {
      const [y, m, d] = dateStr.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      const days = ["日", "月", "火", "水", "木", "金", "土"];
      return `${y}年${m}月${d}日 (${days[dt.getDay()]})`;
    }

    function setSyncState(state) {
      const dot = document.getElementById("syncDot");
      dot.className = "sync-dot " + (state || "");
    }

    function formatCardRuleLabel(card) {
      const closeStr = Number(card.closingDay) === 0 ? "末日締め" : `${card.closingDay}日締め`;
      const monthStr = Number(card.paymentMonthOffset) === 2 ? "翌々月" : "翌月";
      const payDayStr = Number(card.paymentDay) === 0 ? "末日払い" : `${card.paymentDay}日払い`;
      return `${closeStr} ・ ${monthStr}${payDayStr}`;
    }

    function getCardBillingRangeForPayMonth(card, payMonthStr) {
      const [py, pm] = payMonthStr.split("-").map(Number);
      const offset = Number(card.paymentMonthOffset) === 2 ? 2 : 1;
      const closingDay = Number(card.closingDay || 0);

      const closeYearMonthDate = new Date(py, (pm - 1) - offset, 1);
      const cy = closeYearMonthDate.getFullYear();
      const cm = closeYearMonthDate.getMonth() + 1;

      if (closingDay === 0) {
        const lastDay = new Date(cy, cm, 0).getDate();
        return {
          start: `${cy}-${String(cm).padStart(2, "0")}-01`,
          end: `${cy}-${String(cm).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`
        };
          } else {
        const prevDate = new Date(cy, cm - 2, closingDay + 1);
        const startStr = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}-${String(prevDate.getDate()).padStart(2, "0")}`;
        const maxDayInCloseMonth = new Date(cy, cm, 0).getDate();
        const actualCloseDay = Math.min(closingDay, maxDayInCloseMonth);
        const endStr = `${cy}-${String(cm).padStart(2, "0")}-${String(actualCloseDay).padStart(2, "0")}`;
        return { start: startStr, end: endStr };
      }
    }

    function addMonthsToYm(ym, addMonths) {
      const [y, m] = ym.split("-").map(Number);
      const d = new Date(y, (m - 1) + addMonths, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    }

    function getTxFirstPayMonth(card, txDateStr) {
      const [ty, tm, td] = txDateStr.split("-").map(Number);
      const closingDay = Number(card.closingDay || 0);
      const offset = Number(card.paymentMonthOffset) === 2 ? 2 : 1;
      let closeYm = `${ty}-${String(tm).padStart(2, "0")}`;
      if (closingDay > 0 && td > closingDay) {
        closeYm = addMonthsToYm(closeYm, 1);
      }
      return addMonthsToYm(closeYm, offset);
    }

    function getCardAutoBillAmountForPayMonth(card, payMonthStr) {
      const range = getCardBillingRangeForPayMonth(card, payMonthStr);
      let sum = 0;

      transactions.forEach(t => {
        if (t.type !== "expense" || t.includeInCalc === false || t.payment !== card.name) return;
        const count = Math.max(1, Number(t.installments || 1));
        const totalAmt = Number(t.amount || 0);

        if (count === 1) {
          if (t.date >= range.start && t.date <= range.end) {
            sum += totalAmt;
          }
        } else {
          const firstPayYm = getTxFirstPayMonth(card, t.date);
          const lastPayYm = addMonthsToYm(firstPayYm, count - 1);
          if (payMonthStr >= firstPayYm && payMonthStr <= lastPayYm) {
            const perMonth = Math.floor(totalAmt / count);
            const remainder = totalAmt - perMonth * count;
            sum += (payMonthStr === firstPayYm) ? (perMonth + remainder) : perMonth;
          }
        }
      });

      return sum;
    }

            function adjustBankBalanceById(bankId, deltaAmount, reason = "取引による自動変動") {
      if (!bankId || !deltaAmount) return;
      const bank = (meta.bankBalances || []).find(b => b.id === bankId);
      if (bank) {
        const oldVal = Number(bank.amount || 0);
        const newVal = oldVal + Number(deltaAmount);
        bank.amount = newVal;
        logAssetChange(bank.name, oldVal, newVal, reason);
      }
    }

    function getNextMonthStr(ym) {
      const [y, m] = ym.split("-").map(Number);
      const d = new Date(y, m, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    }

    function getFixedCostsForMonth(monthStr) {
      return (meta.fixedCosts || []).map(f => {
        const hist = Array.isArray(f.history) ? [...f.history].sort((a, b) => a.effectiveMonth.localeCompare(b.effectiveMonth)) : [];
        let amt = Number(f.amount || 0);
        if (hist.length > 0) {
          const matched = hist.filter(h => h.effectiveMonth <= monthStr);
          amt = matched.length > 0 ? Number(matched[matched.length - 1].amount) : 0;
        }
        return { ...f, appliedAmount: amt };
      }).filter(f => f.appliedAmount > 0);
    }

    function getFixedCostTotalForMonth(monthStr) {
      return getFixedCostsForMonth(monthStr).reduce((s, f) => s + Number(f.appliedAmount || 0), 0);
    }

       function adjustCashAsset(deltaAmount, reason = "現金取引による自動変動") {
      if (!deltaAmount) return;
      const cash = (meta.assets || []).find(a => a.id === "ast_cash" || a.name === "現金");
      if (cash) {
        const oldVal = Number(cash.amount || 0);
        const newVal = oldVal + Number(deltaAmount);
        cash.amount = newVal;
        logAssetChange(cash.name, oldVal, newVal, reason);
      }
    }

    function shouldDeductCashAsset(tx) {
      if (!tx || tx.type !== "expense") return false;
      return tx.payment === "現金" || tx.category === "現金引き出し" || tx.category === "送金";
    }

     function processScheduledUpdates() {
      let metaChanged = false;
      let txChanged = false;
      const currentYm = `${yyyy}-${mm}`;
      const currentDay = today.getDate();
      const lastDayOfCurMonth = new Date(yyyy, today.getMonth() + 1, 0).getDate();
      const acc = getActiveAccount();

      transactions.forEach(tx => {
        if (tx.type === "income" && tx.targetBankId && tx.appliedToBank === false && tx.date <= todayStr) {
          adjustBankBalanceById(tx.targetBankId, Number(tx.amount || 0), `${tx.category}の自動入金`);
          tx.appliedToBank = true;
          metaChanged = true;
          txChanged = true;
          if (acc && acc.url && acc.token) {
            postToGas({ action: "update", tx }).catch(() => {});
          }
        }
      });

      // 1. 負債の毎月返済日自動処理（残高減算 ＋ 指定銀行口座からの自動引き落とし ＋ 履歴追加）
      (meta.debts || []).forEach(d => {
        if (Number(d.totalAmount) <= 0 || Number(d.monthlyAmount) <= 0) return;
        const repDay = Number(d.repaymentDay || 0);
        const targetDay = repDay === 0 ? lastDayOfCurMonth : Math.min(repDay, lastDayOfCurMonth);
        if (d.endMonth && currentYm > d.endMonth) return;

        if (d.lastProcessedMonth !== currentYm && currentDay >= targetDay) {
          const payAmt = Math.min(Number(d.totalAmount), Number(d.monthlyAmount));
          const execDate = `${currentYm}-${String(targetDay).padStart(2, "0")}`;
          const targetBank = (meta.bankBalances || []).find(b => b.id === d.paymentBankId);

          d.totalAmount = Math.max(0, Number(d.totalAmount) - payAmt);
          d.lastProcessedMonth = currentYm;
          if (!Array.isArray(d.repaymentHistory)) d.repaymentHistory = [];
          d.repaymentHistory.push({
            month: currentYm,
            amount: payAmt,
            date: execDate,
            bankId: d.paymentBankId || ""
          });

          if (d.paymentBankId) {
            adjustBankBalanceById(d.paymentBankId, -payAmt, `負債「${d.name}」の自動返済引き落とし`);
          }

          if (payAmt > 0) {
            const autoTx = {
              id: `debt_auto_${d.id}_${currentYm}_${Date.now()}`,
              type: "expense",
              date: execDate,
              category: "その他支出",
              payment: targetBank ? targetBank.name : "口座引き落とし",
              amount: payAmt,
              memo: `【自動返済】${d.name}${targetBank ? `（出金: ${targetBank.name}）` : ""}`,
              includeInCalc: false,
              sourceBankId: d.paymentBankId || "",
              targetBankId: "",
              appliedToBank: true
            };
            transactions.push(autoTx);
            txChanged = true;
            if (acc && acc.url && acc.token) {
              postToGas({ action: "add", tx: autoTx }).catch(() => {});
            }
          }
          metaChanged = true;
        }
      });

      // 2. クレジットカードの引き落とし日自動処理（指定銀行口座からの自動引き落とし ＋ 履歴追加）
      (meta.creditCards || []).forEach(c => {
        if (!c.paymentBankId) return;
        const payDay = Number(c.paymentDay || 0);
        const targetDay = payDay === 0 ? lastDayOfCurMonth : Math.min(payDay, lastDayOfCurMonth);

              if (c.lastDeductedMonth !== currentYm && currentDay >= targetDay) {
          const autoAmount = getCardAutoBillAmountForPayMonth(c, currentYm);

          const overrideKey = `${currentYm}_${c.id}`;
          const hasOverride = meta.prevCardOverrides && meta.prevCardOverrides[overrideKey] !== undefined;
          const payAmt = hasOverride ? Number(meta.prevCardOverrides[overrideKey]) : autoAmount;
          const execDate = `${currentYm}-${String(targetDay).padStart(2, "0")}`;
          const targetBank = (meta.bankBalances || []).find(b => b.id === c.paymentBankId);

          c.lastDeductedMonth = currentYm;
          if (payAmt > 0) {
            adjustBankBalanceById(c.paymentBankId, -payAmt, `クレカ「${c.name}」の自動引き落とし`);
            const autoTx = {
              id: `card_auto_${c.id}_${currentYm}_${Date.now()}`,
              type: "expense",
              date: execDate,
              category: "その他支出",
              payment: targetBank ? targetBank.name : c.name,
              amount: payAmt,
              memo: `【カード引き落とし】${c.name}${targetBank ? `（出金: ${targetBank.name}）` : ""}`,
              includeInCalc: false,
              sourceBankId: c.paymentBankId,
              targetBankId: "",
              appliedToBank: true
            };
            transactions.push(autoTx);
            txChanged = true;
            if (acc && acc.url && acc.token) {
              postToGas({ action: "add", tx: autoTx }).catch(() => {});
            }
          }
          metaChanged = true;
        }
      });

           if (txChanged) saveTransactionsLocal();
      if (metaChanged) saveMetaLocalAndCloud();
    }

        // タブ切り替え & FAB・チャット入力バー表示制御（iOS Liquid Glass スライド追従対応）
    const fabInputBtn = document.getElementById("fabInputBtn");
    const chatInputBar = document.getElementById("chatInputBar");
    const navInnerEl = document.querySelector(".bottom-nav-inner");
    const navGlassPill = document.getElementById("navGlassPill");
    const navTabButtons = Array.from(document.querySelectorAll(".nav-item[data-tab]"));

    function updateNavGlassPillToTab(tabName, instant = false) {
      if (!navGlassPill || !navInnerEl) return;
      const targetBtn = navTabButtons.find(b => b.dataset.tab === tabName) || navTabButtons[0];
      if (!targetBtn) return;

      const innerRect = navInnerEl.getBoundingClientRect();
      const btnRect = targetBtn.getBoundingClientRect();
      const x = btnRect.left - innerRect.left;
      const w = btnRect.width;
      if (w <= 0) return;

      if (instant) {
        navGlassPill.style.transition = "none";
      }
      navGlassPill.style.width = `${w}px`;
      navGlassPill.style.transform = `translate3d(${x}px, 0, 0) scale(1, 1)`;
      if (instant) {
        navGlassPill.offsetHeight; // reflow
        navGlassPill.style.transition = "";
      }
    }

    function switchTab(target) {
      if (target !== "input") {
        activeMainTab = target;
      }
      const highlightTab = target === "input" ? activeMainTab : target;

      // 先に画面と＋ボタンの表示状態を切り替えてタブバーの最終幅を確定させる
      document.querySelectorAll(".tab-view").forEach(v => {
        v.classList.toggle("active", v.id === `view-${target}`);
      });

      fabInputBtn.classList.toggle("hidden", target === "input" || target === "gemini");
      chatInputBar.classList.toggle("visible", target === "gemini");

      navTabButtons.forEach(b => {
        b.classList.remove("lens-hover");
        b.classList.toggle("active", b.dataset.tab === highlightTab);
      });

      // レイアウト確定直後にピルを正しい位置へ移動（Geminiタブ切替時の横幅変化に対応）
      updateNavGlassPillToTab(highlightTab, false);
      requestAnimationFrame(() => updateNavGlassPillToTab(highlightTab, false));

      renderAll();
      if (target === "gemini") {
        scrollChatToBottom();
      }
    }

    // 指のタッチ・スライドに追従する Liquid Glass ジェスチャー制御
    (function setupLiquidGlassTabBar() {
      if (!navInnerEl || !navGlassPill || navTabButtons.length === 0) return;

      let isTouching = false;
      let hasDragged = false;
      let ignoreNextClick = false;
      let startX = 0;
      let lastX = 0;
      let lastTime = 0;
      let velocityX = 0;
      let currentHoverTab = activeMainTab;

      function getClosestTabByClientX(clientX) {
        let bestBtn = navTabButtons[0];
        let minDist = Infinity;
        navTabButtons.forEach(btn => {
          const r = btn.getBoundingClientRect();
          const btnCenter = r.left + r.width / 2;
          const dist = Math.abs(clientX - btnCenter);
          if (dist < minDist) {
            minDist = dist;
            bestBtn = btn;
          }
        });
        return bestBtn;
      }

      function moveGlassToPointer(clientX, stretchAmount = 0) {
        const innerRect = navInnerEl.getBoundingClientRect();
        const hoveredBtn = getClosestTabByClientX(clientX);
        const baseW = hoveredBtn ? hoveredBtn.getBoundingClientRect().width : (innerRect.width / 5);
        const relX = clientX - innerRect.left;

        // 端からはみ出さないようにラバーバンド制限
        const minLeft = 0;
        const maxLeft = Math.max(0, innerRect.width - baseW);
        let targetLeft = relX - baseW / 2;
        if (targetLeft < minLeft) {
          targetLeft = minLeft + (targetLeft - minLeft) * 0.22;
        } else if (targetLeft > maxLeft) {
          targetLeft = maxLeft + (targetLeft - maxLeft) * 0.22;
        }

        // 指を乗せた瞬間に少し膨らみ、速く動かすほど液体のように横へ伸びる
        const stretchX = 1.13 + Math.min(0.18, Math.abs(stretchAmount) * 0.09);
        const squashY = 1.11 - Math.min(0.06, Math.abs(stretchAmount) * 0.03);

        navGlassPill.style.width = `${baseW}px`;
        navGlassPill.style.transform = `translate3d(${targetLeft}px, 0, 0) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`;

        if (hoveredBtn) {
          const nextTab = hoveredBtn.dataset.tab;
          if (nextTab !== currentHoverTab) {
            currentHoverTab = nextTab;
            if (navigator.vibrate) {
              try { navigator.vibrate(8); } catch (e) {}
            }
          }
          navTabButtons.forEach(b => {
            const isMatch = b.dataset.tab === nextTab;
            b.classList.toggle("active", isMatch);
            b.classList.toggle("lens-hover", isMatch);
          });
        }
      }

      function onPointerStart(clientX) {
        isTouching = true;
        hasDragged = false;
        startX = clientX;
        lastX = clientX;
        lastTime = performance.now();
        velocityX = 0;
        const hitBtn = getClosestTabByClientX(clientX);
        currentHoverTab = hitBtn ? hitBtn.dataset.tab : activeMainTab;
        navGlassPill.classList.add("dragging");
        moveGlassToPointer(clientX, 0);
      }

      function onPointerMove(clientX) {
        if (!isTouching) return;
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        const dx = clientX - lastX;
        if (Math.abs(clientX - startX) > 6) {
          hasDragged = true;
        }
        velocityX = dx / dt;
        lastX = clientX;
        lastTime = now;
        moveGlassToPointer(clientX, velocityX);
      }

      function onPointerEnd() {
        if (!isTouching) return;
        isTouching = false;
        ignoreNextClick = true;
        setTimeout(() => { ignoreNextClick = false; }, 350);

        navGlassPill.classList.remove("dragging");
        navTabButtons.forEach(b => b.classList.remove("lens-hover"));

        const targetTab = currentHoverTab || activeMainTab;
        const isInputOpen = document.getElementById("view-input")?.classList.contains("active");

        if (targetTab !== activeMainTab || isInputOpen) {
          switchTab(targetTab);
        } else {
          navTabButtons.forEach(b => {
            b.classList.toggle("active", b.dataset.tab === targetTab);
          });
          updateNavGlassPillToTab(targetTab, false);
        }
      }

      navInnerEl.addEventListener("touchstart", e => {
        if (e.touches.length > 0) onPointerStart(e.touches[0].clientX);
      }, { passive: true });

      navInnerEl.addEventListener("touchmove", e => {
        if (!isTouching || e.touches.length === 0) return;
        e.preventDefault();
        onPointerMove(e.touches[0].clientX);
      }, { passive: false });

      navInnerEl.addEventListener("touchend", () => onPointerEnd());
      navInnerEl.addEventListener("touchcancel", () => onPointerEnd());

      // PCブラウザでのマウス操作にも対応
      navInnerEl.addEventListener("mousedown", e => {
        if (e.button === 0) onPointerStart(e.clientX);
      });
      window.addEventListener("mousemove", e => {
        if (isTouching) onPointerMove(e.clientX);
      });
      window.addEventListener("mouseup", () => {
        if (isTouching) onPointerEnd();
      });

      // キーボード操作やタッチ以外のクリック用フォールバック
      navTabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
          if (hasDragged || ignoreNextClick) return;
          switchTab(btn.dataset.tab);
        });
      });

      window.addEventListener("resize", () => {
        updateNavGlassPillToTab(activeMainTab, true);
      });

      requestAnimationFrame(() => updateNavGlassPillToTab(activeMainTab, true));
    })();

    document.getElementById("closeInputBtn").addEventListener("click", () => {
      switchTab(activeMainTab || "home");
    });

    // ========== 右下「＋」ボタン：通常タップ＆長押しメニュー ==========
    const fabMenuBackdrop = document.getElementById("fabMenuBackdrop");
    const fabLongpressMenu = document.getElementById("fabLongpressMenu");
    let pressTimer = null;
    let isLongPressTriggered = false;

    function openFabMenu() {
      isLongPressTriggered = true;
      if (navigator.vibrate) {
        try { navigator.vibrate(15); } catch (e) {}
      }
      fabMenuBackdrop.classList.add("open");
      fabLongpressMenu.classList.add("open");
    }

    function closeFabMenu() {
      fabMenuBackdrop.classList.remove("open");
      fabLongpressMenu.classList.remove("open");
    }

    fabMenuBackdrop.addEventListener("click", closeFabMenu);

    fabInputBtn.addEventListener("touchstart", () => {
      isLongPressTriggered = false;
      pressTimer = setTimeout(openFabMenu, 480);
    }, { passive: true });

    fabInputBtn.addEventListener("touchend", e => {
      clearTimeout(pressTimer);
      if (!isLongPressTriggered) {
        e.preventDefault();
        closeFabMenu();
        switchTab("input");
      }
    });

    fabInputBtn.addEventListener("touchmove", () => {
      clearTimeout(pressTimer);
    }, { passive: true });

    fabInputBtn.addEventListener("mousedown", e => {
      if (e.button !== 0) return;
      isLongPressTriggered = false;
      pressTimer = setTimeout(openFabMenu, 480);
    });

    fabInputBtn.addEventListener("mouseup", () => {
      clearTimeout(pressTimer);
      if (!isLongPressTriggered) {
        closeFabMenu();
        switchTab("input");
      }
    });

    fabInputBtn.addEventListener("mouseleave", () => {
      clearTimeout(pressTimer);
    });

    fabInputBtn.addEventListener("contextmenu", e => e.preventDefault());

    document.getElementById("menuManualInputBtn").addEventListener("click", () => {
      closeFabMenu();
      switchTab("input");
    });

    document.getElementById("menuScanReceiptBtn").addEventListener("click", () => {
      setTimeout(closeFabMenu, 50);
    });

    // ========== レシート画像圧縮＆Gemini解析 ==========
    function compressImageToBase64(file, maxSide = 1024, quality = 0.78) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = ev => {
          const img = new Image();
          img.onload = () => {
            let w = img.width;
            let h = img.height;
            if (w > maxSide || h > maxSide) {
              if (w > h) {
                h = Math.round((h * maxSide) / w);
                w = maxSide;
              } else {
                w = Math.round((w * maxSide) / h);
                h = maxSide;
              }
            }
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
          img.onerror = () => reject(new Error("画像の読み込みに失敗しました"));
          img.src = ev.target.result;
        };
        reader.onerror = () => reject(new Error("ファイルの読み込みに失敗しました"));
        reader.readAsDataURL(file);
      });
    }

    document.getElementById("receiptFileInput").addEventListener("change", async e => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;

      const acc = getActiveAccount();
      if (!acc || !acc.url || !acc.token) {
        showToast("先に設定タブからGAS連携を設定してください");
        return;
      }

      const overlay = document.getElementById("receiptLoadingOverlay");
      overlay.classList.add("open");

      try {
        const compressedBase64 = await compressImageToBase64(file, 1024, 0.78);
        const categoryNames = meta.expenseCategories.map(c => c.name);
        const paymentNames = getAllPaymentOptions().map(p => p.name);

        const res = await fetch(acc.url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "scan_receipt",
            token: acc.token,
            imageBase64: compressedBase64,
            categories: categoryNames,
            paymentMethods: paymentNames,
            todayStr: todayStr
          })
        });

        const json = await res.json();
        if (json.status !== "ok" || !json.receipt) {
          throw new Error(json.message || "レシート解析に失敗しました");
        }

        const r = json.receipt;

        inputType = "expense";
        syncInputModeUI();
        switchTab("input");

        if (r.amount && Number(r.amount) > 0) {
          document.getElementById("amountInput").value = Math.round(Number(r.amount));
        }
        if (r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
          dateInput.value = r.date;
          updateDateDisplay();
        }
        if (r.category && categoryNames.includes(r.category)) {
          selectedCategoryName = r.category;
        }
        if (r.payment && paymentNames.includes(r.payment)) {
          selectedPaymentName = r.payment;
        }
        document.getElementById("memoInput").value = r.memo || "";
        document.getElementById("includeCalcInput").checked = true;

        renderInputSelectors();
        showToast("レシートを読み取りました。内容を確認して記録してください");
      } catch (err) {
        showToast("解析エラー: " + err.message);
      } finally {
        overlay.classList.remove("open");
      }
    });

      // 月同期
    function setMonth(newMonth) {
      if (!newMonth) return;
      selectedMonth = newMonth;
      const homePicker = document.getElementById("homeMonthPicker");
      const histPicker = document.getElementById("historyMonthPicker");
      if (homePicker) homePicker.value = selectedMonth;
      if (histPicker) histPicker.value = selectedMonth;

      const [y, m] = selectedMonth.split("-").map(Number);
      const shortMonthLabel = String(m);
          const homeLabelEl = document.getElementById("homeMonthLabel");
      if (homeLabelEl) {
        homeLabelEl.textContent = shortMonthLabel;
        const circleTrigger = homeLabelEl.closest("label, .icon-btn, button") || homeLabelEl.parentElement;
        if (circleTrigger) {
          circleTrigger.title = `${y}年${m}月（タップして月を変更）`;
          circleTrigger.style.cssText = "width:34px; height:34px; border-radius:50%; position:relative; display:inline-flex; align-items:center; justify-content:center; font-size:0.86rem; font-weight:800; color:var(--primary); background:var(--primary-soft); border:1px solid #bfdbfe; cursor:pointer; flex-shrink:0; padding:0;";
          const rightGroup = circleTrigger.parentElement;
          if (rightGroup) {
            rightGroup.style.display = "inline-flex";
            rightGroup.style.alignItems = "center";
            rightGroup.style.gap = "6px";
            rightGroup.style.marginLeft = "auto";
            const cardHeader = rightGroup.closest(".card-header") || rightGroup.parentElement;
            if (cardHeader) {
              cardHeader.style.display = "flex";
              cardHeader.style.alignItems = "center";
              cardHeader.style.justifyContent = "space-between";
              cardHeader.style.width = "100%";
            }
          }
        }
      }

      const histLabelEl = document.getElementById("historyMonthLabel");
      if (histLabelEl) {
        histLabelEl.textContent = (y === today.getFullYear()) ? `${m}月` : `${y}年${m}月`;
      }
      renderAll();
    }

      document.getElementById("homeMonthPicker").addEventListener("change", e => setMonth(e.target.value));
    document.getElementById("historyMonthPicker")?.addEventListener("change", e => setMonth(e.target.value));

    function openMonthHistoryModal() {
      const [y, m] = selectedMonth.split("-").map(Number);
      const monthTxs = transactions
        .filter(t => t.date.startsWith(selectedMonth))
        .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

      openModal(`${y}年${m}月の履歴（${monthTxs.length}件）`, `
        <div id="modalMonthHistoryContainer" style="max-height: 64vh; overflow-y: auto;"></div>
      `, () => {
        const container = document.getElementById("modalMonthHistoryContainer");
        if (!container) return;
        if (monthTxs.length === 0) {
          container.innerHTML = `<div class="empty-box">この月の記録はまだありません</div>`;
          return;
        }

        const groups = {};
        monthTxs.forEach(tx => {
          if (!groups[tx.date]) groups[tx.date] = [];
          groups[tx.date].push(tx);
        });

        Object.entries(groups).forEach(([dateStr, list]) => {
          const dayTotal = list
            .filter(t => t.type === "expense" && t.includeInCalc !== false)
            .reduce((s, t) => s + Number(t.amount), 0);

          const groupCard = document.createElement("div");
          groupCard.className = "history-group";
          groupCard.style.marginBottom = "10px";

          const band = document.createElement("div");
          band.className = "history-date-band";
          band.innerHTML = `
            <span>${formatDateJa(dateStr)}</span>
            <span>${dayTotal > 0 ? "-" + formatYen(dayTotal) : ""}</span>
          `;
          groupCard.appendChild(band);

          list.forEach(tx => {
            const color = getCategoryColor(tx.category, tx.type);
            const offBadge = tx.includeInCalc === false ? `<span class="badge-off">対象外</span>` : "";
            const pendingBadge = (tx.type === "income" && tx.targetBankId && tx.appliedToBank === false) ? `<span class="badge-bank">入金予定</span>` : "";
            const subText = [tx.payment, tx.memo].filter(Boolean).join(" ・ ");

            const row = createSwipeItem({
              innerHtml: `
                <div class="item-left">
                  <span class="color-dot" style="background: ${color};"></span>
                  <div style="min-width:0;">
                    <div class="item-name">${escapeHtml(tx.category)} ${offBadge} ${pendingBadge}</div>
                    ${subText ? `<div class="item-sub">${escapeHtml(subText)}</div>` : ""}
                  </div>
                </div>
                <div class="item-right" style="color: ${tx.type === 'expense' ? 'var(--text)' : 'var(--income)'};">
                  ${tx.type === "expense" ? "" : "+"}${formatYen(tx.amount)}
                </div>
              `,
                           onTap: () => {
                returnToMonthHistoryOnClose = false;
                editModal.classList.remove("open");
                returnToMonthHistoryOnClose = true;
                openTxEditModal(tx);
              },
              onDelete: async () => {
                let metaChanged = false;
                if (tx.type === "expense" && BANK_DEDUCT_CATEGORIES.has(tx.category) && tx.sourceBankId) {
                  adjustBankBalanceById(tx.sourceBankId, Number(tx.amount || 0));
                  metaChanged = true;
                }
                if (shouldDeductCashAsset(tx)) {
                  adjustCashAsset(Number(tx.amount || 0));
                  metaChanged = true;
                }
                if (tx.type === "income" && tx.targetBankId && tx.appliedToBank !== false) {
                  adjustBankBalanceById(tx.targetBankId, -Number(tx.amount || 0));
                  metaChanged = true;
                }
                if (metaChanged) saveMetaLocalAndCloud();

                transactions = transactions.filter(x => x.id !== tx.id);
                saveTransactionsLocal();
                renderAll();
                openMonthHistoryModal();
                const acc = getActiveAccount();
                if (acc && acc.url && acc.token) {
                  postToGas({ action: "delete", id: tx.id }).catch(() => {});
                }
                showToast("削除しました");
              }
            });
            groupCard.appendChild(row);
          });

          container.appendChild(groupCard);
        });
      });
    }

           (function injectHomeHistoryButton() {
      const topBtn = document.getElementById("topHeaderHistoryBtn");
      if (topBtn) topBtn.remove();

      const pickerEl = document.getElementById("homeMonthPicker");
      if (!pickerEl) return;
      const monthTrigger = pickerEl.closest("label, .icon-btn, button") || pickerEl.parentElement;
      if (!monthTrigger || !monthTrigger.parentElement) return;
      if (document.getElementById("homeOpenHistoryBtn")) return;

      const histBtn = document.createElement("button");
      histBtn.type = "button";
      histBtn.id = "homeOpenHistoryBtn";
      histBtn.className = "icon-btn";
      histBtn.title = "この月の履歴を表示";
      histBtn.style.cssText = "width:34px; height:34px; border-radius:50%; margin:0; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;";
      histBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" style="width:17px; height:17px;">
          <line x1="4" y1="7" x2="20" y2="7"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="17" x2="14" y2="17"></line>
        </svg>
      `;
      histBtn.addEventListener("click", openMonthHistoryModal);

          const parentHeader = monthTrigger.parentElement;
      let rightGroup = document.getElementById("homeMonthRightGroup");
      if (!rightGroup) {
        rightGroup = document.createElement("div");
        rightGroup.id = "homeMonthRightGroup";
        rightGroup.style.cssText = "display:inline-flex; align-items:center; gap:6px; margin-left:auto; flex-shrink:0;";
        parentHeader.insertBefore(rightGroup, monthTrigger);
        rightGroup.appendChild(histBtn);
        rightGroup.appendChild(monthTrigger);
      }
    })();

    // スワイプ削除コンポーネント生成
    function createSwipeItem({ innerHtml, onTap, onDelete, extraClass = "" }) {
      const wrapper = document.createElement("div");
      wrapper.className = "swipe-wrapper";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "swipe-delete-action";
      delBtn.textContent = "削除";

      const content = document.createElement("div");
      content.className = "swipe-content " + extraClass;
      content.innerHTML = innerHtml;

      let startX = 0;
      let startY = 0;
      let currentX = 0;
      let isOpen = false;
      let moved = false;

      function closeOthers() {
        document.querySelectorAll(".swipe-content.swiped-open").forEach(el => {
          if (el !== content) {
            el.style.transform = "translateX(0px)";
            el.classList.remove("swiped-open");
          }
        });
      }

      content.addEventListener("touchstart", e => {
        closeOthers();
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        moved = false;
        content.classList.add("dragging");
      }, { passive: true });

      content.addEventListener("touchmove", e => {
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (Math.abs(dy) > Math.abs(dx)) return;
        moved = true;
        const base = isOpen ? -76 : 0;
        currentX = Math.max(-84, Math.min(0, base + dx));
        content.style.transform = `translateX(${currentX}px)`;
      }, { passive: true });

      content.addEventListener("touchend", () => {
        content.classList.remove("dragging");
        if (currentX < -38) {
          content.style.transform = "translateX(-76px)";
          content.classList.add("swiped-open");
          isOpen = true;
        } else {
          content.style.transform = "translateX(0px)";
          content.classList.remove("swiped-open");
          isOpen = false;
        }
      });

      let mouseDown = false;
      content.addEventListener("mousedown", e => {
        closeOthers();
        mouseDown = true;
        startX = e.clientX;
        moved = false;
        content.classList.add("dragging");
      });
      window.addEventListener("mousemove", e => {
        if (!mouseDown) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 5) moved = true;
        const base = isOpen ? -76 : 0;
        currentX = Math.max(-84, Math.min(0, base + dx));
        content.style.transform = `translateX(${currentX}px)`;
      });
      window.addEventListener("mouseup", () => {
        if (!mouseDown) return;
        mouseDown = false;
        content.classList.remove("dragging");
        if (currentX < -38) {
          content.style.transform = "translateX(-76px)";
          content.classList.add("swiped-open");
          isOpen = true;
        } else {
          content.style.transform = "translateX(0px)";
          content.classList.remove("swiped-open");
          isOpen = false;
        }
      });

      content.addEventListener("click", () => {
        if (moved) return;
        if (isOpen) {
          content.style.transform = "translateX(0px)";
          content.classList.remove("swiped-open");
          isOpen = false;
          return;
        }
        if (onTap) onTap();
      });

      delBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (onDelete) onDelete();
      });

      wrapper.appendChild(delBtn);
      wrapper.appendChild(content);
      return wrapper;
    }

    // ドーナツSVG生成
    function renderDonutChart(containerId, items, centerLabel, size = 220, strokeWidth = 26) {
      const container = document.getElementById(containerId);
      const validItems = items.filter(i => Number(i.amount) > 0);
      const total = validItems.reduce((sum, i) => sum + Number(i.amount), 0);

      const half = size / 2;
      const radius = half - strokeWidth / 2 - 4;
      const circumference = 2 * Math.PI * radius;
      let offset = 0;

      let circlesHtml = "";
      if (total === 0) {
        circlesHtml = `<circle cx="${half}" cy="${half}" r="${radius}" fill="none" stroke="#e5e7eb" stroke-width="${strokeWidth}" />`;
      } else {
        circlesHtml = validItems.map(item => {
          const val = Number(item.amount);
          const dash = (val / total) * circumference;
          const circle = `
            <circle cx="${half}" cy="${half}" r="${radius}" fill="none"
              stroke="${item.color || '#3b82f6'}"
              stroke-width="${strokeWidth}"
              stroke-dasharray="${dash} ${circumference - dash}"
              stroke-dashoffset="${-offset}"
              transform="rotate(-90 ${half} ${half})" />
          `;
          offset += dash;
          return circle;
        }).join("");
      }

      container.innerHTML = `
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          ${circlesHtml}
        </svg>
        <div class="donut-center">
          <div class="donut-center-label">${escapeHtml(centerLabel)}</div>
          <div class="donut-center-value">${formatYen(total)}</div>
        </div>
      `;
    }

    // モーダル制御
    const editModal = document.getElementById("editModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");

        let returnToMonthHistoryOnClose = false;

    function openModal(title, html, onBind) {
      modalTitle.textContent = title;
      modalBody.innerHTML = html;
      editModal.classList.add("open");
      if (onBind) onBind();
    }

    function closeModal() {
      const searchBtn = document.getElementById("modalChatSearchToggleBtn");
      if (searchBtn) searchBtn.remove();
      editModal.classList.remove("open");

           if (returnToMonthHistoryOnClose) {
        returnToMonthHistoryOnClose = false;
        editModal.classList.add("no-anim");
        openMonthHistoryModal();
        requestAnimationFrame(() => {
          editModal.classList.remove("no-anim");
        });
      }
    }

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    editModal.addEventListener("click", e => {
      if (e.target === editModal) closeModal();
    });

    function buildColorPickerHtml(selectedColor) {
      return `
        <div class="color-palette" id="modalColorPalette">
          ${PALETTE.map(c => `
            <button type="button" class="color-swatch ${c.toLowerCase() === selectedColor.toLowerCase() ? 'selected' : ''}"
              data-color="${c}" style="background: ${c};"></button>
          `).join("")}
          <input type="color" id="modalCustomColor" value="${selectedColor}" style="width: 32px; height: 32px; border: none; background: none; cursor: pointer;" />
        </div>
      `;
    }

    function bindColorPicker(initialColor) {
      let current = initialColor;
      const custom = document.getElementById("modalCustomColor");
      document.querySelectorAll("#modalColorPalette .color-swatch").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("#modalColorPalette .color-swatch").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          current = btn.dataset.color;
          custom.value = current;
        });
      });
      custom.addEventListener("input", () => {
        document.querySelectorAll("#modalColorPalette .color-swatch").forEach(b => b.classList.remove("selected"));
        current = custom.value;
      });
      return () => current;
    }

    // ========== 資産統合データ取得 ==========
    function getCombinedAssetsList() {
      const bankItems = (meta.bankBalances || []).map(b => ({
        id: b.id,
        name: b.name,
        color: b.color || "#3b82f6",
        amount: Number(b.amount || 0),
        isBank: true,
        ref: b
      }));
      const otherAssetItems = (meta.assets || []).map(a => ({
        id: a.id,
        name: a.name,
        color: a.color || "#10b981",
        amount: Number(a.amount || 0),
        isBank: false,
        ref: a
      }));
      return [...bankItems, ...otherAssetItems];
    }

    function getGrossAssetsTotal() {
      return getCombinedAssetsList().reduce((sum, item) => sum + Number(item.amount || 0), 0);
    }

       function logAssetChange(itemName, oldAmt, newAmt, reason) {
      const diff = Number(newAmt || 0) - Number(oldAmt || 0);
      if (diff === 0) return;
      if (!Array.isArray(meta.assetChangeLogs)) meta.assetChangeLogs = [];
      meta.assetChangeLogs.unshift({
        date: todayStr,
        time: new Date().toTimeString().slice(0, 5),
        name: itemName,
        before: Number(oldAmt || 0),
        after: Number(newAmt || 0),
        diff,
        reason: reason || "更新"
      });
      if (meta.assetChangeLogs.length > 100) {
        meta.assetChangeLogs = meta.assetChangeLogs.slice(0, 100);
      }
    }

    function recordDailyAssetSnapshot(grossAssets, netAssets, totalDebtBalance, dayDiff) {
      if (!meta.assetHistory || typeof meta.assetHistory !== "object") {
        meta.assetHistory = {};
      }
      const breakdown = {};
      getCombinedAssetsList().forEach(item => {
        breakdown[item.name] = Number(item.amount || 0);
      });

      const prevSnap = meta.assetHistory[todayStr];
      const nextSnap = {
        date: todayStr,
        grossAssets: Math.round(grossAssets),
        netAssets: Math.round(netAssets),
        totalDebt: Math.round(totalDebtBalance),
        dayDiff: Math.round(dayDiff),
        breakdown
      };

      const isChanged = !prevSnap ||
        prevSnap.grossAssets !== nextSnap.grossAssets ||
        prevSnap.netAssets !== nextSnap.netAssets ||
        prevSnap.totalDebt !== nextSnap.totalDebt ||
        JSON.stringify(prevSnap.breakdown) !== JSON.stringify(nextSnap.breakdown);

      if (isChanged) {
        meta.assetHistory[todayStr] = nextSnap;
        // 直近365日分のみ保持
        const keys = Object.keys(meta.assetHistory).sort();
        if (keys.length > 365) {
          keys.slice(0, keys.length - 365).forEach(k => delete meta.assetHistory[k]);
        }
        saveMetaLocalAndCloud();
      }
    }

          function shiftYesterdayBase(deltaAmount) {
      if (!deltaAmount) return;
      if (!meta.dailyBaseHistory || typeof meta.dailyBaseHistory !== "object") {
        meta.dailyBaseHistory = {};
      }
      if (meta.dailyBaseHistory[yesterdayStr] !== undefined) {
        meta.dailyBaseHistory[yesterdayStr] = Number(meta.dailyBaseHistory[yesterdayStr]) + Number(deltaAmount);
      }
    }

    function computeAssetsDayDiff(currentNetAssets) {
      if (!meta.dailyBaseHistory || typeof meta.dailyBaseHistory !== "object") {
        meta.dailyBaseHistory = {};
      }

      // 過去のズレた基準データを一度クリアして再計算する（v2移行フラグ）
      if (!meta.dailyBaseHistory._migratedV2) {
        meta.dailyBaseHistory = { _migratedV2: true };
      }

      // 前日のスナップショットがある場合はそれを基準にする
      if (meta.dailyBaseHistory[yesterdayStr] === undefined) {
        if (meta.assetHistory && meta.assetHistory[yesterdayStr] && meta.assetHistory[yesterdayStr].netAssets !== undefined) {
          meta.dailyBaseHistory[yesterdayStr] = Number(meta.assetHistory[yesterdayStr].netAssets);
        } else {
          // 前日データがない日は、今日の「計算対象ON」の収支だけを差し引いて昨日の基準残高を出す
          const todayNetTx = transactions
            .filter(t => t.date === todayStr && t.includeInCalc !== false)
            .reduce((s, t) => s + (t.type === "income" ? Number(t.amount) : -Number(t.amount)), 0);
          meta.dailyBaseHistory[yesterdayStr] = currentNetAssets - todayNetTx;
        }
      }

      if (meta.dailyBaseHistory[todayStr] !== currentNetAssets) {
        meta.dailyBaseHistory[todayStr] = currentNetAssets;
        saveMetaLocalAndCloud();
      }

      const prevVal = Number(meta.dailyBaseHistory[yesterdayStr] ?? currentNetAssets);
      return currentNetAssets - prevVal;
    }

    // ========== アカウント切り替えポップアップ ==========
    document.getElementById("headerAccountSwitchBtn").addEventListener("click", () => {
      const listHtml = accounts.map(acc => {
        const isCurrent = acc.id === activeAccountId;
        return `
          <div class="swipe-content ${isCurrent ? 'active-account-card' : ''}" data-acc-id="${acc.id}" style="margin-bottom: 8px;">
            <div class="item-left">
              <span class="color-dot" style="background: ${isCurrent ? 'var(--primary)' : '#9ca3af'};"></span>
              <div>
                <div class="item-name">${escapeHtml(acc.name)}</div>
                <div class="item-sub">${acc.url ? 'GAS連携済み' : 'GAS未設定'}</div>
              </div>
            </div>
            <div class="item-right">
              ${isCurrent ? '<span class="active-badge">使用中</span>' : '<span style="font-size:0.78rem; color:var(--primary);">切替 ▶</span>'}
            </div>
          </div>
        `;
      }).join("");

      openModal("アカウント切り替え", `
        <div>${listHtml}</div>
        <button type="button" class="add-row-btn" id="goSettingsAccountsBtn">⚙️ 設定画面でアカウントを追加・編集</button>
      `, () => {
        document.querySelectorAll("#modalBody .swipe-content[data-acc-id]").forEach(el => {
          el.addEventListener("click", () => {
            const targetId = el.dataset.accId;
            closeModal();
            switchAccount(targetId);
          });
        });
        document.getElementById("goSettingsAccountsBtn").addEventListener("click", () => {
          closeModal();
          switchTab("settings");
        });
      });
    });

    // ========== 1. ホーム描画 ==========
    document.getElementById("homeTotalAssetsCard").addEventListener("click", () => {
      const allAssets = getCombinedAssetsList();
      const total = allAssets.reduce((s, a) => s + a.amount, 0);

      let listHtml = "";
      if (allAssets.length === 0 || total === 0) {
        listHtml = `<div class="empty-box">登録されている資産データがまだありません</div>`;
      } else {
        listHtml = `<div class="breakdown-modal-list">` + allAssets.map(item => {
          const pct = Math.round((item.amount / total) * 1000) / 10;
          const badge = item.isBank ? `<span class="badge-bank">銀行口座</span>` : "";
          return `
            <div class="breakdown-modal-row" style="cursor: default;">
              <div class="breakdown-modal-top">
                <div class="item-left">
                  <span class="color-dot" style="background: ${item.color};"></span>
                  <span class="item-name">${escapeHtml(item.name)}</span>
                  ${badge}
                </div>
                <div class="item-right">
                  <span>${formatYen(item.amount)}</span>
                  <span class="pct-pill">${pct}%</span>
                </div>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${item.color};"></div>
              </div>
            </div>
          `;
        }).join("") + `</div>`;
      }

      openModal("資産内訳", `
        <div class="donut-wrap large" id="modalAssetsReadonlyDonut"></div>
        ${listHtml}
      `, () => {
        renderDonutChart("modalAssetsReadonlyDonut", allAssets, "資産合計", 256, 30);
      });
    });

    function getMonthlyExpenseBreakdown() {
      const monthTxs = transactions.filter(
        t => t.date.startsWith(selectedMonth) && t.type === "expense" && t.includeInCalc !== false
      );
      const map = {};
      monthTxs.forEach(t => {
        map[t.category] = (map[t.category] || 0) + Number(t.amount);
      });

          // 当月適用分の固定費は個別項目を出さず「固定費」の1枠にまとめる
      const fixedTotal = getFixedCostTotalForMonth(selectedMonth);
      if (fixedTotal > 0) {
        map["固定費"] = (map["固定費"] || 0) + fixedTotal;
      }

      // 設定がオンの場合、負債の月々の支払額合計を足す
      const debtMonthlyTotal = getAssetSettings().includeDebtInBudgetChart ? getMonthlyDebtTotal() : 0;
      if (debtMonthlyTotal > 0) {
        map["負債"] = (map["負債"] || 0) + debtMonthlyTotal;
      }

      const items = Object.entries(map)
        .map(([name, amount]) => {
          if (name === "固定費") {
            return { name: "固定費", amount, color: "#6366f1" };
          }
          if (name === "負債") {
            return { name: "負債", amount, color: "#f43f5e" };
          }
          const catObj = meta.expenseCategories.find(c => c.name === name);

          return {
            name,
            amount,
            color: catObj ? catObj.color : "#64748b"
          };
        })
        .sort((a, b) => b.amount - a.amount);

      const total = items.reduce((s, i) => s + i.amount, 0);
      return { items, total, fixedTotal, monthExpenseTxs: monthTxs };
    }

    document.getElementById("homeExpenseChartBox").addEventListener("click", () => {
      const { items, total } = getMonthlyExpenseBreakdown();
      const [y, m] = selectedMonth.split("-").map(Number);

      let listHtml = "";
      if (items.length === 0 || total === 0) {
        listHtml = `<div class="empty-box">この月の支出データはまだありません</div>`;
      } else {
        listHtml = `<div class="breakdown-modal-list">` + items.map(item => {
          const pct = Math.round((item.amount / total) * 1000) / 10;
          return `
            <div class="breakdown-modal-row">
              <div class="breakdown-modal-top">
                <div class="item-left">
                  <span class="color-dot" style="background: ${item.color};"></span>
                  <span class="item-name">${escapeHtml(item.name)}</span>
                </div>
                <div class="item-right">
                  <span>${formatYen(item.amount)}</span>
                  <span class="pct-pill">${pct}%</span>
                </div>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${item.color};"></div>
              </div>
            </div>
          `;
        }).join("") + `</div>`;
      }

      openModal(`${y}年${m}月の支出内訳`, `
        <div class="donut-wrap large" id="modalExpandedExpenseDonut"></div>
        ${listHtml}
      `, () => {
        renderDonutChart("modalExpandedExpenseDonut", items, "支出合計", 256, 30);
      });
    });

    document.getElementById("toggleIncomeDrawer").addEventListener("click", () => {
      const drawer = document.getElementById("incomeDrawer");
      const tri = document.getElementById("incomeTriangle");
      const open = drawer.style.display === "none";
      drawer.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("toggleExpenseDrawer").addEventListener("click", () => {
      const drawer = document.getElementById("expenseDrawer");
      const tri = document.getElementById("expenseTriangle");
      const open = drawer.style.display === "none";
      drawer.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("toggleCurrentCardSub").addEventListener("click", e => {
      e.stopPropagation();
      const body = document.getElementById("currentCardSubBody");
      const tri = document.getElementById("currentCardSubTri");
      const open = body.style.display === "none";
      body.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("togglePrevCardSub").addEventListener("click", e => {
      e.stopPropagation();
      const body = document.getElementById("prevCardSubBody");
      const tri = document.getElementById("prevCardSubTri");
      const open = body.style.display === "none";
      body.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("addBudgetBtn").addEventListener("click", () => {
      const usedNames = new Set(meta.budgets.map(b => b.categoryName));
      const available = meta.expenseCategories.filter(c => !usedNames.has(c.name));
      if (available.length === 0) {
        return showToast("すべてのカテゴリーに予算が設定済みです");
      }
      openModal("予算カテゴリーを追加", `
        <div class="field-group">
          <label>カテゴリー</label>
          <select id="mBudCat" class="std-input">
            ${available.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>月間予算額（円）</label>
          <input type="number" inputmode="numeric" id="mBudAmount" class="std-input" placeholder="例: 20000" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">追加</button>
        </div>
      `, () => {
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const categoryName = document.getElementById("mBudCat").value;
          const amount = Number(document.getElementById("mBudAmount").value || 0);
          if (amount <= 0) return alert("予算額を入力してください");
          meta.budgets.push({ id: "b_" + Date.now(), categoryName, amount });
          saveMetaLocalAndCloud();
          closeModal();
          renderHome();
        };
      });
    });

    function openTotalBudgetLimitModal(autoSum) {
      const curManual = Number(meta.totalBudgetLimit || 0);
      openModal("全体の月間予算上限を設定", `
        <div style="font-size: 0.78rem; color: var(--muted); margin-bottom: 10px;">
          手動で月の予算上限額を設定できます。<br>
          0円または空欄にすると、カテゴリー別予算の合計（${formatYen(autoSum)}）が上限になります。
        </div>
        <div class="field-group">
          <label>月間予算上限（円）</label>
          <input type="number" inputmode="numeric" id="mTotalBudgetLimit" class="std-input" value="${curManual > 0 ? curManual : ""}" placeholder="例: 80000" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mResetTotalBudget">自動合計に戻す</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        document.getElementById("mResetTotalBudget").onclick = () => {
          meta.totalBudgetLimit = 0;
          saveMetaLocalAndCloud();
          closeModal();
          renderHome();
          showToast("カテゴリー別予算の合計に戻しました");
        };
        document.getElementById("mSave").onclick = () => {
          const val = Math.max(0, Math.round(Number(document.getElementById("mTotalBudgetLimit").value || 0)));
          meta.totalBudgetLimit = val;
          saveMetaLocalAndCloud();
          closeModal();
          renderHome();
          showToast(val > 0 ? `予算上限を ${formatYen(val)} に設定しました` : "自動合計に設定しました");
        };
      });
    }

    function openPrevCardOverrideModal(card, autoAmount, currentDisplayAmount) {
      const overrideKey = `${selectedMonth}_${card.id}`;
      const hasOverride = meta.prevCardOverrides && meta.prevCardOverrides[overrideKey] !== undefined;
      const range = getCardBillingRangeForPayMonth(card, selectedMonth);

      openModal(`${card.name}（前月分支払い額）`, `
        <div style="font-size: 0.78rem; color: var(--muted); margin-bottom: 10px;">
          対象集計期間: ${range.start.replace(/-/g, "/")} 〜 ${range.end.replace(/-/g, "/")}<br>
          アプリ自動集計額: <strong>${formatYen(autoAmount)}</strong>
        </div>
        <div class="field-group">
          <label>実際の支払い額（円）</label>
          <input type="number" inputmode="numeric" id="mPrevCardAmt" class="std-input" value="${currentDisplayAmount}" />
        </div>
        <div class="btn-row">
          ${hasOverride ? `<button type="button" class="btn-secondary" id="mResetAuto">自動計算に戻す</button>` : `<button type="button" class="btn-secondary" id="mCancel">キャンセル</button>`}
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        if (hasOverride) {
          document.getElementById("mResetAuto").onclick = () => {
            delete meta.prevCardOverrides[overrideKey];
            saveMetaLocalAndCloud();
            closeModal();
            renderHome();
            showToast("自動計算値に戻しました");
          };
        } else {
          document.getElementById("mCancel").onclick = closeModal;
        }
        document.getElementById("mSave").onclick = () => {
          const val = Math.max(0, Math.round(Number(document.getElementById("mPrevCardAmt").value || 0)));
          if (!meta.prevCardOverrides) meta.prevCardOverrides = {};
          meta.prevCardOverrides[overrideKey] = val;
          saveMetaLocalAndCloud();
          closeModal();
          renderHome();
          showToast("支払い額を更新しました");
        };
      });
    }

           function openDayDiffBreakdownModal(dayDiff) {
      const yesterdaySnap = meta.assetHistory?.[yesterdayStr] || null;
      const yesterdayBreakdown = yesterdaySnap?.breakdown || {};
      const currentAssets = getCombinedAssetsList();

      const todayIncomeTxs = transactions.filter(
        t => t.date === todayStr && t.type === "income" && t.includeInCalc !== false
      );
      const todayExpenseTxs = transactions.filter(
        t => t.date === todayStr && t.type === "expense" && t.includeInCalc !== false
      );

      const diffItems = [];
      const chartItems = [];

      // 1. 今日の支出（計算対象ON）
      todayExpenseTxs.forEach(t => {
        const amt = Number(t.amount || 0);
        if (amt <= 0) return;
        const catObj = (meta.expenseCategories || []).find(c => c.name === t.category);
        const col = catObj ? catObj.color : "#ef4444";
        diffItems.push({
          label: `${t.category}${t.memo ? `（${t.memo}）` : ""}`,
          signedAmount: -amt,
          color: col,
          tag: "本日の支出"
        });
        chartItems.push({ name: t.category, amount: amt, color: col });
      });

      // 2. 今日の収入（計算対象ON）
      todayIncomeTxs.forEach(t => {
        const amt = Number(t.amount || 0);
        if (amt <= 0) return;
        const catObj = (meta.incomeCategories || []).find(c => c.name === t.category);
        const col = catObj ? catObj.color : "#10b981";
        diffItems.push({
          label: `${t.category}${t.memo ? `（${t.memo}）` : ""}`,
          signedAmount: amt,
          color: col,
          tag: "本日の収入"
        });
        chartItems.push({ name: t.category, amount: amt, color: col });
      });

      // 3. 昨日スナップショットがある場合は口座・資産残高の直接増減も抽出
      if (yesterdaySnap) {
        currentAssets.forEach(asset => {
          const prevAmt = Number(yesterdayBreakdown[asset.name] ?? asset.amount);
          const delta = Number(asset.amount) - prevAmt;
          if (delta !== 0 && diffItems.length === 0) {
            diffItems.push({
              label: asset.name,
              signedAmount: delta,
              color: asset.color || "#3b82f6",
              tag: "残高変動"
            });
            chartItems.push({ name: asset.name, amount: Math.abs(delta), color: asset.color || "#3b82f6" });
          }
        });
      }

      // 端数・その他調整分がある場合は補完
      const explainedSum = diffItems.reduce((s, i) => s + i.signedAmount, 0);
      const residual = Math.round(dayDiff - explainedSum);
      if (residual !== 0) {
        diffItems.push({
          label: "残高調整・その他変動",
          signedAmount: residual,
          color: "#64748b",
          tag: "調整"
        });
        chartItems.push({ name: "残高調整・その他", amount: Math.abs(residual), color: "#64748b" });
      }

      const absTotal = chartItems.reduce((s, c) => s + Number(c.amount || 0), 0);

      let listHtml = "";
      if (diffItems.length === 0) {
        listHtml = `<div class="empty-box">前日からの資産変動はありません（¥0）</div>`;
      } else {
        listHtml = `<div class="breakdown-modal-list">` + diffItems.map(item => {
          const pct = absTotal > 0 ? Math.round((Math.abs(item.signedAmount) / absTotal) * 1000) / 10 : 0;
          const valColor = item.signedAmount > 0 ? "var(--income)" : (item.signedAmount < 0 ? "var(--expense)" : "var(--text)");
          return `
            <div class="breakdown-modal-row" style="cursor: default;">
              <div class="breakdown-modal-top">
                <div class="item-left" style="min-width:0;">
                  <span class="color-dot" style="background: ${item.color};"></span>
                  <span class="item-name" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(item.label)}</span>
                  <span class="badge-off">${escapeHtml(item.tag)}</span>
                </div>
                <div class="item-right">
                  <span style="color: ${valColor};">${formatSignedYen(item.signedAmount)}</span>
                  <span class="pct-pill">${pct}%</span>
                </div>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${item.color};"></div>
              </div>
            </div>
          `;
        }).join("") + `</div>`;
      }

      openModal("前日比の内訳", `
        <div class="donut-wrap large" id="modalDayDiffDonut"></div>
        ${listHtml}
      `, () => {
        renderDonutChart("modalDayDiffDonut", chartItems, "前日比", 256, 30);
        const centerVal = document.querySelector("#modalDayDiffDonut .donut-center-value");
        if (centerVal) {
          centerVal.textContent = formatSignedYen(dayDiff);
          centerVal.style.color = dayDiff > 0 ? "var(--income)" : (dayDiff < 0 ? "var(--expense)" : "var(--text)");
        }
      });
    }

    function renderHome() {
      const currentAcc = getActiveAccount();
      const accSwitchBtn = document.getElementById("headerAccountSwitchBtn");
      if (accSwitchBtn) {
        const accLabel = currentAcc ? currentAcc.name : "個人用";
        accSwitchBtn.title = `アカウント切替（現在: ${accLabel}）`;
        accSwitchBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        `;
      }

      const monthTxs = transactions.filter(t => t.date.startsWith(selectedMonth));

      // 今月の支出内訳（固定費は1枠に集約）
      const { items: expenseItems, total: monthExpense, fixedTotal, monthExpenseTxs } = getMonthlyExpenseBreakdown();
      renderDonutChart("homeExpenseDonut", expenseItems, "今月の支出", 176, 22);

      // 今月の収入集計
      const monthIncomeTxs = monthTxs.filter(t => t.type === "income" && t.includeInCalc !== false);
      const monthIncome = monthIncomeTxs.reduce((s, t) => s + Number(t.amount), 0);

             // 資産総額 ＝ 資産タブ合計（銀行口座含む） − 表示中の月の支出合計（設定オン時は負債総額も引く）
      const grossAssets = getGrossAssetsTotal();
      const isDeductDebt = Boolean(getAssetSettings().deductDebtFromTotal);
      const totalDebtBalance = (meta.debts || []).reduce((s, d) => s + Number(d.totalAmount || 0), 0);
      const netAssets = grossAssets - monthExpense - (isDeductDebt ? totalDebtBalance : 0);

      const heroEl = document.getElementById("homeTotalAssets");
      heroEl.textContent = formatYen(netAssets);
      heroEl.style.color = netAssets < 0 ? "var(--expense)" : "var(--text)";

           const dayDiff = computeAssetsDayDiff(netAssets);
      recordDailyAssetSnapshot(grossAssets, netAssets, totalDebtBalance, dayDiff);

            const diffEl = document.getElementById("homeAssetsDiff");
      if (isDeductDebt) {
        diffEl.textContent = "前日比 -";
        diffEl.style.color = "var(--muted)";
        diffEl.style.cursor = "default";
        diffEl.onclick = null;
      } else {
        diffEl.textContent = `前日比 ${formatSignedYen(dayDiff)}`;
        diffEl.style.color = dayDiff > 0 ? "var(--income)" : (dayDiff < 0 ? "var(--expense)" : "var(--muted)");
        diffEl.style.cursor = "pointer";
        diffEl.style.display = "inline-block";
        diffEl.style.padding = "2px 8px";
        diffEl.style.borderRadius = "999px";
        diffEl.style.background = "rgba(15, 23, 42, 0.04)";
        diffEl.onclick = e => {
          e.stopPropagation();
          openDayDiffBreakdownModal(dayDiff);
        };
      }

      // 収入ドロワー描画
      document.getElementById("homeIncomeTotal").textContent = formatYen(monthIncome);
      const incBreakdownEl = document.getElementById("incomeBreakdownList");
      if (monthIncomeTxs.length === 0) {
        incBreakdownEl.innerHTML = `<div class="card-breakdown-row" style="justify-content:center; color:var(--muted);">今月の収入記録はありません</div>`;
      } else {
        const incMap = {};
        monthIncomeTxs.forEach(t => {
          incMap[t.category] = (incMap[t.category] || 0) + Number(t.amount);
        });
        incBreakdownEl.innerHTML = Object.entries(incMap)
          .sort((a, b) => b[1] - a[1])
          .map(([catName, amt]) => {
            const catObj = meta.incomeCategories.find(c => c.name === catName);
            return `
              <div class="card-breakdown-row">
                <div class="item-left">
                  <span class="color-dot" style="background: ${catObj ? catObj.color : '#10b981'};"></span>
                  <span class="item-name">${escapeHtml(catName)}</span>
                </div>
                <div class="item-right" style="color: var(--income);">${formatYen(amt)}</div>
              </div>
            `;
          }).join("");
      }

          // 支出・収支表示
      document.getElementById("homeExpenseTotal").textContent = formatYen(monthExpense);

      const monthBalance = monthIncome - monthExpense;
      const balEl = document.getElementById("homeBalanceTotal");
      balEl.textContent = formatSignedYen(monthBalance);
      balEl.style.color = monthBalance < 0 ? "var(--expense)" : (monthBalance > 0 ? "var(--income)" : "var(--text)");

      // --- 1. 今月分のクレジットカード別支払い額合計 ---
      const registeredCards = meta.creditCards || [];
      const registeredCardNames = new Set(registeredCards.map(c => c.name));
      const cardSumMap = {};
      let legacyGenericCardSum = 0;

      monthExpenseTxs.forEach(t => {
        if (registeredCardNames.has(t.payment)) {
          cardSumMap[t.payment] = (cardSumMap[t.payment] || 0) + Number(t.amount);
        } else if (t.payment === "クレジットカード") {
          legacyGenericCardSum += Number(t.amount);
        }
      });

      let totalCardExpense = legacyGenericCardSum;
      registeredCards.forEach(c => {
        totalCardExpense += (cardSumMap[c.name] || 0);
      });

      const nonCardExpense = monthExpense - totalCardExpense;
      document.getElementById("homeCardExpenseTotal").textContent = formatYen(totalCardExpense);
      document.getElementById("homeNonCardExpenseTotal").textContent = formatYen(nonCardExpense);

      const cardBreakdownEl = document.getElementById("cardExpenseBreakdownList");
      if (registeredCards.length === 0 && legacyGenericCardSum === 0) {
        cardBreakdownEl.innerHTML = `
          <div class="card-breakdown-row" id="goSettingsCardHint" style="cursor: pointer; color: var(--primary); justify-content: center; font-weight: 700;">
            設定画面からクレジットカードを追加できます ▶
          </div>
        `;
        document.getElementById("goSettingsCardHint").addEventListener("click", () => switchTab("settings"));
      } else {
        let rowsHtml = registeredCards.map(c => `
          <div class="card-breakdown-row">
            <div class="item-left">
              <span class="color-dot" style="background: ${c.color || '#3b82f6'};"></span>
              <span class="item-name">${escapeHtml(c.name)}</span>
            </div>
            <div class="item-right">${formatYen(cardSumMap[c.name] || 0)}</div>
          </div>
        `).join("");

        if (legacyGenericCardSum > 0) {
          rowsHtml += `
            <div class="card-breakdown-row">
              <div class="item-left">
                <span class="color-dot" style="background: #3b82f6;"></span>
                <span class="item-name">クレジットカード</span>
              </div>
              <div class="item-right">${formatYen(legacyGenericCardSum)}</div>
            </div>
          `;
        }
        cardBreakdownEl.innerHTML = rowsHtml;
      }

           // --- 2. 前月分のカード別支払い額合計 ---
      const prevCardBreakdownEl = document.getElementById("prevCardExpenseBreakdownList");
      prevCardBreakdownEl.innerHTML = "";
      let totalPrevCardPayment = 0;

      if (registeredCards.length === 0) {
        prevCardBreakdownEl.innerHTML = `<div class="card-breakdown-row" style="justify-content:center; color:var(--muted);">クレジットカードが未登録です</div>`;
      } else {
        registeredCards.forEach(c => {
          const range = getCardBillingRangeForPayMonth(c, selectedMonth);
          const autoAmount = getCardAutoBillAmountForPayMonth(c, selectedMonth);

          const overrideKey = `${selectedMonth}_${c.id}`;

          const hasOverride = meta.prevCardOverrides && meta.prevCardOverrides[overrideKey] !== undefined;
          const displayAmount = hasOverride ? Number(meta.prevCardOverrides[overrideKey]) : autoAmount;
          totalPrevCardPayment += displayAmount;

          const row = document.createElement("div");
          row.className = "card-breakdown-row editable";
          row.innerHTML = `
            <div class="item-left">
              <span class="color-dot" style="background: ${c.color || '#3b82f6'};"></span>
              <div>
                <div class="item-name">${escapeHtml(c.name)} ${hasOverride ? '<span class="badge-card">調整済</span>' : ''}</div>
                <div class="item-sub" style="font-size:0.7rem;">対象: ${range.start.slice(5).replace("-", "/")}〜${range.end.slice(5).replace("-", "/")}</div>
              </div>
            </div>
            <div class="item-right">
              <span>${formatYen(displayAmount)}</span>
              <span style="font-size:0.72rem; color:var(--muted);">✎</span>
            </div>
          `;
          row.addEventListener("click", () => openPrevCardOverrideModal(c, autoAmount, displayAmount));
          prevCardBreakdownEl.appendChild(row);
        });
      }
      document.getElementById("homePrevCardExpenseTotal").textContent = formatYen(totalPrevCardPayment);

      // --- 予算設定リスト ---
      const catSpentMap = {};
      expenseItems.forEach(item => {
        catSpentMap[item.name] = item.amount;
      });

      const budgetListEl = document.getElementById("budgetList");
      budgetListEl.innerHTML = "";

      const budgetedSet = new Set();
      let autoBudgetSum = 0;

      meta.budgets.forEach(b => {
        budgetedSet.add(b.categoryName);
        const catObj = meta.expenseCategories.find(c => c.name === b.categoryName);
        const baseColor = catObj ? catObj.color : "#3b82f6";
        const spent = catSpentMap[b.categoryName] || 0;
        const limit = Number(b.amount || 0);
        const isOver = limit > 0 && spent > limit;
        const barColor = isOver ? "#ff1744" : baseColor;
        const pct = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;

        autoBudgetSum += limit;

        const row = createSwipeItem({
          innerHtml: `
            <div class="budget-item-inner">
              <div class="budget-top">
                <div class="item-left">
                  <span class="color-dot" style="background: ${baseColor};"></span>
                  <span class="item-name">${escapeHtml(b.categoryName)}</span>
                </div>
                <div style="font-size: 0.82rem; font-weight: 700; font-variant-numeric: tabular-nums;">
                  <span style="color: ${isOver ? '#ff1744' : 'var(--text)'};">${formatYen(spent)}</span>
                  <span style="color: var(--muted);"> / ${formatYen(limit)}</span>
                </div>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${pct}%; background: ${barColor};"></div>
              </div>
            </div>
          `,
          onTap: () => {
            openModal(`${b.categoryName} の予算編集`, `
              <div class="field-group">
                <label>月間予算額（円）</label>
                <input type="number" inputmode="numeric" id="mEditBudAmt" class="std-input" value="${limit}" />
              </div>
              <div class="btn-row">
                <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
                <button type="button" class="btn-save" id="mSave">保存</button>
              </div>
            `, () => {
              document.getElementById("mCancel").onclick = closeModal;
              document.getElementById("mSave").onclick = () => {
                b.amount = Number(document.getElementById("mEditBudAmt").value || 0);
                saveMetaLocalAndCloud();
                closeModal();
                renderHome();
              };
            });
          },
          onDelete: () => {
            meta.budgets = meta.budgets.filter(x => x.id !== b.id);
            saveMetaLocalAndCloud();
            renderHome();
          }
        });
        budgetListEl.appendChild(row);
      });

             // 未設定カテゴリーをまとめた「その他」（固定費・負債は別枠のため除外）
      let otherSpent = 0;
      Object.entries(catSpentMap).forEach(([catName, val]) => {
        if (!budgetedSet.has(catName) && catName !== "固定費" && catName !== "負債") otherSpent += val;
      });

      const otherLimit = Number(meta.otherBudget || 0);
      const isOtherOver = otherLimit > 0 && otherSpent > otherLimit;
      const otherBarColor = isOtherOver ? "#ff1744" : "#64748b";
      const otherPct = otherLimit > 0 ? Math.min(100, Math.round((otherSpent / otherLimit) * 100)) : 0;
      autoBudgetSum += otherLimit;

      const otherRow = document.createElement("div");
      otherRow.className = "swipe-content";
      otherRow.innerHTML = `
        <div class="budget-item-inner">
          <div class="budget-top">
            <div class="item-left">
              <span class="color-dot" style="background: #64748b;"></span>
              <span class="item-name">その他（未設定カテゴリー）</span>
            </div>
            <div style="font-size: 0.82rem; font-weight: 700; font-variant-numeric: tabular-nums;">
              <span style="color: ${isOtherOver ? '#ff1744' : 'var(--text)'};">${formatYen(otherSpent)}</span>
              <span style="color: var(--muted);"> / ${formatYen(otherLimit)}</span>
            </div>
          </div>
          <div class="budget-bar-track">
            <div class="budget-bar-fill" style="width: ${otherPct}%; background: ${otherBarColor};"></div>
          </div>
        </div>
      `;
      otherRow.addEventListener("click", () => {
        openModal("その他（未設定カテゴリー）の予算", `
          <div class="field-group">
            <label>まとめて設定する月間予算額（円）</label>
            <input type="number" inputmode="numeric" id="mOtherBud" class="std-input" value="${otherLimit}" />
          </div>
          <div class="btn-row">
            <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
            <button type="button" class="btn-save" id="mSave">保存</button>
          </div>
        `, () => {
          document.getElementById("mCancel").onclick = closeModal;
          document.getElementById("mSave").onclick = () => {
            meta.otherBudget = Number(document.getElementById("mOtherBud").value || 0);
            saveMetaLocalAndCloud();
            closeModal();
            renderHome();
          };
        });
      });
      budgetListEl.appendChild(otherRow);

      // 全体予算上限ボックス描画（手動設定があれば優先、未設定時は個別予算合計）
      const manualLimit = Number(meta.totalBudgetLimit || 0);
      const effectiveTotalLimit = manualLimit > 0 ? manualLimit : autoBudgetSum;
      const isTotalOver = effectiveTotalLimit > 0 && monthExpense > effectiveTotalLimit;
      const totalBarColor = isTotalOver ? "#ff1744" : "#2563eb";
      const totalPct = effectiveTotalLimit > 0 ? Math.min(100, Math.round((monthExpense / effectiveTotalLimit) * 100)) : 0;

      const totalBudgetBox = document.getElementById("totalBudgetLimitBox");
      totalBudgetBox.innerHTML = `
        <div class="budget-item-inner">
          <div class="budget-top">
            <div class="item-left" style="gap: 6px;">
              <span class="item-name" style="color: var(--primary);">全体予算上限</span>
              <span class="badge-card">${manualLimit > 0 ? "手動設定" : "自動合計"}</span>
              <span style="font-size: 0.72rem; color: var(--muted);">✎</span>
            </div>
            <div style="font-size: 0.85rem; font-weight: 800; font-variant-numeric: tabular-nums;">
              <span style="color: ${isTotalOver ? '#ff1744' : 'var(--text)'};">${formatYen(monthExpense)}</span>
              <span style="color: var(--muted);"> / ${formatYen(effectiveTotalLimit)}</span>
            </div>
          </div>
          <div class="budget-bar-track">
            <div class="budget-bar-fill" style="width: ${totalPct}%; background: ${totalBarColor};"></div>
          </div>
        </div>
      `;
      totalBudgetBox.onclick = () => openTotalBudgetLimitModal(autoBudgetSum);

           document.getElementById("budgetSummaryText").textContent =
        `上限 ${formatYen(effectiveTotalLimit)}`;

      renderAnnualPlan();
    }

    // ========== 年間支出予定（データ取得・モーダル・描画） ==========
    function getOrCreateAnnualYearData(yearStr) {
      if (!meta.annualPlans || typeof meta.annualPlans !== "object") {
        meta.annualPlans = {};
      }
      if (!meta.annualPlans[yearStr]) {
        meta.annualPlans[yearStr] = {
          bars: {
            income: { name: "予定収入", color: "#10b981", manualMax: 0 },
            fixed: { name: "固定費", color: "#6366f1", manualMax: 0 },
            expense: { name: "支出予想", color: "#ef4444", manualMax: 0 }
          },
          months: {}
        };
      }
      const plan = meta.annualPlans[yearStr];
      if (!plan.bars) {
        plan.bars = {
          income: { name: "予定収入", color: "#10b981", manualMax: 0 },
          fixed: { name: "固定費", color: "#6366f1", manualMax: 0 },
          expense: { name: "支出予想", color: "#ef4444", manualMax: 0 }
        };
      }
      if (!plan.months) plan.months = {};
      for (let m = 1; m <= 12; m++) {
        const key = String(m);
        if (!plan.months[key]) {
          plan.months[key] = { plannedIncome: 0, categories: [] };
        }
        if (!Array.isArray(plan.months[key].categories)) {
          plan.months[key].categories = [];
        }
      }
      return plan;
    }

    // 鉛筆ボタン：3本のバーの名前・色・手動目標数値を編集
    function openAnnualPlanEditModal(yearStr, autoTotals) {
      const plan = getOrCreateAnnualYearData(yearStr);
      const bInc = plan.bars.income;
      const bFix = plan.bars.fixed;
      const bExp = plan.bars.expense;

      openModal(`${yearStr}年 年間予定バーの編集`, `
        <div style="font-size:0.76rem; color:var(--muted); margin-bottom:10px;">
          ※目標数値（分母）を0または空欄にすると、1〜12月の予定合計が自動適用されます。
        </div>

               <div class="summary-box" style="margin-bottom:10px;">
          <div style="font-size:0.8rem; font-weight:700; margin-bottom:6px;">1本目のバー（収入系）</div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <input type="text" id="mPlanIncName" class="std-input" style="flex:1;" value="${escapeHtml(bInc.name)}" placeholder="表示名" />
            <span style="font-size:0.78rem; color:var(--muted);">色</span>
            <label style="width:32px; height:32px; border-radius:50%; overflow:hidden; border:2px solid #e5e7eb; flex-shrink:0; cursor:pointer; display:inline-block; background:${bInc.color};">
              <input type="color" id="mPlanIncColor" value="${bInc.color}" style="opacity:0; width:100%; height:100%; cursor:pointer;" oninput="this.parentElement.style.background=this.value" />
            </label>
          </div>
          <input type="number" inputmode="numeric" id="mPlanIncMax" class="std-input" value="${bInc.manualMax > 0 ? bInc.manualMax : ""}" placeholder="目標数値（自動合計: ${autoTotals.income}）" />
        </div>

        <div class="summary-box" style="margin-bottom:10px;">
          <div style="font-size:0.8rem; font-weight:700; margin-bottom:6px;">2本目のバー（固定費系）</div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <input type="text" id="mPlanFixName" class="std-input" style="flex:1;" value="${escapeHtml(bFix.name)}" placeholder="表示名" />
            <span style="font-size:0.78rem; color:var(--muted);">色</span>
            <label style="width:32px; height:32px; border-radius:50%; overflow:hidden; border:2px solid #e5e7eb; flex-shrink:0; cursor:pointer; display:inline-block; background:${bFix.color};">
              <input type="color" id="mPlanFixColor" value="${bFix.color}" style="opacity:0; width:100%; height:100%; cursor:pointer;" oninput="this.parentElement.style.background=this.value" />
            </label>
          </div>
          <input type="number" inputmode="numeric" id="mPlanFixMax" class="std-input" value="${bFix.manualMax > 0 ? bFix.manualMax : ""}" placeholder="目標数値（自動合計: ${autoTotals.fixed}）" />
        </div>

        <div class="summary-box" style="margin-bottom:10px;">
          <div style="font-size:0.8rem; font-weight:700; margin-bottom:6px;">3本目のバー（支出予想系）</div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <input type="text" id="mPlanExpName" class="std-input" style="flex:1;" value="${escapeHtml(bExp.name)}" placeholder="表示名" />
            <span style="font-size:0.78rem; color:var(--muted);">色</span>
            <label style="width:32px; height:32px; border-radius:50%; overflow:hidden; border:2px solid #e5e7eb; flex-shrink:0; cursor:pointer; display:inline-block; background:${bExp.color};">
              <input type="color" id="mPlanExpColor" value="${bExp.color}" style="opacity:0; width:100%; height:100%; cursor:pointer;" oninput="this.parentElement.style.background=this.value" />
            </label>
          </div>
          <input type="number" inputmode="numeric" id="mPlanExpMax" class="std-input" value="${bExp.manualMax > 0 ? bExp.manualMax : ""}" placeholder="目標数値（自動合計: ${autoTotals.expense}）" />
        </div>

        <div class="summary-box" style="margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <span style="font-size:0.82rem; font-weight:700;">全体のタブを閉じたときに各月のタブも閉じる</span>
          <label class="ios-switch">
            <input type="checkbox" id="mPlanCloseMonthsToggle" ${getAssetSettings().closeAnnualMonthsOnCollapse !== false ? "checked" : ""} />
            <span class="ios-slider"></span>
          </label>
        </div>

        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          bInc.name = document.getElementById("mPlanIncName").value.trim() || "予定収入";
          bInc.color = document.getElementById("mPlanIncColor").value;
          bInc.manualMax = Math.max(0, Math.round(Number(document.getElementById("mPlanIncMax").value || 0)));

          bFix.name = document.getElementById("mPlanFixName").value.trim() || "固定費";
          bFix.color = document.getElementById("mPlanFixColor").value;
          bFix.manualMax = Math.max(0, Math.round(Number(document.getElementById("mPlanFixMax").value || 0)));

          bExp.name = document.getElementById("mPlanExpName").value.trim() || "支出予想";
          bExp.color = document.getElementById("mPlanExpColor").value;
          bExp.manualMax = Math.max(0, Math.round(Number(document.getElementById("mPlanExpMax").value || 0)));

          getAssetSettings().closeAnnualMonthsOnCollapse = document.getElementById("mPlanCloseMonthsToggle").checked;

          saveMetaLocalAndCloud();
          closeModal();
          renderAnnualPlan();
          showToast("年間予定の設定を保存しました");
        };
      });
    }

    // 月別の予定収入を編集するモーダル
    function openMonthPlanIncomeModal(yearStr, monthNum) {
      const plan = getOrCreateAnnualYearData(yearStr);
      const mData = plan.months[String(monthNum)];
      openModal(`${yearStr}年${monthNum}月の予定収入`, `
        <div class="field-group">
          <label>予定収入額（円）</label>
          <input type="number" inputmode="numeric" id="mMonthPlanInc" class="std-input" value="${mData.plannedIncome || ""}" placeholder="例: 120000" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        document.getElementById("mCancel").onclick = closeModal;
               document.getElementById("mSave").onclick = async () => {
          const val = Math.max(0, Math.round(Number(document.getElementById("mMonthPlanInc").value || 0)));
          meta.annualPlans[yearStr].months[String(monthNum)].plannedIncome = val;
            meta.annualPlans[yearStr].months[String(monthNum)].categories = mData.categories;
          saveMetaLocalAndCloud();
          closeModal();
          renderAnnualPlan();
          showToast(`${monthNum}月のイベントを保存しました`);
        };
      });
    }


    // 月別の支出予定カテゴリを追加・編集・削除するモーダル
    // 月別のイベント（支出予定）を追加・編集・削除するモーダル
    function openMonthPlanCategoryModal(yearStr, monthNum, catObj) {
      const isNew = !catObj;
      const plan = getOrCreateAnnualYearData(yearStr);
      const mData = plan.months[String(monthNum)];
      const expCats = meta.expenseCategories || [];
      const initialCatName = catObj?.categoryName || expCats[0]?.name || "その他支出";
      const matchedExpCat = expCats.find(c => c.name === initialCatName);
      const defColor = catObj?.color || matchedExpCat?.color || "#3b82f6";

      openModal(isNew ? `${monthNum}月にイベントを追加` : `${monthNum}月のイベントを編集`, `
        <div class="field-group">
          <label>イベント名</label>
          <input type="text" id="mPlanEventName" class="std-input" value="${escapeHtml(catObj?.name || "")}" placeholder="例: 旅行、帰省、プレゼント" />
        </div>
        <div class="field-group">
          <label>対応するカテゴリー（円グラフに反映）</label>
          <select id="mPlanTargetCat" class="std-input">
            ${expCats.map(c => `<option value="${escapeHtml(c.name)}" ${c.name === initialCatName ? "selected" : ""}>${escapeHtml(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>予定金額（円）</label>
          <input type="number" inputmode="numeric" id="mPlanCatAmt" class="std-input" value="${catObj ? catObj.amount : ""}" placeholder="例: 30000" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          ${!isNew ? `<button type="button" class="btn-secondary" id="mDeletePlanCat" style="color:var(--expense);">削除</button>` : `<button type="button" class="btn-secondary" id="mCancel">キャンセル</button>`}
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        let getColor = bindColorPicker(defColor);

        // カテゴリー変更時に色を自動連動
        const targetCatSel = document.getElementById("mPlanTargetCat");
        targetCatSel.addEventListener("change", () => {
          const found = expCats.find(c => c.name === targetCatSel.value);
          if (found && found.color) {
            const customInput = document.getElementById("modalCustomColor");
            if (customInput) {
              customInput.value = found.color;
              customInput.dispatchEvent(new Event("input"));
            }
          }
        });

        if (!isNew) {
          document.getElementById("mDeletePlanCat").onclick = () => {
            mData.categories = mData.categories.filter(c => c.id !== catObj.id);
            saveMetaLocalAndCloud();
            closeModal();
            renderAnnualPlan();
            showToast("削除しました");
          };
        } else {
          document.getElementById("mCancel").onclick = closeModal;
        }
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mPlanEventName").value.trim();
          const categoryName = targetCatSel.value;
          const amount = Math.max(0, Math.round(Number(document.getElementById("mPlanCatAmt").value || 0)));
          if (!name) return alert("イベント名を入力してください");
          if (isNew) {
            mData.categories.push({
              id: "pcat_" + Date.now(),
              name,
              categoryName,
              amount,
              color: getColor()
            });
          } else {
            catObj.name = name;
            catObj.categoryName = categoryName;
            catObj.amount = amount;
            catObj.color = getColor();
          }
          saveMetaLocalAndCloud();
          closeModal();
          renderAnnualPlan();
        };
      });
    }

      // 過去データからカテゴリー別の月平均変動費を算出する
    function calculateHistoricalCategoryAverages() {
      const periodSetting = String(getNotifyPredictSettings().forecastMonths || "3");
      const currentYm = `${yyyy}-${mm}`;

      // 対象とする過去の年月リストを抽出（当月は途中のため除外し、確定済みの過去月を優先。過去月が0件なら当月も対象）
      const validTxs = transactions.filter(
        t => t.type === "expense" && t.includeInCalc !== false && !BANK_DEDUCT_CATEGORIES.has(t.category)
      );
      const pastMonthsSet = new Set(
        validTxs.map(t => t.date.slice(0, 7)).filter(ym => ym < currentYm)
      );
      let targetMonths = Array.from(pastMonthsSet).sort();

      if (targetMonths.length === 0) {
        const allMonthsSet = new Set(validTxs.map(t => t.date.slice(0, 7)));
        targetMonths = Array.from(allMonthsSet).sort();
      } else if (periodSetting !== "all") {
        const limitN = Math.max(1, Number(periodSetting) || 3);
        targetMonths = targetMonths.slice(-limitN);
      }

      const monthCount = targetMonths.length;
      if (monthCount === 0) {
        return {
          periodLabel: periodSetting === "all" ? "全期間" : `直近${periodSetting}ヶ月`,
          monthCount: 0,
          targetMonths: [],
          categoryAverages: [],
          monthlyVariableAverageTotal: 0
        };
      }

      const targetMonthSet = new Set(targetMonths);
      const catSumMap = {};
      validTxs.forEach(t => {
        const ym = t.date.slice(0, 7);
        if (!targetMonthSet.has(ym)) return;
        catSumMap[t.category] = (catSumMap[t.category] || 0) + Number(t.amount || 0);
      });

      const categoryAverages = Object.entries(catSumMap)
        .map(([category, sum]) => {
          const catObj = (meta.expenseCategories || []).find(c => c.name === category);
          const avg = Math.round(sum / monthCount);
          return {
            category,
            totalInPeriod: sum,
            monthlyAvg: avg,
            color: catObj ? catObj.color : "#64748b"
          };
        })
        .filter(item => item.monthlyAvg > 0)
        .sort((a, b) => b.monthlyAvg - a.monthlyAvg);

      const monthlyVariableAverageTotal = categoryAverages.reduce((s, c) => s + c.monthlyAvg, 0);
      const periodLabel = periodSetting === "all"
        ? `全期間（${monthCount}ヶ月分）`
        : `直近${periodSetting}ヶ月（実績${monthCount}ヶ月分）`;

      return {
        periodLabel,
        monthCount,
        targetMonths,
        categoryAverages,
        monthlyVariableAverageTotal
      };
    }

    // カテゴリー別の月平均内訳＆月別支出予測モーダル
    function openForecastDetailModal(yearStr, forecastStats, monthlyRows, annualMinExpense, annualForecastExpense) {
      const catListHtml = forecastStats.categoryAverages.length === 0
        ? `<div class="empty-box">過去の支出データがまだ少ないため、変動費平均は ¥0 で計算されています</div>`
        : `<div class="breakdown-modal-list" style="margin-bottom:14px;">` + forecastStats.categoryAverages.map(item => {
            const pct = forecastStats.monthlyVariableAverageTotal > 0
              ? Math.round((item.monthlyAvg / forecastStats.monthlyVariableAverageTotal) * 1000) / 10
              : 0;
            return `
              <div class="breakdown-modal-row" style="cursor:default;">
                <div class="breakdown-modal-top">
                  <div class="item-left">
                    <span class="color-dot" style="background:${item.color};"></span>
                    <span class="item-name">${escapeHtml(item.category)}</span>
                  </div>
                  <div class="item-right">
                    <span>月平均 ${formatYen(item.monthlyAvg)}</span>
                    <span class="pct-pill">${pct}%</span>
                  </div>
                </div>
                <div class="budget-bar-track">
                  <div class="budget-bar-fill" style="width:${Math.min(100, pct)}%; background:${item.color};"></div>
                </div>
              </div>
            `;
          }).join("") + `</div>`;

      const monthTableHtml = `<div style="display:grid; gap:6px; max-height:220px; overflow-y:auto;">` +
        monthlyRows.map(r => `
          <div class="card-breakdown-row" style="background:#f8fafc;">
            <div class="item-left">
              <span class="item-name">${r.month}月</span>
              <span class="badge-off">${r.isPast ? "確定・実績" : "予測込"}</span>
            </div>
            <div class="item-right" style="font-size:0.78rem;">
              <span style="color:var(--muted);">最低 ${formatYen(r.minExpense)}</span>
              <span style="margin:0 4px; color:var(--muted);">/</span>
              <span style="color:var(--text);">予測 ${formatYen(r.forecastExpense)}</span>
            </div>
          </div>
        `).join("") + `</div>`;

      openModal(`${yearStr}年 支出予測・カテゴリー平均内訳`, `
        <div class="summary-box" style="margin-bottom:10px;">
          <div style="font-size:0.74rem; color:var(--muted); margin-bottom:6px;">集計基準: ${escapeHtml(forecastStats.periodLabel)}</div>
          <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
            <span style="color:var(--muted);">年間最低支出（固定費＋負債＋イベント）</span>
            <strong>${formatYen(annualMinExpense)}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
            <span style="color:var(--muted);">変動費の月平均合計（通常支出）</span>
            <strong>+${formatYen(forecastStats.monthlyVariableAverageTotal)} / 月</strong>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.92rem; padding-top:6px; border-top:1px dashed var(--border);">
            <span style="font-weight:800; color:var(--primary);">年間支出予測トータル</span>
            <strong style="color:var(--primary);">${formatYen(annualForecastExpense)}</strong>
          </div>
        </div>
        <div style="font-size:0.8rem; font-weight:800; margin-bottom:6px;">カテゴリー別の月平均変動費</div>
        ${catListHtml}
        <div style="font-size:0.8rem; font-weight:800; margin-bottom:6px;">${yearStr}年 月別の最低支出 / 予測支出</div>
        ${monthTableHtml}
      `);
    }

    // 年間予定の円グラフモーダル（予定収入に対する支出内訳と残りのお金）
    function openAnnualPlanDonutModal(yearStr) {
      let includeVarForecast = true;

      function renderModalBody() {
        const plan = getOrCreateAnnualYearData(yearStr);
        const yearNum = Number(yearStr);
        const curYearNum = today.getFullYear();
        const curMonthNum = today.getMonth() + 1;
        const forecastStats = calculateHistoricalCategoryAverages();

        let annualPlannedIncome = 0;
        let annualFixedTotal = 0;
        let futureMonthCount = 0;
        const catSumMap = {};

        for (let m = 1; m <= 12; m++) {
          const ym = `${yearStr}-${String(m).padStart(2, "0")}`;
          const mData = plan.months[String(m)];
          annualPlannedIncome += Number(mData.plannedIncome || 0);
          annualFixedTotal += getFixedCostTotalForMonth(ym);

          const isFutureOrCurrent = yearNum > curYearNum || (yearNum === curYearNum && m >= curMonthNum);
          if (isFutureOrCurrent) futureMonthCount++;

          (mData.categories || []).forEach(ev => {
            const amt = Number(ev.amount || 0);
            if (amt <= 0) return;
            const catKey = ev.categoryName || "その他支出";
            catSumMap[catKey] = (catSumMap[catKey] || 0) + amt;
          });
        }

        if (annualPlannedIncome === 0 && plan.bars.income.manualMax > 0) {
          annualPlannedIncome = Number(plan.bars.income.manualMax);
        }

        if (includeVarForecast && futureMonthCount > 0) {
          forecastStats.categoryAverages.forEach(avgItem => {
            catSumMap[avgItem.category] = (catSumMap[avgItem.category] || 0) + (avgItem.monthlyAvg * futureMonthCount);
          });
        }

        const categoryEntries = Object.entries(catSumMap)
          .map(([catName, amount]) => {
            const catObj = (meta.expenseCategories || []).find(c => c.name === catName);
            return {
              name: catName,
              amount,
              color: catObj ? catObj.color : "#64748b"
            };
          })
          .sort((a, b) => b.amount - a.amount);

        const annualDebtTotal = getAssetSettings().includeDebtInAnnualPlan ? getMonthlyDebtTotal() * 12 : 0;
        const totalPlannedExpense = annualFixedTotal + annualDebtTotal + categoryEntries.reduce((s, c) => s + c.amount, 0);
        const remaining = annualPlannedIncome - totalPlannedExpense;
        const surplus = Math.max(0, remaining);
        const deficit = Math.max(0, -remaining);

        const chartItems = [];
        if (annualFixedTotal > 0) {
          chartItems.push({
            name: "固定費",
            amount: annualFixedTotal,
            color: plan.bars.fixed.color || "#6366f1"
          });
        }
        if (annualDebtTotal > 0) {
          chartItems.push({
            name: "負債返済",
            amount: annualDebtTotal,
            color: "#f43f5e"
          });
        }
        categoryEntries.forEach(item => chartItems.push(item));

        if (surplus > 0) {
          chartItems.push({
            name: "残りのお金",
            amount: surplus,
            color: "#34d399"
          });
        }

        const baseTotal = Math.max(annualPlannedIncome, totalPlannedExpense);
        let listHtml = "";
        if (baseTotal === 0) {
          listHtml = `<div class="empty-box">${yearStr}年の予定収入やイベントがまだ入力されていません</div>`;
        } else {
          listHtml = `<div class="breakdown-modal-list">` + chartItems.map(item => {
            const pct = Math.round((item.amount / baseTotal) * 1000) / 10;
            return `
              <div class="breakdown-modal-row">
                <div class="breakdown-modal-top">
                  <div class="item-left">
                    <span class="color-dot" style="background: ${item.color};"></span>
                    <span class="item-name">${escapeHtml(item.name)}</span>
                  </div>
                  <div class="item-right">
                    <span>${formatYen(item.amount)}</span>
                    <span class="pct-pill">${pct}%</span>
                  </div>
                </div>
                <div class="budget-bar-track">
                  <div class="budget-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${item.color};"></div>
                </div>
              </div>
            `;
          }).join("") + `</div>`;
        }

        const diffNote = deficit > 0
          ? `<div style="margin-top:8px; padding:8px 10px; border-radius:9px; background:#fef2f2; color:var(--expense); font-size:0.8rem; font-weight:700;">※年間支出予定が予定収入を ${formatYen(deficit)} 上回っています</div>`
          : "";

        modalBody.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; margin-bottom:8px; border-radius:10px; background:#f8fafc; border:1px solid var(--border);">
            <span style="font-size:0.78rem; font-weight:700;">過去平均（変動費予測）を含める</span>
            <label class="ios-switch">
              <input type="checkbox" id="toggleDonutVarForecast" ${includeVarForecast ? "checked" : ""} />
              <span class="ios-slider"></span>
            </label>
          </div>
          <div style="text-align:center; padding:8px 10px; margin-bottom:6px; border-radius:12px; background:#f8fafc; border:1px solid var(--border);">
            <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">残りのお金 / 年間の予定収入</div>
            <div style="font-size:1.08rem; font-weight:800; color:${remaining < 0 ? "var(--expense)" : "var(--text)"}; font-variant-numeric:tabular-nums; margin-top:2px;">
              ${formatYen(remaining)} <span style="color:var(--muted); font-weight:700;">/ ${formatYen(annualPlannedIncome)}</span>
            </div>
          </div>
          <div class="donut-wrap large" id="modalAnnualPlanDonut"></div>
          ${diffNote}
          ${listHtml}
        `;

        renderDonutChart("modalAnnualPlanDonut", chartItems, "残り / 予定収入", 256, 30);
        const centerValEl = document.querySelector("#modalAnnualPlanDonut .donut-center-value");
        if (centerValEl) {
          centerValEl.style.fontSize = "0.92rem";
          centerValEl.style.lineHeight = "1.25";
          centerValEl.innerHTML = `${formatYen(remaining)}<br><span style="font-size:0.76rem; color:var(--muted); font-weight:700;">/ ${formatYen(annualPlannedIncome)}</span>`;
        }

        const toggleEl = document.getElementById("toggleDonutVarForecast");
        if (toggleEl) {
          toggleEl.onchange = e => {
            includeVarForecast = e.target.checked;
            renderModalBody();
          };
        }
      }

      openModal(`${yearStr}年 年間収支予定バランス`, "", renderModalBody);
    }


    // 月別円グラフモーダル（予定収入を全体枠とし、内訳に固定費・追加イベント・余剰を表示）
    function openMonthPlanDonutModal(yearStr, monthNum) {
      const plan = getOrCreateAnnualYearData(yearStr);
      const mData = plan.months[String(monthNum)];
      const ym = `${yearStr}-${String(monthNum).padStart(2, "0")}`;

                 const plannedIncome = Number(mData.plannedIncome || 0);
      const fixedAmt = getFixedCostTotalForMonth(ym);
      const debtAmt = getAssetSettings().includeDebtInAnnualPlan ? getMonthlyDebtTotal() : 0;
      const cats = mData.categories || [];
      const catsTotal = cats.reduce((s, c) => s + Number(c.amount || 0), 0);
      const totalPlannedOut = fixedAmt + debtAmt + catsTotal;
      const remaining = plannedIncome - totalPlannedOut;
      const surplus = Math.max(0, remaining);
      const deficit = Math.max(0, -remaining);

      const chartItems = [];
      if (fixedAmt > 0) {
        chartItems.push({ name: "固定費", amount: fixedAmt, color: plan.bars.fixed.color || "#6366f1" });
      }
      if (debtAmt > 0) {
        chartItems.push({ name: "負債返済", amount: debtAmt, color: "#f43f5e" });
      }

      cats.forEach(c => {
        if (Number(c.amount) > 0) {
          const label = c.categoryName ? `${c.name}（${c.categoryName}）` : c.name;
          chartItems.push({ name: label, amount: Number(c.amount), color: c.color || "#3b82f6" });
        }
      });
      if (surplus > 0) {
        chartItems.push({ name: "残りのお金", amount: surplus, color: "#34d399" });
      }

      const baseTotal = Math.max(plannedIncome, totalPlannedOut);
      let listHtml = "";
      if (baseTotal === 0) {
        listHtml = `<div class="empty-box">この月の予定収入や支出予定がまだ入力されていません</div>`;
      } else {
        listHtml = `<div class="breakdown-modal-list">` + chartItems.map(item => {
          const pct = Math.round((item.amount / baseTotal) * 1000) / 10;
          return `
            <div class="breakdown-modal-row">
              <div class="breakdown-modal-top">
                <div class="item-left">
                  <span class="color-dot" style="background: ${item.color};"></span>
                  <span class="item-name">${escapeHtml(item.name)}</span>
                </div>
                <div class="item-right">
                  <span>${formatYen(item.amount)}</span>
                  <span class="pct-pill">${pct}%</span>
                </div>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${item.color};"></div>
              </div>
            </div>
          `;
        }).join("") + `</div>`;
      }

      const diffNote = deficit > 0
        ? `<div style="margin-top:8px; padding:8px 10px; border-radius:9px; background:#fef2f2; color:var(--expense); font-size:0.8rem; font-weight:700;">※支出予定が予定収入を ${formatYen(deficit)} 上回っています</div>`
        : "";

      openModal(`${yearStr}年${monthNum}月の収支予定バランス`, `
        <div style="text-align:center; padding:8px 10px; margin-bottom:6px; border-radius:12px; background:#f8fafc; border:1px solid var(--border);">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">残りのお金 / ${monthNum}月の予定収入</div>
          <div style="font-size:1.08rem; font-weight:800; color:${remaining < 0 ? "var(--expense)" : "var(--text)"}; font-variant-numeric:tabular-nums; margin-top:2px;">
            ${formatYen(remaining)} <span style="color:var(--muted); font-weight:700;">/ ${formatYen(plannedIncome)}</span>
          </div>
        </div>
        <div class="donut-wrap large" id="modalMonthPlanDonut"></div>
        ${diffNote}
        ${listHtml}
      `, () => {
        renderDonutChart("modalMonthPlanDonut", chartItems, "残り / 予定収入", 256, 30);
        const centerValEl = document.querySelector("#modalMonthPlanDonut .donut-center-value");
        if (centerValEl) {
          centerValEl.style.fontSize = "0.92rem";
          centerValEl.style.lineHeight = "1.25";
          centerValEl.innerHTML = `${formatYen(remaining)}<br><span style="font-size:0.76rem; color:var(--muted); font-weight:700;">/ ${formatYen(plannedIncome)}</span>`;
        }
      });
    }

    // 年間支出予定カードのメイン描画（予算管理タブ側へ移植・ドーナツ左＋バー右レイアウト）
    function renderAnnualPlan() {
      const cardEl = document.getElementById("annualPlanCard");
      if (!cardEl) return;

      // ホーム画面から予算管理タブ（#view-history）内へ移動
      const budgetView = document.getElementById("view-history");
      if (budgetView && cardEl.parentElement !== budgetView) {
        budgetView.appendChild(cardEl);
      }

      const yearStr = selectedPlanYear;
      const yearShort = yearStr.slice(-2);
      const yearNum = Number(yearStr);
      const curYearNum = today.getFullYear();
      const curMonthNum = today.getMonth() + 1;

      const plan = getOrCreateAnnualYearData(yearStr);
      const forecastStats = calculateHistoricalCategoryAverages();

      const includeDebtAnnual = Boolean(getAssetSettings().includeDebtInAnnualPlan);
      const monthlyDebtAmt = includeDebtAnnual ? getMonthlyDebtTotal() : 0;

      let annualPlannedIncome = 0;
      let annualFixedTotal = 0;
      let elapsedFixedTotal = 0;
      let annualPlannedCatsTotal = 0;
      let annualDebtTotal = 0;
      let elapsedDebtTotal = 0;
      let annualForecastExpenseTotal = 0;
      let futureMonthCount = 0;
      const catSumMap = {};

      const monthlyRows = [];

      for (let m = 1; m <= 12; m++) {
        const ym = `${yearStr}-${String(m).padStart(2, "0")}`;
        const mData = plan.months[String(m)];
        const mFixed = getFixedCostTotalForMonth(ym);
        const mCats = (mData.categories || []).reduce((s, c) => s + Number(c.amount || 0), 0);
        const mMinExpense = mFixed + monthlyDebtAmt + mCats;

        const isElapsedMonth = yearNum < curYearNum || (yearNum === curYearNum && m < curMonthNum);
        if (!isElapsedMonth) futureMonthCount++;

        (mData.categories || []).forEach(ev => {
          const amt = Number(ev.amount || 0);
          if (amt <= 0) return;
          const catKey = ev.categoryName || "その他支出";
          catSumMap[catKey] = (catSumMap[catKey] || 0) + amt;
        });

        const mActualVarExpense = transactions
          .filter(t => t.date.startsWith(ym) && t.type === "expense" && t.includeInCalc !== false)
          .reduce((s, t) => s + Number(t.amount || 0), 0);

        const mForecastExpense = isElapsedMonth
          ? (mFixed + monthlyDebtAmt + mActualVarExpense)
          : (mMinExpense + forecastStats.monthlyVariableAverageTotal);

        annualPlannedIncome += Number(mData.plannedIncome || 0);
        annualFixedTotal += mFixed;
        annualPlannedCatsTotal += mCats;
        annualDebtTotal += monthlyDebtAmt;
        annualForecastExpenseTotal += mForecastExpense;

        if (yearNum < curYearNum || (yearNum === curYearNum && m <= curMonthNum)) {
          elapsedFixedTotal += mFixed;
          elapsedDebtTotal += monthlyDebtAmt;
        }

        monthlyRows.push({
          month: m,
          ym,
          isPast: isElapsedMonth,
          minExpense: mMinExpense,
          forecastExpense: mForecastExpense
        });
      }

      if (futureMonthCount > 0) {
        forecastStats.categoryAverages.forEach(avgItem => {
          catSumMap[avgItem.category] = (catSumMap[avgItem.category] || 0) + (avgItem.monthlyAvg * futureMonthCount);
        });
      }

      const annualMinExpenseTotal = annualFixedTotal + annualPlannedCatsTotal + annualDebtTotal;

      const yearTxs = transactions.filter(t => t.date.startsWith(yearStr) && t.includeInCalc !== false);
      const actualYearIncome = yearTxs
        .filter(t => t.type === "income")
        .reduce((s, t) => s + Number(t.amount || 0), 0);
      const actualYearTxExpense = yearTxs
        .filter(t => t.type === "expense")
        .reduce((s, t) => s + Number(t.amount || 0), 0);
      const actualYearExpense = actualYearTxExpense + elapsedFixedTotal + elapsedDebtTotal;

      const incDenom = plan.bars.income.manualMax > 0 ? plan.bars.income.manualMax : annualPlannedIncome;
      const fixDenom = plan.bars.fixed.manualMax > 0 ? plan.bars.fixed.manualMax : annualFixedTotal;
      const expDenom = plan.bars.expense.manualMax > 0 ? plan.bars.expense.manualMax : annualForecastExpenseTotal;

      const incPct = incDenom > 0 ? Math.min(100, Math.round((actualYearIncome / incDenom) * 100)) : 0;
      const fixPct = fixDenom > 0 ? Math.min(100, Math.round((elapsedFixedTotal / fixDenom) * 100)) : 0;
      const expPct = expDenom > 0 ? Math.min(100, Math.round((actualYearExpense / expDenom) * 100)) : 0;

      // 左側ドーナツグラフ用のデータ生成（予定収入に対する支出構成＋残りのお金）
      const totalPlannedOut = annualFixedTotal + annualDebtTotal + Object.values(catSumMap).reduce((s, v) => s + v, 0);
      const remainingPlanned = incDenom - totalPlannedOut;
      const surplusPlanned = Math.max(0, remainingPlanned);

      const annualDonutItems = [];
      if (annualFixedTotal > 0) {
        annualDonutItems.push({ name: "固定費", amount: annualFixedTotal, color: plan.bars.fixed.color || "#6366f1" });
      }
      if (annualDebtTotal > 0) {
        annualDonutItems.push({ name: "負債返済", amount: annualDebtTotal, color: "#f43f5e" });
      }
      Object.entries(catSumMap)
        .sort((a, b) => b[1] - a[1])
        .forEach(([catName, amount]) => {
          if (amount <= 0) return;
          const catObj = (meta.expenseCategories || []).find(c => c.name === catName);
          annualDonutItems.push({ name: catName, amount, color: catObj ? catObj.color : "#64748b" });
        });
      if (surplusPlanned > 0) {
        annualDonutItems.push({ name: "残りのお金", amount: surplusPlanned, color: "#34d399" });
      }

      const yearOptions = [];
      for (let y = curYearNum - 2; y <= curYearNum + 5; y++) {
        yearOptions.push(`<option value="${y}" ${String(y) === yearStr ? "selected" : ""}>${y}年</option>`);
      }

      let monthsHtml = "";
      if (isAnnualPlanOpen) {
        monthsHtml = `<div style="margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--border); display: grid; gap: 8px;">`;
        for (let m = 1; m <= 12; m++) {
          const mKey = String(m);
          const isOpen = Boolean(openPlanMonths[mKey]);
          const mData = plan.months[mKey];
          const ym = `${yearStr}-${String(m).padStart(2, "0")}`;
          const mFixed = getFixedCostTotalForMonth(ym);
          const cats = mData.categories || [];
          const rowInfo = monthlyRows[m - 1];

          const catRowsHtml = cats.map(c => {
            const catBadge = c.categoryName ? `<span class="badge-off">${escapeHtml(c.categoryName)}</span>` : "";
            return `
              <div class="card-breakdown-row editable" data-plan-edit-cat="${c.id}" data-plan-month="${m}" style="background:#ffffff;">
                <div class="item-left">
                  <span class="color-dot" style="background: ${c.color || '#3b82f6'};"></span>
                  <span class="item-name">${escapeHtml(c.name)}</span>
                  ${catBadge}
                </div>
                <div class="item-right">
                  <span>${formatYen(c.amount)}</span>
                  <span style="font-size:0.72rem; color:var(--muted);">✎</span>
                </div>
              </div>
            `;
          }).join("");

          monthsHtml += `
            <div class="summary-box" style="padding: 10px 12px;">
              <div style="display:flex; align-items:center; justify-content:space-between; cursor:pointer;" data-toggle-plan-month="${m}">
                <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:0.9rem;">
                  <span class="triangle-icon ${isOpen ? "open" : ""}">▶</span>
                  <span>${m}月</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <div style="text-align:right; font-size:0.74rem; color:var(--muted); font-variant-numeric:tabular-nums; line-height:1.3;">
                    <div>収入 ${formatYen(mData.plannedIncome)} / 最低 ${formatYen(rowInfo.minExpense)}</div>
                    <div style="color:var(--text); font-weight:700;">予測支出 ${formatYen(rowInfo.forecastExpense)}</div>
                  </div>
                  <button type="button" class="icon-btn" data-plan-donut-month="${m}" title="円グラフを表示" style="width:30px; height:30px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style="width:16px; height:16px;">
                      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                      <path d="M22 12A10 10 0 0 0 12 2v10z"/>
                    </svg>
                  </button>
                </div>
              </div>

              ${isOpen ? `
                <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border); display:grid; gap:7px;">
                  <div class="card-breakdown-row editable" data-plan-edit-inc="${m}" style="background:#ffffff;">
                    <div class="item-left">
                      <span class="color-dot" style="background: ${plan.bars.income.color};"></span>
                      <span class="item-name">予定収入</span>
                    </div>
                    <div class="item-right" style="color:var(--income);">
                      <span>${formatYen(mData.plannedIncome)}</span>
                      <span style="font-size:0.72rem; color:var(--muted);">✎</span>
                    </div>
                  </div>

                  <div class="card-breakdown-row" style="background:#ffffff;">
                    <div class="item-left">
                      <span class="color-dot" style="background: ${plan.bars.fixed.color};"></span>
                      <span class="item-name">固定費</span>
                      <span style="font-size:0.68rem; color:var(--muted);">（設定連動）</span>
                    </div>
                    <div class="item-right">${formatYen(mFixed)}</div>
                  </div>

                  ${monthlyDebtAmt > 0 ? `
                    <div class="card-breakdown-row" style="background:#ffffff;">
                      <div class="item-left">
                        <span class="color-dot" style="background: #f43f5e;"></span>
                        <span class="item-name">負債返済</span>
                        <span style="font-size:0.68rem; color:var(--muted);">（設定連動）</span>
                      </div>
                      <div class="item-right">${formatYen(monthlyDebtAmt)}</div>
                    </div>
                  ` : ""}

                  ${!rowInfo.isPast && forecastStats.monthlyVariableAverageTotal > 0 ? `
                    <div class="card-breakdown-row" style="background:#f8fafc;">
                      <div class="item-left">
                        <span class="color-dot" style="background: #f59e0b;"></span>
                        <span class="item-name">通常変動費（過去平均予測）</span>
                      </div>
                      <div class="item-right" style="color:var(--muted);">${formatYen(forecastStats.monthlyVariableAverageTotal)}</div>
                    </div>
                  ` : ""}

                  ${catRowsHtml}

                  <button type="button" class="add-row-btn" data-plan-add-cat="${m}" style="margin-top:2px; padding:8px;">＋ イベントを追加</button>
                </div>
              ` : ""}
            </div>
          `;
        }
        monthsHtml += `</div>`;
      }

      cardEl.innerHTML = `
        <div class="card-header" style="margin-bottom: 12px;">
          <div class="card-title" id="toggleAnnualPlanHeader" style="cursor:pointer; user-select:none;">
            <span>年間支出予定</span>
            <span class="triangle-icon ${isAnnualPlanOpen ? "open" : ""}">▶</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <label class="icon-btn" style="width:34px; height:34px; position:relative; font-size:0.84rem; font-weight:800; color:var(--primary); background:var(--primary-soft); border-color:#bfdbfe; cursor:pointer;" title="年を選択（${yearStr}年）">
              <span>${yearShort}</span>
              <select id="annualPlanYearSelect" style="position:absolute; inset:0; opacity:0; width:100%; height:100%; cursor:pointer;">
                ${yearOptions.join("")}
              </select>
            </label>
            <button type="button" class="icon-btn" id="editAnnualPlanBarsBtn" title="バーの名前・色・数値を編集" style="width:34px; height:34px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style="width:17px; height:17px;">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </button>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 12px;">
          <div id="annualPlanInlineDonut" style="position: relative; width: 132px; height: 132px; flex-shrink: 0; cursor: pointer;" title="タップして年間収支バランスの詳細を表示"></div>

          <div style="flex: 1; min-width: 0; display: grid; gap: 10px;">
            <div>
              <div class="budget-top" style="margin-bottom: 3px;">
                <span class="item-name" style="font-size: 0.78rem;">${escapeHtml(plan.bars.income.name)}</span>
                <span style="font-size: 0.74rem; font-weight: 700; font-variant-numeric: tabular-nums;">
                  ${formatYen(actualYearIncome)} <span style="color:var(--muted);">/ ${formatYen(incDenom)}</span>
                </span>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${incPct}%; background: ${plan.bars.income.color};"></div>
              </div>
            </div>

            <div>
              <div class="budget-top" style="margin-bottom: 3px;">
                <span class="item-name" style="font-size: 0.78rem;">${escapeHtml(plan.bars.fixed.name)}</span>
                <span style="font-size: 0.74rem; font-weight: 700; font-variant-numeric: tabular-nums;">
                  ${formatYen(elapsedFixedTotal)} <span style="color:var(--muted);">/ ${formatYen(fixDenom)}</span>
                </span>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${fixPct}%; background: ${plan.bars.fixed.color};"></div>
              </div>
            </div>

            <div id="openForecastDetailRow" style="cursor: pointer;" title="タップして支出予測の内訳を表示">
              <div class="budget-top" style="margin-bottom: 3px;">
                <span class="item-name" style="font-size: 0.78rem;">${escapeHtml(plan.bars.expense.name)} <span style="font-size: 0.68rem; color: var(--primary);">▶</span></span>
                <span style="font-size: 0.74rem; font-weight: 700; font-variant-numeric: tabular-nums;">
                  ${formatYen(actualYearExpense)} <span style="color:var(--muted);">/ ${formatYen(expDenom)}</span>
                </span>
              </div>
              <div class="budget-bar-track">
                <div class="budget-bar-fill" style="width: ${expPct}%; background: ${plan.bars.expense.color};"></div>
              </div>
            </div>
          </div>
        </div>

        ${monthsHtml}
      `;

      // 左側のドーナツグラフ描画（中央テキスト: 残り金額 / 予定収入）
      renderDonutChart("annualPlanInlineDonut", annualDonutItems, "", 132, 16);
      const inlineCenter = document.querySelector("#annualPlanInlineDonut .donut-center");
      if (inlineCenter) {
        inlineCenter.innerHTML = `
          <div style="font-size: 0.78rem; font-weight: 800; color: ${remainingPlanned < 0 ? "var(--expense)" : "var(--text)"}; font-variant-numeric: tabular-nums; line-height: 1.2;">
            ${formatYen(remainingPlanned)}
          </div>
          <div style="font-size: 0.66rem; font-weight: 700; color: var(--muted); font-variant-numeric: tabular-nums; margin-top: 2px;">
            /${formatYen(incDenom)}
          </div>
        `;
      }

      document.getElementById("annualPlanInlineDonut").addEventListener("click", () => {
        openAnnualPlanDonutModal(yearStr);
      });

      document.getElementById("openForecastDetailRow").addEventListener("click", () => {
        openForecastDetailModal(yearStr, forecastStats, monthlyRows, annualMinExpenseTotal, annualForecastExpenseTotal);
      });

      document.getElementById("toggleAnnualPlanHeader").addEventListener("click", () => {
        isAnnualPlanOpen = !isAnnualPlanOpen;
        if (!isAnnualPlanOpen && getAssetSettings().closeAnnualMonthsOnCollapse !== false) {
          openPlanMonths = {};
        }
        renderAnnualPlan();
      });

      document.getElementById("annualPlanYearSelect").addEventListener("change", e => {
        selectedPlanYear = e.target.value;
        renderAnnualPlan();
      });

      document.getElementById("editAnnualPlanBarsBtn").addEventListener("click", () => {
        openAnnualPlanEditModal(yearStr, {
          income: annualPlannedIncome,
          fixed: annualFixedTotal,
          expense: annualForecastExpenseTotal
        });
      });

      cardEl.querySelectorAll("[data-toggle-plan-month]").forEach(el => {
        el.addEventListener("click", () => {
          const mKey = el.dataset.togglePlanMonth;
          openPlanMonths[mKey] = !openPlanMonths[mKey];
          renderAnnualPlan();
        });
      });

      cardEl.querySelectorAll("[data-plan-donut-month]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          openMonthPlanDonutModal(yearStr, Number(btn.dataset.planDonutMonth));
        });
      });

      cardEl.querySelectorAll("[data-plan-edit-inc]").forEach(row => {
        row.addEventListener("click", () => {
          openMonthPlanIncomeModal(yearStr, Number(row.dataset.planEditInc));
        });
      });

      cardEl.querySelectorAll("[data-plan-add-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          openMonthPlanCategoryModal(yearStr, Number(btn.dataset.planAddCat), null);
        });
      });

      cardEl.querySelectorAll("[data-plan-edit-cat]").forEach(row => {
        row.addEventListener("click", () => {
          const mNum = Number(row.dataset.planMonth);
          const catId = row.dataset.planEditCat;
          const catObj = plan.months[String(mNum)].categories.find(c => c.id === catId);
          if (catObj) openMonthPlanCategoryModal(yearStr, mNum, catObj);
        });
      });
    }



    // ========== 2. 入力描画・操作 ==========

    const dateInput = document.getElementById("dateInput");
    dateInput.value = todayStr;

    function updateDateDisplay() {
      document.getElementById("dateDisplayText").textContent = formatDateJa(dateInput.value);
    }
    dateInput.addEventListener("change", updateDateDisplay);

    function stepInputDate(delta) {
      const [y, m, d] = dateInput.value.split("-").map(Number);
      const dt = new Date(y, m - 1, d + delta);
      dateInput.value = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      updateDateDisplay();
    }
    document.getElementById("prevDayBtn").addEventListener("click", () => stepInputDate(-1));
    document.getElementById("nextDayBtn").addEventListener("click", () => stepInputDate(1));

    function syncInputModeUI() {
      const isExpense = inputType === "expense";
      document.getElementById("segExpense").classList.toggle("active", isExpense);
      document.getElementById("segIncome").classList.toggle("active", !isExpense);

      document.getElementById("expenseExtraFields").style.display = isExpense ? "block" : "none";
      document.getElementById("incomeExtraFields").style.display = isExpense ? "none" : "block";
      document.getElementById("toggleCatDrawer").classList.toggle("no-bottom-border", false);
      document.getElementById("catDrawer").classList.toggle("no-bottom-border", false);

      const isBankDeduct = isExpense && BANK_DEDUCT_CATEGORIES.has(selectedCategoryName);
      document.getElementById("sourceBankRowWrap").style.display = isBankDeduct ? "block" : "none";

           const payWrap = document.getElementById("paymentRowWrap");
      if (payWrap) {
        payWrap.style.display = isBankDeduct ? "none" : "block";
        let instWrap = document.getElementById("cardInstallmentRowWrap");
        if (!instWrap) {
          instWrap = document.createElement("div");
          instWrap.id = "cardInstallmentRowWrap";
          instWrap.className = "field-group";
          instWrap.style.cssText = "margin-top: 8px; display: none;";
          instWrap.innerHTML = `
            <label>支払い回数（分割払い）</label>
            <select id="cardInstallmentSelect" class="std-input">
              <option value="1">1回払い（一括）</option>
              <option value="2">2回払い</option>
              <option value="3">3回払い</option>
              <option value="5">5回払い</option>
              <option value="6">6回払い</option>
              <option value="10">10回払い</option>
              <option value="12">12回払い</option>
              <option value="24">24回払い</option>
            </select>
          `;
          payWrap.appendChild(instWrap);
        }
        const matchedCard = (meta.creditCards || []).find(c => c.name === selectedPaymentName);
        const showInst = !isBankDeduct && Boolean(matchedCard && matchedCard.allowInstallments);
        instWrap.style.display = showInst ? "block" : "none";
        if (!showInst) {
          const sel = document.getElementById("cardInstallmentSelect");
          if (sel) sel.value = "1";
        }
      }
    }

    document.getElementById("clearIncomeDateBtn").addEventListener("click", () => {
      document.getElementById("incomeDateInput").value = "";
    });

       document.getElementById("segExpense").addEventListener("click", () => {
      inputType = "expense";
      selectedCategoryName = meta.expenseCategories[0]?.name || "食費";
      document.getElementById("includeCalcInput").checked = !BANK_DEDUCT_CATEGORIES.has(selectedCategoryName);
      syncInputModeUI();
      renderInputSelectors();
    });


    document.getElementById("segIncome").addEventListener("click", () => {
      inputType = "income";
      selectedCategoryName = meta.incomeCategories[0]?.name || "給与・バイト代";
      syncInputModeUI();
      renderInputSelectors();
    });

    function closeCatDrawer() {
      document.getElementById("catDrawer").style.display = "none";
      document.getElementById("catTriangle").classList.remove("open");
    }

    function closePayDrawer() {
      document.getElementById("payDrawer").style.display = "none";
      document.getElementById("payTriangle").classList.remove("open");
    }

    function closeSourceBankDrawer() {
      document.getElementById("sourceBankDrawer").style.display = "none";
      document.getElementById("sourceBankTriangle").classList.remove("open");
    }

    document.getElementById("toggleCatDrawer").addEventListener("click", () => {
      const d = document.getElementById("catDrawer");
      const tri = document.getElementById("catTriangle");
      const open = d.style.display === "none";
      d.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("togglePayDrawer").addEventListener("click", () => {
      const d = document.getElementById("payDrawer");
      const tri = document.getElementById("payTriangle");
      const open = d.style.display === "none";
      d.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    document.getElementById("toggleSourceBankDrawer").addEventListener("click", () => {
      const d = document.getElementById("sourceBankDrawer");
      const tri = document.getElementById("sourceBankTriangle");
      const open = d.style.display === "none";
      d.style.display = open ? "block" : "none";
      tri.classList.toggle("open", open);
    });

    function openCategoryEditModal(catObj, isPayment = false) {
      const isNew = !catObj;
      const defColor = catObj?.color || "#3b82f6";
      const isCard = Boolean(catObj?.isCard);
      const titleLabel = isCard ? "クレジットカード" : (isPayment ? "決済方法" : "カテゴリー");

      const extraAddBtnsHtml = (!isPayment && isNew) ? `
        <div class="field-group">
          <label>口座・カードの追加</label>
          <div class="grid-2col">
            <button type="button" class="btn-secondary" id="mQuickAddBank" style="font-size:0.82rem; color:var(--primary);">＋ 口座を追加</button>
            <button type="button" class="btn-secondary" id="mQuickAddCard" style="font-size:0.82rem; color:var(--primary);">＋ カードを追加</button>
          </div>
        </div>
      ` : "";

      openModal(isNew ? `${titleLabel}を追加` : `${titleLabel}を編集`, `
        <div class="field-group">
          <label>表示名</label>
          <input type="text" id="mCatName" class="std-input" value="${escapeHtml(catObj?.name || "")}" placeholder="${isPayment ? '例: Suica' : '例: カフェ'}" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        ${extraAddBtnsHtml}
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        const qBank = document.getElementById("mQuickAddBank");
        if (qBank) qBank.onclick = () => { closeModal(); openBankCategoryModal(null, false); };
        const qCard = document.getElementById("mQuickAddCard");
        if (qCard) qCard.onclick = () => { closeModal(); openCreditCardModal(null); };

        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mCatName").value.trim();
          if (!name) return alert("表示名を入力してください");

          if (isCard && catObj?.cardRef) {
            const oldName = catObj.cardRef.name;
            catObj.cardRef.name = name;
            catObj.cardRef.color = getColor();
            if (selectedPaymentName === oldName) selectedPaymentName = name;
            meta.fixedCosts.forEach(fc => {
              if (fc.payment === oldName) fc.payment = name;
            });
          } else {
            const list = isPayment
              ? meta.paymentMethods
              : (inputType === "expense" ? meta.expenseCategories : meta.incomeCategories);

            if (isNew) {
              list.push({ id: (isPayment ? "pay_" : "cat_") + Date.now(), name, color: getColor() });
              if (isPayment) {
                selectedPaymentName = name;
                closePayDrawer();
              } else {
                selectedCategoryName = name;
                closeCatDrawer();
              }
            } else {
              const oldName = catObj.name;
              catObj.name = name;
              catObj.color = getColor();
              if (isPayment && selectedPaymentName === oldName) selectedPaymentName = name;
              if (!isPayment && selectedCategoryName === oldName) selectedCategoryName = name;
            }
          }
          saveMetaLocalAndCloud();
          closeModal();
          syncInputModeUI();
          renderAll();
        };
      });
    }

    document.getElementById("addCategoryBtn").addEventListener("click", () => openCategoryEditModal(null, false));
    document.getElementById("addPaymentBtn").addEventListener("click", () => openCategoryEditModal(null, true));
    document.getElementById("addBankFromInputBtn").addEventListener("click", () => openBankCategoryModal(null, true));

    function renderInputSelectors() {
      const catList = inputType === "expense" ? meta.expenseCategories : meta.incomeCategories;
      const activeCat = catList.find(c => c.name === selectedCategoryName) || catList[0];
      if (activeCat) {
        selectedCategoryName = activeCat.name;
        document.getElementById("selectedCatDot").style.background = activeCat.color;
        document.getElementById("selectedCatName").textContent = activeCat.name;
      }

      syncInputModeUI();

      const catManageEl = document.getElementById("categoryManageList");
      catManageEl.innerHTML = "";
      catList.forEach(c => {
        const isSelected = c.name === selectedCategoryName;
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${c.color};"></span>
              <span class="item-name">${escapeHtml(c.name)}</span>
              ${isSelected ? '<span style="font-size:0.72rem; color:var(--primary); font-weight:700;">選択中</span>' : ''}
            </div>
            <div class="item-right">
              <button type="button" class="mini-edit-btn">編集</button>
            </div>
          `,
                   onTap: () => {
            selectedCategoryName = c.name;
            if (inputType === "expense") {
              document.getElementById("includeCalcInput").checked = !BANK_DEDUCT_CATEGORIES.has(c.name);
            }
            closeCatDrawer();
            renderInputSelectors();
          },

          onDelete: () => {
            if (catList.length <= 1) return showToast("最低1つは残す必要があります");
            if (inputType === "expense") {
              meta.expenseCategories = meta.expenseCategories.filter(x => x.id !== c.id);
            } else {
              meta.incomeCategories = meta.incomeCategories.filter(x => x.id !== c.id);
            }
            saveMetaLocalAndCloud();
            renderInputSelectors();
          }
        });
        row.querySelector(".mini-edit-btn").addEventListener("click", e => {
          e.stopPropagation();
          openCategoryEditModal(c, false);
        });
        catManageEl.appendChild(row);
      });

      const banks = meta.bankBalances || [];
      const activeBank = banks.find(b => b.id === selectedSourceBankId) || banks[0];
      if (activeBank) {
        selectedSourceBankId = activeBank.id;
        document.getElementById("selectedSourceBankDot").style.background = activeBank.color || "#3b82f6";
        document.getElementById("selectedSourceBankName").textContent = `${activeBank.name} (${formatYen(activeBank.amount)})`;
      } else {
        document.getElementById("selectedSourceBankDot").style.background = "#9ca3af";
        document.getElementById("selectedSourceBankName").textContent = "口座未登録";
      }

      const sourceBankListEl = document.getElementById("sourceBankSelectList");
      sourceBankListEl.innerHTML = "";
      banks.forEach(b => {
        const isSelected = b.id === selectedSourceBankId;
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${b.color || '#3b82f6'};"></span>
              <div>
                <div class="item-name">${escapeHtml(b.name)} ${isSelected ? '<span style="font-size:0.72rem; color:var(--primary);">選択中</span>' : ''}</div>
                <div class="item-sub">残高: ${formatYen(b.amount)}</div>
              </div>
            </div>
            <div class="item-right">
              <button type="button" class="mini-edit-btn">編集</button>
            </div>
          `,
          onTap: () => {
            selectedSourceBankId = b.id;
            closeSourceBankDrawer();
            renderInputSelectors();
          },
          onDelete: () => {
            meta.bankBalances = meta.bankBalances.filter(x => x.id !== b.id);
            saveMetaLocalAndCloud();
            renderAll();
          }
        });
        row.querySelector(".mini-edit-btn").addEventListener("click", e => {
          e.stopPropagation();
          openBankCategoryModal(b, true);
        });
        sourceBankListEl.appendChild(row);
      });

      const allPayments = getAllPaymentOptions();
      const activePay = allPayments.find(p => p.name === selectedPaymentName) || allPayments[0];
      if (activePay) {
        selectedPaymentName = activePay.name;
        document.getElementById("selectedPayDot").style.background = activePay.color;
        document.getElementById("selectedPayName").textContent = activePay.name;
      }

      const payManageEl = document.getElementById("paymentManageList");
      payManageEl.innerHTML = "";
      allPayments.forEach(p => {
        const isSelected = p.name === selectedPaymentName;
        const cardBadge = p.isCard ? `<span class="badge-card">カード</span>` : "";
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${p.color};"></span>
              <span class="item-name">${escapeHtml(p.name)}</span>
              ${cardBadge}
              ${isSelected ? '<span style="font-size:0.72rem; color:var(--primary); font-weight:700;">選択中</span>' : ''}
            </div>
            <div class="item-right">
              <button type="button" class="mini-edit-btn">編集</button>
            </div>
          `,
          onTap: () => {
            selectedPaymentName = p.name;
            closePayDrawer();
            renderInputSelectors();
          },
          onDelete: () => {
            if (allPayments.length <= 1) return showToast("最低1つは残す必要があります");
            if (p.isCard && p.cardRef) {
              meta.creditCards = meta.creditCards.filter(x => x.id !== p.cardRef.id);
            } else {
              meta.paymentMethods = meta.paymentMethods.filter(x => x.id !== p.id);
            }
            saveMetaLocalAndCloud();
            renderAll();
          }
        });
        row.querySelector(".mini-edit-btn").addEventListener("click", e => {
          e.stopPropagation();
          openCategoryEditModal(p, true);
        });
        payManageEl.appendChild(row);
      });

      const incBankSel = document.getElementById("incomeTargetBankSelect");
      if (incBankSel) {
        const prevVal = incBankSel.value;
        incBankSel.innerHTML = `<option value="">（口座に連動しない）</option>` +
          (meta.bankBalances || []).map(b =>
            `<option value="${b.id}">${escapeHtml(b.name)} (${formatYen(b.amount)})</option>`
          ).join("");
        if (prevVal && (meta.bankBalances || []).some(b => b.id === prevVal)) {
          incBankSel.value = prevVal;
        } else if (meta.bankBalances && meta.bankBalances[0]) {
          incBankSel.value = meta.bankBalances[0].id;
        }
      }
    }

    document.getElementById("txForm").addEventListener("submit", async e => {
      e.preventDefault();
      const amount = Number(document.getElementById("amountInput").value);
      if (!amount || amount <= 0) return showToast("金額を入力してください");

      const isExpense = inputType === "expense";
      const incomeDateVal = document.getElementById("incomeDateInput").value;
      const targetIncomeBankId = !isExpense ? document.getElementById("incomeTargetBankSelect").value : "";
      const txDate = isExpense ? dateInput.value : (incomeDateVal || todayStr);
      const isImmediateIncome = !isExpense && (!incomeDateVal || incomeDateVal <= todayStr);

      const isBankDeduct = isExpense && BANK_DEDUCT_CATEGORIES.has(selectedCategoryName);
      const targetBank = isBankDeduct ? (meta.bankBalances || []).find(b => b.id === selectedSourceBankId) : null;

      if (isBankDeduct && !targetBank) {
        return showToast("出金元の銀行口座を選択してください");
      }

         const instSel = document.getElementById("cardInstallmentSelect");
      const matchedCard = (meta.creditCards || []).find(c => c.name === selectedPaymentName);
      const installments = (isExpense && !isBankDeduct && matchedCard && matchedCard.allowInstallments && instSel)
        ? Math.max(1, Number(instSel.value || 1))
        : 1;

      const memoText = isExpense ? document.getElementById("memoInput").value.trim() : "";
      const instSuffix = installments > 1 ? `【${installments}回分割】` : "";
      const baseMemoWithInst = memoText ? `${memoText} ${instSuffix}`.trim() : instSuffix;
      const finalMemo = isBankDeduct && targetBank
        ? (baseMemoWithInst ? `${baseMemoWithInst}（出金: ${targetBank.name}）` : `出金: ${targetBank.name}`)
        : baseMemoWithInst;

      const newTx = {
        id: Date.now().toString(),
        type: inputType,
        date: txDate,
        category: selectedCategoryName,
        payment: (isExpense && !isBankDeduct) ? selectedPaymentName : "",
        installments: installments,
        amount: amount,
        memo: finalMemo,
        includeInCalc: isExpense ? document.getElementById("includeCalcInput").checked : true,
        sourceBankId: targetBank ? targetBank.id : "",
        targetBankId: targetIncomeBankId,
        appliedToBank: isExpense ? true : isImmediateIncome
      };

      const btn = document.getElementById("submitTxBtn");
      btn.disabled = true;
      try {
        const acc = getActiveAccount();
        if (acc && acc.url && acc.token) {
          await postToGas({ action: "add", tx: newTx });
        }
        transactions.push(newTx);
        saveTransactionsLocal();

               let metaUpdated = false;
        if (targetBank) {
          adjustBankBalanceById(targetBank.id, -amount, `${selectedCategoryName}による出金`);
          // 計算対象OFF（単なるチャージ・引き出し・送金）なら前日比の基準値も同じだけ動かして相殺する
          if (!newTx.includeInCalc) {
            shiftYesterdayBase(-amount);
          }
          metaUpdated = true;
        }
        if (shouldDeductCashAsset(newTx)) {
          adjustCashAsset(-amount, `${selectedCategoryName}による現金変動`);
          // 現金引き出し・送金（計算対象OFF）で現金側が減る場合も基準値を相殺
          if (BANK_DEDUCT_CATEGORIES.has(newTx.category) && !newTx.includeInCalc) {
            shiftYesterdayBase(-amount);
          }
          metaUpdated = true;
        }
        if (shouldDeductCashAsset(newTx)) {
          adjustCashAsset(-amount);
          metaUpdated = true;
        }
        if (!isExpense && targetIncomeBankId && isImmediateIncome) {
          adjustBankBalanceById(targetIncomeBankId, amount);
          metaUpdated = true;
        }
        if (metaUpdated) saveMetaLocalAndCloud();

        setMonth(newTx.date.slice(0, 7));
        document.getElementById("amountInput").value = "";
        document.getElementById("memoInput").value = "";
            document.getElementById("incomeDateInput").value = "";
        document.getElementById("includeCalcInput").checked = !BANK_DEDUCT_CATEGORIES.has(selectedCategoryName);

        if (!isExpense && targetIncomeBankId && !isImmediateIncome) {
          showToast(`${txDate} に口座へ自動反映する予定で保存しました`);
        } else {
          showToast("保存しました");
        }
      } catch (err) {
        showToast("保存エラー: " + err.message);
      } finally {
        btn.disabled = false;
      }
    });

    // ========== 3. 履歴描画 ==========
    function getCategoryColor(catName, type) {
      const list = type === "income" ? meta.incomeCategories : meta.expenseCategories;
      const found = list.find(c => c.name === catName);
      return found ? found.color : (type === "income" ? "#10b981" : "#64748b");
    }

    function openTxEditModal(tx) {
      const catList = tx.type === "income" ? meta.incomeCategories : meta.expenseCategories;
      const allPayments = getAllPaymentOptions();
      const banks = meta.bankBalances || [];

      openModal("履歴を編集", `
        <div class="field-group">
          <label>金額（円）</label>
          <input type="number" inputmode="numeric" id="mTxAmt" class="std-input" value="${tx.amount}" />
        </div>
        <div class="field-group">
          <label>カテゴリー</label>
          <select id="mTxCat" class="std-input">
            ${catList.map(c => `<option value="${escapeHtml(c.name)}" ${c.name === tx.category ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field-group" id="mTxBankGroup" style="display: ${tx.type === 'expense' && BANK_DEDUCT_CATEGORIES.has(tx.category) ? 'block' : 'none'};">
          <label>出金元の銀行口座</label>
          <select id="mTxBank" class="std-input">
            <option value="">（口座連動なし）</option>
            ${banks.map(b => `<option value="${b.id}" ${b.id === tx.sourceBankId ? 'selected' : ''}>${escapeHtml(b.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>日付</label>
          <input type="date" id="mTxDate" class="std-input" value="${tx.date}" />
        </div>
        <div class="field-group">
          <label>決済方法</label>
          <select id="mTxPay" class="std-input">
            <option value="">（なし）</option>
            ${allPayments.map(p => `<option value="${escapeHtml(p.name)}" ${p.name === tx.payment ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field-group" style="display:flex; justify-content:space-between; align-items:center;">
          <label style="margin:0;">計算対象</label>
          <label class="ios-switch">
            <input type="checkbox" id="mTxCalc" ${tx.includeInCalc !== false ? 'checked' : ''} />
            <span class="ios-slider"></span>
          </label>
        </div>
        <div class="field-group">
          <label>メモ</label>
          <input type="text" id="mTxMemo" class="std-input" value="${escapeHtml(tx.memo || "")}" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">更新</button>
        </div>
      `, () => {
        const mTxCatEl = document.getElementById("mTxCat");
        const mTxBankGroupEl = document.getElementById("mTxBankGroup");
        mTxCatEl.addEventListener("change", () => {
          mTxBankGroupEl.style.display = (tx.type === "expense" && BANK_DEDUCT_CATEGORIES.has(mTxCatEl.value)) ? "block" : "none";
        });

        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = async () => {
          const oldAmt = Number(tx.amount || 0);
          const oldBankId = (tx.type === "expense" && BANK_DEDUCT_CATEGORIES.has(tx.category)) ? (tx.sourceBankId || "") : "";
          const oldWasCash = shouldDeductCashAsset(tx);
          const oldIncomeApplied = (tx.type === "income" && tx.targetBankId && tx.appliedToBank !== false);

          const newAmt = Number(document.getElementById("mTxAmt").value || 0);
          const newCat = mTxCatEl.value;
          const newBankId = (tx.type === "expense" && BANK_DEDUCT_CATEGORIES.has(newCat))
            ? document.getElementById("mTxBank").value
            : "";

          if (oldBankId) adjustBankBalanceById(oldBankId, oldAmt);
          if (oldWasCash) adjustCashAsset(oldAmt);
          if (oldIncomeApplied) adjustBankBalanceById(tx.targetBankId, -oldAmt);

          tx.amount = newAmt;
          tx.category = newCat;
          tx.sourceBankId = newBankId;
          tx.date = document.getElementById("mTxDate").value;
          tx.payment = (tx.type === "expense" && BANK_DEDUCT_CATEGORIES.has(newCat)) ? "" : document.getElementById("mTxPay").value;
          tx.includeInCalc = document.getElementById("mTxCalc").checked;
          tx.memo = document.getElementById("mTxMemo").value.trim();

          if (newBankId) adjustBankBalanceById(newBankId, -newAmt);
          if (shouldDeductCashAsset(tx)) adjustCashAsset(-newAmt);
          if (oldIncomeApplied) adjustBankBalanceById(tx.targetBankId, newAmt);

          saveTransactionsLocal();
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
          const acc = getActiveAccount();
          if (acc && acc.url && acc.token) {
            postToGas({ action: "update", tx }).catch(() => {});
          }
          showToast("更新しました");
        };
      });
    }

       function openSavingGoalModal(goalObj) {
      const isNew = !goalObj;
      const defColor = goalObj?.color || "#3b82f6";

      openModal(isNew ? "目標を追加" : "目標を編集", `
        <div class="field-group">
          <label>目標の項目名</label>
          <input type="text" id="mGoalName" class="std-input" value="${escapeHtml(goalObj?.name || "")}" placeholder="例: 海外旅行資金、貯金、パソコン購入" />
        </div>
        <div class="field-group">
          <label>目標金額（円）</label>
          <input type="number" inputmode="numeric" id="mGoalAmount" class="std-input" value="${goalObj ? goalObj.amount : ""}" placeholder="例: 300000" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mGoalName").value.trim();
          const amount = Math.max(0, Math.round(Number(document.getElementById("mGoalAmount").value || 0)));
          if (!name) return alert("目標の項目名を入力してください");
          if (amount <= 0) return alert("目標金額を入力してください");

          if (!Array.isArray(meta.savingGoals)) meta.savingGoals = [];
          if (isNew) {
            meta.savingGoals.push({
              id: "goal_" + Date.now(),
              name,
              amount,
              color: getColor()
            });
          } else {
            goalObj.name = name;
            goalObj.amount = amount;
            goalObj.color = getColor();
          }
          saveMetaLocalAndCloud();
          closeModal();
          renderHistory();
          showToast(isNew ? "目標を追加しました" : "目標を更新しました");
        };
      });
    }

    function renderHistory() {
      // タブバーの「履歴」ボタンの表示を「予算管理」へ更新
      const budgetNavBtn = document.querySelector('.nav-item[data-tab="history"]');
      if (budgetNavBtn && !budgetNavBtn.dataset.budgetRenamed) {
        budgetNavBtn.dataset.budgetRenamed = "1";
        const svgEl = budgetNavBtn.querySelector("svg");
        if (svgEl) {
          svgEl.innerHTML = `
            <circle cx="12" cy="12" r="9"></circle>
            <circle cx="12" cy="12" r="5"></circle>
            <circle cx="12" cy="12" r="1.5" fill="currentColor"></circle>
          `;
        }
        const labelEl = budgetNavBtn.querySelector("span, .nav-label") || Array.from(budgetNavBtn.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
        if (labelEl) {
          if (labelEl.nodeType === 3) labelEl.textContent = "予算管理";
          else labelEl.textContent = "予算管理";
        }
      }

      const viewEl = document.getElementById("view-history");
      if (!viewEl) return;

      // 既存の履歴用要素を隠す（年間支出予定カードは残す）
      const annualCard = document.getElementById("annualPlanCard");
      Array.from(viewEl.children).forEach(ch => {
        if (ch.id !== "budgetManageRoot" && ch.id !== "annualPlanCard") {
          ch.style.display = "none";
        }
      });

      let root = document.getElementById("budgetManageRoot");
      if (!root) {
        root = document.createElement("div");
        root.id = "budgetManageRoot";
        if (annualCard && annualCard.parentElement === viewEl) {
          viewEl.insertBefore(root, annualCard);
        } else {
          viewEl.prepend(root);
        }
      }

      const goals = Array.isArray(meta.savingGoals) ? meta.savingGoals : [];

            const sampleHeader = document.querySelector("#view-gemini header, #view-settings header, #view-assets header, .app-header, .top-header");
      const headerClass = sampleHeader ? sampleHeader.className : "app-header";

      root.innerHTML = `
        <header class="${headerClass}" style="position: sticky; top: 0; z-index: 20; display: flex; align-items: center; justify-content: center; min-height: 52px; margin: -12px -14px 14px; padding: 10px 16px; background: rgba(248, 250, 252, 0.88); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid var(--border);">
          <div style="font-size: 1.02rem; font-weight: 800; color: var(--text); letter-spacing: 0.02em;">
            予算管理
          </div>
        </header>

        <div class="card" style="margin-bottom: 14px;">
          <div class="card-header" style="margin-bottom: 10px;">
            <div class="card-title"><span>目標</span></div>
            <button type="button" class="icon-btn" id="budgetGeminiAssistBtn" title="Gemini AI（次回アップデートで連携予定）" style="width: 34px; height: 34px; color: var(--primary); background: var(--primary-soft); border-color: #bfdbfe;">
              <svg viewBox="0 0 24 24" fill="currentColor" style="width: 17px; height: 17px;">
                <path d="M12 2C12.4 7.2 16.8 11.6 22 12C16.8 12.4 12.4 16.8 12 22C11.6 16.8 7.2 12.4 2 12C7.2 11.6 11.6 7.2 12 2Z"/>
              </svg>
            </button>
          </div>

          <div id="savingGoalsList" style="display: grid; gap: 8px;"></div>

          <button type="button" id="addSavingGoalBtn" style="width: 100%; margin-top: 10px; padding: 10px; border-radius: 12px; border: 1.5px dashed #cbd5e1; background: #f8fafc; color: var(--primary); font-size: 0.84rem; font-weight: 700; cursor: pointer;">
            ＋ 目標を追加
          </button>
        </div>
      `;

      const listEl = document.getElementById("savingGoalsList");
      if (goals.length === 0) {
        listEl.innerHTML = `<div class="empty-box" style="padding: 14px;">設定されている目標はまだありません</div>`;
      } else {
        goals.forEach(g => {
          const row = createSwipeItem({
            innerHtml: `
              <div class="item-left">
                <span class="color-dot" style="background: ${g.color || '#3b82f6'};"></span>
                <span class="item-name">${escapeHtml(g.name)}</span>
              </div>
              <div class="item-right" style="font-weight: 800; font-variant-numeric: tabular-nums;">
                ${formatYen(g.amount)}
              </div>
            `,
            onTap: () => openSavingGoalModal(g),
            onDelete: () => {
              meta.savingGoals = meta.savingGoals.filter(x => x.id !== g.id);
              saveMetaLocalAndCloud();
              renderHistory();
              showToast("目標を削除しました");
            }
          });
          listEl.appendChild(row);
        });
      }

      document.getElementById("addSavingGoalBtn").addEventListener("click", () => {
        openSavingGoalModal(null);
      });

      document.getElementById("budgetGeminiAssistBtn").addEventListener("click", () => {
        showToast("Gemini予算相談連携は次回アップデートで実装予定です");
      });

      renderAnnualPlan();
    }

    // ========== 4. Gemini チャット ==========
    function getOrCreateCurrentChatSession() {
      let session = chatSessions.find(s => s.id === currentChatSessionId);
      if (!session) {
        session = {
          id: "chat_" + Date.now(),
          title: "新しい相談",
          updatedAt: new Date().toISOString(),
          messages: []
        };
        chatSessions.unshift(session);
        currentChatSessionId = session.id;
        saveChatsLocal();
      }
      return session;
    }

    function scrollChatToBottom() {
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }, 60);
    }

    document.getElementById("newChatBtn").addEventListener("click", () => {
      const session = {
        id: "chat_" + Date.now(),
        title: "新しい相談",
        updatedAt: new Date().toISOString(),
        messages: []
      };
      chatSessions.unshift(session);
      currentChatSessionId = session.id;
      saveChatsLocal();
      renderGeminiChat();
      showToast("新しい相談を開始しました");
    });

    function openChatHistoryModal(initialSearch = "", showSearchInput = false) {
      openModal("相談履歴", `
        <div id="chatSearchBoxWrap" style="display:${showSearchInput ? "block" : "none"}; margin-bottom:10px;">
          <input type="search" id="chatHistorySearchInput" class="std-input" value="${escapeHtml(initialSearch)}" placeholder="履歴のタイトルで検索..." />
        </div>
        <div id="chatHistoryListContainer"></div>
        <button type="button" class="add-row-btn" id="modalNewChatBtn" style="margin-top:8px;">＋ 新しい相談を始める</button>
      `, () => {
        // モーダルタイトル「相談履歴」の横に虫眼鏡アイコンを追加
        const existingSearchBtn = document.getElementById("modalChatSearchToggleBtn");
        if (existingSearchBtn) existingSearchBtn.remove();

        const searchBtn = document.createElement("button");
        searchBtn.type = "button";
        searchBtn.id = "modalChatSearchToggleBtn";
        searchBtn.className = "icon-btn";
        searchBtn.title = "相談履歴を検索";
        searchBtn.style.cssText = "width:30px; height:30px; margin-left:8px; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle;";
        searchBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px; height:15px;">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        `;
        modalTitle.appendChild(searchBtn);

        const searchWrap = document.getElementById("chatSearchBoxWrap");
        const searchInput = document.getElementById("chatHistorySearchInput");
        const listContainer = document.getElementById("chatHistoryListContainer");

        searchBtn.addEventListener("click", () => {
          const willOpen = searchWrap.style.display === "none";
          searchWrap.style.display = willOpen ? "block" : "none";
          if (willOpen) {
            searchInput.focus();
          } else {
            searchInput.value = "";
            renderFilteredChatList("");
          }
        });

        function renderFilteredChatList(keyword) {
          const q = (keyword || "").trim().toLowerCase();
          const sorted = [...chatSessions].sort((a, b) => {
            const pinA = a.pinned ? 1 : 0;
            const pinB = b.pinned ? 1 : 0;
            if (pinA !== pinB) return pinB - pinA;
            return (b.updatedAt || "").localeCompare(a.updatedAt || "");
          });
          const filtered = q
            ? sorted.filter(s => (s.title || "").toLowerCase().includes(q))
            : sorted;

          listContainer.innerHTML = "";
          if (filtered.length === 0) {
            listContainer.innerHTML = `<div class="empty-box">${q ? "一致する履歴が見つかりません" : "まだ相談履歴がありません"}</div>`;
            return;
          }

          filtered.forEach(s => {
            const isCurrent = s.id === currentChatSessionId;
            const dateLabel = s.updatedAt ? s.updatedAt.slice(0, 10) : "";
            const row = createSwipeItem({
              extraClass: isCurrent ? "active-account-card" : "",
              innerHtml: `
                <div class="item-left" style="min-width:0;">
                  <span class="color-dot" style="background: ${isCurrent ? 'var(--primary)' : (s.pinned ? '#f59e0b' : '#9ca3af')};"></span>
                  <div style="min-width:0;">
                    <div class="item-name" style="display:flex; align-items:center; gap:4px;">
                      ${s.pinned ? '<span style="font-size:0.78rem;" title="ピン留め中">📌</span>' : ''}
                      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(s.title)}</span>
                    </div>
                    <div class="item-sub">${dateLabel} ・ ${s.messages.length}件のメッセージ</div>
                  </div>
                </div>
                <div class="item-right" style="gap:6px;">
                  <button type="button" class="icon-btn chat-pin-btn" title="${s.pinned ? 'ピン留め解除' : 'ピン留め'}" style="width:30px; height:30px; color:${s.pinned ? '#f59e0b' : 'var(--muted)'}; border-color:${s.pinned ? '#fde68a' : 'var(--border)'}; background:${s.pinned ? '#fffbeb' : '#fff'};">
                    <svg viewBox="0 0 24 24" fill="${s.pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" style="width:14px; height:14px;">
                      <path d="M12 17v5"/>
                      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>
                    </svg>
                  </button>
                  <button type="button" class="icon-btn chat-rename-btn" title="名前を編集" style="width:30px; height:30px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px; height:14px;">
                      <path d="M12 20h9"/>
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                  </button>
                </div>
              `,
              onTap: () => {
                currentChatSessionId = s.id;
                const cleanBtn = document.getElementById("modalChatSearchToggleBtn");
                if (cleanBtn) cleanBtn.remove();
                closeModal();
                renderGeminiChat();
              },
              onDelete: () => {
                chatSessions = chatSessions.filter(item => item.id !== s.id);
                if (currentChatSessionId === s.id) {
                  currentChatSessionId = chatSessions[0]?.id || null;
                }
                saveChatsLocal();
                renderGeminiChat();
                renderFilteredChatList(searchInput.value);
                showToast("相談履歴を削除しました");
              }
            });

            row.style.marginBottom = "8px";

            row.querySelector(".chat-pin-btn").addEventListener("click", e => {
              e.stopPropagation();
              s.pinned = !s.pinned;
              saveChatsLocal();
              renderFilteredChatList(searchInput.value);
              showToast(s.pinned ? "ピン留めしました" : "ピン留めを解除しました");
            });

            row.querySelector(".chat-rename-btn").addEventListener("click", e => {
              e.stopPropagation();
              const newTitle = prompt("相談履歴のタイトルを入力してください", s.title || "");
              if (newTitle !== null && newTitle.trim() !== "") {
                s.title = newTitle.trim();
                saveChatsLocal();
                renderFilteredChatList(searchInput.value);
                showToast("タイトルを変更しました");
              }
            });

            listContainer.appendChild(row);
          });
        }

        searchInput.addEventListener("input", () => {
          renderFilteredChatList(searchInput.value);
        });

        renderFilteredChatList(initialSearch);

        document.getElementById("modalNewChatBtn").addEventListener("click", () => {
          const cleanBtn = document.getElementById("modalChatSearchToggleBtn");
          if (cleanBtn) cleanBtn.remove();
          closeModal();
          document.getElementById("newChatBtn").click();
        });
      });
    }

    document.getElementById("chatHistoryMenuBtn").addEventListener("click", () => {
      openChatHistoryModal("", false);
    });


      function buildHouseContextForGemini() {
      const monthTxs = transactions.filter(t => t.date.startsWith(selectedMonth));
      const { items: expenseItems, total: monthExpense, fixedTotal } = getMonthlyExpenseBreakdown();
      const txIncome = monthTxs
        .filter(t => t.type === "income" && t.includeInCalc !== false)
        .reduce((s, t) => s + Number(t.amount), 0);

      // 直近の取引履歴（新しい順に最大300件・計算対象外含むすべて）
      const recentTransactions = [...transactions]
        .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
        .slice(0, 300)
        .map(t => ({
          date: t.date,
          type: t.type === "income" ? "収入" : "支出",
          category: t.category,
          payment: t.payment || "",
          amount: Number(t.amount || 0),
          memo: t.memo || "",
          includeInCalc: t.includeInCalc !== false
        }));

      const fixedCostDetails = getFixedCostsForMonth(selectedMonth).map(f => ({
        name: f.name,
        amount: f.appliedAmount,
        payment: f.payment || "未指定"
      }));

      const debtDetails = (meta.debts || []).map(d => ({
        name: d.name,
        remainingTotal: Number(d.totalAmount || 0),
        monthlyPayment: Number(d.monthlyAmount || 0),
        repaymentDay: d.repaymentDay === 0 ? "末日" : `${d.repaymentDay}日`,
        endMonth: d.endMonth || "未設定"
      }));

      const creditCardSummary = (meta.creditCards || []).map(c => {
        const range = getCardBillingRangeForPayMonth(c, selectedMonth);
        const autoPrev = transactions
          .filter(t => t.type === "expense" && t.includeInCalc !== false && t.payment === c.name && t.date >= range.start && t.date <= range.end)
          .reduce((s, t) => s + Number(t.amount || 0), 0);
        const overrideKey = `${selectedMonth}_${c.id}`;
        const prevPay = meta.prevCardOverrides?.[overrideKey] !== undefined
          ? Number(meta.prevCardOverrides[overrideKey])
          : autoPrev;
        return {
          name: c.name,
          rule: formatCardRuleLabel(c),
          thisMonthPaymentAmount: prevPay
        };
      });

      const currentYearStr = selectedMonth.slice(0, 4);
      const yearPlan = meta.annualPlans?.[currentYearStr] || null;

      return {
        selectedMonth,
        today: todayStr,
        monthlyExpenseTotal: monthExpense,
        monthlyFixedCostTotal: fixedTotal,
        monthlyIncomeTotal: txIncome,
        monthlyBalance: txIncome - monthExpense,
        grossAssetsTotal: getGrossAssetsTotal(),
        netAssetsTotal: getGrossAssetsTotal() - monthExpense,
        totalBudgetLimit: Number(meta.totalBudgetLimit || 0),
        bankAccounts: (meta.bankBalances || []).map(b => ({ name: b.name, balance: b.amount })),
        otherAssets: (meta.assets || []).map(a => ({ name: a.name, amount: a.amount })),
        debts: debtDetails,
        monthlyDebtTotal: getMonthlyDebtTotal(),
        fixedCosts: fixedCostDetails,
        creditCards: creditCardSummary,
        categorySpending: expenseItems.map(i => ({ category: i.name, spent: i.amount })),
        currentBudgets: meta.budgets.map(b => ({ category: b.categoryName, budget: b.amount })),
        otherCategoryBudget: meta.otherBudget,
             annualPlanForSelectedYear: yearPlan,
        assetDailyHistory: Object.values(meta.assetHistory || {})
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, 30),
        assetChangeLogs: (meta.assetChangeLogs || []).slice(0, 30),
        recentTransactions,
        expenseCategories: meta.expenseCategories.map(c => c.name),
        incomeCategories: meta.incomeCategories.map(c => c.name),
        paymentMethods: getAllPaymentOptions().map(p => p.name)
      };
    }

    async function applyGeminiActions(actions) {
      let budgetChanged = false;
      let txAdded = false;

      for (const act of actions) {
        if (act.type === "update_budget" && act.categoryName) {
          const validCat = meta.expenseCategories.find(c => c.name === act.categoryName);
          if (validCat) {
            const existing = meta.budgets.find(b => b.categoryName === act.categoryName);
            if (existing) {
              existing.amount = Math.max(0, Math.round(Number(act.amount || 0)));
            } else {
              meta.budgets.push({
                id: "b_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                categoryName: act.categoryName,
                amount: Math.max(0, Math.round(Number(act.amount || 0)))
              });
            }
            budgetChanged = true;
          }
        } else if (act.type === "update_other_budget") {
          meta.otherBudget = Math.max(0, Math.round(Number(act.amount || 0)));
          budgetChanged = true;
        } else if (act.type === "add_tx" && Number(act.amount) > 0) {
          const isIncome = act.txType === "income";
          const catList = isIncome ? meta.incomeCategories : meta.expenseCategories;
          const validCat = catList.find(c => c.name === act.category)?.name || catList[0]?.name || "その他支出";
          const allPays = getAllPaymentOptions();
          const validPay = isIncome ? "" : (allPays.find(p => p.name === act.payment)?.name || allPays[0]?.name || "PayPay");

          const newTx = {
            id: Date.now().toString() + "_" + Math.floor(Math.random() * 1000),
            type: isIncome ? "income" : "expense",
            date: (act.date && /^\d{4}-\d{2}-\d{2}$/.test(act.date)) ? act.date : todayStr,
            category: validCat,
            payment: (!isIncome && BANK_DEDUCT_CATEGORIES.has(validCat)) ? "" : validPay,
            amount: Math.round(Number(act.amount)),
            memo: act.memo || "",
            includeInCalc: true,
            sourceBankId: "",
            targetBankId: "",
            appliedToBank: true
          };
          transactions.push(newTx);
          txAdded = true;

          if (shouldDeductCashAsset(newTx)) {
            adjustCashAsset(-newTx.amount);
            budgetChanged = true;
          }

                    const acc = getActiveAccount();
          if (acc && acc.url && acc.token) {
            await postToGas({ action: "add", tx: newTx }).catch(() => {});
          }
        } else if (act.type === "add_annual_plan" && Number(act.amount) > 0) {
          const yearStr = String(act.year || selectedPlanYear || today.getFullYear());
          const plan = getOrCreateAnnualYearData(yearStr);
          const targetMonths = Array.isArray(act.months) && act.months.length > 0
            ? act.months.map(Number).filter(m => m >= 1 && m <= 12)
            : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
          const validCat = meta.expenseCategories.find(c => c.name === act.categoryName) || meta.expenseCategories.find(c => c.name === "その他支出") || meta.expenseCategories[0];
          const catName = validCat ? validCat.name : "その他支出";
          const catColor = validCat ? validCat.color : "#3b82f6";
          const eventName = String(act.name || catName).trim();
          const amt = Math.round(Number(act.amount));

          targetMonths.forEach((m, idx) => {
            plan.months[String(m)].categories.push({
              id: `pcat_${Date.now()}_${m}_${idx}`,
              name: eventName,
              categoryName: catName,
              amount: amt,
              color: catColor
            });
          });
          selectedPlanYear = yearStr;
          budgetChanged = true;
        } else if (act.type === "add_fixed_cost" && Number(act.amount) > 0) {
          const currentYm = `${yyyy}-${mm}`;
          const name = String(act.name || "固定費").trim();
          const amt = Math.round(Number(act.amount));
          const allPays = getAllPaymentOptions();
          const pay = allPays.find(p => p.name === act.payment)?.name || "";
          meta.fixedCosts.push({
            id: "fix_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            name,
            color: "#6366f1",
            amount: amt,
            payment: pay,
            history: [{ effectiveMonth: currentYm, amount: amt }]
          });
          budgetChanged = true;
        }
      }

      if (budgetChanged) saveMetaLocalAndCloud();
      if (txAdded) saveTransactionsLocal();
      renderAll();
    }

      let geminiAbortController = null;
    let isGeminiThinking = false;
    let defaultSendBtnHtml = "";

    // チャット入力欄を改行可能なtextareaへアップグレード
    (function upgradeChatInputToTextarea() {
      const oldInput = document.getElementById("chatInputField");
      if (!oldInput || oldInput.tagName === "TEXTAREA") return;
      const ta = document.createElement("textarea");
      ta.id = "chatInputField";
      ta.rows = 1;
      ta.placeholder = oldInput.placeholder || "Geminiに相談・入力...";
      ta.className = oldInput.className;
      ta.style.cssText = "flex:1; border:none; outline:none; background:transparent; resize:none; font:inherit; font-size:0.92rem; line-height:1.4; max-height:110px; overflow-y:auto; padding:6px 4px;";
      oldInput.parentNode.replaceChild(ta, oldInput);

      ta.addEventListener("input", () => {
        ta.style.height = "auto";
        ta.style.height = Math.min(110, ta.scrollHeight) + "px";
      });
    })();

    function setChatSendButtonThinkingState(thinking) {
      isGeminiThinking = thinking;
      const sendBtn = document.getElementById("chatSendBtn");
      if (!sendBtn) return;
      if (!defaultSendBtnHtml) {
        defaultSendBtnHtml = sendBtn.innerHTML;
      }
      if (thinking) {
        sendBtn.disabled = false;
        sendBtn.title = "生成を停止";
        sendBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor" style="width:16px; height:16px;">
            <rect x="6" y="6" width="12" height="12" rx="2"></rect>
          </svg>
        `;
      } else {
        sendBtn.disabled = false;
        sendBtn.title = "送信";
        sendBtn.innerHTML = defaultSendBtnHtml;
      }
    }

    async function sendGeminiMessage(customText = null, skipPushUserMsg = false) {
      const inputEl = document.getElementById("chatInputField");
      const text = (customText !== null ? customText : inputEl.value).trim();
      if (!text) return;

      const acc = getActiveAccount();
      if (!acc || !acc.url || !acc.token) {
        showToast("先に設定タブからGAS連携を設定してください");
        return;
      }

      const session = getOrCreateCurrentChatSession();
      if (session.messages.length === 0) {
        session.title = text.slice(0, 18) + (text.length > 18 ? "..." : "");
      }

      if (!skipPushUserMsg) {
        session.messages.push({ role: "user", text });
      }
      session.updatedAt = new Date().toISOString();
      saveChatsLocal();
      if (customText === null) {
        inputEl.value = "";
        inputEl.style.height = "auto";
      }
      renderGeminiChat();
      scrollChatToBottom();

      geminiAbortController = new AbortController();
      setChatSendButtonThinkingState(true);

      const area = document.getElementById("chatMessagesArea");
      const typingDiv = document.createElement("div");
      typingDiv.className = "chat-bubble-row ai";
      typingDiv.innerHTML = `<div class="chat-bubble ai" style="color:var(--muted);">考え中...</div>`;
      area.appendChild(typingDiv);
      scrollChatToBottom();

      try {
        const recentHistory = session.messages.slice(-8).map(m => ({
          role: m.role,
          text: m.text
        }));

        const res = await fetch(acc.url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          signal: geminiAbortController.signal,
          body: JSON.stringify({
            action: "gemini_chat",
            token: acc.token,
            message: text,
            history: recentHistory,
            context: buildHouseContextForGemini()
          })
        });

        const json = await res.json();
        if (json.status !== "ok") {
          throw new Error(json.message || "AI応答エラー");
        }

        session.messages.push({
          role: "ai",
          text: json.reply || "",
          actions: Array.isArray(json.actions) ? json.actions : [],
          applied: false
        });
        session.updatedAt = new Date().toISOString();
        saveChatsLocal();
      } catch (err) {
        if (err.name === "AbortError") {
          session.messages.push({
            role: "ai",
            text: "（生成を停止しました）",
            actions: [],
            applied: false
          });
          saveChatsLocal();
        } else {
          session.messages.push({
            role: "ai",
            text: "エラーが発生しました: " + err.message,
            actions: [],
            applied: false
          });
          saveChatsLocal();
        }
      } finally {
        geminiAbortController = null;
        setChatSendButtonThinkingState(false);
        renderGeminiChat();
        scrollChatToBottom();
      }
    }

    document.getElementById("chatSendBtn").addEventListener("click", () => {
      if (isGeminiThinking) {
        if (geminiAbortController) geminiAbortController.abort();
        return;
      }
      sendGeminiMessage(null);
    });

    function openChatMessageEditModal(msgIndex) {
      const session = getOrCreateCurrentChatSession();
      const targetMsg = session.messages[msgIndex];
      if (!targetMsg || targetMsg.role !== "user") return;

      openModal("メッセージを編集して再送信", `
        <div class="field-group">
          <label>メッセージ内容（改行可）</label>
          <textarea id="mEditChatText" class="std-input" rows="4" style="resize:vertical; line-height:1.45;">${escapeHtml(targetMsg.text)}</textarea>
        </div>
        <div style="font-size:0.74rem; color:var(--muted); margin-bottom:10px;">
          ※保存するとこのメッセージ以降の返信をやり直します。
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">再送信する</button>
        </div>
      `, () => {
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const updatedText = document.getElementById("mEditChatText").value.trim();
          if (!updatedText) return showToast("メッセージを入力してください");
          session.messages = session.messages.slice(0, msgIndex + 1);
          session.messages[msgIndex].text = updatedText;
          if (msgIndex === 0) {
            session.title = updatedText.slice(0, 18) + (updatedText.length > 18 ? "..." : "");
          }
          closeModal();
          sendGeminiMessage(updatedText, true);
        };
      });
    }

    function renderGeminiChat() {
      const area = document.getElementById("chatMessagesArea");
      const session = getOrCreateCurrentChatSession();
      area.innerHTML = "";

      if (session.messages.length === 0) {
        const welcome = document.createElement("div");
        welcome.className = "chat-welcome-card";
        welcome.innerHTML = `
          <div style="font-weight: 800; font-size: 0.96rem; margin-bottom: 4px;">✨ Gemini 家計簿アシスタント</div>
          <div style="font-size: 0.82rem; color: var(--muted);">
            今月の支出分析や予算の相談、会話からの家計簿入力ができます。提案された内容はチャット内の確認ボタンからそのまま反映できます。
          </div>
          <div class="chat-prompt-chips">
            <button type="button" class="chat-chip" data-prompt="今月の支出を見て予算を見直したい">📊 今月の予算を見直す</button>
            <button type="button" class="chat-chip" data-prompt="食費の予算を25,000円に変更したい">🍱 食費予算を25,000円に</button>
            <button type="button" class="chat-chip" data-prompt="今日ランチでPayPayを使って950円払ったのを記録して">✏️ 支出を会話で記録</button>
          </div>
        `;
        welcome.querySelectorAll(".chat-chip").forEach(chip => {
          chip.addEventListener("click", () => sendGeminiMessage(chip.dataset.prompt));
        });
        area.appendChild(welcome);
        return;
      }

      session.messages.forEach((msg, idx) => {
        const row = document.createElement("div");
        row.className = "chat-bubble-row " + (msg.role === "user" ? "user" : "ai");

        const msgWrap = document.createElement("div");
        msgWrap.className = "chat-msg-wrap " + (msg.role === "user" ? "user" : "ai");

        if (msg.role === "user") {
          const editBtn = document.createElement("button");
          editBtn.type = "button";
          editBtn.className = "chat-edit-pencil";
          editBtn.title = "メッセージを編集";
          editBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px; height:12px;">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
          `;
          editBtn.addEventListener("click", () => openChatMessageEditModal(idx));
          msgWrap.appendChild(editBtn);
        }

        const bubble = document.createElement("div");
        bubble.className = "chat-bubble " + (msg.role === "user" ? "user" : "ai");
        bubble.style.whiteSpace = "pre-wrap";
        bubble.textContent = msg.text;
        msgWrap.appendChild(bubble);
        row.appendChild(msgWrap);

        if (msg.role === "ai" && Array.isArray(msg.actions) && msg.actions.length > 0) {
          const actionCard = document.createElement("div");
          actionCard.className = "chat-action-card";

          const itemsHtml = msg.actions.map(a => `<div>・${escapeHtml(a.label || a.categoryName || "家計簿データの更新")}</div>`).join("");
          actionCard.innerHTML = `
            <div class="chat-action-title">家計簿・予算への反映確認</div>
            <div class="chat-action-list">${itemsHtml}</div>
            <div class="chat-action-btns">
              <button type="button" class="chat-confirm-btn" ${msg.applied ? "disabled" : ""}>
                ${msg.applied ? "✓ 反映しました" : "確認して反映する"}
              </button>
            </div>
          `;

          const confirmBtn = actionCard.querySelector(".chat-confirm-btn");
          if (!msg.applied) {
            confirmBtn.addEventListener("click", async () => {
              confirmBtn.disabled = true;
              confirmBtn.textContent = "反映中...";
              try {
                await applyGeminiActions(msg.actions);
                session.messages[idx].applied = true;
                saveChatsLocal();
                renderGeminiChat();
                showToast("家計簿・予算に反映しました");
              } catch (err) {
                confirmBtn.disabled = false;
                confirmBtn.textContent = "確認して反映する";
                showToast("反映に失敗しました: " + err.message);
              }
            });
          }

                row.appendChild(actionCard);
        }

        area.appendChild(row);
      });
    }

    // ========== 5. 資産・負債描画 ==========

    document.getElementById("segAssetMode").addEventListener("click", () => {
      assetMode = "asset";
      document.getElementById("segAssetMode").classList.add("active");
      document.getElementById("segDebtMode").classList.remove("active");
      renderAssets();
    });

    document.getElementById("segDebtMode").addEventListener("click", () => {
      assetMode = "debt";
      document.getElementById("segDebtMode").classList.add("active");
      document.getElementById("segAssetMode").classList.remove("active");
      renderAssets();
    });

    document.getElementById("addAssetDebtBtn").addEventListener("click", () => {
      if (assetMode === "asset") openAssetModal(null);
      else openDebtModal(null);
    });

    function openAssetModal(item) {
      const isNew = !item;
      const defColor = item?.color || "#10b981";
      openModal(isNew ? "資産カテゴリーを追加" : "資産カテゴリーを編集", `
        <div class="field-group">
          <label>カテゴリー名</label>
          <input type="text" id="mAstName" class="std-input" value="${escapeHtml(item?.name || "")}" placeholder="例: 現金、NISA、株式" />
        </div>
        <div class="field-group">
          <label>金額（円）</label>
          <input type="number" inputmode="numeric" id="mAstAmt" class="std-input" value="${item ? item.amount : ""}" placeholder="0" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mAstName").value.trim();
          const amount = Number(document.getElementById("mAstAmt").value || 0);
          if (!name) return alert("カテゴリー名を入力してください");
                 if (isNew) {
            meta.assets.push({ id: "ast_" + Date.now(), name, color: getColor(), amount });
            logAssetChange(name, 0, amount, "資産カテゴリー新規追加");
          } else {
            logAssetChange(name, item.amount, amount, "資産残高を手動編集");
            item.name = name;
            item.amount = amount;
            item.color = getColor();
          }
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
        };
      });
    }

    function openDebtModal(item) {
      const isNew = !item;
      const defColor = item?.color || "#ef4444";
      const curRepDay = item?.repaymentDay !== undefined ? Number(item.repaymentDay) : 27;
      const histList = Array.isArray(item?.repaymentHistory) ? item.repaymentHistory : [];

      openModal(isNew ? "負債カテゴリーを追加" : "負債カテゴリーを編集", `
        <div class="field-group">
          <label>カテゴリー名</label>
          <input type="text" id="mDebtName" class="std-input" value="${escapeHtml(item?.name || "")}" placeholder="例: 奨学金、ローン" />
        </div>
        <div class="field-group">
          <label>返済総額（残高・円）</label>
          <input type="number" inputmode="numeric" id="mDebtTotal" class="std-input" value="${item ? item.totalAmount : ""}" placeholder="例: 1500000" />
        </div>
        <div class="field-group">
          <label>月々の返済額（円）※変更時は当月から反映</label>
          <input type="number" inputmode="numeric" id="mDebtMonthly" class="std-input" value="${item ? item.monthlyAmount : ""}" placeholder="例: 15000" />
        </div>
             <div class="field-group">
          <label>毎月の返済日</label>
          <select id="mDebtRepDay" class="std-input">
            ${buildDayOptionsHtml(curRepDay, "末日")}
          </select>
        </div>
        <div class="field-group">
          <label>引き落とし口座（返済日に自動減算）</label>
          <select id="mDebtBank" class="std-input">
            <option value="">（口座と連動しない）</option>
            ${(meta.bankBalances || []).map(b => `
              <option value="${b.id}" ${b.id === (item?.paymentBankId || "") ? "selected" : ""}>
                ${escapeHtml(b.name)} (${formatYen(b.amount)})
              </option>
            `).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>返済終了月（任意・未設定でも可）</label>
          <input type="month" id="mDebtEnd" class="std-input" value="${item?.endMonth || ""}" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        ${histList.length > 0 ? `
          <div class="field-group">
            <label>過去の返済記録（保存済み）</label>
            <div style="max-height:110px; overflow-y:auto; font-size:0.78rem; background:#f9fafb; padding:8px; border-radius:8px; border:1px solid var(--border);">
              ${histList.slice().reverse().map(h => `<div>${h.month}：${formatYen(h.amount)}</div>`).join("")}
            </div>
          </div>
        ` : ""}
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mDebtName").value.trim();
          let totalAmount = Number(document.getElementById("mDebtTotal").value || 0);
          const monthlyAmount = Number(document.getElementById("mDebtMonthly").value || 0);
          const repaymentDay = Number(document.getElementById("mDebtRepDay").value);
          const paymentBankId = document.getElementById("mDebtBank").value || "";
          const endMonth = document.getElementById("mDebtEnd").value || "";
          if (!name) return alert("カテゴリー名を入力してください");

          const currentYm = `${yyyy}-${mm}`;
          if (isNew) {
            meta.debts.push({
              id: "debt_" + Date.now(),
              name,
              color: getColor(),
              totalAmount,
              monthlyAmount,
              repaymentDay,
              paymentBankId,
              endMonth,
              lastProcessedMonth: "",
              repaymentHistory: []
            });
          } else {
            if (item.lastProcessedMonth === currentYm && Number(item.monthlyAmount) !== monthlyAmount) {
              const curHist = (item.repaymentHistory || []).find(h => h.month === currentYm);
              if (curHist) {
                const diff = monthlyAmount - Number(curHist.amount);
                totalAmount = Math.max(0, totalAmount - diff);
                if (curHist.bankId) {
                  adjustBankBalanceById(curHist.bankId, -diff, `負債「${name}」の返済額変更調整`);
                }
                curHist.amount = monthlyAmount;
              }
            }
            item.name = name;
            item.totalAmount = totalAmount;
            item.monthlyAmount = monthlyAmount;
            item.repaymentDay = repaymentDay;
            item.paymentBankId = paymentBankId;
            item.endMonth = endMonth;
            item.color = getColor();
          }
                   processScheduledUpdates();
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
        };
      });
    }

       
       function renderAssets() {
      const listEl = document.getElementById("assetDebtList");
      listEl.innerHTML = "";
      const debtMonthlyBox = document.getElementById("debtMonthlySummary");
      const debtMonthlyVal = document.getElementById("debtMonthlyTotalValue");

      if (assetMode === "asset") {
        if (debtMonthlyBox) debtMonthlyBox.style.display = "none";
        const combined = getCombinedAssetsList();
        renderDonutChart("assetDonutContainer", combined, "資産合計");

        combined.forEach(item => {
          const badge = item.isBank ? `<span class="badge-bank">銀行口座</span>` : "";
          const row = createSwipeItem({
            innerHtml: `
              <div class="item-left">
                <span class="color-dot" style="background: ${item.color};"></span>
                <span class="item-name">${escapeHtml(item.name)}</span>
                ${badge}
              </div>
              <div class="item-right">${formatYen(item.amount)}</div>
            `,
            onTap: () => {
              if (item.isBank) openBankCategoryModal(item.ref, false);
              else openAssetModal(item.ref);
            },
            onDelete: () => {
              if (item.isBank) {
                meta.bankBalances = meta.bankBalances.filter(x => x.id !== item.id);
              } else {
                meta.assets = meta.assets.filter(x => x.id !== item.id);
              }
              saveMetaLocalAndCloud();
              renderAll();
            }
          });
          listEl.appendChild(row);
        });
      } else {
        const mappedForDonut = meta.debts.map(d => ({
          name: d.name,
          color: d.color,
          amount: d.totalAmount
        }));
                  renderDonutChart("assetDonutContainer", mappedForDonut, "負債合計");
        if (debtMonthlyBox && debtMonthlyVal) {
          debtMonthlyBox.style.display = "flex";
          debtMonthlyVal.textContent = formatYen(getMonthlyDebtTotal());
        }

        meta.debts.forEach(item => {
          const dayLabel = Number(item.repaymentDay) === 0 ? "末日" : `${item.repaymentDay}日`;
          const subParts = [`毎月${dayLabel} ${formatYen(item.monthlyAmount)}`];
          if (item.endMonth) subParts.push(`終了 ${item.endMonth.replace("-", "/")}`);
          const row = createSwipeItem({
            innerHtml: `
              <div class="item-left">
                <span class="color-dot" style="background: ${item.color};"></span>
                <div>
                  <div class="item-name">${escapeHtml(item.name)}</div>
                  <div class="item-sub">${subParts.join(" ・ ")}</div>
                </div>
              </div>
              <div class="item-right" style="color: var(--text);">${formatYen(item.totalAmount)}</div>
            `,
            onTap: () => openDebtModal(item),
            onDelete: () => {
              meta.debts = meta.debts.filter(x => x.id !== item.id);
              saveMetaLocalAndCloud();
              renderAssets();
            }
          });
          listEl.appendChild(row);
        });
      }
    }

     // ========== 6. 設定描画 ==========
    document.querySelectorAll("#view-settings .collapsible-header").forEach(header => {
      const titleEl = header.querySelector(".card-title") || header.firstElementChild;
      const triEl = header.querySelector(".triangle-icon");
      if (titleEl && triEl && titleEl.contains(triEl)) {
        titleEl.appendChild(triEl);
      }

      header.addEventListener("click", () => {
        const targetId = header.dataset.accTarget;
        const body = document.getElementById(targetId);
        const tri = header.querySelector(".triangle-icon");
        const isOpen = body.style.display === "none";
        body.style.display = isOpen ? "block" : "none";
        header.classList.toggle("open", isOpen);
        if (tri) tri.classList.toggle("open", isOpen);
      });
    });

    document.getElementById("toggleDeductDebt")?.addEventListener("change", e => {
      getAssetSettings().deductDebtFromTotal = e.target.checked;
      saveMetaLocalAndCloud();
      renderHome();
    });

       document.getElementById("toggleIncludeDebtChart")?.addEventListener("change", e => {
      getAssetSettings().includeDebtInBudgetChart = e.target.checked;
      saveMetaLocalAndCloud();
      renderHome();
    });

    document.getElementById("toggleIncludeDebtAnnual")?.addEventListener("change", e => {
      getAssetSettings().includeDebtInAnnualPlan = e.target.checked;
      saveMetaLocalAndCloud();
      renderHome();
    });


    function openBankCategoryModal(bankObj, setAsInputSource = false) {
      const isNew = !bankObj;
      const defColor = bankObj?.color || "#3b82f6";
      openModal(isNew ? "銀行口座を追加" : "銀行口座を編集", `
        <div class="field-group">
          <label>口座名</label>
          <input type="text" id="mBankCatName" class="std-input" value="${escapeHtml(bankObj?.name || "")}" placeholder="例: 三井住友銀行、ゆうちょ銀行" />
        </div>
        <div class="field-group">
          <label>現在の口座残高（円）</label>
          <input type="number" inputmode="numeric" id="mBankCatAmt" class="std-input" value="${bankObj ? bankObj.amount : ""}" placeholder="0" />
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mBankCatName").value.trim();
          const amount = Number(document.getElementById("mBankCatAmt").value || 0);
          if (!name) return alert("口座名を入力してください");

                   if (isNew) {
            const newBank = { id: "bank_" + Date.now(), name, color: getColor(), amount };
            meta.bankBalances.push(newBank);
            logAssetChange(name, 0, amount, "銀行口座新規追加");
            if (setAsInputSource) {
              selectedSourceBankId = newBank.id;
              closeSourceBankDrawer();
            }
                   } else {
            logAssetChange(name, bankObj.amount, amount, "口座残高を手動編集");
            bankObj.name = name;
            bankObj.amount = amount;
            bankObj.color = getColor();
          }
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
        };
      });
    }

    document.getElementById("addBankCategoryBtn").addEventListener("click", () => openBankCategoryModal(null, false));

    document.getElementById("addFixedCostBtn").addEventListener("click", () => {
      openFixedCostModal(null);
    });

    function openFixedCostModal(item) {
      const isNew = !item;
      const defColor = item?.color || "#6366f1";
      const currentPay = item?.payment || "";
      const allPayments = getAllPaymentOptions();

      openModal(isNew ? "固定費を追加" : "固定費を編集", `
        <div class="field-group">
          <label>項目名</label>
          <input type="text" id="mFixName" class="std-input" value="${escapeHtml(item?.name || "")}" placeholder="例: 家賃、サブスク" />
        </div>
        <div class="field-group">
          <label>月額（円）※金額変更は翌月から反映</label>
          <input type="number" inputmode="numeric" id="mFixAmt" class="std-input" value="${item ? item.amount : ""}" placeholder="0" />
        </div>
        <div class="field-group">
          <label>支払い方法（クレジットカード等）</label>
          <select id="mFixPay" class="std-input">
            <option value="">未指定</option>
            ${allPayments.map(p => `
              <option value="${escapeHtml(p.name)}" ${p.name === currentPay ? 'selected' : ''}>
                ${escapeHtml(p.name)}${p.isCard ? '（カード）' : ''}
              </option>
            `).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mFixName").value.trim();
          const amount = Number(document.getElementById("mFixAmt").value || 0);
          const payment = document.getElementById("mFixPay").value;
          if (!name) return alert("項目名を入力してください");

          const currentYm = `${yyyy}-${mm}`;
          const nextYm = getNextMonthStr(currentYm);

          if (isNew) {
            meta.fixedCosts.push({
              id: "fix_" + Date.now(),
              name,
              color: getColor(),
              amount,
              payment,
              history: [{ effectiveMonth: currentYm, amount }]
            });
          } else {
            const oldAmount = Number(item.amount || 0);
            item.name = name;
            item.payment = payment;
            item.color = getColor();
            if (!Array.isArray(item.history) || item.history.length === 0) {
              item.history = [{ effectiveMonth: "2000-01", amount: oldAmount }];
            }
            if (oldAmount !== amount) {
              const existingNext = item.history.find(h => h.effectiveMonth === nextYm);
              if (existingNext) existingNext.amount = amount;
              else item.history.push({ effectiveMonth: nextYm, amount });
              item.amount = amount;
              showToast(`変更後の金額は翌月（${nextYm}）から計算に反映されます`);
            }
          }
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
        };
      });
    }

    document.getElementById("addCreditCardBtn").addEventListener("click", () => {
      openCreditCardModal(null);
    });

    function buildDayOptionsHtml(selectedVal, zeroLabel) {
      let opts = `<option value="0" ${Number(selectedVal) === 0 ? 'selected' : ''}>${zeroLabel}</option>`;
      for (let d = 1; d <= 28; d++) {
        opts += `<option value="${d}" ${Number(selectedVal) === d ? 'selected' : ''}>${d}日</option>`;
      }
      return opts;
    }

     function openCreditCardModal(card) {
      const isNew = !card;
      const defColor = card?.color || "#3b82f6";
      const curClosing = card?.closingDay !== undefined ? Number(card.closingDay) : 0;
      const curOffset = card?.paymentMonthOffset !== undefined ? Number(card.paymentMonthOffset) : 1;
      const curPayDay = card?.paymentDay !== undefined ? Number(card.paymentDay) : 27;

      openModal(isNew ? "クレジットカードを追加" : "クレジットカードを編集", `
        <div class="field-group">
          <label>クレジットカード名</label>
          <input type="text" id="mCardName" class="std-input" value="${escapeHtml(card?.name || "")}" placeholder="例: 楽天カード、三井住友カード" />
        </div>
        <div class="field-group">
          <label>締め日</label>
          <select id="mCardClosing" class="std-input">
            ${buildDayOptionsHtml(curClosing, "末日締め")}
          </select>
        </div>
        <div class="field-group">
          <label>引き落とし日</label>

          <div class="grid-2col">
            <select id="mCardPayOffset" class="std-input">
              <option value="1" ${curOffset === 1 ? 'selected' : ''}>翌月</option>
              <option value="2" ${curOffset === 2 ? 'selected' : ''}>翌々月</option>
            </select>
            <select id="mCardPayDay" class="std-input">
              ${buildDayOptionsHtml(curPayDay, "末日")}
            </select>
                   </div>
        </div>
        <div class="field-group">
          <label>引き落とし口座（支払日に自動減算）</label>
          <select id="mCardBank" class="std-input">
            <option value="">（口座と連動しない）</option>
            ${(meta.bankBalances || []).map(b => `
              <option value="${b.id}" ${b.id === (card?.paymentBankId || "") ? "selected" : ""}>
                ${escapeHtml(b.name)} (${formatYen(b.amount)})
              </option>
            `).join("")}
          </select>
        </div>
        <div class="field-group" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <label style="margin:0;">分割払い設定を有効にする</label>

            <div style="font-size:0.72rem; color:var(--muted);">オンにすると入力時に支払い回数を選べます</div>
          </div>
          <label class="ios-switch">
            <input type="checkbox" id="mCardInstallments" ${card?.allowInstallments ? "checked" : ""} />
            <span class="ios-slider"></span>
          </label>
        </div>
        <div class="field-group">
          <label>カードの色</label>
          ${buildColorPickerHtml(defColor)}
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        const getColor = bindColorPicker(defColor);
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mCardName").value.trim();
          const closingDay = Number(document.getElementById("mCardClosing").value);
          const paymentMonthOffset = Number(document.getElementById("mCardPayOffset").value);
          const paymentDay = Number(document.getElementById("mCardPayDay").value);
          const paymentBankId = document.getElementById("mCardBank").value || "";
          const allowInstallments = document.getElementById("mCardInstallments").checked;
          if (!name) return alert("クレジットカード名を入力してください");

          if (isNew) {
            meta.creditCards.push({
              id: "card_" + Date.now(),
              name,
              color: getColor(),
              closingDay,
              paymentMonthOffset,
              paymentDay,
              paymentBankId,
              lastDeductedMonth: "",
              allowInstallments
            });
          } else {
            const oldName = card.name;
            card.name = name;
            card.color = getColor();
            card.closingDay = closingDay;
            card.paymentMonthOffset = paymentMonthOffset;
            card.paymentDay = paymentDay;
            card.paymentBankId = paymentBankId;
            card.allowInstallments = allowInstallments;
            if (selectedPaymentName === oldName) selectedPaymentName = name;
            meta.fixedCosts.forEach(fc => {
              if (fc.payment === oldName) fc.payment = name;
            });
          }
                  processScheduledUpdates();
          saveMetaLocalAndCloud();
          closeModal();
          renderAll();
        };
      });
    }

    function openAccountFormModal(accObj) {

      const isNew = !accObj;
      if (isNew && accounts.length >= 3) {
        return showToast("最大3つまで登録できます");
      }

      openModal(isNew ? "アカウントを追加" : "アカウントを編集", `
        <div class="field-group">
          <label>アカウント名（例：個人用、サークル用、サブ）</label>
          <input type="text" id="mAccName" class="std-input" value="${escapeHtml(accObj?.name || "")}" placeholder="例: 個人用" />
        </div>
        <div class="field-group">
          <label>GAS ウェブアプリ URL</label>
          <input type="url" id="mAccUrl" class="std-input" value="${escapeHtml(accObj?.url || "")}" placeholder="https://script.google.com/macros/s/..." />
        </div>
        <div class="field-group">
          <label>合言葉（SECRET_TOKEN）</label>
          <input type="password" id="mAccToken" class="std-input" value="${escapeHtml(accObj?.token || "")}" placeholder="例: bocchi-kakeibo-made it" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
          <button type="button" class="btn-save" id="mSave">保存</button>
        </div>
      `, () => {
        document.getElementById("mCancel").onclick = closeModal;
        document.getElementById("mSave").onclick = () => {
          const name = document.getElementById("mAccName").value.trim();
          const url = document.getElementById("mAccUrl").value.trim();
          const token = document.getElementById("mAccToken").value.trim();
          if (!name) return alert("アカウント名を入力してください");

          if (isNew) {
            const newAcc = {
              id: "acc_" + Date.now(),
              name,
              url,
              token
            };
            accounts.push(newAcc);
            saveAccountsStorage();
            closeModal();
            switchAccount(newAcc.id);
          } else {
            accObj.name = name;
            accObj.url = url;
            accObj.token = token;
            saveAccountsStorage();
            closeModal();
            renderAll();
            if (accObj.id === activeAccountId) {
              fetchFromGas(false);
            }
          }
        };
      });
    }

    function deleteAccount(accId) {
      if (accounts.length <= 1) {
        return showToast("最低1つのアカウントが必要です");
      }
      const target = accounts.find(a => a.id === accId);
      if (!confirm(`アカウント「${target?.name || ""}」を削除しますか？`)) return;

      localStorage.removeItem(getCacheKey(accId));
      localStorage.removeItem(getMetaKey(accId));
      localStorage.removeItem(getChatKey(accId));

      accounts = accounts.filter(a => a.id !== accId);
      if (activeAccountId === accId) {
        activeAccountId = accounts[0].id;
        saveAccountsStorage();
        switchAccount(activeAccountId);
      } else {
        saveAccountsStorage();
        renderAll();
      }
      showToast("アカウントを削除しました");
    }

          function openChangelogModal() {
      const listHtml = APP_CHANGELOG.map((entry, idx) => {
        const isLatest = idx === 0;
        const itemsHtml = (entry.changes || [])
          .map(c => `<div style="font-size: 0.78rem; color: var(--text); line-height: 1.5;">・${escapeHtml(c)}</div>`)
          .join("");
        return `
          <div style="padding: 12px; border-radius: 12px; border: 1px solid ${isLatest ? '#bfdbfe' : 'var(--border)'}; background: ${isLatest ? '#f8fafc' : '#ffffff'};">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-weight: 800; font-size: 0.92rem; color: var(--primary); font-variant-numeric: tabular-nums;">${escapeHtml(entry.version)}</span>
                ${isLatest ? '<span class="active-badge">最新</span>' : ''}
              </div>
              <span style="font-size: 0.74rem; color: var(--muted); font-variant-numeric: tabular-nums;">${escapeHtml(entry.date)}</span>
            </div>
            <div style="display: grid; gap: 3px;">${itemsHtml}</div>
          </div>
        `;
      }).join("");

      openModal("更新履歴（リリースノート）", `
        <div style="display: grid; gap: 10px; max-height: 60vh; overflow-y: auto;">
          ${listHtml}
        </div>
      `);
    }

    function renderSettings() {
      const latestVer = APP_CHANGELOG[0];
      const verTextEl = document.getElementById("appVersionText");
      if (verTextEl && latestVer) {
        verTextEl.textContent = `${latestVer.version} (${latestVer.date})`;
      }
      const verFooterEl = document.getElementById("appVersionFooter");
      if (verFooterEl) {
        verFooterEl.onclick = openChangelogModal;
      }

      const assetCfg = getAssetSettings();

      const deductDebtEl = document.getElementById("toggleDeductDebt");
      if (deductDebtEl) {
        deductDebtEl.checked = Boolean(assetCfg.deductDebtFromTotal);
        deductDebtEl.onchange = e => {
          getAssetSettings().deductDebtFromTotal = e.target.checked;
          saveMetaLocalAndCloud();
          renderHome();
        };
      }
             const includeDebtAnnualEl = document.getElementById("toggleIncludeDebtAnnual");
      if (includeDebtAnnualEl) {
        includeDebtAnnualEl.checked = Boolean(assetCfg.includeDebtInAnnualPlan);
        includeDebtAnnualEl.onchange = e => {
          getAssetSettings().includeDebtInAnnualPlan = e.target.checked;
          saveMetaLocalAndCloud();
          renderHome();
        };
      }

      const npCfg = getNotifyPredictSettings();
      const lineBadge = document.getElementById("lineStatusBadge");
      if (lineBadge) {
        lineBadge.textContent = (npCfg.lineEnabled && npCfg.lineChannelToken && npCfg.lineUserId) ? "LINE連携中" : "LINE未連携";
        lineBadge.style.color = (npCfg.lineEnabled && npCfg.lineChannelToken && npCfg.lineUserId) ? "var(--income)" : "var(--muted)";
      }
      const lineToggleEl = document.getElementById("toggleLineNotify");
      const lineFieldsEl = document.getElementById("lineConfigFields");
      if (lineToggleEl && lineFieldsEl) {
        lineToggleEl.checked = Boolean(npCfg.lineEnabled);
        lineFieldsEl.style.display = npCfg.lineEnabled ? "block" : "none";
        lineToggleEl.onchange = e => {
          getNotifyPredictSettings().lineEnabled = e.target.checked;
          lineFieldsEl.style.display = e.target.checked ? "block" : "none";
          saveMetaLocalAndCloud();
          renderSettings();
        };
      }
      const lineTokenInput = document.getElementById("lineChannelTokenInput");
      if (lineTokenInput && document.activeElement !== lineTokenInput) {
        lineTokenInput.value = npCfg.lineChannelToken || "";
      }
      const lineUserInput = document.getElementById("lineUserIdInput");
      if (lineUserInput && document.activeElement !== lineUserInput) {
        lineUserInput.value = npCfg.lineUserId || "";
      }
      const saveLineBtn = document.getElementById("saveLineConfigBtn");
      if (saveLineBtn) {
        saveLineBtn.onclick = () => {
          const cfg = getNotifyPredictSettings();
          cfg.lineChannelToken = (document.getElementById("lineChannelTokenInput")?.value || "").trim();
          cfg.lineUserId = (document.getElementById("lineUserIdInput")?.value || "").trim();
          saveMetaLocalAndCloud();
          renderSettings();
          showToast("LINE設定を保存しました");
        };
      }
      const testLineBtn = document.getElementById("testLineNotifyBtn");
      if (testLineBtn) {
        testLineBtn.onclick = async () => {
          const token = (document.getElementById("lineChannelTokenInput")?.value || "").trim();
          const userId = (document.getElementById("lineUserIdInput")?.value || "").trim();
          if (!token || !userId) return showToast("トークンとユーザーIDを入力してください");
          try {
            await postToGas({
              action: "send_line_test",
              lineChannelToken: token,
              lineUserId: userId
            });
            showToast("LINEにテスト通知を送信しました");
          } catch (err) {
            showToast("送信失敗（ステップ2のGAS更新後に利用できます）");
          }
        };
      }
      const forecastSel = document.getElementById("forecastPeriodSelect");
      if (forecastSel) {
        forecastSel.value = npCfg.forecastMonths || "3";
        forecastSel.onchange = e => {
          getNotifyPredictSettings().forecastMonths = e.target.value;
          saveMetaLocalAndCloud();
          renderAnnualPlan();
          showToast("支出予測の集計期間を変更しました");
        };
      }
      const openReportsBtn = document.getElementById("openAiReportsBtn");
      if (openReportsBtn) {
        openReportsBtn.onclick = () => {
          if (typeof openMonthlyReportsModal === "function") openMonthlyReportsModal();
          else showToast("AI月次レポート機能はステップ4で有効になります");
        };
      }


      const fixedTotal = meta.fixedCosts.reduce((s, f) => s + Number(f.amount || 0), 0);

      document.getElementById("fixedCostHeaderTotal").textContent = formatYen(fixedTotal);
      renderDonutChart("fixedCostDonutContainer", meta.fixedCosts, "固定費合計");

      const listEl = document.getElementById("fixedCostList");
      listEl.innerHTML = "";
      meta.fixedCosts.forEach(item => {
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${item.color};"></span>
              <div style="min-width:0;">
                <div class="item-name">${escapeHtml(item.name)}</div>
                ${item.payment ? `<div class="item-sub">${escapeHtml(item.payment)}</div>` : ""}
              </div>
            </div>
            <div class="item-right">${formatYen(item.amount)}</div>
          `,
          onTap: () => openFixedCostModal(item),
          onDelete: () => {
            meta.fixedCosts = meta.fixedCosts.filter(x => x.id !== item.id);
            saveMetaLocalAndCloud();
            renderAll();
          }
        });
        listEl.appendChild(row);
      });

      const banks = meta.bankBalances || [];
      const bankTotal = banks.reduce((s, b) => s + Number(b.amount || 0), 0);
      document.getElementById("bankHeaderTotal").textContent = formatYen(bankTotal);
      const bankCatListEl = document.getElementById("bankCategoryList");
      bankCatListEl.innerHTML = "";
      banks.forEach(bank => {
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${bank.color || '#3b82f6'};"></span>
              <span class="item-name">${escapeHtml(bank.name)}</span>
            </div>
            <div class="item-right">${formatYen(bank.amount)}</div>
          `,
          onTap: () => openBankCategoryModal(bank, false),
          onDelete: () => {
            meta.bankBalances = meta.bankBalances.filter(x => x.id !== bank.id);
            saveMetaLocalAndCloud();
            renderAll();
          }
        });
        bankCatListEl.appendChild(row);
      });

      const cards = meta.creditCards || [];
      document.getElementById("creditCardCountText").textContent = `${cards.length}枚`;
      const cardListEl = document.getElementById("creditCardList");
      cardListEl.innerHTML = "";
      cards.forEach(card => {
        const row = createSwipeItem({
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${card.color || '#3b82f6'};"></span>
              <div style="min-width:0;">
                <div class="item-name">${escapeHtml(card.name)}</div>
                <div class="item-sub">${formatCardRuleLabel(card)}</div>
              </div>
            </div>
            <div class="item-right" style="color: var(--muted); font-size: 0.78rem;">編集</div>
          `,
          onTap: () => openCreditCardModal(card),
          onDelete: () => {
            meta.creditCards = meta.creditCards.filter(x => x.id !== card.id);
            saveMetaLocalAndCloud();
            renderAll();
          }
        });
        cardListEl.appendChild(row);
      });

      document.getElementById("accountCountText").textContent = `${accounts.length} / 3`;
      const accListEl = document.getElementById("accountManageList");
      accListEl.innerHTML = "";

      accounts.forEach(acc => {
        const isCurrent = acc.id === activeAccountId;
        const row = createSwipeItem({
          extraClass: isCurrent ? "active-account-card" : "",
          innerHtml: `
            <div class="item-left">
              <span class="color-dot" style="background: ${isCurrent ? 'var(--primary)' : '#9ca3af'};"></span>
              <div style="min-width:0;">
                <div class="item-name">${escapeHtml(acc.name)}</div>
                <div class="item-sub">${acc.url ? 'GAS連携済み' : 'GAS未設定'}</div>
              </div>
            </div>
            <div class="item-right">
              ${isCurrent ? '<span class="active-badge">使用中</span>' : ''}
              <button type="button" class="mini-edit-btn acc-edit-btn">編集</button>
            </div>
          `,
          onTap: () => {
            if (!isCurrent) {
              switchAccount(acc.id);
            } else {
              openAccountFormModal(acc);
            }
          },
          onDelete: () => deleteAccount(acc.id)
        });

        row.querySelector(".acc-edit-btn").addEventListener("click", e => {
          e.stopPropagation();
          openAccountFormModal(acc);
        });

        accListEl.appendChild(row);
      });

           const addArea = document.getElementById("accountAddArea");
      if (accounts.length >= 3) {
        addArea.innerHTML = `<div style="margin-top: 10px; text-align: center; font-size: 0.8rem; color: var(--muted); font-weight: 600;">最大3つまで登録できます</div>`;
      } else {
        addArea.innerHTML = `<button type="button" class="add-row-btn" id="addAccountBtn">＋ アカウントを追加</button>`;
        document.getElementById("addAccountBtn").addEventListener("click", () => openAccountFormModal(null));
      }

      if (typeof injectSecuritySettingsCard === "function") {
        injectSecuritySettingsCard();
      }
    }

       function updateNotifyBadgeUI() {
      const btn = document.getElementById("notifyBtn");
      if (!btn) return;
      btn.style.position = "relative";
      let badge = document.getElementById("notifyUnreadBadge");
      if (!badge) {
        badge = document.createElement("span");
        badge.id = "notifyUnreadBadge";
        badge.style.cssText = "position:absolute; top:2px; right:2px; min-width:16px; height:16px; padding:0 4px; border-radius:999px; background:#ef4444; color:#fff; font-size:0.65rem; font-weight:800; display:none; align-items:center; justify-content:center; line-height:1; pointer-events:none;";
        btn.appendChild(badge);
      }
      const unreadCount = (meta.notifications || []).filter(n => !n.read).length;
      if (unreadCount > 0) {
        badge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
        badge.style.display = "flex";
      } else {
        badge.style.display = "none";
      }
    }

    function pushAppNotification({ title, body, level = "info", sendLine = true }) {
      if (!Array.isArray(meta.notifications)) meta.notifications = [];
      const item = {
        id: "ntf_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        date: todayStr,
        time: new Date().toTimeString().slice(0, 5),
        title,
        body,
        level,
        read: false
      };
      meta.notifications.unshift(item);
      if (meta.notifications.length > 50) {
        meta.notifications = meta.notifications.slice(0, 50);
      }
      updateNotifyBadgeUI();
      showToast(title);

      if (sendLine) {
        const npCfg = getNotifyPredictSettings();
        if (npCfg.lineEnabled && npCfg.lineChannelToken && npCfg.lineUserId) {
          postToGas({
            action: "send_line_alert",
            lineChannelToken: npCfg.lineChannelToken,
            lineUserId: npCfg.lineUserId,
            message: `【家計簿アラート】\n${title}\n${body}`
          }).catch(() => {});
        }
      }
    }

    function evaluateBudgetNotifications() {
      const currentYm = `${yyyy}-${mm}`;
      if (!meta.notifiedBudgetFlags || typeof meta.notifiedBudgetFlags !== "object") {
        meta.notifiedBudgetFlags = {};
      }

      // 今月（現在の年月）の支出のみ判定対象にする
      const monthTxs = transactions.filter(
        t => t.date.startsWith(currentYm) && t.type === "expense" && t.includeInCalc !== false
      );
      const catSpentMap = {};
      monthTxs.forEach(t => {
        catSpentMap[t.category] = (catSpentMap[t.category] || 0) + Number(t.amount || 0);
      });
      const fixedTotal = getFixedCostTotalForMonth(currentYm);
      const debtMonthlyTotal = getAssetSettings().includeDebtInBudgetChart ? getMonthlyDebtTotal() : 0;
      const totalMonthExpense = Object.values(catSpentMap).reduce((s, v) => s + v, 0) + fixedTotal + debtMonthlyTotal;

      let flagUpdated = false;
      const budgetedSet = new Set();
      let autoBudgetSum = 0;

      // 1. カテゴリー別予算の80% / 100%判定
      (meta.budgets || []).forEach(b => {
        budgetedSet.add(b.categoryName);
        const limit = Number(b.amount || 0);
        autoBudgetSum += limit;
        if (limit <= 0) return;

        const spent = catSpentMap[b.categoryName] || 0;
        const rate = spent / limit;
        const pct = Math.round(rate * 100);
        const key80 = `${currentYm}_cat_${b.categoryName}_80`;
        const key100 = `${currentYm}_cat_${b.categoryName}_100`;

        if (rate > 1 && !meta.notifiedBudgetFlags[key100]) {
          meta.notifiedBudgetFlags[key100] = true;
          meta.notifiedBudgetFlags[key80] = true;
          flagUpdated = true;
          pushAppNotification({
            title: `⚠️「${b.categoryName}」が予算オーバーしました（${pct}%）`,
            body: `現在の支出 ${formatYen(spent)} / 予算 ${formatYen(limit)}（${formatYen(spent - limit)} 超過）`,
            level: "danger"
          });
        } else if (rate >= 0.8 && rate <= 1 && !meta.notifiedBudgetFlags[key80]) {
          meta.notifiedBudgetFlags[key80] = true;
          flagUpdated = true;
          pushAppNotification({
            title: `🔔「${b.categoryName}」が予算の8割に達しました（${pct}%）`,
            body: `現在の支出 ${formatYen(spent)} / 予算 ${formatYen(limit)}（残り ${formatYen(limit - spent)}）`,
            level: "warn"
          });
        }
      });

      // 「その他（未設定カテゴリー）」の合算も全体予算計算用に集計
      autoBudgetSum += Number(meta.otherBudget || 0);

      // 2. 全体予算上限の80% / 100%判定
      const manualLimit = Number(meta.totalBudgetLimit || 0);
      const effectiveTotalLimit = manualLimit > 0 ? manualLimit : autoBudgetSum;
      if (effectiveTotalLimit > 0) {
        const totalRate = totalMonthExpense / effectiveTotalLimit;
        const totalPct = Math.round(totalRate * 100);
        const keyTot80 = `${currentYm}_total_80`;
        const keyTot100 = `${currentYm}_total_100`;

        if (totalRate > 1 && !meta.notifiedBudgetFlags[keyTot100]) {
          meta.notifiedBudgetFlags[keyTot100] = true;
          meta.notifiedBudgetFlags[keyTot80] = true;
          flagUpdated = true;
          pushAppNotification({
            title: `🚨 全体の月間予算をオーバーしました（${totalPct}%）`,
            body: `今月の総支出 ${formatYen(totalMonthExpense)} / 全体上限 ${formatYen(effectiveTotalLimit)}（${formatYen(totalMonthExpense - effectiveTotalLimit)} 超過）`,
            level: "danger"
          });
        } else if (totalRate >= 0.8 && totalRate <= 1 && !meta.notifiedBudgetFlags[keyTot80]) {
          meta.notifiedBudgetFlags[keyTot80] = true;
          flagUpdated = true;
          pushAppNotification({
            title: `📢 全体の月間予算が8割に達しました（${totalPct}%）`,
            body: `今月の総支出 ${formatYen(totalMonthExpense)} / 全体上限 ${formatYen(effectiveTotalLimit)}（残り ${formatYen(effectiveTotalLimit - totalMonthExpense)}）`,
            level: "warn"
          });
        }
      }

      if (flagUpdated) {
        saveMetaLocalAndCloud();
      }
    }

    function openNotificationCenterModal() {
      const list = meta.notifications || [];
      let changed = false;
      list.forEach(n => {
        if (!n.read) {
          n.read = true;
          changed = true;
        }
      });
      if (changed) {
        updateNotifyBadgeUI();
        saveMetaLocalAndCloud();
      }

      let bodyHtml = "";
      if (list.length === 0) {
        bodyHtml = `<div class="empty-box">通知履歴はまだありません<br><span style="font-size:0.75rem;">予算の8割到達・超過や月末AIレポートがここに届きます</span></div>`;
      } else {
        bodyHtml = `<div style="display:grid; gap:8px; max-height:55vh; overflow-y:auto;">` +
          list.map(n => {
            const borderCol = n.level === "danger" ? "#fecaca" : (n.level === "warn" ? "#fde68a" : "var(--border)");
            const bgCol = n.level === "danger" ? "#fef2f2" : (n.level === "warn" ? "#fffbeb" : "#f8fafc");
            return `
              <div style="padding:10px 12px; border-radius:12px; border:1px solid ${borderCol}; background:${bgCol};">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <span style="font-size:0.72rem; color:var(--muted);">${escapeHtml(n.date || "")} ${escapeHtml(n.time || "")}</span>
                </div>
                <div style="font-size:0.86rem; font-weight:800; color:var(--text); margin-bottom:3px;">${escapeHtml(n.title || "")}</div>
                <div style="font-size:0.78rem; color:var(--muted); line-height:1.45; white-space:pre-wrap;">${escapeHtml(n.body || "")}</div>
              </div>
            `;
          }).join("") +
          `</div>
          <button type="button" class="btn-secondary" id="clearAllNotifyBtn" style="width:100%; margin-top:10px; font-size:0.8rem;">通知履歴をすべて削除</button>`;
      }

      openModal("通知センター", bodyHtml, () => {
        const clearBtn = document.getElementById("clearAllNotifyBtn");
        if (clearBtn) {
          clearBtn.onclick = () => {
            meta.notifications = [];
            saveMetaLocalAndCloud();
            updateNotifyBadgeUI();
            closeModal();
            showToast("通知履歴を削除しました");
          };
        }
      });
    }

    document.getElementById("notifyBtn").addEventListener("click", openNotificationCenterModal);

    // ========== AI月次まとめレポート（履歴閲覧＆手動生成モーダル） ==========
    function buildMonthContextForAiReport(targetYm) {
      const monthTxs = transactions.filter(t => t.date.startsWith(targetYm));
      const validExpTxs = monthTxs.filter(t => t.type === "expense" && t.includeInCalc !== false);
      const validIncTxs = monthTxs.filter(t => t.type === "income" && t.includeInCalc !== false);

      const catMap = {};
      validExpTxs.forEach(t => {
        catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount || 0);
      });
      const fixedTotal = getFixedCostTotalForMonth(targetYm);
      if (fixedTotal > 0) catMap["固定費"] = fixedTotal;

      const debtMonthly = getAssetSettings().includeDebtInBudgetChart ? getMonthlyDebtTotal() : 0;
      if (debtMonthly > 0) catMap["負債"] = debtMonthly;

      const totalExpense = Object.values(catMap).reduce((s, v) => s + v, 0);
      const totalIncome = validIncTxs.reduce((s, t) => s + Number(t.amount || 0), 0);

      return {
        targetMonth: targetYm,
        monthlyIncomeTotal: totalIncome,
        monthlyExpenseTotal: totalExpense,
        monthlyFixedCostTotal: fixedTotal,
        monthlyBalance: totalIncome - totalExpense,
        categorySpending: catMap,
        budgets: meta.budgets || [],
        otherBudget: Number(meta.otherBudget || 0),
        totalBudgetLimit: Number(meta.totalBudgetLimit || 0),
        grossAssetsTotal: getGrossAssetsTotal(),
        debts: (meta.debts || []).map(d => ({
          name: d.name,
          remainingTotal: d.totalAmount,
          monthlyPayment: d.monthlyAmount
        })),
        recentTransactions: monthTxs.slice(0, 120).map(t => ({
          date: t.date,
          type: t.type === "income" ? "収入" : "支出",
          category: t.category,
          payment: t.payment || "",
          amount: Number(t.amount || 0),
          memo: t.memo || "",
          includeInCalc: t.includeInCalc !== false
        }))
      };
    }

    function openMonthlyReportsModal() {
      const reports = Array.isArray(meta.monthlyReports) ? meta.monthlyReports : [];
      const defaultYm = selectedMonth || `${yyyy}-${mm}`;

      const listHtml = reports.length === 0
        ? `<div class="empty-box">まだ月次レポートはありません<br><span style="font-size:0.75rem;">毎月末日に自動作成されるほか、上のボタンからいつでも作成できます</span></div>`
        : `<div style="display:grid; gap:10px; max-height:52vh; overflow-y:auto;">` +
          reports.map(r => {
            const scoreColor = r.score >= 80 ? "var(--income)" : (r.score >= 60 ? "var(--primary)" : "var(--expense)");
            const goodHtml = Array.isArray(r.goodPoints) && r.goodPoints.length > 0
              ? `<div style="margin-top:6px; font-size:0.77rem;"><strong style="color:var(--income);">✓ 良かった点</strong><br>${r.goodPoints.map(g => `・${escapeHtml(g)}`).join("<br>")}</div>`
              : "";
            const advHtml = Array.isArray(r.advice) && r.advice.length > 0
              ? `<div style="margin-top:6px; font-size:0.77rem;"><strong style="color:var(--primary);">💡 改善アドバイス</strong><br>${r.advice.map(a => `・${escapeHtml(a)}`).join("<br>")}</div>`
              : "";
            return `
              <div style="padding:12px; border-radius:12px; border:1px solid var(--border); background:#f8fafc;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <div>
                    <span style="font-weight:800; font-size:0.92rem;">${escapeHtml(r.month)} のまとめ</span>
                    <div style="font-size:0.7rem; color:var(--muted);">作成: ${escapeHtml(r.createdAt || "")}</div>
                  </div>
                  <div style="text-align:right;">
                    <span style="font-size:1.25rem; font-weight:900; color:${scoreColor};">${Number(r.score || 0)}</span>
                    <span style="font-size:0.75rem; color:var(--muted); font-weight:700;"> / 100点</span>
                  </div>
                </div>
                <div style="font-size:0.84rem; font-weight:800; color:var(--text); margin-bottom:4px;">「${escapeHtml(r.headline || "")}」</div>
                <div style="font-size:0.78rem; color:var(--muted); line-height:1.45;">${escapeHtml(r.summary || "")}</div>
                ${goodHtml}
                ${advHtml}
              </div>
            `;
          }).join("") + `</div>`;

      openModal("AI月次まとめレポート", `
        <div class="summary-box" style="margin-bottom:12px;">
          <div style="font-size:0.78rem; font-weight:700; margin-bottom:6px;">対象月を選んで今すぐAIまとめを作成</div>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="month" id="mReportTargetMonth" class="std-input" value="${defaultYm}" style="flex:1;" />
            <button type="button" class="btn-save" id="mRunAiReportBtn" style="white-space:nowrap; padding:10px 14px;">✨ 作成する</button>
          </div>
        </div>
        ${listHtml}
      `, () => {
        const runBtn = document.getElementById("mRunAiReportBtn");
        if (runBtn) {
          runBtn.onclick = async () => {
            const targetYm = document.getElementById("mReportTargetMonth").value;
            if (!targetYm) return showToast("対象月を選択してください");
            const acc = getActiveAccount();
            if (!acc || !acc.url || !acc.token) {
              return showToast("先にGAS連携を設定してください");
            }

            runBtn.disabled = true;
            runBtn.textContent = "分析中...";
            try {
              const res = await postToGas({
                action: "generate_monthly_report",
                targetYm,
                context: buildMonthContextForAiReport(targetYm)
              });
              const rep = res.report;
              if (!rep) throw new Error("レポート生成に失敗しました");

              if (!Array.isArray(meta.monthlyReports)) meta.monthlyReports = [];
              meta.monthlyReports = meta.monthlyReports.filter(r => r.month !== targetYm);
              meta.monthlyReports.unshift(rep);
              if (meta.monthlyReports.length > 24) {
                meta.monthlyReports = meta.monthlyReports.slice(0, 24);
              }

              pushAppNotification({
                title: `📊 ${targetYm} のAI月次レポート（${rep.score}点）`,
                body: `${rep.headline}\n${rep.summary}`,
                level: "info",
                sendLine: true
              });

              saveMetaLocalAndCloud();
              openMonthlyReportsModal();
            } catch (err) {
              runBtn.disabled = false;
              runBtn.textContent = "✨ 作成する";
              showToast("作成エラー: " + err.message);
            }
          };
        }
      });
    }



    async function fetchFromGas(silent = false) {
      const acc = getActiveAccount();
      if (!acc || !acc.url || !acc.token) {
        setSyncState("error");
        if (!silent) showToast("設定タブからGAS連携を設定してください");
        return;
      }
      const targetAccId = acc.id;
      setSyncState("loading");
      try {
        const sep = acc.url.includes("?") ? "&" : "?";
        const res = await fetch(`${acc.url}${sep}token=${encodeURIComponent(acc.token)}`);
        const json = await res.json();
        if (json.status !== "ok") throw new Error(json.message || "取得エラー");

        if (activeAccountId !== targetAccId) return;

        transactions = json.data || [];
        saveTransactionsLocal();
               if (json.meta && typeof json.meta === "object") {
          meta = normalizeMeta(json.meta);
          localStorage.setItem(getMetaKey(activeAccountId), JSON.stringify(meta));
        }
        if (Array.isArray(json.chats)) {
          chatSessions = json.chats;
          if (!chatSessions.some(s => s.id === currentChatSessionId)) {
            currentChatSessionId = chatSessions[0]?.id || null;
          }
          localStorage.setItem(getChatKey(activeAccountId), JSON.stringify(chatSessions));
        }

        processScheduledUpdates();
        setSyncState("");
        renderAll();
        if (!silent) showToast(`「${acc.name}」を同期しました`);
      } catch (err) {
        if (activeAccountId === targetAccId) {
          setSyncState("error");
          if (!silent) showToast("同期失敗: " + err.message);
        }
      }
    }

    async function postToGas(payload) {
      const acc = getActiveAccount();
      if (!acc || !acc.url || !acc.token) throw new Error("連携未設定");
      setSyncState("loading");
      const res = await fetch(acc.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, token: acc.token })
      });
      const json = await res.json();
      if (json.status !== "ok") {
        setSyncState("error");
        throw new Error(json.message || "通信エラー");
      }
      setSyncState("");
      return json;
    }

    document.getElementById("syncBtn").addEventListener("click", () => fetchFromGas(false));

    function downloadBlob(content, filename, type) {
      const blob = new Blob([content], { type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById("exportCsvBtn").addEventListener("click", () => {
      if (transactions.length === 0) return showToast("データがありません");
      const accName = getActiveAccount()?.name || "kakeibo";
      const header = ["日付", "区分", "カテゴリー", "決済方法", "金額", "計算対象", "メモ"];
      const rows = transactions
        .sort((a, b) => a.date.localeCompare(b.date))
        .map(t => [
          t.date,
          t.type === "expense" ? "支出" : "収入",
          t.category,
          t.payment,
          t.amount,
          t.includeInCalc !== false ? "ON" : "OFF",
          `"${(t.memo || "").replace(/"/g, '""')}"`
        ].join(","));
      downloadBlob("\uFEFF" + [header.join(","), ...rows].join("\n"), `${accName}_${selectedMonth}.csv`, "text/csv;charset=utf-8;");
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const accName = getActiveAccount()?.name || "kakeibo";
      downloadBlob(JSON.stringify(transactions, null, 2), `${accName}_backup_${selectedMonth}.json`, "application/json");
    });

    document.getElementById("importJsonInput").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          if (!Array.isArray(imported)) throw new Error("形式が不正です");
          if (confirm(`${imported.length}件のデータをスプレッドシートへ上書き復元しますか？`)) {
            await postToGas({ action: "import", transactions: imported });
            transactions = imported;
            saveTransactionsLocal();
            renderAll();
            showToast("復元が完了しました");
          }
        } catch (err) {
          showToast("復元失敗: " + err.message);
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

        function renderAll() {
      renderHome();
      renderInputSelectors();
      renderHistory();
      renderGeminiChat();
      renderAssets();
      renderSettings();
      updateNotifyBadgeUI();
      evaluateBudgetNotifications();
    }

        // 初期化（デフォルトは現在の年月）
       // ========== 7. アプリ起動時ロック（パスワード＆Face ID / WebAuthn） ==========
    const APP_LOCK_STORAGE_KEY = "kakeibo_security_lock_v1";
    let lockBackgroundTimestamp = 0;

    function getAppLockConfig() {
      try {
        const raw = JSON.parse(localStorage.getItem(APP_LOCK_STORAGE_KEY) || "null");
        if (raw && typeof raw === "object") {
          return {
            enabled: Boolean(raw.enabled),
            pinHash: String(raw.pinHash || ""),
            webauthnCredId: String(raw.webauthnCredId || ""),
            autoLockMinutes: raw.autoLockMinutes !== undefined ? Number(raw.autoLockMinutes) : 1
          };
        }
      } catch (e) {}
      return { enabled: false, pinHash: "", webauthnCredId: "", autoLockMinutes: 1 };
    }

    function saveAppLockConfig(cfg) {
      localStorage.setItem(APP_LOCK_STORAGE_KEY, JSON.stringify(cfg));
    }

    async function hashPinString(pin) {
      const data = new TextEncoder().encode("kakeibo_salt_" + String(pin));
      const hashBuf = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }

    function bufferToBase64Url(buf) {
      const bytes = new Uint8Array(buf);
      let str = "";
      bytes.forEach(b => { str += String.fromCharCode(b); });
      return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }

    function base64UrlToBuffer(b64url) {
      const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
      const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
      const bin = atob(b64 + pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes.buffer;
    }

    async function registerFaceIdPasskey() {
      if (!window.PublicKeyCredential || !navigator.credentials) {
        throw new Error("このブラウザはFace ID / Touch ID（パスキー）に対応していません");
      }
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);
      const userId = new Uint8Array(16);
      crypto.getRandomValues(userId);

      const cred = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: "家計簿アプリ" },
          user: {
            id: userId,
            name: "kakeibo_owner",
            displayName: "家計簿オーナー"
          },
          pubKeyCredParams: [
            { type: "public-key", alg: -7 },
            { type: "public-key", alg: -257 }
          ],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required"
          },
          timeout: 60000
        }
      });

      if (!cred || !cred.rawId) throw new Error("生体認証の登録がキャンセルされました");
      const cfg = getAppLockConfig();
      cfg.webauthnCredId = bufferToBase64Url(cred.rawId);
      saveAppLockConfig(cfg);
    }

    async function verifyFaceIdPasskey() {
      const cfg = getAppLockConfig();
      if (!cfg.webauthnCredId) throw new Error("Face IDが未登録です");
      const challenge = new Uint8Array(32);
      crypto.getRandomValues(challenge);

      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [{
            type: "public-key",
            id: base64UrlToBuffer(cfg.webauthnCredId)
          }],
          userVerification: "required",
          timeout: 60000
        }
      });
      return Boolean(assertion);
    }

    function showAppLockOverlay(autoTriggerFaceId = true) {
      const cfg = getAppLockConfig();
      if (!cfg.enabled || !cfg.pinHash) return;

      let overlay = document.getElementById("appLockScreen");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "appLockScreen";
        document.body.appendChild(overlay);
      }

      const hasFaceId = Boolean(cfg.webauthnCredId && window.PublicKeyCredential);
      overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 99999;
        background: rgba(248, 250, 252, 0.96);
        backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 24px;
      `;

      overlay.innerHTML = `
        <div style="width: 100%; max-width: 340px; background: #ffffff; border: 1px solid var(--border); border-radius: 22px; padding: 24px 20px; box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12); text-align: center;">
          <div style="width: 48px; height: 48px; margin: 0 auto 12px; border-radius: 14px; background: var(--primary-soft); color: var(--primary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 24px; height: 24px;">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <div style="font-size: 1.05rem; font-weight: 800; color: var(--text); margin-bottom: 4px;">家計簿はロックされています</div>
          <div style="font-size: 0.78rem; color: var(--muted); margin-bottom: 16px;">パスワードを入力してロックを解除</div>

          <input type="password" inputmode="numeric" id="lockPinInput" class="std-input" placeholder="パスワード（数字）" style="text-align: center; font-size: 1.2rem; letter-spacing: 0.25em; margin-bottom: 8px;" />
          <div id="lockErrorMsg" style="font-size: 0.76rem; color: var(--expense); font-weight: 700; min-height: 18px; margin-bottom: 8px;"></div>

          <button type="button" id="unlockByPinBtn" class="btn-save" style="width: 100%; padding: 12px; font-size: 0.92rem;">ロック解除</button>

          ${hasFaceId ? `
            <button type="button" id="unlockByFaceIdBtn" class="btn-secondary" style="width: 100%; margin-top: 10px; padding: 11px; font-size: 0.86rem; color: var(--primary); border-color: #bfdbfe; background: var(--primary-soft); display: flex; align-items: center; justify-content: center; gap: 6px; font-weight: 700;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                <circle cx="9" cy="10" r="1"></circle>
                <circle cx="15" cy="10" r="1"></circle>
                <path d="M9.5 15a3.5 3.5 0 0 0 5 0"></path>
              </svg>
              <span>Face ID / Touch ID で解除</span>
            </button>
          ` : ""}
        </div>
      `;

      const pinInput = document.getElementById("lockPinInput");
      const errEl = document.getElementById("lockErrorMsg");

      function unlockSuccess() {
        overlay.style.display = "none";
        overlay.innerHTML = "";
      }

      async function tryPinUnlock() {
        const val = pinInput.value.trim();
        if (!val) {
          errEl.textContent = "パスワードを入力してください";
          return;
        }
        const hashed = await hashPinString(val);
        if (hashed === cfg.pinHash) {
          unlockSuccess();
        } else {
          errEl.textContent = "パスワードが違います";
          pinInput.value = "";
          pinInput.focus();
        }
      }

      document.getElementById("unlockByPinBtn").onclick = tryPinUnlock;
      pinInput.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          tryPinUnlock();
        }
      });

      const faceBtn = document.getElementById("unlockByFaceIdBtn");
      if (faceBtn) {
        const triggerBio = async () => {
          errEl.textContent = "";
          try {
            const ok = await verifyFaceIdPasskey();
            if (ok) unlockSuccess();
          } catch (e) {
            errEl.textContent = "生体認証がキャンセルされました（パスワードで解除できます）";
          }
        };
        faceBtn.onclick = triggerBio;
        if (autoTriggerFaceId) {
          setTimeout(triggerBio, 250);
        }
      } else {
        setTimeout(() => pinInput.focus(), 150);
      }
    }

          let isNotifyAccordionOpen = false;
    let isPredictAccordionOpen = false;

    function splitNotifyAndPredictCards() {
      const settingsView = document.getElementById("view-settings");
      if (!settingsView) return;

      const lineToggleEl = document.getElementById("toggleLineNotify");
      const forecastSel = document.getElementById("forecastPeriodSelect");
      const openReportsBtn = document.getElementById("openAiReportsBtn");
      if (!lineToggleEl || !forecastSel) return;

      // すでに分割済みならステータス表示だけ最新化して終了
      if (document.getElementById("splitNotifyCard") && document.getElementById("splitPredictCard")) {
        const npCfg = getNotifyPredictSettings();
        const lineBadge = document.getElementById("lineStatusBadge");
        if (lineBadge) {
          const isConnected = Boolean(npCfg.lineEnabled && npCfg.lineChannelToken && npCfg.lineUserId);
          lineBadge.textContent = isConnected ? "LINE連携中" : "LINE未連携";
          lineBadge.style.color = isConnected ? "var(--income)" : "var(--muted)";
        }
        const periodBadge = document.getElementById("predictPeriodBadge");
        if (periodBadge) {
          periodBadge.textContent = npCfg.forecastMonths === "all" ? "全期間" : `直近${npCfg.forecastMonths || "3"}ヶ月`;
        }
        return;
      }

      const origCard = lineToggleEl.closest(".card");
      if (!origCard || !origCard.parentElement) return;
      const parentEl = origCard.parentElement;
      const cardClassName = origCard.className;

      // 元のカード内にあるLINE関連要素と予測・AIレポート関連要素を取得
      const lineToggleRow = lineToggleEl.closest("div[style*='justify-content']") || lineToggleEl.parentElement?.parentElement;
      const lineFieldsEl = document.getElementById("lineConfigFields");
      const forecastRow = forecastSel.closest("div[style*='justify-content']") || forecastSel.parentElement;
      const reportRow = openReportsBtn ? (openReportsBtn.closest(".summary-box") || openReportsBtn.parentElement) : null;

      // 1. 「通知」カードを作成
      const notifyCard = document.createElement("div");
      notifyCard.id = "splitNotifyCard";
      notifyCard.className = cardClassName;
      notifyCard.innerHTML = `
        <div class="card-header collapsible-header" id="splitNotifyHeader" style="cursor: pointer; margin-bottom: 0;">
          <div class="card-title">
            <span>通知</span>
            <span class="triangle-icon">▶</span>
          </div>
          <span id="lineStatusBadge" style="font-size: 0.8rem; font-weight: 700; color: var(--muted);">LINE未連携</span>
        </div>
        <div id="splitNotifyBody" style="display: none; margin-top: 12px;"></div>
      `;
      const notifyBody = notifyCard.querySelector("#splitNotifyBody");
      if (lineToggleRow) notifyBody.appendChild(lineToggleRow);
      if (lineFieldsEl) notifyBody.appendChild(lineFieldsEl);

      // 2. 「予測設定」カードを作成
      const predictCard = document.createElement("div");
      predictCard.id = "splitPredictCard";
      predictCard.className = cardClassName;
      predictCard.innerHTML = `
        <div class="card-header collapsible-header" id="splitPredictHeader" style="cursor: pointer; margin-bottom: 0;">
          <div class="card-title">
            <span>予測設定</span>
            <span class="triangle-icon">▶</span>
          </div>
          <span id="predictPeriodBadge" style="font-size: 0.8rem; font-weight: 700; color: var(--muted);">直近3ヶ月</span>
        </div>
        <div id="splitPredictBody" style="display: none; margin-top: 12px; display: none;"></div>
      `;
      const predictBody = predictCard.querySelector("#splitPredictBody");
      const predictInnerWrap = document.createElement("div");
      predictInnerWrap.style.cssText = "display: grid; gap: 10px;";
      if (forecastRow) predictInnerWrap.appendChild(forecastRow);
      if (reportRow) predictInnerWrap.appendChild(reportRow);
      predictBody.appendChild(predictInnerWrap);

      // 元の「通知・予測設定」カードの場所に2枚のカードを挿入し、元カードを削除
      parentEl.insertBefore(notifyCard, origCard);
      parentEl.insertBefore(predictCard, origCard);
      origCard.remove();

      // 開閉イベント設定
      const notifyHeader = notifyCard.querySelector("#splitNotifyHeader");
      const notifyTri = notifyHeader.querySelector(".triangle-icon");
      notifyHeader.addEventListener("click", () => {
        isNotifyAccordionOpen = !isNotifyAccordionOpen;
        notifyBody.style.display = isNotifyAccordionOpen ? "block" : "none";
        notifyHeader.style.marginBottom = isNotifyAccordionOpen ? "12px" : "0";
        notifyHeader.classList.toggle("open", isNotifyAccordionOpen);
        notifyTri.classList.toggle("open", isNotifyAccordionOpen);
      });

      const predictHeader = predictCard.querySelector("#splitPredictHeader");
      const predictTri = predictHeader.querySelector(".triangle-icon");
      predictHeader.addEventListener("click", () => {
        isPredictAccordionOpen = !isPredictAccordionOpen;
        predictBody.style.display = isPredictAccordionOpen ? "block" : "none";
        predictHeader.style.marginBottom = isPredictAccordionOpen ? "12px" : "0";
        predictHeader.classList.toggle("open", isPredictAccordionOpen);
        predictTri.classList.toggle("open", isPredictAccordionOpen);
      });
    }

    let isSecurityAccordionOpen = false;

    function injectSecuritySettingsCard() {

      const verFooter = document.getElementById("appVersionFooter");
      const exportBtn = document.getElementById("exportJsonBtn") || document.getElementById("exportCsvBtn");
      const settingsView =
        document.getElementById("view-settings") ||
        (verFooter ? verFooter.parentElement : null) ||
        (exportBtn ? exportBtn.closest("section, .tab-view, div[id]") : null);

      if (!settingsView) return;

      const dataManageCard = exportBtn ? exportBtn.closest(".card") : null;
      const sampleCard = dataManageCard || settingsView.querySelector(".card");
      const cardClassName = sampleCard ? sampleCard.className : "card";
      const targetParent = sampleCard ? sampleCard.parentElement : settingsView;

      let card = document.getElementById("securityLockSettingsCard");
      if (!card) {
        card = document.createElement("div");
        card.id = "securityLockSettingsCard";
        card.className = cardClassName;
      }

      if (dataManageCard && dataManageCard.parentElement === targetParent) {
        targetParent.insertBefore(card, dataManageCard);
      } else if (verFooter && verFooter.parentElement === targetParent) {
        targetParent.insertBefore(card, verFooter);
      } else if (!card.parentElement) {
        targetParent.appendChild(card);
      }

      const cfg = getAppLockConfig();
      const statusLabel = cfg.enabled ? (cfg.webauthnCredId ? "有効（Face ID連携）" : "有効") : "オフ";

      card.innerHTML = `
        <div class="card-header collapsible-header ${isSecurityAccordionOpen ? "open" : ""}" id="securityAccordionHeader" style="cursor: pointer; margin-bottom: ${isSecurityAccordionOpen ? "12px" : "0"};">
          <div class="card-title">
            <span>Face IDとパスコード</span>
            <span class="triangle-icon ${isSecurityAccordionOpen ? "open" : ""}">▶</span>
          </div>
          <span style="font-size: 0.8rem; font-weight: 700; color: ${cfg.enabled ? 'var(--income)' : 'var(--muted)'};">${statusLabel}</span>
        </div>

        <div id="securityAccordionBody" style="display: ${isSecurityAccordionOpen ? "block" : "none"};">
          <div style="display: grid; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-size: 0.84rem; font-weight: 700;">パスコードを要求</div>
                <div style="font-size: 0.72rem; color: var(--muted);">アプリ起動時に認証を求めます</div>
              </div>
              <label class="ios-switch">
                <input type="checkbox" id="toggleAppLockEnabled" ${cfg.enabled ? "checked" : ""} />
                <span class="ios-slider"></span>
              </label>
            </div>

            <div class="grid-2col">
              <button type="button" class="btn-secondary" id="setupLockPinBtn" style="font-size: 0.8rem;">
                ${cfg.pinHash ? "パスコードを変更" : "パスコードをオンにする"}
              </button>
              <button type="button" class="btn-secondary" id="setupFaceIdBtn" style="font-size: 0.8rem; color: var(--primary);">
                ${cfg.webauthnCredId ? "Face IDを再登録" : "Face IDを設定"}
              </button>
            </div>

            ${cfg.webauthnCredId ? `
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; color: var(--muted); padding: 6px 10px; border-radius: 8px; background: #f8fafc; border: 1px solid var(--border);">
                <span>この端末のFace ID / Touch IDと連携中</span>
                <button type="button" id="removeFaceIdBtn" style="border: none; background: none; color: var(--expense); font-size: 0.75rem; font-weight: 700; cursor: pointer;">解除</button>
              </div>
            ` : ""}

            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px dashed var(--border);">
              <span style="font-size: 0.8rem; font-weight: 700;">再ロックまでの時間</span>
              <select id="autoLockMinutesSelect" class="std-input" style="width: auto; padding: 6px 10px; font-size: 0.8rem;">
                <option value="0" ${cfg.autoLockMinutes === 0 ? "selected" : ""}>即時</option>
                <option value="1" ${cfg.autoLockMinutes === 1 ? "selected" : ""}>1分後</option>
                <option value="5" ${cfg.autoLockMinutes === 5 ? "selected" : ""}>5分後</option>
                <option value="-1" ${cfg.autoLockMinutes === -1 ? "selected" : ""}>しない</option>
              </select>
            </div>
          </div>
        </div>
      `;

      document.getElementById("securityAccordionHeader").onclick = () => {
        isSecurityAccordionOpen = !isSecurityAccordionOpen;
        injectSecuritySettingsCard();
      };

      document.getElementById("setupLockPinBtn").onclick = () => {
        openModal(cfg.pinHash ? "パスコードを変更" : "パスコードを設定", `
          <div class="field-group">
            <label>新しいパスコード（4桁以上の数字）</label>
            <input type="password" inputmode="numeric" id="mNewPin1" class="std-input" placeholder="例: 1234" />
          </div>
          <div class="field-group">
            <label>確認のためもう一度入力</label>
            <input type="password" inputmode="numeric" id="mNewPin2" class="std-input" placeholder="同じパスコードを入力" />
          </div>
          <div class="btn-row">
            <button type="button" class="btn-secondary" id="mCancel">キャンセル</button>
            <button type="button" class="btn-save" id="mSave">保存</button>
          </div>
        `, () => {
          document.getElementById("mCancel").onclick = closeModal;
          document.getElementById("mSave").onclick = async () => {
            const p1 = document.getElementById("mNewPin1").value.trim();
            const p2 = document.getElementById("mNewPin2").value.trim();
            if (p1.length < 4) return alert("4文字以上のパスコードを設定してください");
            if (p1 !== p2) return alert("確認用パスコードが一致しません");
            const latest = getAppLockConfig();
            latest.pinHash = await hashPinString(p1);
            latest.enabled = true;
            saveAppLockConfig(latest);
            closeModal();
            injectSecuritySettingsCard();
            showToast("パスコードを有効にしました");
          };
        });
      };

      document.getElementById("toggleAppLockEnabled").onchange = e => {
        const latest = getAppLockConfig();
        if (e.target.checked && !latest.pinHash) {
          e.target.checked = false;
          document.getElementById("setupLockPinBtn").click();
          return;
        }
        latest.enabled = e.target.checked;
        saveAppLockConfig(latest);
        injectSecuritySettingsCard();
        showToast(latest.enabled ? "パスコードをオンにしました" : "パスコードをオフにしました");
      };

      document.getElementById("setupFaceIdBtn").onclick = async () => {
        const latest = getAppLockConfig();
        if (!latest.pinHash) {
          showToast("先にパスコードを設定してください");
          document.getElementById("setupLockPinBtn").click();
          return;
        }
        try {
          await registerFaceIdPasskey();
          const updated = getAppLockConfig();
          updated.enabled = true;
          saveAppLockConfig(updated);
          injectSecuritySettingsCard();
          showToast("Face IDを登録しました");
        } catch (err) {
          showToast("登録失敗: " + err.message);
        }
      };

      const remFaceBtn = document.getElementById("removeFaceIdBtn");
      if (remFaceBtn) {
        remFaceBtn.onclick = () => {
          const latest = getAppLockConfig();
          latest.webauthnCredId = "";
          saveAppLockConfig(latest);
          injectSecuritySettingsCard();
          showToast("Face IDの登録を解除しました");
        };
      }

      document.getElementById("autoLockMinutesSelect").onchange = e => {
        const latest = getAppLockConfig();
        latest.autoLockMinutes = Number(e.target.value);
        saveAppLockConfig(latest);
        showToast("再ロック設定を保存しました");
      };
    }

     const _origRenderSettings = renderSettings;
    renderSettings = function() {
      splitNotifyAndPredictCards();
      _origRenderSettings();
      splitNotifyAndPredictCards();
      injectSecuritySettingsCard();
    };

    document.addEventListener("visibilitychange", () => {
      const cfg = getAppLockConfig();
      if (!cfg.enabled || !cfg.pinHash || cfg.autoLockMinutes < 0) return;
      if (document.hidden) {
        lockBackgroundTimestamp = Date.now();
      } else if (lockBackgroundTimestamp > 0) {
        const elapsedMin = (Date.now() - lockBackgroundTimestamp) / 60000;
        if (elapsedMin >= cfg.autoLockMinutes) {
          showAppLockOverlay(true);
        }
        lockBackgroundTimestamp = 0;
      }
    });

       selectedMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
    updateDateDisplay();
    syncInputModeUI();
     processScheduledUpdates();
    setMonth(selectedMonth);
    splitNotifyAndPredictCards();
    injectSecuritySettingsCard();
    showAppLockOverlay(true);
    fetchFromGas(true);

