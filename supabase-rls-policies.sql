-- ============================================
-- Supabase RLS 策略配置脚本
-- 用于允许匿名用户访问数据库
-- ============================================

-- 1. 为 books 表启用 RLS（如果还没有启用）
ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- 2. 为 books 表创建策略：允许匿名用户查询所有书籍
CREATE POLICY "允许匿名用户查询书籍"
ON books
FOR SELECT
TO anon
USING (true);

-- 3. 为 books 表创建策略：允许匿名用户插入新书籍
CREATE POLICY "允许匿名用户插入书籍"
ON books
FOR INSERT
TO anon
WITH CHECK (true);

-- 4. 为 reading_notes 表启用 RLS（如果还没有启用）
ALTER TABLE reading_notes ENABLE ROW LEVEL SECURITY;

-- 5. 为 reading_notes 表创建策略：允许匿名用户查询所有笔记
CREATE POLICY "允许匿名用户查询笔记"
ON reading_notes
FOR SELECT
TO anon
USING (true);

-- 6. 为 reading_notes 表创建策略：允许匿名用户插入新笔记
CREATE POLICY "允许匿名用户插入笔记"
ON reading_notes
FOR INSERT
TO anon
WITH CHECK (true);

-- 7. 为 tags 表启用 RLS（如果还没有启用）
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

-- 8. 为 tags 表创建策略：允许匿名用户查询所有标签
CREATE POLICY "允许匿名用户查询标签"
ON tags
FOR SELECT
TO anon
USING (true);

-- 9. 为 tags 表创建策略：允许匿名用户插入新标签
CREATE POLICY "允许匿名用户插入标签"
ON tags
FOR INSERT
TO anon
WITH CHECK (true);

-- 注意：如果策略已存在，会报错。可以先删除旧策略：
-- DROP POLICY IF EXISTS "允许匿名用户查询书籍" ON books;
-- DROP POLICY IF EXISTS "允许匿名用户插入书籍" ON books;
-- DROP POLICY IF EXISTS "允许匿名用户查询笔记" ON reading_notes;
-- DROP POLICY IF EXISTS "允许匿名用户插入笔记" ON reading_notes;
-- DROP POLICY IF EXISTS "允许匿名用户查询标签" ON tags;
-- DROP POLICY IF EXISTS "允许匿名用户插入标签" ON tags;

