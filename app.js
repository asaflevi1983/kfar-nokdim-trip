// ===== DATA =====
const plants = [
    { name: 'שיטה סלילנית', latin: 'Acacia raddiana', emoji: '🌳', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Acacia_raddiana_near_Yotvata.jpg/800px-Acacia_raddiana_near_Yotvata.jpg', desc: 'עץ המדבר המפורסם ביותר בישראל. גזע מפותל וצל רחב. מספק מזון ומחסה לבעלי חיים רבים במדבר.' },
    { name: 'לוטם המדבר', latin: 'Thymelaea hirsuta', emoji: '🌿', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Thymelaea_hirsuta_1.jpg/800px-Thymelaea_hirsuta_1.jpg', desc: 'שיח ירוק-עד נפוץ במדבר הנגב ויהודה. עמיד בפני יובש קיצוני, עליו קטנים ומכוסים שערות.' },
    { name: 'עירית גדולה', latin: 'Asphodelus ramosus', emoji: '🤍', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Asphodelus_ramosus_3.jpg/800px-Asphodelus_ramosus_3.jpg', desc: 'צמח בעל תפרחת לבנה גבוהה ומרשימה. פורח בחורף ובאביב. שכיח בשולי המדבר ובבתות.' },
    { name: 'צבר', latin: 'Opuntia ficus-indica', emoji: '🌵', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Opuntia_ficus-indica_%28Indian_fig%29.jpg/800px-Opuntia_ficus-indica_%28Indian_fig%29.jpg', desc: 'קקטוס עם פירות מתוקים. סמל ישראלי. הובא מאמריקה הלטינית ופרוש בכל הארץ, במיוחד ליד יישובים ישנים.' },
    { name: 'שושנת יריחו', latin: 'Anastatica hierochuntica', emoji: '🌹', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Anastatica_hierochuntica_in_Negev_%282%29.jpg/800px-Anastatica_hierochuntica_in_Negev_%282%29.jpg', desc: 'צמח מדבר מדהים שמתכווץ ליובש ונפתח שוב כשיש מים. נקרא גם "צמח התחייה". ניתן למצוא בנחלות יבשים.' },
    { name: 'רותם המדבר', latin: 'Retama raetam', emoji: '🌾', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Retama_raetam_2.jpg/800px-Retama_raetam_2.jpg', desc: 'שיח מדברי גדול עם ענפים ירוקים ופרחים לבנים. מוזכר בתנ"ך — אליהו ישב תחת רותם אחד.' },
    { name: 'אשחר ארצישראלי', latin: 'Calotropis procera', emoji: '💚', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Calotropis_procera_-_Apple_of_Sodom_-_%D7%90%D7%A9%D7%97%D7%A8_%D7%90%D7%A8%D7%A6%D7%99%D7%A9%D7%A8%D7%90%D7%9C%D7%99.jpg/800px-Calotropis_procera_-_Apple_of_Sodom_-_%D7%90%D7%A9%D7%97%D7%A8_%D7%90%D7%A8%D7%A6%D7%99%D7%A9%D7%A8%D7%90%D7%9C%D7%99.jpg', desc: 'ה"תפוח של סדום" — צמח מדברי עם פירות מנופחים שמתפוצצים למגע. נפוץ באזור ים המלח.' },
    { name: 'מלוח קיפח', latin: 'Atriplex halimus', emoji: '🍃', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Atriplex_halimus_1.JPG/800px-Atriplex_halimus_1.JPG', desc: 'שיח סבלני למלחות הגדל באזורים צחיחים. עליו כסופים-אפורים. משמש כמאכל בדואי ומספוא לעדרים.' },
];

const sites = [
    { name: 'כפר הנוקדים', tag: 'לינה וחוויות', icon: '🐪', desc: 'אכסניה מדברית בסגנון בדואי, רכיבה על גמלים, לינת אוהלים, סיורי ג\'יפים ותצפית כוכבים. חוויה מדברית אותנטית!', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Kfar_Hanokdim_IMG_4028.JPG/800px-Kfar_Hanokdim_IMG_4028.JPG' },
    { name: 'מצדה', tag: 'אתר מורשת עולמית', icon: '🏰', desc: 'מבצר הורדוס על צוק מרשים מעל ים המלח. סיפור הגבורה של מרד היהודים ברומאים. אפשר לעלות ברגל או ברכבל.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Israel-2013-Aerial_21-Masada.jpg/800px-Israel-2013-Aerial_21-Masada.jpg' },
    { name: 'ים המלח — עין בוקק', tag: 'חוף רחצה', icon: '🏖️', desc: 'הנקודה הנמוכה בעולם (430- מטר). מים עם ריכוז מלח של 34%! צפים בלי מאמץ. חוף חינמי עם מקלחות.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Dead_Sea_by_David_Shankbone.jpg/800px-Dead_Sea_by_David_Shankbone.jpg' },
    { name: 'עין גדי', tag: 'שמורת טבע', icon: '🌴', desc: 'נאת מדבר עם מפלים, בריכות טבעיות ויעלים. שני מסלולים עיקריים: נחל דוד ונחל ערוגות. מקום קסום!', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Ein_Gedi_Wadi_David_-_panoramio.jpg/800px-Ein_Gedi_Wadi_David_-_panoramio.jpg' },
    { name: 'נחל צאלים', tag: 'טיול מדברי', icon: '🏜️', desc: 'קניון מדברי מרהיב עם בריכות עונתיות ותצפיות על יעלים. מסלול מהיפים במדבר יהודה.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Nachal_Tze%27elim_Dead_Sea.jpg/800px-Nachal_Tze%27elim_Dead_Sea.jpg' },
    { name: 'ערד', tag: 'עיר מדברית', icon: '🏙️', desc: 'עיר באוויר הצלול והיבש ביותר בישראל. מוזיאון ערד, מרכז מבקרים, שוק מקומי בימי שישי.' },
    { name: 'תל ערד', tag: 'ארכיאולוגיה', icon: '🏛️', desc: 'אתר ארכיאולוגי מתקופת הברונזה. שרידי עיר כנענית ומבצר ישראלי עם מקדש ייחודי. כניסה לגן לאומי.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Tel_arad.jpg/800px-Tel_arad.jpg' },
    { name: 'מצפה רמון', tag: 'טיול יום', icon: '🕳️', desc: 'המכתש הגדול בעולם! כשעה וחצי נסיעה מערד. מרכז מבקרים, שביל הסלעים ותצפית מרהיבה.' },
];

const quizQuestions = [
    { q: 'מהי הגובה של מצדה מעל ים המלח?', opts: ['150 מטר', '300 מטר', '450 מטר', '600 מטר'], ans: 2, exp: 'מצדה מתנשאת כ-450 מטר מעל פני ים המלח.' },
    { q: 'מה אחוז המלח בים המלח?', opts: ['10%', '20%', '27%', '34%'], ans: 3, exp: 'ריכוז המלח בים המלח הוא כ-34%, פי 10 מהים הרגיל!' },
    { q: 'מי בנה את מצדה כמבצר?', opts: ['שלמה המלך', 'הורדוס', 'דוד המלך', 'אלכסנדר הגדול'], ans: 1, exp: 'הורדוס הגדול בנה את מצדה כמבצר-מפלט בסוף המאה ה-1 לפנה"ס.' },
    { q: 'מהי הנקודה הנמוכה ביותר בעולם?', opts: ['עמק המוות', 'ים המלח', 'בקעת טורפן', 'ים כספי'], ans: 1, exp: 'ים המלח הוא הנקודה הנמוכה ביותר ביבשה — כ-430 מטר מתחת לפני הים.' },
    { q: 'איזה בעל חיים אפשר לראות בעין גדי?', opts: ['צבי', 'יעל נובי', 'אריה', 'זאב'], ans: 1, exp: 'היעל הנובי הוא סמל עין גדי ואפשר לראות עדרים שלמים בשמורה.' },
    { q: 'מה שם שביל העלייה המפורסם למצדה?', opts: ['שביל הנחש', 'שביל הנמר', 'שביל העקרב', 'שביל הנשר'], ans: 0, exp: 'שביל הנחש הוא שביל העלייה העתיק והמפורסם למצדה, בגלל צורתו המפותלת.' },
    { q: 'מהו "אשחר" ולמה הוא ידוע?', opts: ['פרח ריחני', 'תפוח סדום', 'קקטוס מדברי', 'עץ מאכל'], ans: 1, exp: 'האשחר ידוע כ"תפוח סדום" — פירותיו נראים שלמים אך מתפוצצים למגע.' },
    { q: 'כמה אנשים שרדו על מצדה לפי יוסף בן מתתיהו?', opts: ['0', '2 נשים ו-5 ילדים', '10 לוחמים', '100 אנשים'], ans: 1, exp: 'לפי יוסף בן מתתיהו, שתי נשים וחמישה ילדים שהתחבאו בצינור מים שרדו.' },
    { q: 'באיזו תקופה הייתה ערד עיר כנענית?', opts: ['תקופת האבן', 'תקופת הברונזה', 'תקופת הברזל', 'התקופה הרומית'], ans: 1, exp: 'תל ערד היה עיר כנענית חשובה בתקופת הברונזה הקדומה (3,000-2,650 לפנה"ס).' },
    { q: 'מה מיוחד באוויר של ערד?', opts: ['לח מאוד', 'יבש וצלול', 'עשיר בחמצן', 'קר במיוחד'], ans: 1, exp: 'ערד ידועה באוויר היבש והצלול ביותר בישראל, ולכן נחשבת לעיר טובה לאסתמטיים.' },
    { q: 'מה עושים הבדואים בכפר הנוקדים?', opts: ['גידול דגים', 'אירוח ורכיבה על גמלים', 'כריית מלח', 'ייצור יין'], ans: 1, exp: 'כפר הנוקדים מציע אירוח בדואי מסורתי, רכיבה על גמלים, סיורי ג\'יפים ולינת אוהלים.' },
    { q: 'מהו "רותם" ומדוע הוא מוזכר בתנ"ך?', opts: ['פרח יפה', 'שיח שאליהו נח תחתיו', 'עץ פרי', 'צמח רפואי'], ans: 1, exp: 'הרותם הוא שיח מדברי גדול. אליהו הנביא נח תחת רותם בדרכו למדבר (מלכים א\' י"ט).' },
    { q: 'כמה מטרים מתחת לפני הים נמצא ים המלח?', opts: ['230 מטר', '330 מטר', '430 מטר', '530 מטר'], ans: 2, exp: 'ים המלח נמצא בגובה של כ-430 מטר מתחת לפני הים.' },
    { q: 'מהו נחל צאלים?', opts: ['נהר גדול', 'קניון מדברי', 'מעיין חם', 'אגם מלאכותי'], ans: 1, exp: 'נחל צאלים הוא קניון מדברי מרהיב עם תצפיות מדהימות ובריכות עונתיות.' },
    { q: 'איזה צמח מדברי "קם לתחייה" כשיש מים?', opts: ['שיטה', 'שושנת יריחו', 'רותם', 'אשחר'], ans: 1, exp: 'שושנת יריחו מתכווצת ביובש ונפתחת מחדש כשיש מים — "צמח התחייה"!' },
];

const trails = [
    {
        name: 'סיור גמלים בכפר הנוקדים',
        difficulty: 'קל',
        diffColor: '#4CAF50',
        distance: '2-3 ק"מ',
        duration: 'שעה-שעתיים',
        stroller: false,
        icon: '🐪',
        distanceFromKfar: 0,
        desc: 'רכיבה על גמלים בשביל מדברי מסביב לכפר. חוויה ייחודית לכל המשפחה! מתאים לילדים מגיל 4.',
        highlights: ['רכיבה על גמלים בדואית', 'נוף מדברי מרהיב', 'תצפית על הרי מואב'],
        tip: 'הזמינו מראש! הסיורים יוצאים בשעות קבועות.',
        waze: 'https://waze.com/ul?q=כפר הנוקדים'
    },
    {
        name: 'תל ערד — סיור ארכיאולוגי',
        difficulty: 'קל',
        diffColor: '#4CAF50',
        distance: '1.5 ק"מ',
        duration: 'שעה-שעתיים',
        stroller: true,
        icon: '🏛️',
        distanceFromKfar: 12,
        desc: 'סיור בשרידי עיר כנענית בת 5,000 שנה ומבצר ישראלי. מקדש ייחודי עם מזבח ואבני מצבה.',
        highlights: ['עיר כנענית משוחזרת', 'מקדש עם אבני מצבה', 'תצפית על מדבר יהודה'],
        tip: 'שילבו עם ביקור בעיר ערד (15 דקות נסיעה). כניסה בתשלום.',
        waze: 'https://waze.com/ul?q=תל ערד'
    },
    {
        name: 'שביל הנחש — מצדה (זריחה!)',
        difficulty: 'בינוני-קשה',
        diffColor: '#F44336',
        distance: '3 ק"מ (עלייה)',
        duration: 'שעה עלייה',
        stroller: false,
        icon: '🏰',
        distanceFromKfar: 18,
        desc: 'שביל העלייה ההיסטורי למצדה. מומלץ בזריחה! יוצאים בחושך ומגיעים לפסגה עם הזריחה מעל הרי מואב.',
        highlights: ['זריחה מעל ים המלח 🌅', 'שרידי ארמון הורדוס', 'תצפית 360° מהפסגה'],
        tip: 'יציאה ב-4:30 לפנות בוקר! קחו פנס ראש ומים. אפשר גם ברכבל (פתוח מ-8:00).',
        waze: 'https://waze.com/ul?q=מצדה'
    },
    {
        name: 'נחל צאלים — מסלול קצר',
        difficulty: 'בינוני',
        diffColor: '#FF9800',
        distance: '4 ק"מ',
        duration: '2-3 שעות',
        stroller: false,
        icon: '🏜️',
        distanceFromKfar: 22,
        desc: 'קניון מדברי מרהיב עם קירות צוק גבוהים ובריכות עונתיות. מהמסלולים היפים במדבר יהודה.',
        highlights: ['קניון צר ומרשים', 'תצפית על ים המלח', 'סיכוי לראות יעלים'],
        tip: 'לא מומלץ בימים חמים מאוד. קחו הרבה מים (3 ליטר לאדם).',
        waze: 'https://waze.com/ul?q=נחל צאלים'
    },
    {
        name: 'טיילת עין בוקק — ים המלח',
        difficulty: 'קל',
        diffColor: '#4CAF50',
        distance: '1 ק"מ',
        duration: 'שעה + רחצה',
        stroller: true,
        icon: '🏖️',
        distanceFromKfar: 30,
        desc: 'טיילת קצרה לאורך חוף ים המלח עם כניסה חופשית למים. צפים בלי מאמץ! מקלחות ושירותים.',
        highlights: ['ציפה במים — חוויה מטורפת!', 'בוץ ים המלח לטיפוח', 'חוף חינמי עם מתקנים'],
        tip: 'אל תכניסו את הראש למים! המלח צורב בעיניים. קחו מים מתוקים לשטיפה.',
        waze: 'https://waze.com/ul?q=עין בוקק חוף'
    },
    {
        name: 'עין גדי — נחל דוד (מסלול קצר)',
        difficulty: 'קל-בינוני',
        diffColor: '#FF9800',
        distance: '1.5 ק"מ',
        duration: 'שעה-שעתיים',
        stroller: false,
        icon: '🌴',
        distanceFromKfar: 45,
        desc: 'מסלול קצר ויפהפה עד למפל דוד. מים זורמים, צל, ויעלים בדרך! מתאים לילדים.',
        highlights: ['מפל דוד — 20 מטר גובה', 'יעלים ושפני סלע', 'צמחייה טרופית בלב המדבר'],
        tip: 'הגיעו מוקדם בבוקר — האתר מתמלא מהר. סגור בימי שישי מ-15:00.',
        link: 'https://www.parks.org.il/reserve-park/עין-גדי/',
        waze: 'https://waze.com/ul?q=עין גדי שמורת טבע'
    },
];

// ===== STATE =====
let currentSection = 'trip';
let plantGameState = { idx: 0, score: 0, streak: 0, questions: [], answered: false };
let quizState = { idx: 0, score: 0, questions: [], answered: false };
let memoryState = { cards: [], flipped: [], matched: [], moves: 0, startTime: null, timer: null };

// ===== NAVIGATION =====
function showSection(section) {
    currentSection = section;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.section === section));
    const app = document.getElementById('app');
    app.style.animation = 'none';
    app.offsetHeight;
    app.style.animation = 'fadeIn 0.3s ease';
    const renderers = { trip: renderTrip, about: renderAbout, sites: renderSites, trails: renderTrails, plants: renderPlants, 'plant-game': renderPlantGame, quiz: renderQuiz, memory: renderMemory };
    renderers[section]();
}

// ===== RENDER: TRIP INFO =====
function renderTrip() {
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">📋 פרטי הטיול</h2>
        <div class="card" style="text-align:center;">
            <h3>📅 תאריכי הטיול</h3>
            <p style="font-size:1.3em;font-weight:bold;color:#D2691E;">יום שישי-שבת, י״ט-כ׳ ניסן תשפ״ו</p>
            <p style="font-size:1.2em;">17-18 באפריל 2026</p>
            <p>פרשת אחרי מות</p>
        </div>
        <div class="card">
            <h3>🗓️ לוח זמנים</h3>
            <div style="margin-top:8px;">
                <h4 style="color:#D2691E;margin-bottom:8px;">🏜️ יום שישי</h4>
                <div style="border-right:3px solid #D2691E;padding-right:16px;margin-right:8px;">
                    <p style="margin:8px 0;"><strong>14:00</strong> — הגעה לכפר הנוקדים 🐪</p>
                    <p style="margin:8px 0;"><strong>14:00-18:30</strong> — התארגנות, סיור בכפר, גמלים</p>
                    <p style="margin:8px 0;"><strong>18:50</strong> — 🕯️ הדלקת נרות שבת</p>
                    <p style="margin:8px 0;"><strong>19:30</strong> — 🍽️ ארוחת ערב</p>
                    <p style="margin:8px 0;"><strong>21:00</strong> — 🔥 מדורה + כוכבים</p>
                </div>
                <h4 style="color:#1B2A4A;margin:16px 0 8px;">✡️ שבת</h4>
                <div style="border-right:3px solid #1B2A4A;padding-right:16px;margin-right:8px;">
                    <p style="margin:8px 0;"><strong>בוקר</strong> — ☕ ארוחת בוקר</p>
                    <p style="margin:8px 0;"><strong>אחרי ארוחת בוקר</strong> — 🥾 הליכה למסלול קרוב</p>
                    <p style="margin:8px 0;"><strong>19:48</strong> — ⭐ צאת שבת</p>
                </div>
            </div>
        </div>
        <div class="card">
            <h3>🕯️ זמני שבת (אזור ערד)</h3>
            <div style="display:flex;justify-content:space-around;flex-wrap:wrap;gap:12px;margin-top:12px;">
                <div style="text-align:center;padding:12px 20px;background:#FFF8E1;border-radius:12px;min-width:140px;">
                    <p style="font-size:0.9em;color:#888;">🕯️ הדלקת נרות</p>
                    <p style="font-size:1.5em;font-weight:bold;color:#D2691E;">18:50</p>
                    <p style="font-size:0.85em;">יום שישי 17.4</p>
                </div>
                <div style="text-align:center;padding:12px 20px;background:#E3F2FD;border-radius:12px;min-width:140px;">
                    <p style="font-size:0.9em;color:#888;">⭐ צאת שבת</p>
                    <p style="font-size:1.5em;font-weight:bold;color:#1B2A4A;">19:48</p>
                    <p style="font-size:0.85em;">שבת 18.4</p>
                </div>
                <div style="text-align:center;padding:12px 20px;background:#F3E5F5;border-radius:12px;min-width:140px;">
                    <p style="font-size:0.9em;color:#888;">🌙 ר׳ תם</p>
                    <p style="font-size:1.5em;font-weight:bold;color:#7b4fa0;">20:28</p>
                    <p style="font-size:0.85em;">שבת 18.4</p>
                </div>
            </div>
        </div>
        <div class="card">
            <h3>🌤️ תחזית מזג אוויר</h3>
            <div style="display:flex;justify-content:space-around;flex-wrap:wrap;gap:12px;margin-top:12px;">
                <div style="text-align:center;padding:16px;background:#FFF8E1;border-radius:12px;min-width:150px;flex:1;">
                    <p style="font-size:2em;">☀️</p>
                    <p style="font-weight:bold;">יום שישי 17.4</p>
                    <p style="font-size:1.3em;font-weight:bold;">18°-32°C</p>
                    <p>בהיר וחם, אופייני למדבר</p>
                    <p style="font-size:0.85em;color:#888;">קחו הרבה מים! 💧</p>
                </div>
                <div style="text-align:center;padding:16px;background:#E8EAF6;border-radius:12px;min-width:150px;flex:1;">
                    <p style="font-size:2em;">🌙</p>
                    <p style="font-weight:bold;">ליל שבת</p>
                    <p style="font-size:1.3em;font-weight:bold;">14°-16°C</p>
                    <p>קריר בלילה במדבר!</p>
                    <p style="font-size:0.85em;color:#888;">שכבות חמות 🧥</p>
                </div>
            </div>
            <p style="font-size:0.8em;color:#999;text-align:center;margin-top:8px;">* התחזית עשויה להשתנות — בדקו לפני היציאה</p>
        </div>
        <div class="card">
            <h3>🎒 רשימת ציוד — מדבר!</h3>
            <div style="columns:2;column-gap:20px;">
                <ul class="info-list" style="break-inside:avoid;">
                    <li>💧 מים! לפחות 3 ליטר לאדם ליום</li>
                    <li>💧 מים נוספים לרכב</li>
                    <li>🧴 קרם הגנה SPF50+</li>
                    <li>🧢 כובע רחב שוליים</li>
                    <li>🕶️ משקפי שמש</li>
                    <li>👟 נעליים סגורות לטיולים</li>
                    <li>🩴 כפכפים (לים המלח)</li>
                    <li>🧥 שכבות חמות ללילה!</li>
                    <li>🔦 פנס / פנס ראש</li>
                    <li>👙 בגד ים + מגבת</li>
                    <li>🥪 אוכל וחטיפים</li>
                    <li>🧊 צידנית עם קרח</li>
                    <li>🗑️ שקיות אשפה</li>
                    <li>📱 מטען נייד</li>
                    <li>🩹 ערכת עזרה ראשונה</li>
                    <li>🧻 מגבונים + נייר טואלט</li>
                    <li>🪑 כיסאות מתקפלים</li>
                    <li>🕯️ נרות שבת + גפרורים</li>
                    <li>👕 בגדים להחלפה</li>
                    <li>🧣 כיסוי לראש ולצוואר</li>
                </ul>
            </div>
        </div>
    `;
}

// ===== RENDER: ABOUT =====
function renderAbout() {
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">🏜️ על האזור</h2>
        <div class="card">
            <h3>🏜️ מדבר יהודה</h3>
            <p>מדבר יהודה משתרע מרכס ההרים של יהודה במערב ועד ים המלח במזרח. שטחו כ-1,500 קמ"ר והוא אחד המדבריות הקטנים והמגוונים בעולם. הפער בגבהים יוצר נופים דרמטיים — מ-1,000 מטר מעל פני הים ועד 430- מטר בים המלח.</p>
        </div>
        <div class="card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Israel-2013-Aerial_21-Masada.jpg/800px-Israel-2013-Aerial_21-Masada.jpg" alt="מצדה ומדבר יהודה" style="width:100%;border-radius:8px;margin-bottom:12px;">
            <h3>📖 היסטוריה</h3>
            <p>האזור עשיר בהיסטוריה: מצדה — מבצר הורדוס ומקום המצור הרומאי האחרון; מערות קומראן — שם נמצאו מגילות ים המלח; תל ערד — עיר כנענית בת 5,000 שנה; ומערות מסתור מימי מרד בר כוכבא.</p>
        </div>
        <div class="card">
            <h3>🐪 תרבות בדואית</h3>
            <p>הבדואים חיים במדבר יהודה והנגב מזה מאות שנים. התרבות הבדואית מבוססת על הכנסת אורחים, רועי צאן ומסורות עתיקות. בכפר הנוקדים אפשר לחוות אירוח בדואי אותנטי — אוהלים, קפה על האש, רכיבה על גמלים, ומוזיקה מסורתית.</p>
        </div>
        <div class="card">
            <h3>🌡️ אקלים מדברי</h3>
            <ul class="info-list">
                <li>☀️ <strong>יום:</strong> חם ויבש, 25-35°C באפריל</li>
                <li>🌙 <strong>לילה:</strong> קריר! 10-16°C — הפרש טמפרטורות גדול</li>
                <li>🌧️ <strong>גשם:</strong> כמעט ללא גשם באפריל</li>
                <li>⭐ <strong>כוכבים:</strong> ללא זיהום אור — שמים מלאי כוכבים!</li>
            </ul>
        </div>
        <div class="card">
            <h3>🗺️ מפת האזור</h3>
            <div style="border-radius:8px;overflow:hidden;">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d35.32!3d31.32!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502f0e1a3d2b1b7%3A0x7e5b8f5f5a5c5c5c!2sKfar%20HaNokdim!5e0!3m2!1sen!2sil!4v1" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </div>
    `;
}

// ===== RENDER: TRAILS =====
function renderTrails() {
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">🥾 מסלולים מומלצים</h2>
        <div class="card" style="background:linear-gradient(135deg,#FFF8E1,#FFF3E0);text-align:center;">
            <p style="font-size:1.1em;">מסלולים במדבר יהודה 🏜️<br>מסודרים לפי מרחק מכפר הנוקדים</p>
        </div>
        ${trails.map(t => `
        <div class="card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                <span style="font-size:2em;">${t.icon}</span>
                <div style="flex:1;">
                    <h3 style="margin:0;">${t.name}</h3>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
                        <span style="background:${t.diffColor};color:white;padding:2px 10px;border-radius:12px;font-size:0.8em;">${t.difficulty}</span>
                        <span style="background:#E3F2FD;padding:2px 10px;border-radius:12px;font-size:0.8em;">📏 ${t.distance}</span>
                        <span style="background:#FCE4EC;padding:2px 10px;border-radius:12px;font-size:0.8em;">⏱️ ${t.duration}</span>
                        ${t.distanceFromKfar > 0 ? `<span style="background:#FFF3E0;padding:2px 10px;border-radius:12px;font-size:0.8em;">🚗 ${t.distanceFromKfar} ק"מ מהכפר</span>` : '<span style="background:#E8F5E9;padding:2px 10px;border-radius:12px;font-size:0.8em;">📍 במקום</span>'}
                        ${t.stroller ? '<span style="background:#F3E5F5;padding:2px 10px;border-radius:12px;font-size:0.8em;">👶 נגיש לעגלות</span>' : ''}
                    </div>
                </div>
            </div>
            <p>${t.desc}</p>
            <div style="background:#f5f5f5;border-radius:8px;padding:10px;margin:8px 0;">
                <strong>נקודות עניין:</strong>
                <ul style="margin:4px 0 0 0;padding-right:20px;">
                    ${t.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
            </div>
            <p style="background:#FFF8E1;border-radius:8px;padding:8px;margin:8px 0;">💡 <strong>טיפ:</strong> ${t.tip}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${t.link ? `<a href="${t.link}" target="_blank" style="background:#D2691E;color:white;padding:8px 16px;border-radius:8px;text-decoration:none;font-size:0.9em;">🔗 מידע נוסף</a>` : ''}
                ${t.waze ? `<a href="${t.waze}" target="_blank" style="background:#33ccff;color:white;padding:8px 16px;border-radius:8px;text-decoration:none;font-size:0.9em;">🗺️ נווט בוויז</a>` : ''}
            </div>
        </div>
        `).join('')}
        <div class="card" style="text-align:center;background:#FFF8E1;">
            <h3>📋 סדר יום מומלץ</h3>
            <div style="text-align:right;max-width:400px;margin:0 auto;">
                <p>🌅 <strong>יום שישי בוקר:</strong> מצדה בזריחה (שביל הנחש / רכבל)</p>
                <p>🏖️ <strong>בוקר מאוחר:</strong> עין בוקק — ציפה בים המלח</p>
                <p>🐪 <strong>אחה"צ:</strong> כפר הנוקדים — רכיבת גמלים, הכנות לשבת</p>
                <p>🕯️ <strong>ערב:</strong> קבלת שבת במדבר + צפייה בכוכבים</p>
                <p>🌴 <strong>שבת בוקר:</strong> עין גדי — נחל דוד</p>
                <p>🏛️ <strong>שבת אחה"צ:</strong> תל ערד / טיול בערד</p>
            </div>
        </div>
    `;
}

// ===== RENDER: SITES =====
function renderSites() {
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">💧 אתרים ומקומות</h2>
        ${sites.map(s => `
            <div class="site-card">
                ${s.img ? `<img src="${s.img}" alt="${s.name}" style="width:100%;border-radius:8px;margin-bottom:10px;" loading="lazy">` : ''}
                <span class="site-tag">${s.tag}</span>
                <h3>${s.icon} ${s.name}</h3>
                <p>${s.desc}</p>
            </div>
        `).join('')}
    `;
}

// ===== RENDER: PLANTS =====
function renderPlants() {
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">🌵 צמחי המדבר</h2>
        ${plants.map(f => `
            <div class="card" style="padding:0;overflow:hidden;">
                <img src="${f.img}" alt="${f.name}" style="width:100%;height:200px;object-fit:cover;" loading="lazy">
                <div style="padding:14px;">
                    <h3>${f.emoji} ${f.name}</h3>
                    <div style="font-size:0.8em;color:#999;font-style:italic;margin-bottom:4px;">${f.latin}</div>
                    <p>${f.desc}</p>
                </div>
            </div>
        `).join('')}
    `;
}

// ===== PLANT IDENTIFICATION GAME =====
function initPlantGame() {
    const qs = [];
    const shuffled = [...plants].sort(() => Math.random() - 0.5);
    for (const plant of shuffled) {
        const wrong = plants.filter(f => f.name !== plant.name).sort(() => Math.random() - 0.5).slice(0, 3);
        const opts = [plant, ...wrong].sort(() => Math.random() - 0.5);
        qs.push({ plant, opts: opts.map(o => o.name), answer: opts.findIndex(o => o.name === plant.name) });
    }
    plantGameState = { idx: 0, score: 0, streak: 0, questions: qs, answered: false };
}

function renderPlantGame() {
    if (!plantGameState.questions.length) initPlantGame();
    const s = plantGameState;
    if (s.idx >= s.questions.length) {
        document.getElementById('app').innerHTML = `
            <h2 class="section-title">🎯 משחק זיהוי צמחים</h2>
            <div class="game-display">
                <div class="big-emoji">🏆</div>
                <h3>סיימת! התוצאה: ${s.score}/${s.questions.length}</h3>
                <p style="margin-top:8px;color:#555;">${s.score === s.questions.length ? '🌟 מושלם! אתה מומחה לצמחי מדבר!' : s.score >= s.questions.length * 0.7 ? '👏 כל הכבוד! הכרת את רוב הצמחים!' : '💪 לא רע! נסה שוב ותשתפר!'}</p>
            </div>
            <div style="text-align:center;"><button class="next-btn" onclick="initPlantGame();renderPlantGame();">🔄 משחק חדש</button></div>
        `;
        return;
    }
    const q = s.questions[s.idx];
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">🎯 משחק זיהוי צמחים</h2>
        <div class="score-bar">
            <span>⭐ ${s.score}/${s.questions.length}</span>
            <span>🔥 רצף: ${s.streak}</span>
            <span>📍 ${s.idx + 1}/${s.questions.length}</span>
        </div>
        <div class="game-display">
            <img src="${q.plant.img}" alt="זהה את הצמח" style="width:100%;max-height:250px;object-fit:cover;border-radius:8px;margin-bottom:12px;">
            <p class="clue">${q.plant.desc}</p>
        </div>
        <div class="choices">
            ${q.opts.map((o, i) => `<button class="choice-btn" onclick="answerPlant(${i})" id="pc${i}">${o}</button>`).join('')}
        </div>
        <div id="plant-feedback"></div>
    `;
}

function answerPlant(i) {
    if (plantGameState.answered) return;
    plantGameState.answered = true;
    const q = plantGameState.questions[plantGameState.idx];
    const correct = i === q.answer;
    if (correct) { plantGameState.score++; plantGameState.streak++; } else { plantGameState.streak = 0; }
    document.getElementById(`pc${q.answer}`).classList.add('correct');
    if (!correct) document.getElementById(`pc${i}`).classList.add('wrong');
    document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);
    if (correct) showConfetti();
    document.getElementById('plant-feedback').innerHTML = `
        <div class="explanation">${correct ? '✅ נכון!' : '❌ לא נכון.'} זהו <strong>${q.plant.name}</strong> (${q.plant.latin}).</div>
        <div style="text-align:center;"><button class="next-btn" onclick="plantGameState.idx++;plantGameState.answered=false;renderPlantGame();">הבא ←</button></div>
    `;
}

// ===== QUIZ =====
function initQuiz() {
    const qs = [...quizQuestions].sort(() => Math.random() - 0.5);
    quizState = { idx: 0, score: 0, questions: qs, answered: false };
}

function renderQuiz() {
    if (!quizState.questions.length) initQuiz();
    const s = quizState;
    if (s.idx >= s.questions.length) {
        document.getElementById('app').innerHTML = `
            <h2 class="section-title">❓ חידון מדבר יהודה</h2>
            <div class="game-display">
                <div class="big-emoji">🏆</div>
                <h3>סיימת! התוצאה: ${s.score}/${s.questions.length}</h3>
                <p style="margin-top:8px;color:#555;">${s.score === s.questions.length ? '🌟 מומחה מדבר! ידע מדהים!' : s.score >= s.questions.length * 0.7 ? '👏 מעולה! אתה מכיר את המדבר!' : '💪 יש מה ללמוד — נסה שוב!'}</p>
            </div>
            <div style="text-align:center;"><button class="next-btn" onclick="initQuiz();renderQuiz();">🔄 חידון חדש</button></div>
        `;
        return;
    }
    const q = s.questions[s.idx];
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">❓ חידון מדבר יהודה</h2>
        <div class="score-bar">
            <span>⭐ ${s.score}/${s.questions.length}</span>
            <span>📍 ${s.idx + 1}/${s.questions.length}</span>
        </div>
        <div class="game-display">
            <p class="clue" style="font-size:1.1em;font-weight:600;">${q.q}</p>
        </div>
        <div class="choices">
            ${q.opts.map((o, i) => `<button class="choice-btn" onclick="answerQuiz(${i})" id="qc${i}">${o}</button>`).join('')}
        </div>
        <div id="quiz-feedback"></div>
    `;
}

function answerQuiz(i) {
    if (quizState.answered) return;
    quizState.answered = true;
    const q = quizState.questions[quizState.idx];
    const correct = i === q.ans;
    if (correct) quizState.score++;
    document.getElementById(`qc${q.ans}`).classList.add('correct');
    if (!correct) document.getElementById(`qc${i}`).classList.add('wrong');
    document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);
    if (correct) showConfetti();
    document.getElementById('quiz-feedback').innerHTML = `
        <div class="explanation">${correct ? '✅ נכון!' : '❌ לא נכון.'} ${q.exp}</div>
        <div style="text-align:center;"><button class="next-btn" onclick="quizState.idx++;quizState.answered=false;renderQuiz();">הבא ←</button></div>
    `;
}

// ===== MEMORY GAME =====
function initMemory() {
    if (memoryState.timer) clearInterval(memoryState.timer);
    const pick = plants.slice(0, 8).sort(() => Math.random() - 0.5);
    const pairs = [];
    pick.forEach(f => {
        pairs.push({ id: f.name + '_img', pairId: f.name, type: 'img', content: f.img, label: f.name });
        pairs.push({ id: f.name + '_name', pairId: f.name, type: 'name', content: f.emoji + ' ' + f.name });
    });
    pairs.sort(() => Math.random() - 0.5);
    memoryState = { cards: pairs, flipped: [], matched: [], moves: 0, startTime: Date.now(), timer: null, elapsed: 0 };
    memoryState.timer = setInterval(() => { memoryState.elapsed = Math.floor((Date.now() - memoryState.startTime) / 1000); updateMemoryStats(); }, 1000);
}

function renderMemory() {
    if (!memoryState.cards.length) initMemory();
    const s = memoryState;
    document.getElementById('app').innerHTML = `
        <h2 class="section-title">🧠 משחק זיכרון</h2>
        <div class="game-stats" id="mem-stats">
            <span>🔄 מהלכים: ${s.moves}</span>
            <span>⏱️ ${s.elapsed || 0} שנ'</span>
            <span>✅ ${s.matched.length / 2}/${s.cards.length / 2}</span>
        </div>
        <div class="memory-grid">
            ${s.cards.map((c, i) => {
                const isFlipped = s.flipped.includes(i) || s.matched.includes(i);
                const cls = s.matched.includes(i) ? 'memory-card matched' : isFlipped ? 'memory-card flipped' : 'memory-card';
                let inner;
                if (!isFlipped) {
                    inner = '<span class="card-back">🏜️</span>';
                } else if (c.type === 'img') {
                    inner = `<img src="${c.content}" alt="${c.label}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">`;
                } else {
                    inner = `<span style="font-size:0.85em;">${c.content}</span>`;
                }
                return `<div class="${cls}" onclick="flipCard(${i})">${inner}</div>`;
            }).join('')}
        </div>
        <div style="text-align:center;">
            <button class="reset-btn" onclick="initMemory();renderMemory();">🔄 משחק חדש</button>
        </div>
    `;
}

function updateMemoryStats() {
    const el = document.getElementById('mem-stats');
    if (el) el.innerHTML = `<span>🔄 מהלכים: ${memoryState.moves}</span><span>⏱️ ${memoryState.elapsed} שנ'</span><span>✅ ${memoryState.matched.length / 2}/${memoryState.cards.length / 2}</span>`;
}

function flipCard(i) {
    const s = memoryState;
    if (s.flipped.length >= 2 || s.flipped.includes(i) || s.matched.includes(i)) return;
    s.flipped.push(i);
    renderMemory();
    if (s.flipped.length === 2) {
        s.moves++;
        const [a, b] = s.flipped;
        if (s.cards[a].pairId === s.cards[b].pairId) {
            s.matched.push(a, b);
            s.flipped = [];
            showConfetti();
            setTimeout(() => {
                renderMemory();
                if (s.matched.length === s.cards.length) {
                    clearInterval(s.timer);
                    setTimeout(() => {
                        document.getElementById('app').innerHTML = `
                            <h2 class="section-title">🧠 משחק זיכרון</h2>
                            <div class="game-display">
                                <div class="big-emoji">🎉</div>
                                <h3>כל הכבוד! סיימת!</h3>
                                <p style="margin-top:8px;color:#555;">${s.moves} מהלכים | ${s.elapsed} שניות</p>
                            </div>
                            <div style="text-align:center;"><button class="next-btn" onclick="initMemory();renderMemory();">🔄 משחק חדש</button></div>
                        `;
                    }, 500);
                }
            }, 300);
        } else {
            setTimeout(() => { s.flipped = []; renderMemory(); }, 1000);
        }
    }
}

// ===== CONFETTI =====
function showConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#D2691E', '#F4A460', '#8B6914', '#1B2A4A', '#C4A35A', '#ff9800'];
    for (let i = 0; i < 30; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 0.5 + 's';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 2000);
}

// ===== INIT =====
showSection('trip');
