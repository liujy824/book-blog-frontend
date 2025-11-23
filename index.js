// 页面加载时获取书籍列表
document.addEventListener('DOMContentLoaded', async () => {
    await loadBooks();
});

// 从 Supabase 加载书籍列表
async function loadBooks() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const booksContainer = document.getElementById('books-container');
    const emptyState = document.getElementById('empty-state');

    try {
        loadingEl.style.display = 'block';
        errorEl.style.display = 'none';
        booksContainer.innerHTML = '';

        // 从 Supabase 查询书籍，并关联查询标签
        const { data, error } = await supabase
            .from('books')
            .select(`
                *,
                tags (
                    id,
                    tag_name
                )
            `)
            .order('id', { ascending: false });

        loadingEl.style.display = 'none';

        if (error) {
            throw error;
        }

        if (data && data.length > 0) {
            emptyState.style.display = 'none';
            booksContainer.style.display = 'grid';
            
            // 渲染书籍卡片
            data.forEach(book => {
                const bookCard = createBookCard(book);
                booksContainer.appendChild(bookCard);
            });
        } else {
            booksContainer.style.display = 'none';
            emptyState.style.display = 'block';
        }
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = `加载失败: ${error.message}`;
        console.error('Error loading books:', error);
    }
}

// 创建书籍卡片
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    // 处理标签
    let tagsHtml = '';
    if (book.tags && book.tags.length > 0) {
        const tagsList = book.tags.map(tag => 
            `<span class="book-tag">${escapeHtml(tag.tag_name)}</span>`
        ).join('');
        tagsHtml = `<div class="book-tags">${tagsList}</div>`;
    }
    
    card.innerHTML = `
        <div class="book-title">${escapeHtml(book.book_name)}</div>
        <div class="book-author">作者：${escapeHtml(book.author)}</div>
        <div class="book-status ${escapeHtml(book.read_status)}">${escapeHtml(book.read_status)}</div>
        ${tagsHtml}
    `;
    
    return card;
}

// HTML 转义函数，防止 XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

