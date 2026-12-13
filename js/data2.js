// =============================================================
//  Conteúdo avançado: Níveis 6–7, exercícios de completar (casos),
//  textos de leitura e mais temas.
// =============================================================

LEVELS.push(
  {n:6, name:"Nível 6 · Vida real", cefr:"B1+", months:"Meses 13–15 (ou bónus)"},
  {n:7, name:"Nível 7 · Domínio", cefr:"B2", months:"Meses 16–18 (ou bónus)"}
);

// ---------- Exercícios de completar (gaps) para as lições 1–20 ----------
// [frase com ___, resposta, [opções]]
const GAPS = {
  u04:[["Це ___ сестра.","моя",["мій","моя","моє"]],["У ___ є кіт.","неї",["вона","неї","її"]],["Де ___ телефон?","твій",["твій","твоя","твоє"]],["Це ___ дім.","наш",["наш","наша","наші"]]],
  u05:[["Мені двадцять п'ять ___.","років",["рік","роки","років"]],["Мені двадцять два ___.","роки",["рік","роки","років"]],["Мені двадцять один ___.","рік",["рік","роки","років"]],["Це коштує сто ___.","гривень",["гривня","гривні","гривень"]]],
  u06:[["Він ___ в банку.","працює",["працюю","працює","працюють"]],["Ми ___ українську мову.","вивчаємо",["вивчаю","вивчаємо","вивчають"]],["Вони ___ музику.","слухають",["слухає","слухаємо","слухають"]],["Ти ___?","знаєш",["знаю","знаєш","знає"]]],
  u07:[["Я ___ в Лісабоні.","живу",["живе","живу","живуть"]],["Вона ___ каву.","п'є",["п'ю","п'є","п'ють"]],["Що ти ___?","робиш",["роблю","робиш","робить"]],["Ти ___ допомогти?","можеш",["можу","можеш","може"]]],
  u08:[["Він живе в ___.","Києві",["Київ","Києві","Києва"]],["Мама на ___.","кухні",["кухня","кухні","кухню"]],["Він працює в ___.","банку",["банк","банку","банком"]],["Книга на ___.","столі",["стіл","стола","столі"]],["Ми в ___.","ресторані",["ресторан","ресторані","ресторану"]]],
  u09:[["Я п'ю ___.","воду",["вода","воду","води"]],["Я йду на ___.","роботу",["робота","роботі","роботу"]],["Я бачу ___.","брата",["брат","брата","братом"]],["Вона читає ___.","газету",["газета","газети","газету"]]],
  u10:[["Вчора вона ___ вдома.","була",["був","була","були"]],["Ми ___ в Києві.","були",["був","була","були"]],["Що ви ___ вчора?","робили",["робив","робила","робили"]]],
  u11:[["Завтра я ___ працювати.","буду",["буду","будеш","будуть"]],["Що ти ___ робити?","будеш",["буду","будеш","буде"]],["Ми ___ вдома.","будемо",["будемо","будете","будуть"]]],
  u12:[["Кава без ___.","цукру",["цукор","цукру","цукром"]],["У мене немає ___.","часу",["час","часу","часом"]],["Це подарунок для ___.","мами",["мама","мами","мамі"]],["Банк біля ___.","парку",["парк","парку","парком"]],["Тут немає ___.","води",["вода","води","воду"]]],
  u13:[["___ подобається Київ.","Мені",["Я","Мене","Мені"]],["Я дзвоню ___.","мамі",["мама","маму","мамі"]],["Їй ___ квіти.","подобаються",["подобається","подобаються","подобаюся"]],["Я даю ___ книгу.","братові",["брат","брата","братові"]]],
  u14:[["Я вже ___ книгу.","прочитав",["читаю","прочитав","читатиму"]],["Завтра я ___ хліб.","куплю",["купую","куплю","купив"]],["Я завжди ___ хліб тут.","купую",["купую","куплю","купив"]]],
  u15:[["Я п'ю каву з ___.","молоком",["молоко","молока","молоком"]],["Кіт під ___.","ліжком",["ліжко","ліжка","ліжком"]],["Я працюю ___.","вчителем",["вчитель","вчителя","вчителем"]],["Ти підеш зі ___?","мною",["мене","мною","мені"]]],
  u16:[["Я часто ___ в парк.","ходжу",["йду","ходжу","їду"]],["Він щодня ___ на роботу автобусом.","їздить",["їде","їздить","ходить"]],["Зараз ми ___ в Київ.","їдемо",["їдемо","їздимо","ходимо"]]],
  u17:[["___, будь ласка.","Повторіть",["Повторіть","Повторюю","Повторив"]],["Говоріть ___, будь ласка.","повільніше",["повільно","повільніше","повільний"]]],
  u18:[["___ я мав гроші, я б купив машину.","Якби",["Якщо","Якби","Коли"]],["Якщо ___ час, я подзвоню.","буде",["буде","був","би"]],["Я ___ хотіла каву.","б",["б","би","буду"]]],
  u19:[["Я думаю, ___ це добре.","що",["що","щоб","який"]],["Це людина, ___ мені допомогла.","яка",["який","яка","яке"]],["Він хоче, ___ я подзвонив.","щоб",["що","щоб","бо"]],["Я вчу українську, ___ хочу поїхати в Україну.","бо",["бо","але","або"]]],
  u20:[["___ жаль, я не можу.","На",["На","З","До"]],["Мабуть, ти маєш ___.","рацію",["рація","рацію","рації"]]],
};
UNITS.forEach(u => { if (GAPS[u.id]) u.gaps = GAPS[u.id]; });

