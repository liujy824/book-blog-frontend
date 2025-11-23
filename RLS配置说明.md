# Supabase RLS 策略配置说明

## 问题原因

你遇到的错误 `new row violates row-level security policy` 是因为 Supabase 默认启用了 **Row Level Security (RLS)** 行级安全策略，这会阻止匿名用户访问数据库。

## 解决方案

需要在 Supabase 中配置 RLS 策略，允许匿名用户进行查询和插入操作。

## 配置步骤

### 方法一：使用 SQL 编辑器（推荐）

1. **登录 Supabase Dashboard**
   - 访问 https://supabase.com/dashboard
   - 登录你的账户
   - 选择你的项目

2. **打开 SQL 编辑器**
   - 在左侧菜单找到 **SQL Editor**（SQL 编辑器）
   - 点击 **New query**（新建查询）

3. **执行 SQL 脚本**
   - 复制 `supabase-rls-policies.sql` 文件中的全部内容
   - 粘贴到 SQL 编辑器中
   - 点击 **Run**（运行）按钮执行

4. **验证配置**
   - 执行成功后，刷新你的网页
   - 再次尝试添加书籍，应该可以成功了

### 方法二：使用 Table Editor 手动配置

1. **进入 Authentication > Policies**
   - 在 Supabase Dashboard 中，找到你的表（如 `books`）
   - 点击表名进入详情页
   - 切换到 **Policies**（策略）标签

2. **创建新策略**
   - 点击 **New Policy**（新建策略）
   - 选择策略类型：
     - **SELECT** - 允许查询
     - **INSERT** - 允许插入
   - 策略名称：可以自定义（如 "Allow anonymous select"）
   - Target roles: 选择 `anon`（匿名用户）
   - USING expression: 输入 `true`
   - WITH CHECK expression: 输入 `true`（仅 INSERT 需要）

3. **为所有表重复上述步骤**
   - `books` 表：需要 SELECT 和 INSERT 策略
   - `reading_notes` 表：需要 SELECT 和 INSERT 策略
   - `tags` 表：需要 SELECT 策略（如果需要的话）

## 安全提示

⚠️ **注意**：这些策略允许**任何匿名用户**访问和修改你的数据。这对于：
- ✅ 作业演示和开发测试是合适的
- ❌ 生产环境不推荐，应该使用用户认证

如果这是生产环境，建议：
- 使用 Supabase Auth 进行用户认证
- 创建基于用户 ID 的策略，而不是允许所有匿名用户

## 验证配置是否成功

配置完成后，你可以：
1. 刷新网页，尝试添加书籍
2. 查看浏览器控制台，不应该再有 401 或 RLS 错误
3. 在 Supabase Dashboard 的 Table Editor 中查看数据是否成功插入

## 如果仍然报错

如果执行 SQL 后仍然报错，可能的原因：
1. **策略名称冲突**：先删除旧策略，再创建新策略
2. **RLS 未启用**：确保表的 RLS 已启用
3. **权限问题**：确保你使用的是项目所有者账户

可以尝试先执行删除策略的 SQL：
```sql
DROP POLICY IF EXISTS "允许匿名用户查询书籍" ON books;
DROP POLICY IF EXISTS "允许匿名用户插入书籍" ON books;
DROP POLICY IF EXISTS "允许匿名用户查询笔记" ON reading_notes;
DROP POLICY IF EXISTS "允许匿名用户插入笔记" ON reading_notes;
```

然后再执行创建策略的 SQL。

