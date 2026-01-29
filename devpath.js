// Enhanced dev path checklist with resources, progress, export/import
(function(){
    const steps = [
        { id: 'step1', title: 'Asoslar: HTML/CSS/JS va Git', resources: [ ['MDN HTML', 'https://developer.mozilla.org/en-US/docs/Web/HTML'], ['CSS Basics','https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps'] ] },
        { id: 'step2', title: 'Bitta backend tilini o\'rganish (Python/Java/Node)', resources: [ ['Python docs','https://docs.python.org/3/'], ['Spring','https://spring.io/'] ] },
        { id: 'step3', title: 'Data Structures & Algorithms', resources: [ ['Algorithms course','https://www.geeksforgeeks.org/fundamentals-of-algorithms/'], ['LeetCode','https://leetcode.com/'] ] },
        { id: 'step4', title: 'Web Backend: REST, DB, Auth', resources: [ ['REST guide','https://restfulapi.net/'], ['SQL tutorial','https://www.w3schools.com/sql/'] ] },
        { id: 'step5', title: 'Testing va Code Quality', resources: [ ['Testing with JUnit','https://junit.org/junit5/'], ['pytest','https://docs.pytest.org/'] ] },
        { id: 'step6', title: 'System Design asoslari', resources: [ ['System Design Primer','https://github.com/donnemartin/system-design-primer'] ] },
        { id: 'step7', title: 'DevOps: Docker & CI/CD', resources: [ ['Docker docs','https://docs.docker.com/'], ['GitHub Actions','https://docs.github.com/en/actions'] ] },
        { id: 'step8', title: 'Portfolio va Interview Prep', resources: [ ['Building portfolio','https://www.freecodecamp.org/news/how-to-build-developer-portfolio/'] ] }
    ];

    function calcProgress(done){
        return Math.round((done.length / steps.length) * 100);
    }

    function render(){
        const container = document.getElementById('devSteps');
        const fill = document.getElementById('devProgressFill');
        const text = document.getElementById('devProgressText');
        if(!container) return;
        const done = JSON.parse(localStorage.getItem('devPathDone') || '[]');
        container.innerHTML = '';

        // update progress
        const percent = calcProgress(done);
        if(fill) fill.style.width = percent + '%';
        if(text) text.innerText = percent + '% bajarildi (' + done.length + '/' + steps.length + ')';

        steps.forEach((s, idx) => {
            const div = document.createElement('div');
            div.classList.add('card-entrance');
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.alignItems = 'center';
            div.style.padding = '8px 0';
            div.style.borderBottom = '1px solid rgba(255,255,255,0.03)';

            const left = document.createElement('div');
            left.style.flex = '1';
            left.innerHTML = `<div style="font-weight:600;">${s.title}</div>`;
            if(s.resources && s.resources.length){
                const list = document.createElement('div');
                list.style.marginTop = '6px';
                s.resources.forEach(r => {
                    const a = document.createElement('a');
                    a.href = r[1];
                    a.target = '_blank';
                    a.style.display = 'inline-block';
                    a.style.marginRight = '8px';
                    a.style.color = 'var(--primary)';
                    a.innerText = r[0];
                    list.appendChild(a);
                });
                left.appendChild(list);
            }

            const btn = document.createElement('button');
            btn.className = 'mark-watched-btn';
            btn.style.padding = '6px 10px';
            btn.style.fontSize = '0.9rem';
            btn.innerText = done.includes(s.id) ? 'Bajarildi' : 'Belgilang';
            if(done.includes(s.id)) btn.classList.add('active');
            btn.onclick = () => {
                let curr = JSON.parse(localStorage.getItem('devPathDone') || '[]');
                if(curr.includes(s.id)){
                    curr = curr.filter(x=>x!==s.id);
                } else {
                    curr.push(s.id);
                }
                localStorage.setItem('devPathDone', JSON.stringify(curr));
                // visual pulse feedback
                btn.classList.add('pulse');
                btn.addEventListener('animationend', ()=>{ btn.classList.remove('pulse'); }, { once: true });
                render();
                showToast('O\'zgarish saqlandi', 'success');
            };

            div.appendChild(left);
            div.appendChild(btn);
            container.appendChild(div);
            // staggered reveal
            setTimeout(()=>{ div.classList.add('active'); }, idx * 80);
        });
    }

    function exportProgress(){
        const done = JSON.parse(localStorage.getItem('devPathDone') || '[]');
        const blob = new Blob([JSON.stringify({ done: done, timestamp: new Date().toISOString() }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'devpath-progress.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Progress eksport qilindi', 'success');
    }

    function importProgress(file){
        if(!file) return;
        const reader = new FileReader();
        reader.onload = (e)=>{
            try{
                const obj = JSON.parse(e.target.result);
                if(obj && Array.isArray(obj.done)){
                    localStorage.setItem('devPathDone', JSON.stringify(obj.done));
                    render();
                    showToast('Progress import qilindi', 'success');
                } else {
                    showToast('Fayl formati noto\'g\'ri', 'info');
                }
            }catch(err){
                showToast('Importda xatolik', 'info');
            }
        };
        reader.readAsText(file);
    }

    document.addEventListener('DOMContentLoaded', ()=>{
        render();
        const reset = document.getElementById('resetDevPath');
        if(reset) reset.onclick = ()=>{ localStorage.removeItem('devPathDone'); render(); showToast('Rejalaringiz qayta o\'rnatildi', 'info'); };
        const exp = document.getElementById('exportDevPath');
        if(exp) exp.onclick = exportProgress;
        const imp = document.getElementById('importDevPathInput');
        if(imp) imp.onchange = (ev)=>{ importProgress(ev.target.files && ev.target.files[0]); };
    });
})();
