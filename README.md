# 2025校园辣度挑战 - H5网页版本

这是一个基于HTML/CSS/JavaScript的H5网页版本，与微信小程序功能完全对应，但可以在任何浏览器中通过URL访问。

## 功能特点

- 🏠 **首页**：显示累计挑战人数、家乡排行榜、王者排行榜
- 📝 **报名功能**：用户可以报名参加挑战，填写昵称、家乡和挑战等级
- 📊 **排行榜**：
  - 家乡排行榜：按省份统计积分排名
  - 王者排行榜：按个人积分排名
- 🔧 **管理后台**：查看分享、保存、排行榜点击等统计数据

## 快速开始

### 方法1：直接打开（推荐用于测试）

1. 双击 `index.html` 文件，在浏览器中打开即可使用
2. 所有数据存储在浏览器的 localStorage 中

### 方法2：使用本地服务器（推荐用于开发）

```bash
# 进入web目录
cd /Users/kimberly/Documents/0006/web

# 使用Python启动服务器（Python 3）
python3 -m http.server 8000

# 或使用Node.js的http-server
npx http-server -p 8000
```

然后在浏览器中访问：`http://localhost:8000`

### 方法3：使用Live Server（VS Code）

1. 在VS Code中安装 "Live Server" 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

## 文件结构

```
web/
├── index.html      # 主HTML文件
├── styles.css      # 样式文件
├── app.js          # JavaScript逻辑文件
└── README.md       # 说明文档
```

## 技术栈

- **HTML5**：页面结构
- **CSS3**：样式设计，使用Flexbox和Grid布局
- **JavaScript (ES6+)**：交互逻辑
- **LocalStorage**：数据持久化存储

## 数据存储

H5版本使用浏览器的 `localStorage` 存储数据，包括：
- `users`：用户数据
- `shareRecords`：分享记录
- `saveRecords`：保存记录
- `rankClickRecords`：排行榜点击记录

## 与小程序的区别

| 特性 | 小程序版本 | H5版本 |
|------|-----------|--------|
| 访问方式 | 微信扫码/搜索 | URL访问 |
| 数据存储 | 微信云开发数据库 | LocalStorage |
| 部署方式 | 微信开发者工具 | 任何Web服务器 |
| 跨平台 | 仅微信 | 所有浏览器 |
| 分享功能 | 微信原生分享 | 浏览器分享 |

## 部署到生产环境

### 使用静态网站托管服务

1. **GitHub Pages**
   - 将 `web` 目录推送到GitHub仓库
   - 在仓库设置中启用GitHub Pages
   - 通过 `https://username.github.io/repo-name/` 访问

2. **Netlify**
   - 注册Netlify账号
   - 拖拽 `web` 目录到Netlify部署界面
   - 获得一个可访问的URL

3. **Vercel**
   - 注册Vercel账号
   - 导入项目或拖拽部署
   - 获得一个可访问的URL

### 使用自己的服务器

1. 将 `web` 目录上传到你的Web服务器
2. 配置Nginx或Apache指向该目录
3. 通过你的域名访问

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## 功能演示

首次打开时会自动添加一些演示数据，你可以：
1. 点击"立即报名参加"添加新用户
2. 查看排行榜变化
3. 点击左上角⚙️图标进入管理后台
4. 在管理后台查看统计数据

## 注意事项

1. 数据存储在浏览器的localStorage中，清除浏览器数据会丢失所有数据
2. 如果需要持久化存储，建议连接后端API或使用云数据库
3. H5版本不包含微信特有的功能（如微信登录、微信分享等）
4. 移动端访问时建议使用响应式设计，已适配移动端

## 自定义配置

### 修改颜色主题

在 `styles.css` 中修改 `body` 的 `background` 属性：

```css
body {
    background: linear-gradient(135deg, #f97316 0%, #c2410c 100%);
}
```

### 修改省份列表

在 `app.js` 中修改 `PROVINCES` 数组。

### 修改挑战等级

在 `app.js` 中修改 `LEVELS` 和 `LEVEL_SCORES` 对象。

## 技术支持

如有问题，请检查：
1. 浏览器控制台是否有错误
2. localStorage是否可用
3. JavaScript是否被禁用

## 许可证

MIT License
