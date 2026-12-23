/* Set the table: tap the dishes on a real photo of a Harris table and the pre-order fills up. */
window.FEATURE = (() => {
 const M = [['burger', ['Burger & fries', 'برجر وبطاطس'], 'g2.jpg', 21, 27], ['spag', ['Spaghetti', 'سباغيتي'], 'g4.jpg', 70, 19], ['salad', ['Feta salad', 'سلطة فيتا'], 'g3.jpg', 73, 40], ['pasta', ['Creamy pasta', 'باستا بالكريمة'], 'g3.jpg', 34, 61], ['pizza', ['Pizza', 'بيتزا'], 'g8.jpg', 71, 72], ['fajita', ['Sizzling fajita', 'فاهيتا'], 'g5.jpg'], ['quesa', ['Quesadilla & fries', 'كاساديا وبطاطس'], 'g6.jpg'], ['steak', ['Steak plate', 'طبق ستيك'], 'g1.jpg'], ['latte', ['Latte', 'لاتيه'], 'g9.jpg']];
 const q = { pizza: 1, burger: 1 };
 const list = i => M.filter(m => q[m[0]]).map(m => `${q[m[0]]} × ${m[1][i]}`);
 return KIT.feat({
  st: { guests: 3, seat: 'ter' },
  head: [['Set your table', 'جهّز طاولتك'], ['Tap what you want <em>on the table.</em>', 'اختر ما تريده <em>على الطاولة.</em>'], ['This is a real Harris table. Add dishes, tell us when, and we start cooking before you sit.', 'هذه طاولة حقيقية في هاريس. أضف الأطباق وحدد الوقت ونبدأ الطهي قبل جلوسك.']],
  html: k => `<div class="k-g hr-g"><div class="k-st hr-t"><img src="media/g3.jpg" alt="">${M.filter(m => m[3]).map(m => `<button type="button" class="hr-h" data-add="${m[0]}" style="left:${m[3]}%;top:${m[4]}%"><i>+</i><span>${k.tx(m[1])}</span></button>`).join('')}</div>
   <div class="hr-r"><div class="hr-m">${M.filter(m => !m[3]).map(m => `<button type="button" data-add="${m[0]}"><img src="media/${m[2]}" alt="" loading="lazy"><span>${k.tx(m[1])}</span><i>+</i></button>`).join('')}</div>
   <div class="k-card hr-c"><ul class="hr-l" id="hrL"></ul><div class="k-row"><span>${k.tx(['People', 'الأشخاص'])}</span>${k.num('guests', 1, 16)}${k.seg('seat', [['ter', ['Terrace', 'التراس']], ['in', ['Inside', 'الداخل']]])}</div>${k.form({ def: 0, times: ['13:00', '16:00', '19:00', '20:30', '22:00', '00:00'], btn: ['Book and pre-order', 'احجز واطلب مسبقًا'] })}</div></div></div>`,
  draw: k => {
   k.$$('#feature [data-add]').forEach(b => { const n = q[b.dataset.add] || 0; b.classList.toggle('on', n > 0); b.querySelector('i').textContent = n || '+'; });
   const L = M.filter(m => q[m[0]]); k.$('#hrL').innerHTML = L.length ? L.map(m => `<li><img src="media/${m[2]}" alt=""><b>${k.tx(m[1])}</b><span><button type="button" data-less="${m[0]}" aria-label="-">−</button>${q[m[0]]}<button type="button" data-add2="${m[0]}" aria-label="+">+</button></span></li>`).join('') : `<li class="mut">${k.tx(['Just a table, no pre-order', 'طاولة فقط بدون طلب مسبق'])}</li>`;
  },
  bind: k => { k.$('#feature .feat').onclick = e => { const a = e.target.closest('[data-add],[data-add2]'), l = e.target.closest('[data-less]'); if (a) { const d = a.dataset.add || a.dataset.add2; q[d] = Math.min(9, (q[d] || 0) + 1); } if (l) q[l.dataset.less]--; if (a || l) k.draw(); }; },
  rec: k => ({ services: [q.pizza ? 'pizza' : q.burger ? 'burger' : 'main'], guests: k.st.guests, seat: k.st.seat, pre: list(0).join(', ') }),
  msg: k => k.tx([`Table for ${k.st.guests}. ${list(0).join(', ')}`, `طاولة لعدد ${k.st.guests}. ${list(1).join('، ')}`])
 });
})();
