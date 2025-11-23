// 页面加载时获取笔记列表
document.addEventListener('DOMContentLoaded', async () => {
    await loadNotes();
});

// 从 Supabase 加载笔记列表（关联查询书籍信息）
async function loadNotes() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const notesContainer = document.getElementById('notes-container');
    const emptyState = document.getElementById('empty-state');

    try {
        loadingEl.style.display = 'block';
        errorEl.style.display = 'none';
        notesContainer.innerHTML = '';

        // 从 Supabase 查询笔记，并关联查询书籍信息
        const { data, error } = await supabase
            .from('reading_notes')
            .select(`
                *,
                books (
                    id,
                    book_name,
                    author,
                    read_status
                )
            `)
            .order('create_time', { ascending: false });

        loadingEl.style.display = 'none';

        if (error) {
            throw error;
        }

        if (data && data.length > 0) {
            emptyState.style.display = 'none';
            notesContainer.style.display = 'block';
            
            // 渲染笔记卡片
            data.forEach(note => {
                const noteCard = createNoteCard(note);
                notesContainer.appendChild(noteCard);
            });
        } else {
            notesContainer.style.display = 'none';
            emptyState.style.display = 'block';
        }
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = `加载失败: ${error.message}`;
        console.error('Error loading notes:', error);
    }
}

// 创建笔记卡片
function createNoteCard(note) {
    const card = document.createElement('div');
    card.className = 'note-card';
    
    // 获取书籍信息
    const book = note.books;
    const bookName = book ? book.book_name : '未知书籍';
    const bookAuthor = book ? book.author : '';
    const bookInfo = bookAuthor ? `${bookName} - ${bookAuthor}` : bookName;
    
    // 格式化时间
    const createTime = note.create_time 
        ? formatDateTime(note.create_time) 
        : '未知时间';
    
    // 笔记内容
    const noteContent = note.note_content 
        ? escapeHtml(note.note_content).replace(/\n/g, '<br>')
        : '<span class="no-content">暂无内容</span>';
    
    card.innerHTML = `
        <div class="note-header">
            <div class="note-book-info">
                <span class="note-book-icon">📖</span>
                <div>
                    <div class="note-book-name">${escapeHtml(bookInfo)}</div>
                    <div class="note-time">${createTime}</div>
                </div>
            </div>
        </div>
        <div class="note-content">
            ${noteContent}
        </div>
    `;
    
    return card;
}

// 格式化日期时间（转换为本地时间显示）
function formatDateTime(dateString) {
    try {
        // Supabase返回的时间可能是UTC时间，需要正确解析
        let date;
        
        // 检查时间字符串格式
        if (typeof dateString === 'string') {
            // 如果时间字符串没有时区标识符（Z或+/-），假设是UTC时间
            if (dateString.includes('T') && !dateString.includes('Z') && !dateString.match(/[+-]\d{2}:\d{2}$/)) {
                // 添加Z表示UTC时间
                date = new Date(dateString + 'Z');
            } else {
                // 已经有时区信息，直接解析
                date = new Date(dateString);
            }
        } else {
            date = new Date(dateString);
        }
        
        // 检查是否有效
        if (isNaN(date.getTime())) {
            console.warn('无法解析时间:', dateString);
            return dateString;
        }
        
        const now = new Date();
        
        // 获取本地时间的年月日（getFullYear, getMonth, getDate 返回的是本地时间）
        const dateYear = date.getFullYear();
        const dateMonth = date.getMonth();
        const dateDay = date.getDate();
        const dateHours = date.getHours();  // 本地时间的小时
        const dateMinutes = date.getMinutes();  // 本地时间的分钟
        
        const nowYear = now.getFullYear();
        const nowMonth = now.getMonth();
        const nowDay = now.getDate();
        
        // 判断是否是今天
        if (dateYear === nowYear && dateMonth === nowMonth && dateDay === nowDay) {
            const hours = dateHours.toString().padStart(2, '0');
            const minutes = dateMinutes.toString().padStart(2, '0');
            return `今天 ${hours}:${minutes}`;
        }
        
        // 判断是否是昨天
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (dateYear === yesterday.getFullYear() && 
            dateMonth === yesterday.getMonth() &&
            dateDay === yesterday.getDate()) {
            const hours = dateHours.toString().padStart(2, '0');
            const minutes = dateMinutes.toString().padStart(2, '0');
            return `昨天 ${hours}:${minutes}`;
        }
        
        // 其他情况显示完整日期（本地时间）
        const year = dateYear;
        const month = (dateMonth + 1).toString().padStart(2, '0');
        const day = dateDay.toString().padStart(2, '0');
        const hours = dateHours.toString().padStart(2, '0');
        const minutes = dateMinutes.toString().padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    } catch (e) {
        console.error('时间格式化错误:', e, dateString);
        return dateString;
    }
}

// HTML 转义函数，防止 XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

