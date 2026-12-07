/* ===== EGASI UCHUN SOZLAMALAR ===== */
			const CFG = { tg: 'your_username', card: '8600 0000 0000 0000', owner: 'Ism Familiya' };
			/* ================================== */
			const $ = s => document.querySelector(s),
				r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
			const st = (k, d) => {
				try {
					const v = localStorage.getItem('rs_' + k);
					return v == null ? d : JSON.parse(v);
				} catch (e) {
					return d;
				}
			};
			const sv = (k, v) => {
				try {
					localStorage.setItem('rs_' + k, JSON.stringify(v));
				} catch (e) {}
			};
			const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
			const L = {
				uz: {
					til: 'Tillar',
					tez: 'Tezyoz',
					iq: 'IQ Test',
					kur: 'Kurslar',
					xiz: 'Xizmatlar',
					huj: 'Hujjatlar',
					das: 'Dasturlash',
					kod: 'Kod Editor',
					dos: 'Doska',
					rob: 'Robototexnika',
					soon: 'Tez kunlarda',
					s: 'Qidirish',
					d: 'Donat',
					h1: 'Kerakli vositalar bitta joyda.',
					h2: 'Ro‘yxatdan o‘tmasdan, bepul, brauzerda.',
				},
				ru: {
					til: 'Языки',
					tez: 'Скоропечать',
					iq: 'IQ Тест',
					kur: 'Курсы',
					xiz: 'Сервисы',
					huj: 'Документы',
					das: 'Программирование',
					kod: 'Редактор кода',
					dos: 'Доска',
					rob: 'Робототехника',
					soon: 'Скоро',
					s: 'Поиск',
					d: 'Донат',
					h1: 'Все нужные инструменты в одном месте.',
					h2: 'Без регистрации, бесплатно, в браузере.',
				},
				en: {
					til: 'Languages',
					tez: 'Typing',
					iq: 'IQ Test',
					kur: 'Courses',
					xiz: 'Tools',
					huj: 'Documents',
					das: 'Coding',
					kod: 'Code Editor',
					dos: 'Whiteboard',
					rob: 'Robotics',
					soon: 'Coming soon',
					s: 'Search',
					d: 'Donate',
					h1: 'All the tools you need, in one place.',
					h2: 'No sign-up, free, in your browser.',
				},
			};
			const NAV = [
				['til', '📖'],
				['tez', '⌨️'],
				['iq', '💡'],
				['kur', '🎓'],
				['xiz', '🧰'],
				['huj', '📄'],
				['das', '💻'],
				['kod', '🧪'],
				['dos', '✏️'],
				['rob', '🤖'],
			];
			let V = 'xiz',
				lg = st('lg', 'uz'),
				iv = null;
			const DEF =
				'<h1>Salom, dunyo!</h1>\n<button id="b">0</button>\n<script>\nlet n=0;\nb.onclick=()=>b.textContent=++n;\n<\/script>';
			let CODE = st('code', DEF);
			function go(k) {
				clearInterval(iv);
				V = k;
				document.body.classList.remove('open');
				render();
				window.scrollTo(0, 0);
			}
			function setLg(v) {
				lg = v;
				sv('lg', v);
				render();
			}
			function th() {
				const e = document.documentElement,
					d = e.dataset.theme ? e.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
				e.dataset.theme = d ? 'light' : 'dark';
				sv('th', e.dataset.theme);
			}
			function filt() {
				const q = $('#q').value.toLowerCase();
				document.querySelectorAll('.ni').forEach(b => (b.style.display = b.textContent.toLowerCase().includes(q) ? '' : 'none'));
				document.querySelectorAll('.tool').forEach(c => (c.style.display = c.dataset.n.includes(q) ? '' : 'none'));
			}
			function render() {
				const t = L[lg];
				$('#lg').value = lg;
				$('#q').placeholder = t.s;
				$('#dbtn').textContent = '💜 ' + t.d;
				$('#dc').textContent = CFG.card;
				$('#do').textContent = CFG.owner;
				$('#dt').href = 'https://t.me/' + CFG.tg;
				$('#nav').innerHTML = NAV.map(
					([k, i]) =>
						`<button class="ni${k === V ? ' on' : ''}" onclick="go('${k}')"><span>${i}</span><span>${t[k]}</span>${k === 'rob' ? `<small class="soon">${t.soon}</small>` : ''}</button>`,
				).join('');
				$('#main').innerHTML = VIEWS[V]();
				if (INIT[V]) INIT[V]();
				filt();
			}
			const TOOLS = `
<section class="card tool" data-n="kalkulyator calculator"><h3>🧮 Kalkulyator</h3><input id="c1" placeholder="12*(3+4)/2" inputmode="decimal"><button class="btn" onclick="T.calc()">Hisobla</button><div class="out" id="co"></div></section>
<section class="card tool" data-n="foiz percent"><h3>％ Foiz</h3><input id="p1" type="number" placeholder="Son"><input id="p2" type="number" placeholder="Foiz"><button class="btn" onclick="T.pct()">Hisobla</button><div class="out" id="po"></div></section>
<section class="card tool" data-n="taymer timer pomodoro"><h3>⏱ Taymer</h3><input id="tmin" type="number" value="25" min="1" aria-label="Daqiqa"><div class="out" id="tdisp">25:00</div><button class="btn" onclick="T.tm()">Boshlash</button></section>
<section class="card tool" data-n="parol password"><h3>🔐 Parol generatori</h3><input id="pl" type="number" value="14" min="6" max="40" aria-label="Uzunlik"><button class="btn" onclick="T.pw()">Yaratish</button><div class="out" id="pw"></div></section>
<section class="card tool" data-n="matn text so‘z"><h3>📝 Matn hisoblagich</h3><textarea id="tx" rows="3" oninput="T.tc()" placeholder="Matn yozing..."></textarea><div class="out" id="tc">0 so‘z, 0 belgi</div></section>
<section class="card tool" data-n="birlik unit convert"><h3>📏 Birlik o‘giruvchi</h3><input id="uv" type="number" placeholder="Qiymat" oninput="T.un()"><select id="us" onchange="T.un()">${['km → mil', 'kg → funt', '°C → °F', 'm → fut'].map((x, i) => `<option value="${i}">${x}</option>`).join('')}</select><div class="out" id="uo"></div></section>
<section class="card tool" data-n="tasodifiy random"><h3>🎲 Tasodifiy son</h3><input id="r1" type="number" value="1" aria-label="Dan"><input id="r2" type="number" value="100" aria-label="Gacha"><button class="btn" onclick="T.rn()">Son</button><button class="btn alt" onclick="T.coin()">Tanga</button><div class="out" id="ro"></div></section>
<section class="card tool" data-n="rang color"><h3>🎨 Rang kodi</h3><input id="cl" type="color" value="#0f766e" oninput="T.col()" style="height:48px"><div class="out" id="ch">#0F766E</div></section>`;
			const T = {
				calc() {
					const v = $('#c1').value;
					$('#co').textContent = /^[0-9+\-*\/().\s]+$/.test(v)
						? (() => {
								try {
									return String(Function('"use strict";return (' + v + ')')());
								} catch (e) {
									return 'Xato ifoda';
								}
							})()
						: 'Faqat raqam va + - * / ( )';
				},
				pct() {
					$('#po').textContent = String((+$('#p1').value * +$('#p2').value) / 100);
				},
				tm() {
					clearInterval(iv);
					let s = Math.max(1, +$('#tmin').value || 25) * 60;
					const d = () => {
						$('#tdisp').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
					};
					d();
					iv = setInterval(() => {
						s--;
						d();
						if (s <= 0) {
							clearInterval(iv);
							$('#tdisp').textContent = 'Vaqt tugadi!';
						}
					}, 1000);
				},
				pw() {
					const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*',
						n = Math.min(40, Math.max(6, +$('#pl').value || 14)),
						a = crypto.getRandomValues(new Uint32Array(n));
					$('#pw').textContent = [...a].map(x => c[x % c.length]).join('');
				},
				tc() {
					const v = $('#tx').value.trim();
					$('#tc').textContent = (v ? v.split(/\s+/).length : 0) + ' so‘z, ' + $('#tx').value.length + ' belgi';
				},
				un() {
					const x = +$('#uv').value,
						f = [x * 0.621371, x * 2.20462, (x * 9) / 5 + 32, x * 3.28084][$('#us').value];
					$('#uo').textContent = $('#uv').value === '' ? '' : f.toFixed(2);
				},
				rn() {
					let a = +$('#r1').value,
						b = +$('#r2').value;
					if (a > b) [a, b] = [b, a];
					$('#ro').textContent = r(Math.round(a), Math.round(b));
				},
				coin() {
					$('#ro').textContent = r(0, 1) ? 'Gerb' : 'Raqam';
				},
				col() {
					$('#ch').textContent = $('#cl').value.toUpperCase();
				},
			};
			/* Tillar */
			const TL = {
				en: [
					['apple', 'olma'],
					['book', 'kitob'],
					['water', 'suv'],
					['friend', 'do‘st'],
					['house', 'uy'],
					['school', 'maktab'],
					['teacher', 'o‘qituvchi'],
					['city', 'shahar'],
					['time', 'vaqt'],
					['work', 'ish'],
					['family', 'oila'],
					['love', 'sevgi'],
				],
				ru: [
					['яблоко', 'olma'],
					['книга', 'kitob'],
					['вода', 'suv'],
					['друг', 'do‘st'],
					['дом', 'uy'],
					['школа', 'maktab'],
					['учитель', 'o‘qituvchi'],
					['город', 'shahar'],
					['время', 'vaqt'],
					['работа', 'ish'],
					['семья', 'oila'],
					['любовь', 'sevgi'],
				],
			};
			const W = {
				l: 'en',
				i: 0,
				f: false,
				set(l) {
					W.l = l;
					W.i = 0;
					W.f = false;
					W.show();
				},
				mv(d) {
					const n = TL[W.l].length;
					W.i = (W.i + d + n) % n;
					W.f = false;
					W.show();
				},
				say() {
					try {
						const u = new SpeechSynthesisUtterance(TL[W.l][W.i][0]);
						u.lang = W.l === 'en' ? 'en-US' : 'ru-RU';
						speechSynthesis.speak(u);
					} catch (e) {}
				},
				show() {
					const w = TL[W.l][W.i];
					$('#wc').innerHTML =
						`<p class="mut">${W.i + 1} / ${TL[W.l].length}. Kartani bosing, tarjimasi chiqadi.</p><div class="big" role="button" tabindex="0" onclick="W.f=!W.f;W.show()">${W.f ? w[1] : w[0]}</div><button class="btn alt" onclick="W.mv(-1)">Oldingi</button><button class="btn alt" onclick="W.say()">🔊 Eshitish</button><button class="btn" onclick="W.mv(1)">Keyingi</button>`;
				},
			};
			/* Tezyoz */
			const TX = [
				'Bilim olish eng yaxshi sarmoyadir. Har kuni mashq qilsangiz natija albatta bilinadi.',
				'Vaqtni tejash uchun har bir kunni oldindan rejalashtirish kerak.',
				'Talabalar institutda yangi bilimlar va kasblar sirlarini egallaydilar.',
				'The quick brown fox jumps over the lazy dog near the river bank.',
			];
			const Z = {
				t: '',
				s: 0,
				d: false,
				paint(v) {
					$('#tt').innerHTML = [...Z.t]
						.map(
							(c, i) =>
								`<span class="${i < v.length ? (v[i] === c ? 'ok' : 'no') : i === v.length ? 'cur' : ''}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`,
						)
						.join('');
				},
				in() {
					if (Z.d) return;
					const v = $('#ti').value;
					if (!Z.s) {
						Z.s = Date.now();
						iv = setInterval(Z.tick, 250);
					}
					Z.paint(v);
					if (v.length >= Z.t.length) Z.end();
				},
				tick() {
					const l = 30 - (Date.now() - Z.s) / 1000;
					$('#tr').textContent = Math.max(0, Math.ceil(l)) + ' soniya qoldi';
					if (l <= 0) Z.end();
				},
				end() {
					Z.d = true;
					clearInterval(iv);
					const ta = $('#ti'),
						v = ta.value;
					ta.disabled = true;
					let c = 0;
					[...v].forEach((x, i) => {
						if (x === Z.t[i]) c++;
					});
					const el = Math.max(1, Math.min(30, (Date.now() - Z.s) / 1000));
					$('#tr').textContent =
						'Tezlik: ' +
						Math.round(c / 5 / (el / 60)) +
						' so‘z/daqiqa, aniqlik: ' +
						Math.round((c / Math.max(1, v.length)) * 100) +
						'%';
				},
			};
			/* IQ */
			const IQQ = [
				['2, 4, 8, 16, ?', ['24', '30', '32', '36'], 2],
				['3, 6, 9, 12, ?', ['14', '15', '16', '18'], 1],
				['Qaysi biri ortiqcha: olma, nok, sabzi, behi?', ['olma', 'nok', 'sabzi', 'behi'], 2],
				['1, 1, 2, 3, 5, 8, ?', ['11', '12', '13', '15'], 2],
				['Barcha A lar B, barcha B lar C bo‘lsa, barcha A lar qaysi?', ['C', 'faqat B', 'hech biri', 'D'], 0],
				['100, 50, 25, ?', ['10', '12,5', '15', '20'], 1],
				['Soat 3:15 da strelkalar orasidagi burchak necha gradus?', ['0°', '7,5°', '15°', '30°'], 1],
				['2, 6, 12, 20, 30, ?', ['38', '40', '42', '44'], 2],
			];
			const IQ = {
				i: 0,
				s: 0,
				a(j) {
					if (j === IQQ[IQ.i][2]) IQ.s++;
					IQ.i++;
					IQ.show();
				},
				show() {
					const n = IQQ.length,
						e = $('#iq');
					if (IQ.i >= n) {
						const p = IQ.s,
							m = p >= 7 ? 'A’lo natija' : p >= 5 ? 'Yaxshi natija' : p >= 3 ? 'O‘rtacha natija' : 'Ko‘proq mashq qiling';
						e.innerHTML = `<div class="card"><h3>${m}</h3><p>${p} / ${n} to‘g‘ri javob.</p><p class="mut">Bu ko‘ngil ochar test, rasmiy IQ o‘lchovi emas.</p><button class="btn" onclick="go('iq')">Qayta topshirish</button></div>`;
						return;
					}
					const q = IQQ[IQ.i];
					e.innerHTML =
						`<p class="mut">${IQ.i + 1} / ${n}</p><div class="bar"><i style="width:${(IQ.i / n) * 100}%"></i></div><h3>${q[0]}</h3>` +
						q[1].map((o, j) => `<button class="opt" onclick="IQ.a(${j})">${o}</button>`).join('');
				},
			};
			/* Kurslar */
			const CR = [
				['Ingliz tili (A1)', ['Alifbo va talaffuz', 'Salomlashish', 'Sonlar', 'Oila', 'Present Simple']],
				['Rus tili (A1)', ['Alifbo', 'Salomlashish', 'Sonlar', 'Oila', 'Fe’l shakllari']],
				['Matematika', ['Butun sonlar', 'Kasrlar', 'Foizlar', 'Tenglamalar', 'Geometriya']],
				['Dasturlash asoslari', ['HTML', 'CSS', 'JavaScript', 'Git', 'Mini loyiha']],
			];
			const K = {
				t(c, l) {
					const p = st('kur', {});
					p[c + '-' + l] = !p[c + '-' + l];
					sv('kur', p);
					render();
				},
			};
			/* Hujjatlar */
			const H = {
				sv() {
					sv('doc', { t: $('#dt2').value, b: $('#db').value });
				},
				cp() {
					const m = $('#dm');
					navigator.clipboard.writeText($('#dt2').value + '\n\n' + $('#db').value).then(
						() => (m.textContent = 'Nusxalandi'),
						() => (m.textContent = 'Nusxalab bo‘lmadi: matnni qo‘lda belgilab nusxalang'),
					);
				},
				clr() {
					sv('doc', { t: '', b: '' });
					render();
				},
			};
			/* Dasturlash */
			const SN = [
				['HTML tuzilishi', '<h1>Salom, dunyo!</h1>\n<p>Bu mening birinchi sahifam.</p>'],
				['CSS bilan bezash', '<style>\n h1{color:teal;font-family:sans-serif}\n</style>\n<h1>Chiroyli sarlavha</h1>'],
				['JavaScript tugma', DEF],
				['Python (faqat o‘qish uchun)', 'ism = input("Ismingiz: ")\nprint("Salom,", ism)'],
			];
			function openCode(i) {
				CODE = SN[i][1];
				sv('code', CODE);
				go('kod');
			}
			/* Kod editor */
			let ed = 0;
			const E = {
				in() {
					CODE = $('#ce').value;
					clearTimeout(ed);
					ed = setTimeout(() => {
						sv('code', CODE);
						E.run();
					}, 350);
				},
				run() {
					$('#cf').srcdoc = CODE;
				},
			};
			/* Doska */
			const D = {
				c: '#12201f',
				e: false,
				on: false,
				x: 0,
				y: 0,
				pt(ev) {
					const b = ev.target.getBoundingClientRect();
					return [((ev.clientX - b.left) * ev.target.width) / b.width, ((ev.clientY - b.top) * ev.target.height) / b.height];
				},
				col(c) {
					D.c = c;
					D.e = false;
				},
				er() {
					D.e = true;
				},
				clr() {
					const g = $('#cv').getContext('2d');
					g.fillStyle = '#fff';
					g.fillRect(0, 0, 900, 560);
				},
			};
			const VIEWS = {
				xiz: () =>
					`<div class="hero"><h2>${L[lg].h1}</h2><p class="mut">${L[lg].h2}</p><div class="chips"><span>Bepul</span><span>Brauzerda</span><span>8 ta vosita</span></div></div><div class="grid">${TOOLS}</div>`,
				til: () =>
					`<h2>${L[lg].til}</h2><div class="seg"><button class="btn alt" onclick="W.set('en')">Inglizcha</button><button class="btn alt" onclick="W.set('ru')">Ruscha</button></div><div id="wc"></div>`,
				tez: () =>
					`<h2>${L[lg].tez}</h2><p class="mut">30 soniya ichida matnni imkon qadar tez va xatosiz yozing. Vaqt birinchi harfdan boshlanadi.</p><div id="tt" class="tt"></div><textarea id="ti" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Shu yerga yozing..." oninput="Z.in()"></textarea><div id="tr" class="out"></div><button class="btn" onclick="go('tez')">Qayta boshlash</button>`,
				iq: () => `<h2>${L[lg].iq}</h2><div id="iq"></div>`,
				kur: () => {
					const p = st('kur', {});
					return (
						`<h2>${L[lg].kur}</h2><p class="mut">O‘quv rejangizdagi mavzularni belgilab boring. Progress shu qurilmada saqlanadi.</p><div class="grid">` +
						CR.map((c, ci) => {
							const n = c[1].filter((_, li) => p[ci + '-' + li]).length;
							return (
								`<section class="card tool" data-n="${c[0].toLowerCase()}"><h3>${c[0]}</h3><div class="bar"><i style="width:${(n / c[1].length) * 100}%"></i></div>` +
								c[1]
									.map(
										(l, li) =>
											`<label class="lesson"><input type="checkbox" ${p[ci + '-' + li] ? 'checked' : ''} onchange="K.t(${ci},${li})">${l}</label>`,
									)
									.join('') +
								`</section>`
							);
						}).join('') +
						`</div>`
					);
				},
				huj: () => {
					const d = st('doc', { t: '', b: '' });
					return `<h2>${L[lg].huj}</h2><p class="mut">Yozganingiz shu qurilmada avtomatik saqlanadi.</p><input id="dt2" value="${d.t.replace(/"/g, '&quot;')}" placeholder="Sarlavha" oninput="H.sv()" aria-label="Sarlavha"><textarea id="db" rows="14" placeholder="Matn yozing..." oninput="H.sv()" aria-label="Matn">${esc(d.b)}</textarea><button class="btn" onclick="H.cp()">Nusxalash</button><button class="btn alt" onclick="H.clr()">Tozalash</button><div class="out" id="dm"></div>`;
				},
				das: () =>
					`<h2>${L[lg].das}</h2><p class="mut">Boshlang‘ich namunalar. “Editorda ochish” tugmasi kodni Kod Editorga yuboradi.</p><div class="grid">` +
					SN.map(
						(s, i) =>
							`<section class="card tool" data-n="${s[0].toLowerCase()}"><h3>${s[0]}</h3><pre>${esc(s[1])}</pre>${i < 3 ? `<button class="btn" onclick="openCode(${i})">Editorda ochish</button>` : ''}</section>`,
					).join('') +
					`</div>`,
				kod: () =>
					`<h2>${L[lg].kod}</h2><div class="split"><textarea id="ce" spellcheck="false" autocapitalize="off" aria-label="Kod" oninput="E.in()"></textarea><iframe id="cf" sandbox="allow-scripts" title="Natija"></iframe></div>`,
				dos: () =>
					`<h2>${L[lg].dos}</h2><div class="tools">${['#12201f', '#c0392b', '#1d4ed8', '#15803d', '#f59e0b'].map(c => `<button class="sw" style="background:${c}" aria-label="Rang ${c}" onclick="D.col('${c}')"></button>`).join('')}<input type="range" id="sz" min="2" max="24" value="4" aria-label="Qalinlik"><button class="btn alt" style="margin:0" onclick="D.er()">O‘chirg‘ich</button><button class="btn alt" style="margin:0" onclick="D.clr()">Tozalash</button></div><canvas id="cv" width="900" height="560"></canvas>`,
				rob: () =>
					`<h2>${L[lg].rob}</h2><div class="card"><h3>${L[lg].soon}</h3><p class="mut">Bu bo‘lim hozircha tayyorlanmoqda.</p></div>`,
			};
			const INIT = {
				til() {
					W.set('en');
				},
				tez() {
					Z.t = TX[r(0, TX.length - 1)];
					Z.s = 0;
					Z.d = false;
					Z.paint('');
				},
				iq() {
					IQ.i = 0;
					IQ.s = 0;
					IQ.show();
				},
				kod() {
					$('#ce').value = CODE;
					E.run();
				},
				dos() {
					const c = $('#cv'),
						g = c.getContext('2d');
					D.clr();
					g.lineCap = 'round';
					g.lineJoin = 'round';
					c.onpointerdown = e => {
						D.on = true;
						c.setPointerCapture(e.pointerId);
						[D.x, D.y] = D.pt(e);
					};
					c.onpointermove = e => {
						if (!D.on) return;
						const [x, y] = D.pt(e);
						g.strokeStyle = D.e ? '#fff' : D.c;
						g.lineWidth = +$('#sz').value * (D.e ? 3 : 1);
						g.beginPath();
						g.moveTo(D.x, D.y);
						g.lineTo(x, y);
						g.stroke();
						D.x = x;
						D.y = y;
					};
					c.onpointerup = c.onpointercancel = () => {
						D.on = false;
					};
				},
			};
			try {
				const t = st('th', null);
				if (t) document.documentElement.dataset.theme = t;
			} catch (e) {}
			render();
