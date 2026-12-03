(function(){
  var root=document.documentElement;
  /* Draft notes toggle */
  var t=document.getElementById('toggleNotes');
  if(t)t.addEventListener('click',function(){
    var on=root.classList.toggle('hide-notes');
    t.textContent=on?'Show draft notes':'Hide draft notes';
    t.setAttribute('aria-pressed',on?'true':'false');
  });
  /* Full-screen menu */
  var mb=document.getElementById('menuBtn'), nv=document.getElementById('mainnav');
  function setMenu(o){
    if(o){var hb=document.querySelector('.hdr>.wrap').getBoundingClientRect().bottom;nv.style.paddingTop=Math.round(hb+36)+'px';}
    root.classList.toggle('menu-open',o);nv.classList.toggle('open',o);
    mb.setAttribute('aria-expanded',o?'true':'false');
    mb.querySelector('.mb-t').textContent=o?'Close':'Menu';
    if(o){var f=nv.querySelector('a');if(f)f.focus({preventScroll:true});}
  }
  if(mb&&nv){
    mb.addEventListener('click',function(){setMenu(!nv.classList.contains('open'));});
    nv.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){setMenu(false);mb.focus();}});
  }
  /* Programs dropdown */
  document.querySelectorAll('.dd').forEach(function(dd){
    var b=dd.querySelector('.dd-btn');
    b.addEventListener('click',function(e){e.stopPropagation();var o=dd.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
  });
  document.addEventListener('click',function(e){
    document.querySelectorAll('.dd.open').forEach(function(dd){if(!dd.contains(e.target)){dd.classList.remove('open');dd.querySelector('.dd-btn').setAttribute('aria-expanded','false');}});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.dd.open').forEach(function(dd){dd.classList.remove('open');dd.querySelector('.dd-btn').setAttribute('aria-expanded','false');});});

  /* Trial form (draft only) */
  var f=document.getElementById('trial');
  if(f){
    var age=document.getElementById('age-wrap'), msg=document.getElementById('form-msg');
    f.addEventListener('change',function(e){if(e.target.name==='who'){age.hidden=(e.target.value==='me');}});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var miss=['f-name','f-phone','f-email'].filter(function(id){return !document.getElementById(id).value.trim();});
      msg.hidden=false;
      if(miss.length){msg.textContent='Please add your name, phone and email.';document.getElementById(miss[0]).focus();return;}
      msg.textContent='Draft only: on the live site this books your free class and sends you a text.';
    });
    var q=new URLSearchParams(location.search).get('program');
    if(q&&window.GF_PROGRAMS&&GF_PROGRAMS[q]){var sel=document.getElementById('f-prog');[].forEach.call(sel.options,function(o){if(o.text.indexOf(GF_PROGRAMS[q].name)===0)sel.value=o.value||o.text;});}
  }

  /* Schedule, rendered from schedule-data.js (colours follow G-Force's own board) */
  var S=window.GF_SCHEDULE||[], CL=window.GF_CLASSES||{};
  var DAYS=[['Mon','Monday'],['Tue','Tuesday'],['Wed','Wednesday'],['Thu','Thursday'],['Fri','Friday'],['Sat','Saturday'],['Sun','Sunday']];
  function mins(t){var m=/(\d+):(\d+)\s*(AM|PM)/i.exec(t||'');if(!m)return 9999;var h=+m[1]%12;if(/pm/i.test(m[3]))h+=12;return h*60+(+m[2]);}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function span(c){ /* "8:00 – 9:00 AM", or "11:30 AM – 12:30 PM" when the half of the day changes */
    if(!c.start)return '';
    var a=/^(.*)\s(AM|PM)$/i.exec(c.start), b=/^(.*)\s(AM|PM)$/i.exec(c.end||'');
    if(!b)return esc(c.start);
    return a&&a[2]===b[2]?esc(a[1])+' – '+esc(c.end):esc(c.start)+' – '+esc(c.end);
  }
  function byTime(a,b){return mins(a.start)-mins(b.start);}
  function item(c){
    var k=CL[c.cls]||{name:c.cls,color:'white',page:'#'};
    var t=span(c);
    return '<a class="cls c-'+k.color+(k.ink?' i-'+k.ink:'')+'" href="'+k.page+'">'+(t?'<span class="cls-t">'+t+'</span>':'')+'<b>'+esc(k.name)+'</b>'+(k.sub?'<span class="cls-a">'+esc(k.sub)+'</span>':'')+'</a>';
  }
  var wk=document.getElementById('schedule'), tabs=document.getElementById('dayTabs');
  var today=(new Date().getDay()+6)%7, shown=today, filter='all';
  function renderWeek(){
    if(!wk)return;
    wk.innerHTML=DAYS.map(function(d,i){
      var list=S.filter(function(c){var g=(CL[c.cls]||{}).group;return c.day===d[0]&&(filter==='all'||g==='all'||g===filter);}).sort(byTime);
      return '<div class="day'+(i===shown?' on':'')+(i===today?' today':'')+'" id="day-'+d[0]+'" role="tabpanel" aria-labelledby="tab-'+d[0]+'"><h3>'+d[1]+(i===today?' <span class="today-tag">Today</span>':'')+'</h3>'+(list.length?list.map(item).join(''):'<p class="none">No classes</p>')+'</div>';
    }).join('');
  }
  if(tabs){
    tabs.innerHTML=DAYS.map(function(d,i){return '<button type="button" role="tab" id="tab-'+d[0]+'" aria-controls="day-'+d[0]+'" aria-selected="'+(i===shown)+'"'+(i===today?' class="today"':'')+'>'+d[0]+'</button>';}).join('');
    tabs.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      shown=[].indexOf.call(tabs.children,b);
      [].forEach.call(tabs.children,function(x,i){x.setAttribute('aria-selected',String(i===shown));});
      renderWeek();
    });
  }
  renderWeek();
  document.querySelectorAll('.fchip').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.fchip').forEach(function(x){x.setAttribute('aria-pressed','false');});
      b.setAttribute('aria-pressed','true');filter=b.getAttribute('data-f');renderWeek();
    });
  });
  /* "Class times" on a program page: that program's classes, grouped by day */
  document.querySelectorAll('.sched-mini').forEach(function(el){
    var id=el.getAttribute('data-program');
    var rows=DAYS.map(function(d){
      var list=S.filter(function(c){var k=CL[c.cls];return c.day===d[0]&&k&&k.programs.indexOf(id)>-1;}).sort(byTime);
      if(!list.length)return '';
      return '<li><b>'+d[1]+'</b>'+list.map(function(c){var k=CL[c.cls];return '<span class="mini-c c-'+k.color+'"><span class="mini-t">'+span(c)+'</span> '+esc(k.name)+(k.sub&&k.sub!=='45 mins'&&k.sub!=='Ages 3–5'?' <i>('+esc(k.sub)+')</i>':'')+'</span>';}).join('')+'</li>';
    }).join('');
    el.innerHTML=rows?'<ul class="mini">'+rows+'</ul>':'<p>Class times coming soon.</p>';
  });
})();

/* Coach profile pop-ups */
(function(){
  var root=document.documentElement;
  document.querySelectorAll('.coach-open').forEach(function(b){
    b.addEventListener('click',function(){
      var d=document.getElementById('coach-'+b.getAttribute('data-coach'));
      if(!d||typeof d.showModal!=='function')return;
      d._opener=b;root.classList.add('dlg-open');d.showModal();
      var body=d.querySelector('.dlg-body, .dlg-grid');if(body)body.scrollTop=0;
    });
  });
  document.querySelectorAll('.coach-dlg').forEach(function(d){
    d.addEventListener('close',function(){root.classList.remove('dlg-open');if(d._opener)d._opener.focus({preventScroll:true});});
    d.addEventListener('click',function(e){
      if(e.target===d||e.target.closest('.dlg-x')){d.close();return;}
      var a=e.target.closest('a');
      if(a&&(a.getAttribute('href')||'').charAt(0)==='#'){root.classList.remove('dlg-open');d._opener=null;d.close();}
    });
  });
})();
