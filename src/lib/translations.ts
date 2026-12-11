export type Lang = "en" | "ms" | "zh";
export const translations = {
  en: {
    dashboard: "Dashboard", sales: "Sales", inventory: "Inventory", expenses: "Expenses",
    reports: "Reports", customers: "Customers", settings: "Settings", overview: "Business overview",
    todaySales: "Today's sales", profit: "Estimated profit", expensesTotal: "Expenses", stockItems: "Items in stock",
    salesTrend: "Sales performance", quickActions: "Quick actions", addSale: "Add sale",
    addProduct: "Add product", addExpense: "Add expense", viewReports: "View reports",
    lowStock: "Low stock alert", recentSales: "Recent sales", seeAll: "See all",
    trial: "14-day free trial", trialNote: "Explore all features. No payment is taken during your trial.",
    search: "Search anything...", welcome: "Good morning", sample: "Sample workspace",
    allChannels: "All channels", thisMonth: "This month", signIn: "Sign in",
    createAccount: "Create your account", email: "Email address", password: "Password",
    continue: "Continue", noAccount: "New to NiagaKit?", startTrial: "Start 14-day free trial",
    menu: "Menu", language: "Language", notifications: "Notifications"
  },
  ms: {
    dashboard: "Papan Pemuka", sales: "Jualan", inventory: "Inventori", expenses: "Perbelanjaan",
    reports: "Laporan", customers: "Pelanggan", settings: "Tetapan", overview: "Ringkasan perniagaan",
    todaySales: "Jualan hari ini", profit: "Anggaran keuntungan", expensesTotal: "Perbelanjaan", stockItems: "Stok produk",
    salesTrend: "Prestasi jualan", quickActions: "Tindakan pantas", addSale: "Tambah jualan",
    addProduct: "Tambah produk", addExpense: "Tambah perbelanjaan", viewReports: "Lihat laporan",
    lowStock: "Amaran stok rendah", recentSales: "Jualan terkini", seeAll: "Lihat semua",
    trial: "Percubaan percuma 14 hari", trialNote: "Cuba semua fungsi. Tiada bayaran sepanjang tempoh percubaan.",
    search: "Cari...", welcome: "Selamat pagi", sample: "Ruang kerja contoh",
    allChannels: "Semua saluran", thisMonth: "Bulan ini", signIn: "Log masuk",
    createAccount: "Cipta akaun", email: "Alamat e-mel", password: "Kata laluan",
    continue: "Teruskan", noAccount: "Pengguna baharu NiagaKit?", startTrial: "Mulakan percubaan 14 hari",
    menu: "Menu", language: "Bahasa", notifications: "Notifikasi"
  },
  zh: {
    dashboard: "经营概览", sales: "销售记录", inventory: "库存管理", expenses: "开销管理",
    reports: "经营报告", customers: "顾客资料", settings: "系统设置", overview: "生意概况",
    todaySales: "今日销售额", profit: "预计利润", expensesTotal: "开销", stockItems: "库存商品",
    salesTrend: "销售表现", quickActions: "快捷操作", addSale: "新增销售",
    addProduct: "新增商品", addExpense: "记录开销", viewReports: "查看报告",
    lowStock: "低库存提醒", recentSales: "最近销售", seeAll: "查看全部",
    trial: "14天免费试用", trialNote: "试用期间体验全部功能，不会立即收费。",
    search: "搜索...", welcome: "早上好", sample: "示范工作空间",
    allChannels: "所有渠道", thisMonth: "本月", signIn: "登录",
    createAccount: "创建账户", email: "电子邮件地址", password: "密码",
    continue: "继续", noAccount: "还没有 NiagaKit 账户？", startTrial: "开始14天免费试用",
    menu: "菜单", language: "语言", notifications: "通知"
  }
} as const;
