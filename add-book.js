// 处理添加书籍表单提交
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-book-form');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // 隐藏之前的消息
        successMessage.style.display = 'none';
        errorMessage.style.display = 'none';

        // 获取表单数据
        const formData = new FormData(form);
        const bookData = {
            book_name: formData.get('book_name').trim(),
            author: formData.get('author').trim(),
            read_status: formData.get('read_status')
        };

        // 验证数据
        if (!bookData.book_name || !bookData.author || !bookData.read_status) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = '请填写所有必填字段';
            return;
        }

        try {
            // 提交按钮禁用
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = '添加中...';

            // 插入数据到 Supabase
            const { data, error } = await supabase
                .from('books')
                .insert([bookData])
                .select();

            if (error) {
                throw error;
            }

            // 如果有标签，插入标签数据
            const tagsInput = formData.get('tags').trim();
            if (tagsInput && data && data.length > 0) {
                const bookId = data[0].id;
                const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
                
                if (tags.length > 0) {
                    const tagsData = tags.map(tagName => ({
                        book_id: bookId,
                        tag_name: tagName
                    }));

                    const { error: tagsError } = await supabase
                        .from('tags')
                        .insert(tagsData);

                    if (tagsError) {
                        console.warn('标签插入失败:', tagsError);
                        // 标签插入失败不影响书籍添加成功
                    }
                }
            }

            // 显示成功消息
            form.style.display = 'none';
            successMessage.style.display = 'block';

        } catch (error) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = `添加失败: ${error.message}`;
            console.error('Error adding book:', error);
            
            // 恢复提交按钮
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = false;
            submitBtn.textContent = '添加书籍';
        }
    });
});

