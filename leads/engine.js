/* Поиск клиентов прямо в браузере: OpenStreetMap → контакты → первое сообщение. Без сервера. */
window.LeadEngine = (() => {
const ME = {name:'', site:'', price:'', days:'', fem:false};
// «нашёл» → «нашла», если пишет девушка
const FEM = [['Натрапив','Натрапила'],['знайшов','знайшла'],['побачив','побачила'],['Подивився','Подивилася'],['помітив','помітила'],['Хотів ','Хотіла '],
  ['Наткнулся','Наткнулась'],['нашёл','нашла'],['увидел','увидела'],['Посмотрел','Посмотрела'],['заметил','заметила'],['Хотел ','Хотела ']];
// ключ: [фильтры OSM, UA, RU, слово UA, слово RU]
const CATS = {
  dentist:[['amenity=dentist'],'Стоматологія','Стоматология','стоматології','стоматологии'],
  clinic:[['amenity=clinic','amenity=doctors'],'Клініка','Клиника','клініки','клиники'],
  beauty:[['shop=beauty','shop=hairdresser','shop=cosmetics'],'Краса','Красота','салону','салона'],
  cafe:[['amenity=cafe'],"Кав'ярня",'Кофейня',"кав'ярні",'кофейни'],
  food:[['amenity=restaurant','amenity=fast_food','shop=bakery','shop=confectionery'],'Їжа','Еда','закладу','заведения'],
  fitness:[['leisure=fitness_centre','leisure=sports_centre'],'Спорт','Спорт','залу','зала'],
  auto:[['shop=car_repair','shop=tyres','amenity=car_wash'],'Авто','Авто','автосервісу','автосервиса'],
  flowers:[['shop=florist'],'Квіти','Цветы','квіткового магазину','цветочного магазина'],
  vet:[['amenity=veterinary','shop=pet','shop=pet_grooming'],'Тварини','Животные','бізнесу для тварин','бизнеса для животных'],
  workwear:[['shop=workwear','shop=safety_equipment','clothes=workwear','~(С|с)пец[ -]?(одяг|одежд|взутт|обув|івк)|СПЕЦ(ОДЯГ|ОДЕЖД)|(Р|р)обоч(ий одяг|е взуття)|(Р|р)абочая (одежда|обувь)|(W|w)orkwear'],'Спецодяг','Спецодежда','магазину спецодягу','магазина спецодежды'],
  shop:[['shop=clothes','shop=shoes','shop=jewelry','shop=gift','shop=furniture'],'Магазин','Магазин','магазину','магазина'],
  repair:[['craft=electronics_repair','shop=mobile_phone','shop=computer','craft=shoemaker','shop=dry_cleaning'],'Ремонт','Ремонт','сервісу','сервиса'],
  study:[['amenity=language_school','amenity=driving_school','amenity=music_school','amenity=prep_school'],'Навчання','Обучение','школи','школы'],
  hotel:[['tourism=hotel','tourism=hostel','tourism=guest_house'],'Житло','Жильё','готелю','отеля'],
};
const MIRRORS = ['https://ovp.dresel.systems/api/interpreter','https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter'];
const MOBILE = new Set('39 50 63 66 67 68 73 91 92 93 94 95 96 97 98 99'.split(' '));
const RX_SOCIAL = /^https?:\/\/([^/]*\.)?(instagram\.com|facebook\.com|fb\.com|t\.me|telegram\.me|tiktok\.com|linktr\.ee|taplink\.(cc|at|ws)|goo\.gl|g\.page|youtube\.com|olx\.ua|google\.com\/maps)/i;
const RX_TG = /(?:t\.me|telegram\.me)\/(?!share|joinchat|addstickers|s\/)([A-Za-z0-9_+]{4,64})/i;
const RX_IG = /instagram\.com\/(?!p\/|reel\/|explore|accounts|stories)([A-Za-z0-9_.]{2,30})/i;
const RX_FB = /(?:facebook|fb)\.com\/(?!sharer|plugins|profile\.php|groups|pages|share)([A-Za-z0-9_.\-]{3,60})/i;

// недостатки, которые отмечаются кнопками: [ключ, кнопка, UA, RU]
const ISSUES = [
  ['dead','Не открывается','сайт зараз не відкривається','сайт сейчас не открывается'],
  ['mobile','Плохо на телефоне','з телефону сайтом незручно користуватися','с телефона сайтом неудобно пользоваться'],
  ['old','Старый дизайн','дизайн виглядає застарілим','дизайн выглядит устаревшим'],
  ['slow','Долго грузится','сайт довго вантажиться','сайт долго грузится'],
  ['contact','Трудно написать','складно знайти, як швидко подзвонити чи написати','сложно найти, как быстро позвонить или написать'],
  ['price','Нет цен','не видно цін на послуги','не видно цен на услуги'],
];

function phone(raw){
  const d = String(raw || '').replace(/\D/g, '');
  if (/^380\d{9}$/.test(d)) return '+' + d;
  if (/^80\d{9}$/.test(d)) return '+3' + d;
  if (/^0\d{9}$/.test(d)) return '+38' + d;
  return null;
}
const isMobile = p => MOBILE.has(p.slice(4, 6));
function handle(v, rx){
  if (!v) return null;
  v = v.split(';')[0].trim();
  const m = rx.exec(v);
  if (m) return m[1].replace(/^\.+|\.+$/g, '');
  v = v.replace(/^@/, '').replace(/\/$/, '');
  return /^[A-Za-z0-9_.]{2,64}$/.test(v) ? v : null;
}
function normUrl(u){
  if (!u) return null;
  u = u.split(';')[0].trim();
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { return new URL(u).href; } catch (e) { return null; }
}

function query(box, cats){
  // «~…» ищет по названию среди магазинов, мастерских и офисов
  const parts = cats.flatMap(k => CATS[k][0]).flatMap(f => {
    if (f[0] === '~') return ['shop', 'craft', 'office'].map(k => `nwr["${k}"]["name"~"${f.slice(1)}"];`);
    const [k, v] = f.split('='); return [`nwr["${k}"="${v}"]["name"];`];
  });
  return `[out:json][timeout:90][bbox:${box.join(',')}];(${parts.join('')});out center tags;`;
}

/* границы города прямоугольником: юг, запад, север, восток */
async function cityBox(city, signal){
  if (/^(київ|киев|kyiv|kiev)$/i.test(city.trim())) return [50.21, 30.23, 50.59, 30.83];
  const q = new URLSearchParams({q:city, format:'json', limit:1, countrycodes:'ua', featureType:'settlement'});
  let d;
  try { d = await timed('https://nominatim.openstreetmap.org/search?' + q, {json:true}, 20000, signal); }
  catch (e) { if (signal.aborted) throw e; throw new Error('не смог найти город на карте'); }
  if (!d.length) throw new Error(`не нашёл город «${city}» в Украине`);
  const [s, n, w, e] = d[0].boundingbox.map(Number);
  return [s, w, n, e];
}

async function timed(url, opt, ms, signal){
  const c = new AbortController(), stop = () => c.abort();
  if (signal) { if (signal.aborted) stop(); signal.addEventListener('abort', stop); }
  const t = setTimeout(stop, ms);
  try { const r = await fetch(url, {...opt, signal:c.signal}); return opt.json ? await handleJson(r) : r; }
  finally { clearTimeout(t); if (signal) signal.removeEventListener('abort', stop); }
}
async function handleJson(r){
  if (!r.ok) throw new Error('код ' + r.status);
  const d = await r.json();
  if (d.remark && /error|timed out/i.test(d.remark) && !(d.elements || []).length) throw new Error('карта перегружена');
  return d;
}

async function osm(city, cats, progress, signal){
  progress({stage:'osm', msg:'Ищу город…'});
  const body = new URLSearchParams({data:query(await cityBox(city, signal), cats)});
  for (let i = 0; i < MIRRORS.length; i++) {
    progress({stage:'osm', msg:i ? `Карта занята, пробую запасной сервер (${i + 1} из ${MIRRORS.length})…` : 'Ищу бизнесы на карте, это до минуты…'});
    try { return (await timed(MIRRORS[i], {method:'POST', body, json:true}, 100000, signal)).elements || []; }
    catch (e) { if (signal.aborted) throw e; }
  }
  throw new Error('серверы карты сейчас не отвечают');
}

function catOf(t, cats){
  for (const k of [...cats, ...Object.keys(CATS)])
    if (CATS[k][0].some(f => {
      if (f[0] === '~') return !!(t.shop || t.craft || t.office) && new RegExp(f.slice(1)).test(t.name);
      const [a, b] = f.split('='); return t[a] === b;
    })) return k;
  return cats[0];
}
function fromOsm(el, cats){
  const t = el.tags || {}, g = (...ks) => { for (const k of ks) if (t[k]) return t[k]; return null; };
  const phones = [...new Set([g('contact:phone','phone'), g('contact:mobile','mobile')].filter(Boolean).join(';').split(/[;,]/).map(phone).filter(Boolean))];
  const l = {
    id:`osm:${el.type[0]}${el.id}`, name:t.name, cat:catOf(t, cats),
    address:[g('addr:street'), g('addr:housenumber')].filter(Boolean).join(', ') || g('addr:full'),
    lat:el.lat ?? el.center?.lat ?? null, lon:el.lon ?? el.center?.lon ?? null,
    hours:g('opening_hours'), phones, email:g('contact:email','email'),
    website:g('contact:website','website','url'),
    tg:handle(g('contact:telegram','telegram'), RX_TG), ig:handle(g('contact:instagram','instagram'), RX_IG),
    fb:handle(g('contact:facebook','facebook'), RX_FB), viber:phone(g('contact:viber','viber')), src:{},
  };
  for (const k of ['tg','ig','viber']) if (l[k]) l.src[k] = 'osm';
  const url = normUrl(l.website);
  l.site = {status:'none', issues:[], url, final:null, builder:null, secs:null};
  if (url && RX_SOCIAL.test(url)) {
    l.site.status = 'social'; l.site.issues = ['вместо сайта — ссылка на соцсеть'];
    for (const [k, rx] of [['ig',RX_IG],['tg',RX_TG],['fb',RX_FB]]) { const m = rx.exec(url); if (m && !l[k]) { l[k] = m[1]; l.src[k] = 'osm'; } }
  } else if (url) l.site.status = 'unk';
  return l;
}

function channels(l){
  const ch = [], mob = l.phones.filter(isMobile), src = l.src || {};
  const add = (type, label, url, sure, s) => ch.push({type, label, url, sure, src:s});
  if (l.tg) add('tg', l.tg[0] === '+' ? l.tg : '@' + l.tg, 'https://t.me/' + l.tg, true, src.tg);
  else if (mob[0]) add('tg', mob[0], 'https://t.me/' + mob[0], false, 'phone');
  if (l.ig) add('ig', '@' + l.ig, 'https://ig.me/m/' + l.ig, true, src.ig);
  if (l.viber) add('viber', l.viber, 'viber://chat?number=' + encodeURIComponent(l.viber), true, src.viber);
  else if (mob[0]) add('viber', mob[0], 'viber://chat?number=' + encodeURIComponent(mob[0]), false, 'phone');
  if (l.email) add('email', l.email, 'mailto:' + l.email, true, 'osm');
  if (l.fb) add('fb', l.fb, 'https://m.me/' + l.fb, true, 'osm');
  for (const p of l.phones) add('phone', p, 'tel:' + p, true, 'osm');
  const o = {tg:0, ig:1, viber:2, email:3, fb:4, phone:5};
  return ch.sort((a, b) => (a.type === 'phone') - (b.type === 'phone') || b.sure - a.sure || o[a.type] - o[b.type]);
}

function score(l){
  let s = {none:60, social:60, broken:55, weak:40, meh:20, unk:20, ok:0}[l.site.status];
  const ch = l.channels, m = c => ['tg','ig','viber'].includes(c.type);
  s += ch.some(c => c.sure && m(c)) ? 25 : ch.some(m) ? 15 : ch.length ? 5 : -40;
  if (l.ig) s += 5;
  if (['dentist','clinic','beauty','auto','hotel','study'].includes(l.cat)) s += 8;
  if (l.hours) s += 2;
  return s;
}

function message(l, lang){
  const ua = lang === 'ua', c = CATS[l.cat] || CATS.shop, w = ua ? c[3] : c[4], n = '\u0001', st = l.site.status;
  const pts = ISSUES.filter(i => (l.marks || []).includes(i[0]) && i[0] !== 'dead').map(i => ua ? i[2] : i[3]);
  let b;
  if (st === 'none') {
    b = ua ? `Натрапив на «${n}» на карті й ${l.ig ? 'знайшов тільки ваш Instagram, а сайту не побачив' : 'не знайшов у вас сайту'}. Сайт для ${w} — це місце, де людина з Google одразу бачить послуги, ціни, адресу і може записатися чи написати в один клік.`
           : `Наткнулся на «${n}» на карте и ${l.ig ? 'нашёл только ваш Instagram, а сайта не увидел' : 'не нашёл у вас сайта'}. Сайт для ${w} — это место, где человек из Google сразу видит услуги, цены, адрес и может записаться или написать в один клик.`;
  } else if (st === 'social') {
    b = ua ? `Подивився «${n}»: замість сайту на карті стоїть посилання на соцмережу. Людям, які шукають у Google, зручніше, коли є нормальна сторінка з цінами й контактами.`
           : `Посмотрел «${n}»: вместо сайта на карте стоит ссылка на соцсеть. Людям, которые ищут в Google, удобнее, когда есть нормальная страница с ценами и контактами.`;
  } else if (st === 'broken') {
    b = ua ? `Хотів подивитися сайт «${n}», але він у мене не відкрився. Якщо так і в інших, люди з карти чи Google можуть іти до конкурентів. Можу зробити новий.`
           : `Хотел посмотреть сайт «${n}», но он у меня не открылся. Если так и у других, люди с карты или из Google могут уходить к конкурентам. Могу сделать новый.`;
  } else if (pts.length) {
    b = ua ? `Подивився сайт «${n}» і помітив: ${pts.join('; ')}. Через це можна втрачати частину заявок. Можу це виправити або зробити новий сайт.`
           : `Посмотрел сайт «${n}» и заметил: ${pts.join('; ')}. Из-за этого можно терять часть заявок. Могу это исправить или сделать новый сайт.`;
  } else {
    b = ua ? `Бачу, що у «${n}» вже є сайт. Якщо думаєте його оновити, можу зробити сучасний і зручний з телефону.`
           : `Вижу, что у «${n}» уже есть сайт. Если думаете его обновить, могу сделать современный и удобный с телефона.`;
  }
  if (ME.fem) for (const [m, f] of FEM) b = b.split(m).join(f);
  b = b.split('\u0001').join(l.name);
  const cost = ME.price ? (ua ? `від ${ME.price}` : `от ${ME.price}`) : '';
  let days = ME.days;
  for (const [u, r] of [['днів','дней'],['дні','дня'],['тижнів','недель'],['тижні','недели'],['тиждень','неделю'],['місяць','месяц']]) days = ua ? days.split(r).join(u) : days.split(u).join(r);
  const facts = [ME.site && (ua ? `Мої роботи: ${ME.site}.` : `Мои работы: ${ME.site}.`),
    cost && (ua ? `Сайт коштує ${cost}${days ? `, роблю за ${days}` : ''}.` : `Сайт стоит ${cost}${days ? `, делаю за ${days}` : ''}.`),
    !cost && ME.days && (ua ? `Роблю за ${days}.` : `Делаю за ${days}.`)].filter(Boolean).join(' ');
  const works = facts ? facts + '\n\n' : '';
  return ua
    ? `Добрий день! Мене звати ${ME.name}, я роблю сайти для малого бізнесу.\n\n${b}\n\n${works}Якщо цікаво, можу показати, як міг би виглядати ваш сайт. Кому краще про це написати?`
    : `Добрый день! Меня зовут ${ME.name}, я делаю сайты для малого бизнеса.\n\n${b}\n\n${works}Если интересно, могу показать, как мог бы выглядеть ваш сайт. Кому лучше об этом написать?`;
}

/* как выйти на того, кто решает: через контакт, который бизнес сам опубликовал */
function owner(l, lang){
  const n = l.name, me = ME.name, wrote = ME.fem ? ['писала', 'писала'] : ['писав', 'писал'];
  return lang === 'ua' ? [
    ['Коротко', `Добрий день! Підкажіть, будь ласка, з ким можна поговорити щодо сайту для «${n}»?`],
    ['С представлением', `Добрий день! Мене звати ${me}, я роблю сайти для малого бізнесу. Маю пропозицію для «${n}». Підкажіть, будь ласка, хто у вас вирішує такі питання: власник чи хтось інший? Як із ним краще зв'язатися?`],
    ['Попросить передать', `Добрий день! Мене звати ${me}, я роблю сайти. Передайте, будь ласка, власнику «${n}»: можу показати, як міг би виглядати ваш сайт. Якщо цікаво, нехай напише сюди, я на зв'язку.`],
    ['Если ответил администратор', `Дякую за відповідь! Щоб не відволікати вас, можу написати одразу власнику або тому, хто відповідає за рекламу. Підкажіть, будь ласка, як йому зручніше: сюди чи в інший чат?`],
    ['Напомнить через пару дней', `Добрий день! Це ${me}, я ${wrote[0]} щодо сайту для «${n}». Чи вдалося передати власнику? Якщо зараз не на часі, просто скажіть, більше не турбуватиму.`],
    ['Для звонка', `Добрий день! Мене звати ${me}, я щодо сайту для «${n}». Чи можу я поговорити з власником? Це на дві хвилини. Якщо зараз незручно, коли краще передзвонити?`]
  ] : [
    ['Коротко', `Добрый день! Подскажите, пожалуйста, с кем можно поговорить насчёт сайта для «${n}»?`],
    ['С представлением', `Добрый день! Меня зовут ${me}, я делаю сайты для малого бизнеса. Есть предложение для «${n}». Подскажите, пожалуйста, кто у вас решает такие вопросы: владелец или кто-то другой? Как с ним лучше связаться?`],
    ['Попросить передать', `Добрый день! Меня зовут ${me}, я делаю сайты. Передайте, пожалуйста, владельцу «${n}»: могу показать, как мог бы выглядеть ваш сайт. Если интересно, пусть напишет сюда, я на связи.`],
    ['Если ответил администратор', `Спасибо за ответ! Чтобы не отвлекать вас, могу написать сразу владельцу или тому, кто отвечает за рекламу. Подскажите, пожалуйста, как ему удобнее: сюда или в другой чат?`],
    ['Напомнить через пару дней', `Добрый день! Это ${me}, я ${wrote[1]} насчёт сайта для «${n}». Получилось передать владельцу? Если сейчас не до этого, просто скажите, больше не побеспокою.`],
    ['Для звонка', `Добрый день! Меня зовут ${me}, я насчёт сайта для «${n}». Могу я поговорить с владельцем? Это на две минуты. Если сейчас неудобно, когда лучше перезвонить?`]
  ];
}

function freebie(l, lang){
  const n = l.name, me = ME.name, f = ME.fem, ua = lang === 'ua';
  return ua ? [
    ['Предложить пробник', `Добрий день! Мене звати ${me}, я роблю сайти. Можу безкоштовно зробити для «${n}» пробний варіант головної сторінки, щоб ви побачили, як це могло б виглядати. Це ні до чого не зобов'язує. Зробити?`],
    ['Коротко', `Добрий день! Хочу безкоштовно зробити для «${n}» пробний варіант сайту. Показати?`],
    ['Если согласились', `Супер! Щоб пробник був схожий саме на вас, скиньте, будь ласка, логотип, кілька фото та список послуг із цінами. Чого немає, поки замінимо прикладами.`],
    ['Когда пробник готов', `Добрий день! ${f ? 'Зробила' : 'Зробив'} пробний варіант головної сторінки для «${n}», зараз скину. Подивіться, будь ласка, і напишіть, що подобається, а що ні.`],
    ['Напомнить через пару дней', `Добрий день! Це ${me}. Пропозиція з безкоштовним пробником для «${n}» ще в силі. Якщо не цікаво, просто скажіть, більше не турбуватиму.`]
  ] : [
    ['Предложить пробник', `Добрый день! Меня зовут ${me}, я делаю сайты. Могу бесплатно сделать для «${n}» пробный вариант главной страницы, чтобы вы увидели, как это могло бы выглядеть. Это ни к чему не обязывает. Сделать?`],
    ['Коротко', `Добрый день! Хочу бесплатно сделать для «${n}» пробный вариант сайта. Показать?`],
    ['Если согласились', `Супер! Чтобы пробник был похож именно на вас, скиньте, пожалуйста, логотип, несколько фото и список услуг с ценами. Чего нет, пока заменим примерами.`],
    ['Когда пробник готов', `Добрый день! ${f ? 'Сделала' : 'Сделал'} пробный вариант главной страницы для «${n}», сейчас скину. Посмотрите, пожалуйста, и напишите, что нравится, а что нет.`],
    ['Напомнить через пару дней', `Добрый день! Это ${me}. Предложение с бесплатным пробником для «${n}» ещё в силе. Если не интересно, просто скажите, больше не побеспокою.`]
  ];
}

/* дожим: три напоминания по очереди, дальше ответы на частые отговорки */
function followup(l, lang){
  const n = l.name, f = ME.fem, ua = lang === 'ua';
  return ua ? [
    ['Напоминание 1', `Добрий день! ${f ? 'Писала' : 'Писав'} вам щодо сайту для «${n}». Чи мали нагоду подивитися?`],
    ['Напоминание 2', `Добрий день! Щоб не бути голослівним: можу безкоштовно накидати перший екран сайту для «${n}», а ви вирішите, чи воно вам треба. Зробити?`],
    ['Последнее', `Добрий день! Не хочу набридати, тому пишу востаннє. Якщо сайт для «${n}» стане актуальним, просто напишіть сюди.`],
    ['Говорят «дорого»', `Розумію. Можемо почати з однієї сторінки: послуги, ціни, контакти й кнопка запису. Це дешевше, а решту додамо потім, якщо захочете. Підійде такий варіант?`],
    ['Говорят «подумаю»', `Звісно. А що саме хочеться обдумати: ціну, терміни чи чи потрібен сайт взагалі? Відповім коротко, щоб було легше вирішити.`],
    ['Говорят «есть Instagram»', `Instagram це добре, сайт його не замінює. Він потрібен тим, хто шукає в Google: щоб знайшли вас, побачили ціни й одразу написали. Показати, як це виглядало б?`]
  ] : [
    ['Напоминание 1', `Добрый день! ${f ? 'Писала' : 'Писал'} вам насчёт сайта для «${n}». Получилось посмотреть?`],
    ['Напоминание 2', `Добрый день! Чтобы не быть голословным: могу бесплатно набросать первый экран сайта для «${n}», а вы решите, нужно ли оно вам. Сделать?`],
    ['Последнее', `Добрый день! Не хочу надоедать, поэтому пишу в последний раз. Если сайт для «${n}» станет актуален, просто напишите сюда.`],
    ['Говорят «дорого»', `Понимаю. Можем начать с одной страницы: услуги, цены, контакты и кнопка записи. Это дешевле, а остальное добавим потом, если захотите. Подойдёт такой вариант?`],
    ['Говорят «подумаю»', `Конечно. А что именно хочется обдумать: цену, сроки или нужен ли сайт вообще? Отвечу коротко, чтобы было проще решить.`],
    ['Говорят «есть Instagram»', `Instagram это хорошо, сайт его не заменяет. Он нужен тем, кто ищет в Google: чтобы нашли вас, увидели цены и сразу написали. Показать, как это выглядело бы?`]
  ];
}

/* порядок «среди равных» свой у каждого: иначе все пишут в одни и те же места */
function spread(seed, id){
  let h = 2166136261;
  for (const c of seed + '|' + id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
  return h >>> 0;
}
const rank = seed => (a, b) => Math.floor(b.score / 20) - Math.floor(a.score / 20) || spread(seed, a.id) - spread(seed, b.id);

function finalize(l){
  l.channels = channels(l); l.score = score(l);
  l.prio = l.score >= 70 ? 'high' : l.score >= 40 ? 'mid' : 'low';
  l.msg = {ua:message(l, 'ua'), ru:message(l, 'ru')};
  const c = CATS[l.cat] || CATS.shop; l.catName = {ua:c[1], ru:c[2]};
  const has = t => l.channels.some(x => x.type === t);
  l.has = {tg:has('tg'), tgSure:!!l.tg, ig:!!l.ig, viber:has('viber'), viberSure:!!(l.viber || l.viber_link), email:!!l.email, phone:l.phones.length > 0};
  return l;
}

/* отметка недостатка кнопкой: 'ok' — сайт нормальный */
function mark(l, key){
  let m = l.marks || [];
  if (key === 'ok') m = m.includes('ok') ? [] : ['ok'];
  else m = m.includes(key) ? m.filter(k => k !== key) : [...m.filter(k => k !== 'ok'), key];
  l.marks = m;
  l.site.issues = ISSUES.filter(i => m.includes(i[0])).map(i => i[1].toLowerCase());
  l.site.status = m.includes('ok') ? 'ok' : m.includes('dead') ? 'broken' : m.length > 1 || m.includes('mobile') || m.includes('old') ? 'weak' : m.length ? 'meh' : 'unk';
  return finalize(l);
}

function dedupe(list){
  const seen = new Map();
  for (const l of list) {
    // одинаковое имя без адреса — это могут быть разные точки, их не склеиваем
    const k = l.address ? l.name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') + '|' + l.address.toLowerCase() : l.id;
    if (!seen.has(k)) seen.set(k, l);
  }
  return [...seen.values()];
}

/* общая база занятых мест: кому первому выдали, тому и остаётся. Ключ публичный, таблица закрыта, есть только функция claim */
const DB = 'https://zcamtlkswxjjuovcihnx.supabase.co/rest/v1/rpc/claim', DB_KEY = 'sb_publishable_8rcCho-lwOVpe-stvFAvJQ_5RF7gh2i';
const PER_SEARCH = 100; // без потолка первый поиск забрал бы весь город себе
async function claim(uid, ids, want, signal){
  const got = [];
  try {
    for (let i = 0; i < ids.length && got.length < want; i += 500) {
      const body = JSON.stringify({p_uid:uid, p_ids:ids.slice(i, i + 500), p_want:want - got.length});
      got.push(...await timed(DB, {method:'POST', headers:{apikey:DB_KEY, 'content-type':'application/json'}, body, json:true}, 20000, signal));
    }
  } catch (e) { if (signal && signal.aborted) throw e; throw new Error('не получилось проверить, какие места свободны'); }
  return new Set(got);
}

/* known: Set уже найденных id; onLeads вызывается сразу, как только карта ответила */
async function search({city, cats, limit, check}, {known, seed = '', progress, signal, onLeads}){
  const els = await osm(city, cats, progress, signal);
  const all = dedupe(els.filter(e => e.tags && e.tags.name).map(e => fromOsm(e, cats))).map(finalize);
  let fresh = all.filter(l => !known.has(l.id)).sort(rank(seed));
  const unknown = fresh.length;
  const mine = unknown ? await claim(seed, fresh.map(l => l.id), Math.min(limit > 0 ? limit : PER_SEARCH, PER_SEARCH), signal) : new Set();
  fresh = fresh.filter(l => mine.has(l.id));
  onLeads(fresh);
  if (check) {
    const q = fresh.filter(l => l.site.status === 'unk'), total = q.length;
    let done = 0;
    const work = async () => {
      while (q.length && !signal.aborted) {
        const l = q.shift(), t0 = performance.now();
        // содержимое чужого сайта браузер не отдаёт, но видно, ответил он по HTTPS или нет
        try { await timed(l.site.url.replace(/^http:/i, 'https:'), {mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store'}, 12000, signal); l.site.alive = true; l.site.secs = Math.round((performance.now() - t0) / 100) / 10; }
        catch (e) { if (!signal.aborted) l.site.alive = false; }
        progress({stage:'sites', done:++done, total});
      }
    };
    progress({stage:'sites', done:0, total});
    await Promise.all(Array.from({length:8}, work));
  }
  return {found:all.length, added:fresh.length, taken:unknown > 0 && !fresh.length};
}

return {CATS, ISSUES, owner, freebie, followup, rank, claim, search, mark, query, refresh:finalize, sample:lang => message({name:lang === 'ua' ? 'Назва бізнесу' : 'Название бизнеса', cat:'beauty', ig:1, site:{status:'none'}}, lang), setMe:m => Object.assign(ME, m)};
})();
