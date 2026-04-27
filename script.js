document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memoInput');
    const addMemoBtn = document.getElementById('addMemoBtn');
    const memosGrid = document.getElementById('memosGrid');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Initial render
    renderMemos();

    addMemoBtn.addEventListener('click', addMemo);

    // Also add memo on Ctrl+Enter
    memoInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            addMemo();
        }
    });

    function addMemo() {
        const text = memoInput.value.trim();
        if (!text) return;

        const newMemo = {
            id: Date.now(),
            text: text,
            date: new Date().toLocaleString()
        };

        memos.unshift(newMemo);
        saveMemos();
        memoInput.value = '';
        renderMemos();
    }

    function deleteMemo(id) {
        memos = memos.filter(memo => memo.id !== id);
        saveMemos();
        renderMemos();
    }

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function renderMemos() {
        memosGrid.innerHTML = '';
        memos.forEach(memo => {
            const card = document.createElement('div');
            card.className = 'memo-card';
            
            const content = document.createElement('div');
            content.className = 'memo-content';
            content.textContent = memo.text;

            const date = document.createElement('div');
            date.className = 'memo-date';
            date.textContent = memo.date;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '&times;';
            deleteBtn.title = 'Delete Memo';
            deleteBtn.onclick = () => deleteMemo(memo.id);

            card.appendChild(content);
            card.appendChild(date);
            card.appendChild(deleteBtn);

            memosGrid.appendChild(card);
        });
    }
});