// ---------- Novas lições ----------
UNITS.push(
// ---------------- NÍVEL 6 ----------------
{ id:"u21", level:6, icon:"🔄", title:"Verbos reflexivos (-ся)",
  intro:`<p>Muitos verbos ucranianos têm a terminação <b>-ся</b>, como os nossos verbos com «-se»: <i>вчитися</i> (estudar, «instruir-se»), <i>називатися</i> (chamar-se), <i>повертатися</i> (voltar).</p>
  <p>Conjuga-se o verbo normalmente e junta-se <b>-ся</b> no fim: вчу<b>ся</b>, вчиш<b>ся</b>, вчить<b>ся</b>… Na 3.ª pessoa do singular, -ть + ся lê-se «-tsia»: <i>вчиться</i>.</p>
  <p>Atenção: há verbos que em português não são reflexivos e em ucraniano são: <i>сміятися</i> (rir), <i>подобатися</i> (agradar), <i>прокидатися</i> (acordar), <i>відкриватися</i> (abrir — uma loja).</p>`,
  conj:[{inf:"вчитися",pt:"estudar",forms:["вчуся","вчишся","вчиться","вчимося","вчитеся","вчаться"]},{inf:"сміятися",pt:"rir",forms:["сміюся","смієшся","сміється","сміємося","смієтеся","сміються"]},{inf:"повертатися",pt:"voltar",forms:["повертаюся","повертаєшся","повертається","повертаємося","повертаєтеся","повертаються"]}],
  vocab:[["вчитися","estudar (numa escola)"],["називатися","chamar-se"],["повертатися","voltar"],["зустрічатися","encontrar-se"],["сміятися","rir"],["прокидатися","acordar"],["одягатися","vestir-se"],["відкриватися","abrir (loja…)"],["закриватися","fechar (loja…)"],["хвилюватися","preocupar-se"],["почуватися","sentir-se"],["усміхатися","sorrir"]],
  sentences:[["Я вчуся в університеті.","Estudo na universidade."],["Як це називається?","Como se chama isto?"],["Магазин відкривається о дев'ятій.","A loja abre às nove."],["Ми зустрічаємося завтра.","Encontramo-nos amanhã."],["Він завжди сміється.","Ele está sempre a rir."],["Коли ти повертаєшся додому?","Quando voltas para casa?"],["Не хвилюйтеся, все буде добре.","Não se preocupe, vai correr tudo bem."],["Я прокидаюся о сьомій.","Acordo às sete."]],
  gaps:[["Я ___ в університеті.","вчуся",["вчу","вчуся","вчиться"]],["Як це ___?","називається",["називається","називаю","називаєшся"]],["Ми ___ завтра.","зустрічаємося",["зустрічаємо","зустрічаємося","зустрічаються"]],["Як ти ___?","почуваєшся",["почуваєш","почуваєшся","почувається"]]]
},
{ id:"u22", level:6, icon:"📏", title:"Comparar: maior, melhor, o melhor",
  intro:`<p><b>Comparativo:</b> junta-se <b>-іший</b> ao adjetivo: новий → нов<b>іший</b>, цікавий → цікав<b>іший</b>. Muitos adjetivos curtos usam <b>-ший</b> e mudam a consoante: дорогий → доро<b>жчий</b>, високий → ви<b>щий</b>.</p>
  <p>«Do que» = <b>ніж</b> (+ nominativo) ou <b>за</b> (+ acusativo): <i>Київ більший, ніж Лісабон</i> / <i>Мій брат старший за мене</i>.</p>
  <p><b>Superlativo:</b> <b>най-</b> + comparativo: найкращий (o melhor), найбільший (o maior).</p>
  <p>Também se pode usar <b>більш / найбільш</b> + adjetivo: <i>більш важливий</i> (mais importante).</p>`,
  tables:[{caption:"Irregulares e mais usados", head:["Adjetivo","Comparativo","Superlativo"], rows:[["добрий / гарний","кращий","найкращий"],["поганий","гірший","найгірший"],["великий","більший","найбільший"],["малий","менший","найменший"],["дорогий","дорожчий","найдорожчий"],["дешевий","дешевший","найдешевший"],["легкий","легший","найлегший"],["швидкий","швидший","найшвидший"],["молодий","молодший","наймолодший"],["старий","старший / старіший","найстаріший"],["високий","вищий","найвищий"]]}],
  vocab:[["кращий","melhor"],["гірший","pior"],["більший","maior"],["менший","menor"],["найкращий","o melhor"],["ніж","do que"],["краще","melhor (advérbio)"],["гірше","pior (advérbio)"],["більше","mais"],["менше","menos"],["голосніше","mais alto (som)"],["важкий","difícil"],["високий","alto"]],
  sentences:[["Київ більший, ніж Лісабон.","Kyiv é maior do que Lisboa."],["Цей фільм цікавіший.","Este filme é mais interessante."],["Це найкращий ресторан у місті.","É o melhor restaurante da cidade."],["Мій брат старший за мене.","O meu irmão é mais velho do que eu."],["Сьогодні холодніше, ніж учора.","Hoje está mais frio do que ontem."],["Говоріть, будь ласка, голосніше.","Fale mais alto, por favor."],["Для мене це найважче слово.","Para mim esta é a palavra mais difícil."],["Я почуваюся краще.","Sinto-me melhor."]],
  gaps:[["Київ ___, ніж Лісабон.","більший",["великий","більший","найбільший"]],["Це ___ ресторан у місті.","найкращий",["кращий","найкращий","добрий"]],["Мій брат старший за ___.","мене",["я","мене","мені"]],["Я почуваюся ___.","краще",["кращий","краще","добре"]]]
},
{ id:"u23", level:6, icon:"🕰️", title:"Horas, datas e números ordinais",
  intro:`<p>As horas dizem-se com <b>ordinais femininos</b> (porque <i>година</i> é feminino): <i>Котра година?</i> — <i>Перша. Друга. Третя. П'ята година.</i></p>
  <p>«Às…» = <b>о</b> + locativo: о першій, о другій, о п'ятій, о сьомій, о восьмій. «A que horas?» = <b>О котрій?</b></p>
  <p>«E meia» diz-se ao contrário: <b>пів на</b> + hora seguinte: <i>пів на восьму</i> = 7h30 («meia para a oitava»).</p>
  <p><b>Datas</b>: ordinal neutro + mês no genitivo: <i>перше травня</i> (1 de maio). «No dia…» → genitivo: <i>двадцятого березня</i> (a 20 de março).</p>`,
  tables:[{caption:"Ordinais", head:["","masc.","«às … horas»"], rows:[["1.º","перший","о першій"],["2.º","другий","о другій"],["3.º","третій","о третій"],["4.º","четвертий","о четвертій"],["5.º","п'ятий","о п'ятій"],["6.º","шостий","о шостій"],["7.º","сьомий","о сьомій"],["8.º","восьмий","о восьмій"],["9.º","дев'ятий","о дев'ятій"],["10.º","десятий","о десятій"],["11.º","одинадцятий","об одинадцятій"],["12.º","дванадцятий","о дванадцятій"]]}],
  vocab:[["перший","primeiro"],["другий","segundo"],["третій","terceiro"],["четвертий","quarto"],["п'ятий","quinto"],["десятий","décimo"],["котра година?","que horas são?"],["о котрій?","a que horas?"],["пів на","e meia (da hora anterior)"],["опівдні","ao meio-dia"],["опівночі","à meia-noite"],["число","data / número"],["день народження","aniversário"],["народитися","nascer"]],
  sentences:[["Котра година?","Que horas são?"],["Зараз третя година.","Agora são três horas."],["О котрій починається фільм?","A que horas começa o filme?"],["Фільм починається о восьмій.","O filme começa às oito."],["Зустрінемося о пів на сьому.","Encontramo-nos às seis e meia."],["Сьогодні перше травня.","Hoje é um de maio."],["Я народився двадцятого березня.","Nasci a vinte de março. (m)"],["Коли в тебе день народження?","Quando é o teu aniversário?"]],
  gaps:[["Фільм починається о ___.","восьмій",["вісім","восьмій","восьма"]],["Зараз ___ година.","третя",["три","третя","третій"]],["Сьогодні ___ травня.","перше",["один","перше","першого"]],["Я народився двадцятого ___.","березня",["березень","березня","березні"]]]
},
{ id:"u24", level:6, icon:"📣", title:"Discurso indireto: disse que, perguntou se…",
  intro:`<p>Para contar o que alguém disse:</p>
  <ul><li><b>сказав, що…</b> — disse que…</li><li><b>запитав, чи…</b> — perguntou se… (<b>чи</b> = «se», em perguntas de sim/não)</li><li><b>запитав, де / коли / як…</b> — com palavra interrogativa</li><li><b>попросив, щоб</b> + passado — pediu que…</li></ul>
  <p><b>Diferença importante:</b> o ucraniano <b>mantém o tempo original</b>. «Ele disse que <i>vinha</i>» = <i>Він сказав, що <b>прийде</b></i> (literalmente «que virá»).</p>
  <p><b>Чи</b> também pode abrir uma pergunta direta, de forma mais cuidada: <i>Чи можна тут фотографувати?</i></p>`,
  vocab:[["чи","se / (partícula interrogativa)"],["запитати","perguntar (perf.)"],["попросити","pedir (perf.)"],["відповісти","responder (perf.)"],["пояснити","explicar (perf.)"],["розповісти","contar (perf.)"],["повідомити","informar (perf.)"],["обіцяти","prometer"],["зателефонувати","telefonar (perf.)"],["фотографувати","fotografar"]],
  sentences:[["Він сказав, що прийде пізніше.","Ele disse que vinha mais tarde."],["Вона запитала, чи я говорю українською.","Ela perguntou se eu falo ucraniano."],["Я не знаю, чи він удома.","Não sei se ele está em casa."],["Мама попросила, щоб я купив хліб.","A mãe pediu que eu comprasse pão."],["Чи можна тут фотографувати?","Pode-se fotografar aqui?"],["Скажи йому, що я зателефоную.","Diz-lhe que eu telefono."],["Він запитав, де вокзал.","Ele perguntou onde é a estação."]],
  gaps:[["Вона запитала, ___ я говорю українською.","чи",["що","чи","щоб"]],["Він сказав, ___ прийде пізніше.","що",["що","чи","щоб"]],["Мама попросила, ___ я купив хліб.","щоб",["що","чи","щоб"]]]
},
{ id:"u25", level:6, icon:"🔢", title:"Plural: muitos amigos, cinco maçãs",
  intro:`<p>Com <b>5 ou mais</b>, e depois de <b>багато, мало, скільки, кілька, немає</b>, usa-se o <b>genitivo plural</b>. É das formas mais irregulares, por isso aprende as mais comuns de cor.</p>
  <ul><li>Femininos e neutros perdem muitas vezes a terminação: книга → <b>книг</b>, хвилина → <b>хвилин</b>, місто → <b>міст</b>, яблуко → <b>яблук</b></li>
  <li>Masculinos costumam ganhar <b>-ів</b>: брат → <b>братів</b>, парк → <b>парків</b>, рік → <b>років</b>, день → <b>днів</b></li>
  <li>Irregulares: друг → <b>друзів</b>, людина → <b>людей</b>, гроші → <b>грошей</b>, діти → <b>дітей</b></li></ul>
  <p>«Há X tempo» com ação que continua: presente + tempo: <i>Він живе тут десять років</i> (vive aqui há dez anos).</p>`,
  tables:[{caption:"Singular → genitivo plural", head:["1","2–4","5+"], rows:[["книга","книги","книг"],["хвилина","хвилини","хвилин"],["брат","брати","братів"],["день","дні","днів"],["рік","роки","років"],["яблуко","яблука","яблук"],["людина","людини","людей"],["друг","друзі","друзів"]]}],
  vocab:[["друзів","amigos (gen. pl.)"],["людей","pessoas (gen. pl.)"],["хвилин","minutos (gen. pl.)"],["днів","dias (gen. pl.)"],["книг","livros (gen. pl.)"],["кілька","alguns / vários"],["чекати","esperar"],["люди","pessoas"],["яблук","maçãs (gen. pl.)"]],
  sentences:[["У мене багато друзів.","Tenho muitos amigos."],["Скільки тут людей?","Quantas pessoas há aqui?"],["Я чекаю вже двадцять хвилин.","Já estou à espera há vinte minutos."],["У місті багато парків.","Na cidade há muitos parques."],["Тут немає магазинів.","Aqui não há lojas."],["Мені потрібно п'ять яблук.","Preciso de cinco maçãs."],["Він живе тут десять років.","Ele vive aqui há dez anos."],["Я купив кілька книг.","Comprei alguns livros."]],
  gaps:[["У мене багато ___.","друзів",["друзі","друзів","друга"]],["Скільки тут ___?","людей",["люди","людей","людина"]],["Я чекаю двадцять ___.","хвилин",["хвилини","хвилин","хвилина"]],["У мене два ___.","брати",["брат","брати","братів"]],["Тут немає ___.","магазинів",["магазини","магазинів","магазин"]]]
},
// ---------------- NÍVEL 7 ----------------
{ id:"u26", level:7, icon:"🧠", title:"Gerúndios e particípios",
  intro:`<p><b>Gerúndio (дієприслівник)</b> — «fazendo», «tendo feito»:</p>
  <ul><li>Imperfetivo: 3.ª pessoa do plural + <b>-учи/-ючи/-ачи/-ячи</b>: читають → <b>читаючи</b> (lendo), говорять → <b>говорячи</b> (falando)</li>
  <li>Perfetivo: passado masculino + <b>-ши</b>: зробив → <b>зробивши</b> (tendo feito), прийшов → <b>прийшовши</b></li></ul>
  <p><b>Particípio passivo</b> — «feito», «escrito»: <b>-ний / -тий</b>: написаний, зроблений, відчинений (aberto), зачинений (fechado), відкритий.</p>
  <p>Muito típico do ucraniano: forma impessoal em <b>-но / -то</b>: <i>Роботу зроблено</i> (o trabalho está feito), <i>Зачинено</i> (fechado — nas portas das lojas).</p>
  <p>Os particípios ativos do presente («que lê») são evitados — prefere-se <i>який читає</i>.</p>`,
  vocab:[["читаючи","lendo"],["говорячи","falando"],["працюючи","trabalhando"],["зробивши","tendo feito"],["прийшовши","tendo chegado"],["відчинений","aberto (porta, loja)"],["зачинений","fechado"],["написаний","escrito"],["зроблений","feito"],["куплений","comprado"],["заснути","adormecer"],["економити","poupar"],["зачинено","fechado (aviso)"]],
  sentences:[["Читаючи книгу, я заснув.","A ler o livro, adormeci."],["Прийшовши додому, вона подзвонила мамі.","Depois de chegar a casa, ela ligou à mãe."],["Магазин зачинений.","A loja está fechada."],["Двері відчинені.","A porta está aberta."],["Лист уже написаний.","A carta já está escrita."],["Працюючи вдома, я економлю час.","Trabalhando em casa, poupo tempo."],["Роботу зроблено.","O trabalho está feito."]],
  gaps:[["___ книгу, я заснув.","Читаючи",["Читаю","Читаючи","Читав"]],["___ додому, вона подзвонила мамі.","Прийшовши",["Прийшла","Прийшовши","Приходить"]],["Двері ___.","відчинені",["відчиняють","відчинені","відчинити"]]]
},
{ id:"u27", level:7, icon:"😄", title:"Expressões idiomáticas e coloquiais",
  intro:`<p>Para soar natural, precisas das expressões que os nativos usam todos os dias. Muitas não se traduzem palavra a palavra — aprende-as como blocos.</p>
  <p><i>Ні пуху ні пера!</i> deseja-se antes de um exame (a resposta tradicional é <i>До біса!</i>). <i>Давай на «ти»</i> é a forma de propor deixar de tratar por «você».</p>`,
  vocab:[["без проблем","sem problema"],["не варто","não tens de quê"],["нічого страшного","não faz mal"],["мені все одно","para mim tanto faz"],["тримай кулаки","faz figas"],["та ну!","não me digas! / a sério?"],["ну і що?","e então?"],["звісно","claro"],["як по маслу","às mil maravilhas"],["ні пуху ні пера","boa sorte!"],["бити байдики","mandriar"],["вішати локшину на вуха","enganar, contar patranhas"],["ведмежа послуга","favor que prejudica"],["давай на «ти»","vamos tratar-nos por tu"]],
  sentences:[["Дякую! — Не варто.","Obrigado! — Não tens de quê."],["Вибач, я запізнився. — Нічого страшного.","Desculpa, atrasei-me. — Não faz mal."],["Мені все одно, куди йти.","Para mim tanto faz para onde ir."],["Завтра в мене іспит. — Тримаю кулаки!","Amanhã tenho exame. — Faço figas!"],["Все пройшло як по маслу.","Correu tudo às mil maravilhas."],["Не вішай мені локшину на вуха!","Não me contes patranhas!"],["Досить бити байдики!","Chega de mandriar!"],["Давай на «ти»?","Tratamo-nos por tu?"]],
  gaps:[["Дякую! — Не ___.","варто",["варто","треба","можна"]],["Мені все ___.","одно",["одно","один","одна"]],["Все пройшло як по ___.","маслу",["маслу","масло","масла"]]]
},
{ id:"u28", level:7, icon:"✉️", title:"Registo formal: emails, cartas, telefone",
  intro:`<p>Em situações formais usa-se sempre <b>ви</b> e o <b>vocativo</b> (o 7.º caso!), usado para chamar alguém:</p>
  <ul><li>Іван → <b>Іване</b>, Петро → <b>Петре</b>, пан → <b>пане</b></li><li>Олена → <b>Олено</b>, Марія → <b>Маріє</b>, пані → <b>пані</b></li></ul>
  <p>Início de email: <i>Шановний пане Іване!</i> / <i>Шановна пані Олено!</i> &nbsp; Fim: <i>З повагою,</i> (com os melhores cumprimentos).</p>
  <p>Para pedir com cortesia usa o condicional: <i>Чи могли б ви…?</i> (Poderia…?)</p>`,
  tables:[{caption:"Vocativo", head:["Nominativo","Vocativo"], rows:[["Іван","Іване"],["Петро","Петре"],["Андрій","Андрію"],["Олена","Олено"],["Марія","Маріє"],["пан","пане"],["друг","друже"],["мама","мамо"]]}],
  vocab:[["шановний","estimado / exmo."],["з повагою","com os melhores cumprimentos"],["у додатку","em anexo"],["надсилати","enviar"],["відповідь","resposta"],["затримка","atraso / demora"],["документ","documento"],["звіт","relatório"],["відрядження","viagem de trabalho"],["перенести","adiar / mudar (data)"],["алло","estou? (telefone)"],["слухаю","diga (ao telefone)"],["перетелефонувати","voltar a ligar"]],
  sentences:[["Шановний пане Іване!","Exmo. Sr. Ivan,"],["Чи могли б ви мені допомогти?","Poderia ajudar-me?"],["Дякую за швидку відповідь.","Obrigado pela resposta rápida."],["У додатку надсилаю документи.","Em anexo envio os documentos."],["Чекаю на вашу відповідь.","Aguardo a sua resposta."],["Вибачте за затримку.","Desculpe a demora."],["Алло, слухаю!","Estou, sim? Diga!"],["Я вам перетелефоную.","Volto a ligar-lhe."]],
  gaps:[["Шановна пані ___!","Олено",["Олена","Олено","Олені"]],["Шановний пане ___!","Іване",["Іван","Іване","Івана"]],["Чи ___ б ви мені допомогти?","могли",["можете","могли","можу"]],["Дякую за ___ відповідь.","швидку",["швидка","швидку","швидкий"]]]
},
{ id:"u29", level:7, icon:"⚖️", title:"Argumentar e debater",
  intro:`<p>No nível B2 já consegues defender uma opinião com estrutura. Organiza o discurso com conectores:</p>
  <ul><li>Ordenar: <b>по-перше, по-друге, нарешті</b></li><li>Contrastar: <b>з одного боку… з іншого боку</b>, <b>однак, проте</b></li><li>Acrescentar: <b>крім того, до того ж</b></li><li>Opinar: <b>на мою думку, я переконаний, що…</b></li><li>Concluir: <b>отже, таким чином</b></li></ul>
  <p>Treina: escolhe um tema (trabalhar em casa, viver na cidade ou no campo…) e fala 2 minutos usando pelo menos 5 conectores.</p>`,
  vocab:[["з одного боку","por um lado"],["з іншого боку","por outro lado"],["по-перше","em primeiro lugar"],["по-друге","em segundo lugar"],["крім того","além disso"],["однак","contudo"],["на мою думку","na minha opinião"],["я переконаний","estou convencido"],["залежить від","depende de"],["перевага","vantagem"],["недолік","desvantagem"],["таким чином","deste modo"],["погоджуватися","concordar"],["ціна","preço"]],
  sentences:[["З одного боку, це дешевше, з іншого боку — гірше.","Por um lado é mais barato; por outro, é pior."],["На мою думку, це хороша ідея.","Na minha opinião, é uma boa ideia."],["По-перше, це дорого; по-друге, це далеко.","Em primeiro lugar é caro; em segundo, é longe."],["Крім того, у мене немає часу.","Além disso, não tenho tempo."],["Це залежить від погоди.","Depende do tempo."],["Однак я не зовсім згоден.","Contudo, não concordo totalmente."],["Головна перевага — ціна.","A principal vantagem é o preço."],["Я переконаний, що ми встигнемо.","Estou convencido de que vamos a tempo."]],
  gaps:[["Це залежить від ___.","погоди",["погода","погоди","погоду"]],["З одного боку, це дешевше, з ___ боку — гірше.","іншого",["інший","іншого","іншому"]],["Крім ___, у мене немає часу.","того",["то","того","тим"]]]
},
{ id:"u30", level:7, icon:"🌍", title:"Temas abstratos: sociedade, futuro, cultura",
  intro:`<p>Para conversas mais profundas precisas de vocabulário abstrato. Repara que muitos nomes abstratos são <b>neutros em -ння / -ття</b> (<i>життя</i> vida, <i>навчання</i> estudo) ou femininos.</p>
  <p>Daqui em diante: lê notícias, ouve podcasts intermédios e resume em voz alta o que leste. É assim que se passa do B1 para o B2.</p>`,
  vocab:[["життя","vida"],["освіта","educação"],["розвиток","desenvolvimento"],["країна","país"],["технології","tecnologia"],["довкілля","ambiente"],["традиція","tradição"],["свято","festa / feriado"],["майбутнє","futuro"],["минуле","passado"],["здоров'я","saúde"],["дослідження","estudo / investigação"],["результат","resultado"],["змінювати","mudar"],["берегти","proteger / cuidar"],["важливий","importante"]],
  sentences:[["Освіта дуже важлива для розвитку країни.","A educação é muito importante para o desenvolvimento do país."],["Технології швидко змінюють наше життя.","A tecnologia muda rapidamente a nossa vida."],["Ми повинні берегти довкілля.","Devemos proteger o ambiente."],["Це свято має давню традицію.","Esta festa tem uma tradição antiga."],["У майбутньому все буде інакше.","No futuro tudo será diferente."],["Дослідження показало цікаві результати.","O estudo mostrou resultados interessantes."],["Здоров'я — найважливіше.","A saúde é o mais importante."]],
  gaps:[["Освіта важлива для ___ країни.","розвитку",["розвиток","розвитку","розвитком"]],["Технології змінюють наше ___.","життя",["життя","життям","життю"]],["У ___ все буде інакше.","майбутньому",["майбутнє","майбутнього","майбутньому"]]]
}
);

