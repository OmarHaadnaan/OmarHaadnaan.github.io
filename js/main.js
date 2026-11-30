// Omar Abdiaziz Ali — Portfolio scripts
(() => {
  const GH='https://github.com/OmarHaadnaan/';
  const ghIcon='<svg class="ico" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>';

  // Featured projects: realistic screen mockups (images come from each app's own assets)
  const P='images/projects/';
  const star='<svg viewBox="0 0 24 24" class="st"><polygon points="12 2 15 9 22 9.3 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9.3 9 9"/></svg>';
  const featured=[
    {n:'Roomly – Hotel Booking',r:'Roomly-Hotel-Booking-App',d:'Find and book hotel rooms from your phone: browse rooms, see details and confirm a booking.',st:['Flutter','Dart','Firebase'],g:'linear-gradient(160deg,#1d4ed8,#38bdf8)',
     a:`<div class="sc"><div class="hd"><small>Find your</small><b>Perfect stay</b></div><div class="srch">Search hotels…</div>
        <div class="hcard"><div class="im" style="background-image:url(${P}hotel.jpg)"></div><div class="tx"><b>City Tower Hotel</b><span>Mogadishu · ${star} 4.8</span><em>$85<small>/night</small></em></div></div>
        <div class="hcard"><div class="im" style="background-image:url(${P}hotel.jpg);background-position:30% 70%"></div><div class="tx"><b>Lido Beach Suites</b><span>Lido · ${star} 4.6</span><em>$70<small>/night</small></em></div></div></div>`,
     b:`<div class="sc"><div class="big" style="background-image:url(${P}hotel.jpg)"></div><div class="pad"><b class="t">Deluxe Room</b><span class="m">${star} 4.8 · 2 guests · Wi-Fi</span><p class="lns"><i></i><i></i><i class="h"></i></p><div class="row2"><em>$85<small>/night</small></em><span class="cta" style="background:#0ea5e9">Book now</span></div></div></div>`},
    {n:'E-commerce App',r:'ecommerappwithsuperbase',d:'A shopping app with product catalogue, cart and orders, using Supabase for the database and login.',st:['Flutter','Supabase'],g:'linear-gradient(160deg,#047857,#34d399)',
     a:`<div class="sc"><div class="hd"><small>Hello 👋</small><b>Shop now</b></div><div class="chips"><span class="on" style="background:#10b981">All</span><span>Shoes</span><span>Bags</span></div>
        <div class="pgrid2">${[['#d1fae5','Sneakers','$49','M3 17h18l-2-6-5-2-3 3H5z'],['#fde68a','Watch','$89','M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM9 2h6M9 22h6'],['#e0e7ff','Backpack','$35','M6 8h12v13H6zM9 8V5h6v3'],['#fce7f3','Headset','$59','M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z']].map(([c,t,pr,ic])=>`<div class="pc"><div class="pi" style="background:${c}"><svg viewBox="0 0 24 24"><path d="${ic}"/></svg></div><b>${t}</b><em>${pr}</em></div>`).join('')}</div></div>`,
     b:`<div class="sc"><div class="bar2">My Cart</div>${[['#d1fae5','Sneakers','$49'],['#fde68a','Watch','$89'],['#e0e7ff','Backpack','$35']].map(([c,t,pr])=>`<div class="ci"><span style="background:${c}"></span><b>${t}<small>Qty 1</small></b><em>${pr}</em></div>`).join('')}<div class="tot"><span>Total</span><b>$173</b></div><span class="cta full" style="background:#10b981">Checkout</span></div>`},
    {n:'Community Forum App',r:'Reddit_clone_with_flutter_firebase_riverpod_as_state_management',d:'A Reddit-style community app: join communities, write posts and interact, with Riverpod state management.',st:['Flutter','Firebase','Riverpod'],g:'linear-gradient(160deg,#c2410c,#fb923c)',
     a:`<div class="sc"><div class="bar2">Communities</div>${[['#f97316','Flutter Devs','12.4k members'],['#3b82f6','Somali Tech','8.1k members'],['#10b981','Firebase Help','5.3k members'],['#a855f7','UI Design','3.9k members']].map(([c,t,m])=>`<div class="cm"><span style="background:${c}">${t[0]}</span><b>${t}<small>${m}</small></b><i>Join</i></div>`).join('')}</div>`,
     b:`<div class="sc"><div class="bar2">Flutter Devs</div><div class="post"><div class="au"><span style="background:#f97316">O</span>Omar · 2h</div><b>How do you manage state with Riverpod?</b><p class="lns"><i></i><i class="h"></i></p><div class="votes">▲ 128 &nbsp;·&nbsp; 💬 34</div></div><div class="post"><div class="au"><span style="background:#3b82f6">A</span>Amina · 5h</div><b>My first Flutter app is live!</b><div class="votes">▲ 96 &nbsp;·&nbsp; 💬 21</div></div></div>`},
    {n:'Real-time Chat App',r:'chat_App_with_Firebase',d:'Sign in and message other users instantly, with live updates powered by Firebase.',st:['Flutter','Firebase'],g:'linear-gradient(160deg,#6d28d9,#a78bfa)',
     a:`<div class="sc"><div class="bar2" style="background:#7c3aed;color:#fff">Chats</div>${[['#7c3aed','Ahmed','See you tomorrow!','9:41'],['#0ea5e9','Hodan','Thanks 🙏','9:30'],['#f59e0b','Team Dev','Build passed ✅','8:12'],['#10b981','Yusuf','Call me later','Yesterday']].map(([c,t,m,tm])=>`<div class="cm"><span style="background:${c}">${t[0]}</span><b>${t}<small>${m}</small></b><i class="tm">${tm}</i></div>`).join('')}</div>`,
     b:`<div class="sc chatbg" style="background-image:url(${P}chat-bg.jpg)"><div class="bar2" style="background:#7c3aed;color:#fff">Ahmed</div><div class="bub in">Salaam! Are you coming?</div><div class="bub out">Yes, on my way 🚗</div><div class="bub in">Great, see you</div><div class="bub out">See you tomorrow!</div><div class="inp">Message…</div></div>`},
    {n:'Vehicle Registration',r:'VehicleRegisterAppWithAdmin',d:'Register vehicles from the app, with a separate admin panel to review and manage records.',st:['Flutter','Firebase'],g:'linear-gradient(160deg,#0f766e,#2dd4bf)',
     a:`<div class="sc"><div class="bar2" style="background:#14b8a6;color:#fff">Register Vehicle</div><div class="pad">${['Owner name|Ali Hassan','Plate number|BN 4521','Model|Toyota Vitz','Year|2018'].map(x=>{const[l,v]=x.split('|');return `<label class="fl"><small>${l}</small><span>${v}</span></label>`}).join('')}<span class="cta full" style="background:#14b8a6">Submit</span></div></div>`,
     b:`<div class="sc"><div class="bar2" style="background:#0f766e;color:#fff">Admin Panel</div>${[['BN 4521','Toyota Vitz','ok'],['BN 3307','Honda Fit','wait'],['BN 9910','Suzuki Swift','ok'],['BN 1288','Nissan Note','wait']].map(([p,m,s])=>`<div class="cm"><span style="background:#ccfbf1;color:#0f766e">🚗</span><b>${p}<small>${m}</small></b><i class="${s}">${s==='ok'?'Approved':'Pending'}</i></div>`).join('')}</div>`},
    {n:'Book Search App',r:'BookSearchApp-with-Google-Books-API',d:'Search millions of books and open their details using the Google Books API.',st:['Flutter','REST API'],g:'linear-gradient(160deg,#9f1239,#fb7185)',
     a:`<div class="sc"><div class="hd"><small>Discover</small><b>Books</b></div><div class="srch">Search “programming”</div><div class="books"><div style="background-image:url(${P}book1.jpg)"></div><div style="background-image:url(${P}book2.jpg)"></div><div style="background-image:url(${P}book2.jpg);background-position:right"></div><div style="background-image:url(${P}book1.jpg);background-position:bottom"></div></div></div>`,
     b:`<div class="sc"><div class="bkd"><div class="cv" style="background-image:url(${P}book2.jpg)"></div></div><div class="pad"><b class="t">The World of Books</b><span class="m">${star} 4.5 · 320 pages</span><p class="lns"><i></i><i></i><i class="h"></i></p><span class="cta full" style="background:#e11d48">Read preview</span></div></div>`}
  ];
  document.getElementById('pgrid').innerHTML=featured.map(f=>`
    <article class="p-card rv">
      <div class="p-visual" style="background:${f.g}"><div class="phone">${f.a}</div><div class="phone up">${f.b}</div></div>
      <div class="p-body"><p class="kind">Mobile app</p><h3>${f.n}</h3><p>${f.d}</p>
        <div class="p-foot"><ul class="stack">${f.st.map(x=>`<li>${x}</li>`).join('')}</ul><a href="${GH+f.r}" target="_blank" rel="noopener" aria-label="${f.n} on GitHub">${ghIcon}</a></div>
      </div>
    </article>`).join('');

  const more=[
    ['Weather App','Weather-App','Live weather data from the OpenWeather API.','<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>'],
    ['Notes App','NoteApp-With-realTime-Database','Notes that save and sync instantly with a real-time database.','<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>'],
    ['Tasbeeh Counter','Taspeeh-App','A simple, clean app for counting dhikr.','<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>']
  ];
  document.getElementById('more').innerHTML=more.map(([n,r,d,i])=>`
    <a class="m-card rv" href="${GH+r}" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 24 24">${i}</svg><div><h4>${n}</h4><p>${d}</p></div></a>`).join('');

  const awards=[
    ['2023','8th Award: Certificate of Appreciation','SIMAD University, Faculty of Computing, for superior exam results.'],
    ['2024','PyCon Somalia 2024','Participant in the two-day conference and hackathon in Mogadishu.'],
    ['2024','Ramadan Coding Challenge','Competitor, MTI Institute: "Coding for a Greener Future".'],
    ['2024','5th Leadership & Innovation Summit','Participant, supported by the Office of the President of Somalia.'],
    ['2022','Mobile App Development Training','Certificate of Completion, SIMAD Center for Research and Development.'],
    ['2022','C++ & HTML5 Foundation','Online course certificates from Great Learning and HTML5 Foundation.']
  ];
  const esc=s=>s.replace(/&/g,'&amp;');
  document.getElementById('agrid').innerHTML=awards.map(([y,t,d])=>`<div class="a-card rv"><p class="yr">${y}</p><h4>${esc(t)}</h4><p>${d}</p></div>`).join('');

  // Typing role
  const el=document.getElementById('typed');
  const roles=['Full-Stack Software Engineer','Flutter Mobile Developer','Node.js Back-end Developer','#1 CS Graduate, SIMAD University'];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    let w=0,i=roles[0].length,del=true;
    const tick=()=>{
      el.textContent=roles[w].slice(0,i);
      if(del){ if(--i<0){del=false;w=(w+1)%roles.length;i=0;return setTimeout(tick,300);} return setTimeout(tick,30); }
      if(++i>roles[w].length){del=true;i=roles[w].length;return setTimeout(tick,1900);} setTimeout(tick,65);
    };
    setTimeout(tick,2400);
  }

  // Reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll('.rv').forEach((el,k)=>{el.style.transitionDelay=(el.closest('.hero')?k*0.08:0)+'s';io.observe(el)});

  // Header + active link
  const hdr=document.getElementById('hdr'),navLinks=[...document.querySelectorAll('.links a:not(.btn)')];
  const onScroll=()=>{
    hdr.classList.toggle('solid',scrollY>20);
    let cur='';document.querySelectorAll('section[id]').forEach(s=>{if(scrollY>=s.offsetTop-120)cur=s.id});
    navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
  };
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile menu
  const links=document.getElementById('links');
  document.getElementById('menuBtn').addEventListener('click',()=>links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
