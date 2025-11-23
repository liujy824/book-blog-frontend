# 个人读书记录博客

一个基于 Supabase 和 Netlify 的个人读书记录管理系统。

## 功能特性

- 📚 **书籍列表页（首页）**：展示所有已添加的书籍，包括书名、作者和阅读状态
- ➕ **添加书籍页**：通过表单添加新书籍到数据库
- 📝 **读书笔记页**：为已添加的书籍记录读书笔记

## 技术栈

- HTML5 / CSS3 / JavaScript
- Supabase（数据库和后端服务）
- Netlify（前端部署）

## 数据库结构

项目使用 Supabase 数据库，包含以下三个表：

1. **books** - 书籍信息表
   - id (主键)
   - book_name (书名)
   - author (作者)
   - read_status (阅读状态：想读/在读/已读)

2. **reading_notes** - 读书笔记表
   - id (主键)
   - book_id (外键，关联books表)
   - note_content (笔记内容)
   - create_time (创建时间)

3. **tags** - 标签表
   - id (主键)
   - tag_name (标签名称)
   - book_id (外键，关联books表)

## 本地开发

1. 直接在浏览器中打开 `index.html` 文件，或使用本地服务器：
   ```bash
   # 使用 Python
   python -m http.server 8000
   
   # 或使用 Node.js
   npx serve
   ```

2. 在浏览器中访问 `http://localhost:8000`

## 部署到 Netlify

1. 将项目推送到 GitHub
2. 在 Netlify 中连接你的 GitHub 仓库
3. 设置构建命令：无需构建命令（静态网站）
4. 设置发布目录：`/`（根目录）
5. 部署即可

## 配置说明

Supabase 配置信息已保存在 `supabase-config.js` 文件中：
- Supabase URL: `https://awiuiutpjksxosegwcuq.supabase.co`
- Anon Key: 已配置

## 页面说明

### 首页（index.html）
- 自动加载并展示所有书籍
- 显示书籍的书名、作者和阅读状态
- 支持响应式设计，适配移动端

### 添加书籍页（add-book.html）
- 表单包含：书名、作者、阅读状态
- 提交后自动插入到 Supabase 数据库
- 成功后显示提示信息

### 读书笔记页（add-note.html）
- 下拉选择已添加的书籍
- 填写笔记内容
- 提交后保存到 reading_notes 表

## 注意事项

- 确保 Supabase 数据库表已正确创建
- 确保 Supabase 的 Row Level Security (RLS) 策略允许匿名访问（用于作业演示）
- 所有页面都包含导航栏，方便页面间切换