// ---------- Mais temas ----------
THEMES.push(
{ id:"compras", icon:"🛍️", title:"Compras e dinheiro", level:3, words:[["ціна","preço"],["знижка","desconto"],["каса","caixa"],["чек","talão"],["розмір","tamanho"],["примірочна","provador"],["готівка","dinheiro vivo"],["картка","cartão"],["решта","troco"],["пакет","saco"],["продавець","vendedor"],["покупець","cliente"],["відділ","secção"],["дешево","barato"],["дорого","caro"]]},
{ id:"saude", icon:"🩺", title:"No médico", level:4, words:[["медсестра","enfermeira"],["температура","febre / temperatura"],["кашель","tosse"],["нежить","nariz entupido"],["болить голова","dói a cabeça"],["рецепт","receita"],["таблетка","comprimido"],["алергія","alergia"],["швидка допомога","ambulância"],["запис","marcação"],["здоровий","saudável"],["одужувати","recuperar"],["лікування","tratamento"],["біль","dor"]]},
{ id:"natureza", icon:"🌲", title:"Natureza", level:4, words:[["гора","montanha"],["море","mar"],["річка","rio"],["озеро","lago"],["ліс","floresta"],["поле","campo"],["дерево","árvore"],["квітка","flor"],["трава","relva"],["небо","céu"],["зірка","estrela"],["пляж","praia"],["острів","ilha"],["птах","pássaro"],["тварина","animal"]]},
{ id:"tecnologia", icon:"📱", title:"Tecnologia", level:5, words:[["застосунок","aplicação"],["сайт","site"],["пароль","palavra-passe"],["мережа","rede"],["завантажити","descarregar"],["повідомлення","mensagem"],["екран","ecrã"],["клавіатура","teclado"],["зарядка","carregador"],["акумулятор","bateria"],["оновлення","atualização"],["файл","ficheiro"],["пошук","pesquisa"],["налаштування","definições"]]},
{ id:"cultura", icon:"🎭", title:"Cultura e sociedade", level:6, words:[["суспільство","sociedade"],["культура","cultura"],["мистецтво","arte"],["наука","ciência"],["народ","povo"],["столиця","capital"],["громадянин","cidadão"],["закон","lei"],["право","direito"],["пісня","canção"],["письменник","escritor"],["вишиванка","camisa bordada tradicional"],["звичай","costume"],["пам'ятник","monumento"]]},
{ id:"conectores", icon:"🔗", title:"Conectores avançados", level:7, words:[["проте","porém"],["отже","portanto"],["адже","pois / afinal"],["натомість","em vez disso"],["тобто","ou seja"],["зокрема","nomeadamente"],["водночас","ao mesmo tempo"],["згодом","mais tarde"],["нарешті","finalmente"],["раптом","de repente"],["насамперед","antes de mais"],["принаймні","pelo menos"],["навіть","até / mesmo"],["майже","quase"],["до того ж","além disso"]]}
);

