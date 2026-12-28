const form = document.querySelector('form');
const input = document.querySelector('#search');
const reset = document.querySelector('#clear');
const questions = Array.from(document.querySelectorAll('details'));
const count = document.querySelector('#count');
function filter() {
    const query = input.value.trim().toLowerCase();
    const terms = query.split(/\s+/);
    let matches = 0;
    for (const item of questions) {
        const text = item.textContent.toLowerCase();
        item.hidden = !terms.every(term => text.includes(term));
        if (!item.hidden) matches++;
    }
    reset.hidden = !query;
    count.textContent = !query ? '' : matches ? matches + (matches === 1 ? ' answer' : ' answers') + ' for “' + query + '”' : 'No matches. Try a shorter search or contact support below.';
}
form.hidden = false;
input.addEventListener('input', filter);
form.addEventListener('submit', event => {
    event.preventDefault();
    filter();
    const first = questions.find(question => !question.hidden);
    if (first && input.value.trim()) first.open = true;
    document.querySelector('#faq').scrollIntoView();
    (first?.querySelector('summary') || reset).focus({preventScroll:true});
});
reset.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
});
filter();
