// 页面加载时获取书籍列表
document.addEventListener('DOMContentLoaded', async () => {
    await loadBooks();
    setupForm();
});

// 从 Supabase 加载书籍列表到下拉框
async function loadBooks() {
    const bookSelect = document.getElementById('book-select');
    const bookLoading = document.getElementById('book-loading');

    try {
        bookLoading.style.display = 'block';

        // 从 Supabase 查询书籍
        const { data, error } = await supabase
            .from('books')
            .select('id, book_name, author')
            .order('book_name', { ascending: true });

        if (error) {
            throw error;
        }

        bookLoading.style.display = 'none';

        if (data && data.length > 0) {
            // 清空现有选项（除了第一个默认选项）
            bookSelect.innerHTML = '<option value="">请选择书籍</option>';
            
            // 添加书籍选项
            data.forEach(book => {
                const option = document.createElement('option');
                option.value = book.id;
                option.textContent = `${book.book_name} - ${book.author}`;
                bookSelect.appendChild(option);
            });
        } else {
            bookSelect.innerHTML = '<option value="">暂无书籍，请先添加书籍</option>';
            bookSelect.disabled = true;
        }
    } catch (error) {
        bookLoading.style.display = 'none';
        bookLoading.textContent = `加载失败: ${error.message}`;
        bookLoading.style.color = '#ef4444';
        console.error('Error loading books:', error);
    }
}

// 设置表单提交处理
function setupForm() {
    const form = document.getElementById('add-note-form');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // 隐藏之前的消息
        successMessage.style.display = 'none';
        errorMessage.style.display = 'none';

        // 获取表单数据
        const formData = new FormData(form);
        const bookId = formData.get('book_id');
        const noteContent = formData.get('note_content').trim();

        // 验证数据
        if (!bookId) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = '请选择一本书籍';
            return;
        }

        try {
            // 提交按钮禁用
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = '保存中...';

            // 准备笔记数据
            // 手动设置 create_time 为当前时间（ISO 格式）
            // JavaScript 会自动处理时区转换，显示时会转换为本地时间
            const noteData = {
                book_id: parseInt(bookId),
                note_content: noteContent || null,
                create_time: new Date().toISOString()
            };

            // 插入数据到 Supabase
            const { data, error } = await supabase
                .from('reading_notes')
                .insert([noteData])
                .select();

            if (error) {
                throw error;
            }

            // 显示成功消息
            form.style.display = 'none';
            successMessage.style.display = 'block';

        } catch (error) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = `保存失败: ${error.message}`;
            console.error('Error adding note:', error);
            
            // 恢复提交按钮
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = false;
            submitBtn.textContent = '保存笔记';
        }
    });
}