// ---------- Textos de leitura ----------
const READINGS = [
{ id:"r1", level:1, title:"Олена", text:["Привіт!","Мене звати Олена.","Я українка, я з Києва.","Я студентка.","У мене є брат і сестра.","Мій брат лікар.","Моя сестра вчителька.","У нас є кіт."],
  pt:"Olá! Chamo-me Olena. Sou ucraniana, sou de Kyiv. Sou estudante. Tenho um irmão e uma irmã. O meu irmão é médico. A minha irmã é professora. Temos um gato.",
  qs:[["De onde é a Olena?","De Kyiv",["De Lviv","De Kyiv","De Lisboa"]],["O que faz o irmão dela?","É médico",["É professor","É médico","É estudante"]],["Que animal têm?","Um gato",["Um cão","Um gato","Nenhum"]]]},
{ id:"r2", level:2, title:"Марко в Лісабоні", text:["Марко живе в Лісабоні.","Він працює в банку.","Щодня він снідає вдома, а потім йде на роботу.","Він любить каву без цукру.","Увечері він вивчає українську мову, бо його дружина — українка."],
  pt:"O Marco vive em Lisboa. Trabalha num banco. Todos os dias toma o pequeno-almoço em casa e depois vai para o trabalho. Gosta de café sem açúcar. À noite estuda ucraniano, porque a mulher dele é ucraniana.",
  qs:[["Onde trabalha o Marco?","Num banco",["Numa escola","Num banco","Num restaurante"]],["Como gosta do café?","Sem açúcar",["Com leite","Sem açúcar","Com açúcar"]],["Porque aprende ucraniano?","A mulher é ucraniana",["Vai viajar","A mulher é ucraniana","Por causa do trabalho"]]]},
{ id:"r3", level:3, title:"Літо у Львові", text:["Минулого літа ми були у Львові.","Місто дуже гарне.","Ми гуляли старими вулицями, пили каву і їли вареники.","Мені дуже сподобався Львів.","Наступного року ми поїдемо в Одесу, бо там є море."],
  pt:"No verão passado estivemos em Lviv. A cidade é muito bonita. Passeámos pelas ruas antigas, bebemos café e comemos varenyky. Gostei muito de Lviv. No próximo ano vamos a Odesa, porque lá há mar.",
  qs:[["Onde estiveram no verão passado?","Em Lviv",["Em Kyiv","Em Lviv","Em Odesa"]],["O que comeram?","Varenyky",["Borsch","Varenyky","Peixe"]],["Porque vão a Odesa?","Porque há mar",["Porque é barato","Porque há mar","Por causa da família"]]]},
{ id:"r4", level:4, title:"Запізнення", text:["Щоранку Андрій їздить на роботу автобусом.","Але вчора автобуса не було, тому він пішов пішки.","Він прийшов на роботу о десятій, на годину пізніше.","Начальник нічого не сказав, бо сам запізнився."],
  pt:"Todas as manhãs o Andriy vai para o trabalho de autocarro. Mas ontem não havia autocarro, por isso foi a pé. Chegou ao trabalho às dez, uma hora mais tarde. O chefe não disse nada, porque ele próprio se atrasou.",
  qs:[["Como vai o Andriy normalmente para o trabalho?","De autocarro",["A pé","De autocarro","De carro"]],["A que horas chegou ontem?","Às dez",["Às nove","Às dez","Às onze"]],["Porque é que o chefe não disse nada?","Também se atrasou",["Estava doente","Também se atrasou","Não reparou"]]]},
{ id:"r5", level:5, title:"Мрії про подорожі", text:["Якби в мене було більше часу, я б частіше подорожував.","Але я працюю з понеділка до п'ятниці.","Тому я подорожую лише влітку.","Цього року я хочу поїхати в Карпати, щоб побачити гори."],
  pt:"Se eu tivesse mais tempo, viajava mais vezes. Mas trabalho de segunda a sexta. Por isso só viajo no verão. Este ano quero ir aos Cárpatos para ver as montanhas.",
  qs:[["Quando viaja o autor?","Só no verão",["Aos fins de semana","Só no verão","No inverno"]],["Para onde quer ir este ano?","Aos Cárpatos",["A Odesa","Aos Cárpatos","A Kyiv"]],["Para quê?","Para ver as montanhas",["Para ver o mar","Para ver as montanhas","Para visitar a família"]]]},
{ id:"r6", level:6, title:"Оксана", text:["Оксана прокидається о сьомій.","Вона вчиться в університеті, а ввечері працює в кав'ярні.","Їй двадцять два роки.","Вона каже, що найважче — знайти час для відпочинку.","У неї багато друзів, але бачаться вони лише на вихідних."],
  pt:"A Oksana acorda às sete. Estuda na universidade e à noite trabalha num café. Tem vinte e dois anos. Diz que o mais difícil é encontrar tempo para descansar. Tem muitos amigos, mas só se veem ao fim de semana.",
  qs:[["Onde trabalha a Oksana?","Num café",["Numa loja","Num café","Na universidade"]],["O que é o mais difícil para ela?","Encontrar tempo para descansar",["Acordar cedo","Encontrar tempo para descansar","Estudar"]],["Quando vê os amigos?","Ao fim de semana",["Todos os dias","Ao fim de semana","Nunca"]]]},
{ id:"r7", level:7, title:"Лист", text:["Шановна пані Олено!","Дякую за ваш лист.","На жаль, я не зможу прийти на зустріч у четвер, бо буду у відрядженні.","Чи могли б ми перенести зустріч на наступний понеділок?","У додатку надсилаю звіт.","З повагою, Педро."],
  pt:"Exma. Sra. Olena, obrigado pela sua carta. Infelizmente não poderei ir à reunião de quinta-feira, porque estarei em viagem de trabalho. Poderíamos adiar a reunião para a próxima segunda-feira? Em anexo envio o relatório. Com os melhores cumprimentos, Pedro.",
  qs:[["Porque não pode o Pedro ir à reunião?","Vai estar em viagem de trabalho",["Está doente","Vai estar em viagem de trabalho","Tem outra reunião"]],["Para quando propõe a reunião?","Para a próxima segunda-feira",["Para sexta-feira","Para a próxima segunda-feira","Para quinta-feira"]],["O que envia em anexo?","O relatório",["Uma fotografia","O relatório","Um contrato"]]]},
{ id:"r8", level:7, title:"Робота вдома", text:["Сьогодні багато людей працює вдома.","З одного боку, це зручно: не треба витрачати час на дорогу.","З іншого боку, деяким людям бракує спілкування з колегами.","На мою думку, найкраще — поєднувати обидва варіанти."],
  pt:"Hoje muitas pessoas trabalham em casa. Por um lado é prático: não é preciso gastar tempo na deslocação. Por outro lado, algumas pessoas sentem falta do convívio com os colegas. Na minha opinião, o melhor é combinar as duas opções.",
  qs:[["Qual a vantagem de trabalhar em casa?","Não se perde tempo na deslocação",["Ganha-se mais","Não se perde tempo na deslocação","Trabalha-se menos"]],["Qual a desvantagem?","Falta de convívio com colegas",["É mais caro","Falta de convívio com colegas","Há mais trabalho"]],["Qual é a opinião do autor?","Combinar as duas opções",["Trabalhar só em casa","Trabalhar só no escritório","Combinar as duas opções"]]]}
];

