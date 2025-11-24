# GitHub Pages 部署指南

> 📖 本文档提供了将 React 项目部署到 GitHub Pages 的完整步骤，包括移除不需要的功能、优化样式和配置部署流程。

## 📋 目录

1. [环境要求](#环境要求)
2. [前置准备](#前置准备)
3. [移除宣传册功能](#移除宣传册功能)
4. [优化页面样式](#优化页面样式)
5. [创建部署分支](#创建部署分支)
6. [构建和部署](#构建和部署)
7. [GitHub Pages 配置](#github-pages-配置)
8. [验证部署](#验证部署)
9. [常见问题](#常见问题)

---

## 🔧 环境要求

在开始之前，请确保你的开发环境满足以下要求：

- **Node.js**: 版本 >= 22.0.0
- **npm**: 版本 >= 9.0.0（通常随 Node.js 一起安装）
- **Git**: 已安装并配置
- **GitHub 账号**: 拥有仓库的写入权限

### 检查环境

```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version

# 检查 Git 版本
git --version
```

如果版本不符合要求，请先升级相应的工具。

---

## 📦 前置准备

### 1. 克隆或更新仓库

```bash
# 如果还没有克隆仓库
git clone https://github.com/FrankShangqian/my-react-site.git
cd my-react-site

# 如果已有仓库，确保是最新版本
git pull origin main
```

### 2. 安装依赖

```bash
# 安装项目依赖
npm install
```

### 3. 验证项目可以运行

```bash
# 启动开发服务器
npm start
```

在浏览器中访问 `http://localhost:3000`，确认项目可以正常运行。

---

## 🗑️ 移除宣传册功能

---

## 移除宣传册功能

### 1. 修改 `src/App.js`

**操作步骤：**

1. 打开 `src/App.js` 文件
2. **删除以下导入：**
   ```javascript
   import PDFViewer from './components/PDFViewer';
   ```

3. **删除状态管理：**
   ```javascript
   const [currentView, setCurrentView] = useState('info');
   ```

4. **删除侧边栏导航菜单**（整个 `<div className="sidebar">` 部分）

5. **删除条件渲染逻辑**，直接渲染 `ProductInfo` 组件

**修改后的完整代码：**
```javascript
import React from 'react';
import './App.css';
import Header from './components/Header';
import ProductInfo from './components/ProductInfo';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-area">
              <ProductInfo />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
```

### 2. 修改 `src/components/ProductInfo.js`

**操作步骤：**

1. 打开 `src/components/ProductInfo.js` 文件
2. **修改函数签名：**
   ```javascript
   // 修改前
   const ProductInfo = ({ onOpenBrochure }) => {
   
   // 修改后
   const ProductInfo = () => {
   ```

3. **删除 `handleOpenBrochure` 函数**（如果存在）

4. **删除整个 CTA 区域**，包括：
   ```javascript
   <div className="cta-section">
     <h3>立即体验</h3>
     <p>查看完整的产品宣传册，了解更多技术细节和应用案例</p>
     <button className="cta-button" onClick={handleOpenBrochure}>
       <span>📄</span>
       查看宣传册
     </button>
   </div>
   ```

**注意：** 保留其他所有代码不变，只删除与宣传册相关的部分。

### 3. 删除 PDF 相关文件

**操作步骤：**

在项目根目录执行以下命令（Windows PowerShell）：

```powershell
# 删除 PDFViewer 组件文件
Remove-Item src/components/PDFViewer.js
Remove-Item src/components/PDFViewer.css
```

或者在 Git Bash 或 Linux/Mac 终端：

```bash
# 删除 PDFViewer 组件文件
rm src/components/PDFViewer.js
rm src/components/PDFViewer.css
```

**验证：** 确认这两个文件已被删除，项目仍能正常运行。

### 4. 更新 `package.json`

**操作步骤：**

1. 打开 `package.json` 文件
2. **从 `dependencies` 中删除以下依赖：**
   - `pdfjs-dist`
   - `react-pdf`

3. **确保 `homepage` 字段存在：**
   ```json
   "homepage": "https://frankshangqian.github.io/my-react-site"
   ```

4. **确保 `engines` 字段正确：**
   ```json
   "engines": {
     "node": ">=22.0.0"
   }
   ```

5. **保存文件后，重新安装依赖：**
   ```bash
   npm install
   ```

**完整的 `dependencies` 部分应该如下：**
```json
{
  "dependencies": {
    "ajv": "^6.12.6",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  }
}
```

**注意：** 如果 `package.json` 中有 `overrides` 字段，可以删除它（不再需要）。

### 5. 更新样式文件

**操作步骤：**

#### 修改 `src/App.css`

1. 打开 `src/App.css` 文件
2. **删除以下样式类：**
   - `.sidebar` 及其所有相关样式
   - `.nav-menu` 及其所有相关样式
   - `.nav-item` 及其所有相关样式
   - `.nav-icon` 及其所有相关样式

3. **简化 `.content-wrapper`：**
   ```css
   /* 修改前可能是 grid 布局 */
   .content-wrapper {
     display: grid;
     grid-template-columns: 280px 1fr;
   }
   
   /* 修改后 */
   .content-wrapper {
     display: block;
   }
   ```

#### 修改 `src/components/ProductInfo.css`

1. 打开 `src/components/ProductInfo.css` 文件
2. **删除以下样式类：**
   - `.cta-section` 及其所有相关样式
   - `.cta-button` 及其所有相关样式

**验证：** 保存后刷新浏览器，确认页面样式正常，没有缺失的样式。

---

## 优化页面样式

### 1. 优化整体布局

**`src/App.css` 改进：**
- 添加淡入动画效果
- 改进内容区域的阴影和圆角
- 优化响应式布局

### 2. 优化 Hero 区域

**`src/components/ProductInfo.css` 改进：**
- 标题使用渐变色文字效果
- 添加微妙的背景动画脉冲效果
- 图片容器添加悬停提升效果

### 3. 优化特性卡片

- 添加顶部渐变条动画
- 悬停时有更明显的提升和缩放效果
- 图标添加旋转动画

### 4. 优化技术规格

- 规格项添加悬停滑动效果
- 数值使用渐变色文字
- 改进卡片背景和间距

### 5. 优化背景效果

**`src/index.css` 改进：**
- 背景渐变添加动态动画效果
- 头部使用更强的毛玻璃效果

---

## 🌿 创建部署分支

为了避免破坏现有代码，我们需要创建新的分支用于部署。这样可以保持主分支的稳定性。

### 1. 检查当前状态

```bash
# 查看当前分支
git branch

# 查看修改的文件
git status
```

### 2. 提交当前更改

```bash
# 添加所有修改的文件
git add src/ package.json package-lock.json

# 提交更改（使用清晰的提交信息）
git commit -m "移除PDF功能：删除PDFViewer组件和相关依赖"
```

**注意：** 如果 `package-lock.json` 有大量变更，这是正常的，因为移除了 PDF 相关依赖。

### 3. 创建开发分支（可选）

```bash
# 创建新的开发分支（用于后续开发）
git checkout -b deploy-pages
```

这个分支可以用于后续的开发和测试，不会影响主分支。

### 4. 创建独立的 Pages 分支

这个分支将只包含构建后的静态文件，用于 GitHub Pages 部署。

```bash
# 创建新的孤儿分支（不包含任何历史记录）
git checkout --orphan pages

# 清除所有已跟踪的文件（但保留工作目录中的文件）
git rm -rf --cached .
```

**说明：** `--orphan` 会创建一个没有父提交的新分支，这样可以保持 `pages` 分支的干净整洁。

---

## 🚀 构建和部署

### 1. 构建项目

**操作步骤：**

```bash
# 确保在开发分支（deploy-pages 或 main）
git checkout deploy-pages  # 或 git checkout main

# 清理之前的构建（可选）
Remove-Item -Path build -Recurse -Force -ErrorAction SilentlyContinue

# 构建生产版本
npm run build
```

**构建过程说明：**
- 构建过程可能需要几分钟
- 构建成功后，会在 `build` 目录生成优化后的静态文件
- 查看终端输出，确认看到 "Compiled successfully" 消息

**构建输出示例：**
```
Creating an optimized production build...
Compiled successfully.

File sizes after gzip:
  46.84 kB  build\static\js\main.xxxxx.js
  2.34 kB   build\static\css\main.xxxxx.css

The project was built assuming it is hosted at /my-react-site/.
The build folder is ready to be deployed.
```

### 2. 准备部署文件

**操作步骤：**

```bash
# 切换到 pages 分支
git checkout pages

# Windows PowerShell: 复制构建文件到根目录
Copy-Item -Path build\* -Destination . -Recurse -Force

# Git Bash / Linux / Mac: 使用以下命令
# cp -r build/* .
```

**验证：** 确认根目录下有 `index.html`、`static` 文件夹等构建文件。

### 3. 提交并推送到 GitHub

**操作步骤：**

```bash
# 添加所有文件到 Git
git add -A

# 查看将要提交的文件（可选，用于确认）
git status

# 提交更改
git commit -m "部署优化后的页面到 GitHub Pages - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"

# 推送到远程仓库
# 注意：如果这是第一次推送 pages 分支，使用以下命令
git push -u github pages

# 如果 pages 分支已存在，使用强制推送（谨慎使用）
git push github pages --force
```

**重要提示：**
- `--force` 会覆盖远程分支，请确保这是你想要的操作
- 如果远程没有 `pages` 分支，GitHub 会自动创建

### 4. 切换回开发分支

```bash
# 切换回开发分支继续工作
git checkout deploy-pages  # 或 git checkout main
```

**验证推送：** 访问 GitHub 仓库页面，确认 `pages` 分支已更新。

---

## ⚙️ GitHub Pages 配置

### 1. 访问仓库设置页面

1. 打开浏览器，访问你的 GitHub 仓库
2. 点击仓库页面顶部的 **Settings（设置）** 标签
3. 在左侧菜单中找到 **Pages** 选项（在 "Code and automation" 部分下）
4. 点击进入 Pages 设置页面

**直接链接：** `https://github.com/FrankShangqian/my-react-site/settings/pages`

### 2. 配置部署源

在 "Build and deployment" 部分：

1. **Source（源）**：
   - 点击下拉菜单
   - 选择 **"Deploy from a branch"**

2. **Branch（分支）**：
   - 点击下拉菜单
   - 选择 **`pages`** 分支
   - 如果看不到 `pages` 分支，请先完成上面的推送步骤

3. **Folder（文件夹）**：
   - 点击下拉菜单
   - 选择 **`/(root)`**（根目录）

4. 点击 **Save（保存）** 按钮

**配置完成后，页面会显示：**
```
Your GitHub Pages site is currently being built from the pages branch.
```

### 3. 等待部署完成

**部署过程：**
- GitHub 会自动开始构建和部署
- 通常需要 **1-5 分钟** 时间
- 页面会显示部署状态

**如何查看部署状态：**
- 在 Pages 设置页面顶部会显示部署状态
- 也可以点击 "Actions" 标签查看部署日志

**部署成功的标志：**
- 页面显示绿色的 "Your site is live at..." 消息
- 显示最后部署时间

### 4. 访问网站

部署成功后，你的网站可以通过以下地址访问：

**🌐 网站地址：** **https://frankshangqian.github.io/my-react-site/**

**提示：**
- 如果首次访问显示 404，请等待几分钟后刷新
- 清除浏览器缓存可能有助于看到最新版本
- 确保 URL 路径正确（注意大小写）

---

## ✅ 验证部署

### 1. 检查网站是否可访问

1. 在浏览器中打开网站地址
2. 确认页面正常加载
3. 检查所有功能是否正常

### 2. 检查控制台错误

1. 打开浏览器开发者工具（F12）
2. 查看 Console 标签
3. 确认没有 JavaScript 错误

### 3. 检查网络请求

1. 在开发者工具中打开 Network 标签
2. 刷新页面
3. 确认所有资源（CSS、JS、图片）都成功加载

### 4. 测试响应式设计

在不同设备或浏览器窗口大小下测试：
- 桌面端（1920x1080）
- 平板端（768x1024）
- 移动端（375x667）

---

## 📚 分支结构说明

### 分支用途

| 分支名称 | 用途 | 包含内容 |
|---------|------|---------|
| **`main`** | 主开发分支 | 完整的源代码、配置文件、依赖等 |
| **`gh-pages`** | 旧部署分支 | ⚠️ 已不再使用，保留用于历史记录 |
| **`deploy-pages`** | 开发分支 | 源代码，用于开发和测试 |
| **`pages`** | 部署分支 | ✅ 只包含构建后的静态文件（HTML、CSS、JS） |

### 工作流程示意图

```
开发流程：
main/deploy-pages (源代码)
    ↓
npm run build
    ↓
build/ (构建产物)
    ↓
pages (部署分支)
    ↓
GitHub Pages (在线网站)
```

### 详细工作流程

1. **开发阶段**
   - 在 `main` 或 `deploy-pages` 分支进行代码修改
   - 使用 `npm start` 在本地测试

2. **构建阶段**
   - 运行 `npm run build` 生成生产版本
   - 构建产物保存在 `build` 目录

3. **部署准备**
   - 切换到 `pages` 分支
   - 将 `build` 目录内容复制到根目录

4. **推送部署**
   - 提交更改到 `pages` 分支
   - 推送到 GitHub 远程仓库

5. **自动部署**
   - GitHub Pages 自动检测 `pages` 分支更新
   - 自动构建和部署网站
   - 几分钟后网站更新完成

---

## ❓ 常见问题

### Q1: 为什么创建新的 `pages` 分支，而不是使用 `gh-pages`？

**A:** 
- 避免破坏现有的 `gh-pages` 分支
- 保持代码库的整洁和清晰
- `pages` 分支只包含构建后的静态文件，不包含源代码
- 更容易管理和维护

### Q2: 如何更新已部署的网站？

**A:** 按照以下步骤更新：

1. **在开发分支修改代码**
   ```bash
   git checkout deploy-pages
   # 进行代码修改
   ```

2. **构建项目**
   ```bash
   npm run build
   ```

3. **更新 pages 分支**
   ```bash
   git checkout pages
   Copy-Item -Path build\* -Destination . -Recurse -Force
   git add -A
   git commit -m "更新网站内容"
   git push github pages
   ```

4. **等待 GitHub Pages 自动更新**（通常几分钟）

### Q3: 构建失败怎么办？

**A:** 按以下步骤排查：

1. **检查 Node.js 版本**
   ```bash
   node --version  # 应该是 >= 22.0.0
   ```

2. **清理缓存和重新安装**
   ```bash
   # 清理构建缓存
   Remove-Item -Path node_modules\.cache -Recurse -Force
   Remove-Item -Path build -Recurse -Force
   
   # 重新安装依赖
   npm install
   
   # 再次构建
   npm run build
   ```

3. **检查错误信息**
   - 查看终端中的错误信息
   - 常见问题：依赖版本冲突、路径问题、语法错误

### Q4: 页面显示空白或 404？

**A:** 检查以下几点：

1. **确认 `homepage` 字段正确**
   ```json
   "homepage": "https://frankshangqian.github.io/my-react-site"
   ```
   注意：URL 末尾**不要**有斜杠 `/`

2. **检查 GitHub Pages 配置**
   - 确认分支设置为 `pages`
   - 确认文件夹设置为 `/(root)`
   - 确认部署状态为成功

3. **检查构建文件**
   - 确认 `pages` 分支根目录有 `index.html`
   - 确认 `static` 文件夹存在

4. **等待部署完成**
   - 首次部署可能需要 5-10 分钟
   - 刷新页面或清除浏览器缓存

### Q5: 如何查看部署日志？

**A:** 
1. 访问 GitHub 仓库
2. 点击 **Actions** 标签
3. 查看 "pages build and deployment" 工作流
4. 点击最新的运行记录查看详细日志

### Q6: 可以自动化部署吗？

**A:** 可以！可以使用 GitHub Actions 自动化部署流程：

1. 在 `.github/workflows/` 目录创建 workflow 文件
2. 配置在推送到 `main` 分支时自动构建和部署
3. 这样可以避免手动操作

（如果需要，可以单独提供自动化部署的配置）

### Q7: 如何回滚到之前的版本？

**A:** 
1. 在 GitHub 上查看 `pages` 分支的提交历史
2. 找到想要回滚的提交
3. 使用 Git 命令回滚：
   ```bash
   git checkout pages
   git reset --hard <commit-hash>
   git push github pages --force
   ```

### Q8: 本地测试构建结果

**A:** 在部署前，可以在本地测试构建结果：

```bash
# 构建项目
npm run build

# 使用 serve 工具（需要先安装：npm install -g serve）
serve -s build

# 或者使用 Python（如果已安装）
cd build
python -m http.server 8000
```

然后访问 `http://localhost:3000` 或 `http://localhost:8000` 查看效果。

---

## 技术栈

- **React**: 18.2.0
- **Node.js**: >= 22.0.0
- **react-scripts**: 5.0.1
- **部署平台**: GitHub Pages

---

## 📝 更新日志

### 2024-11-24

- ✅ 移除 PDF 查看器功能
- ✅ 删除 `PDFViewer` 组件和相关依赖（`pdfjs-dist`、`react-pdf`）
- ✅ 优化页面样式和动画效果
- ✅ 创建新的 `pages` 分支用于部署
- ✅ 成功部署到 GitHub Pages
- ✅ 编写完整的部署文档

---

## 🎯 快速参考

### 常用命令速查

```bash
# 开发
npm start                    # 启动开发服务器
npm run build                # 构建生产版本

# Git 操作
git checkout deploy-pages    # 切换到开发分支
git checkout pages           # 切换到部署分支
git add -A                   # 添加所有更改
git commit -m "消息"         # 提交更改
git push github pages        # 推送到远程

# 部署流程（完整）
npm run build
git checkout pages
Copy-Item -Path build\* -Destination . -Recurse -Force
git add -A
git commit -m "部署更新"
git push github pages
```

### 重要文件位置

- 源代码：`src/` 目录
- 构建产物：`build/` 目录
- 配置文件：`package.json`
- 部署分支：`pages` 分支根目录

---

## 相关文件

- `package.json` - 项目配置和依赖
- `src/App.js` - 主应用组件
- `src/components/ProductInfo.js` - 产品信息组件
- `src/App.css` - 应用样式
- `src/components/ProductInfo.css` - 产品信息样式

---

## 参考链接

- [GitHub Pages 文档](https://docs.github.com/en/pages)
- [Create React App 部署指南](https://create-react-app.dev/docs/deployment/#github-pages)
- [React 官方文档](https://react.dev/)

---

**最后更新**: 2024-11-24

