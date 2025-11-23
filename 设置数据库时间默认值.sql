-- ============================================
-- 设置 reading_notes 表的 create_time 字段默认值
-- 如果字段已经有默认值，可以跳过此步骤
-- ============================================

-- 为 create_time 字段设置默认值为当前时间
ALTER TABLE reading_notes 
ALTER COLUMN create_time 
SET DEFAULT now();

-- 如果上面的语句报错（字段不允许为 null），可以先修改字段允许为 null：
-- ALTER TABLE reading_notes 
-- ALTER COLUMN create_time 
-- DROP NOT NULL;

-- 然后再设置默认值：
-- ALTER TABLE reading_notes 
-- ALTER COLUMN create_time 
-- SET DEFAULT now();

-- 验证：查看表结构
-- SELECT column_name, column_default, is_nullable
-- FROM information_schema.columns
-- WHERE table_name = 'reading_notes' AND column_name = 'create_time';