// ---------- Plano: meses extra ----------
PLAN.push(
  {m:13, goal:"Nível 6 · Unidades 21–23", app:"Reflexivos, comparativos, horas e datas. Faz o exame do Nível 5 antes de começar.", out:"Conversa 3×/semana. Lê um artigo curto por dia e resume-o em voz alta."},
  {m:14, goal:"Unidades 24–25 + Leituras", app:"Discurso indireto e plurais. Revê os textos de leitura sem tradução.", out:"Vê uma série completa com legendas em ucraniano."},
  {m:15, goal:"Exame do Nível 6", app:"Revisão geral de casos com os exercícios de completar.", out:"Escreve um texto de 200 palavras por semana e pede correção a um nativo."},
  {m:16, goal:"Nível 7 · Unidades 26–27", app:"Gerúndios, particípios e expressões idiomáticas.", out:"Podcasts sem legendas. Usa as expressões nas conversas."},
  {m:17, goal:"Unidades 28–29", app:"Registo formal e argumentação.", out:"Escreve emails formais; faz pequenos debates com o tutor."},
  {m:18, goal:"Unidade 30 + exame do Nível 7", app:"Temas abstratos. Exame final.", out:"Meta: B2 — conversas longas sobre qualquer tema do dia-a-dia e do trabalho."}
);
