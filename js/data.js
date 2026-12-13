// =============================================================
//  Conteúdo da app. Para acrescentar matéria, basta editar este ficheiro.
//  Vocabulário: ["ucraniano", "português"]
// =============================================================

const PRON = ["я", "ти", "він/вона", "ми", "ви", "вони"];

const ALPHABET = [
  {u:"А",l:"а",r:"a",pt:"«a» aberto, como em «pá»",w:"мама",wp:"mãe",g:"igual"},
  {u:"Б",l:"б",r:"b",pt:"«b» como em «bola»",w:"банк",wp:"banco",g:"nova"},
  {u:"В",l:"в",r:"v",pt:"«v»; no fim da sílaba soa quase como um «u» (був ≈ «buu»)",w:"вода",wp:"água",g:"falsa"},
  {u:"Г",l:"г",r:"h",pt:"«h» aspirado e sonoro, vindo da garganta — não é «g»!",w:"голова",wp:"cabeça",g:"nova"},
  {u:"Ґ",l:"ґ",r:"g",pt:"«g» duro como em «gato» (letra rara)",w:"ґанок",wp:"alpendre",g:"nova"},
  {u:"Д",l:"д",r:"d",pt:"«d» como em «dado» (nunca «dj»)",w:"дім",wp:"casa",g:"nova"},
  {u:"Е",l:"е",r:"e",pt:"«é» aberto, como em «pé»",w:"метро",wp:"metro",g:"igual"},
  {u:"Є",l:"є",r:"ye",pt:"«ié», como em «iéti»",w:"Європа",wp:"Europa",g:"nova"},
  {u:"Ж",l:"ж",r:"zh",pt:"«j» como em «já»",w:"журнал",wp:"revista",g:"nova"},
  {u:"З",l:"з",r:"z",pt:"«z» como em «zero» (parece um 3!)",w:"зима",wp:"inverno",g:"nova"},
  {u:"И",l:"и",r:"y",pt:"«i» curto e aberto, entre «i» e «e» (parece um N ao contrário)",w:"син",wp:"filho",g:"falsa"},
  {u:"І",l:"і",r:"i",pt:"«i» como em «ilha»",w:"ніч",wp:"noite",g:"igual"},
  {u:"Ї",l:"ї",r:"yi",pt:"«ii» — um «i» com uma semivogal antes",w:"їжа",wp:"comida",g:"nova"},
  {u:"Й",l:"й",r:"y",pt:"«i» semivogal, como em «iogurte» ou «pai»",w:"йогурт",wp:"iogurte",g:"nova"},
  {u:"К",l:"к",r:"k",pt:"«c» duro, como em «casa»",w:"кава",wp:"café",g:"igual"},
  {u:"Л",l:"л",r:"l",pt:"«l» como em «lua»",w:"лампа",wp:"candeeiro",g:"nova"},
  {u:"М",l:"м",r:"m",pt:"«m»",w:"молоко",wp:"leite",g:"igual"},
  {u:"Н",l:"н",r:"n",pt:"«n» — parece um H, mas é N!",w:"ніс",wp:"nariz",g:"falsa"},
  {u:"О",l:"о",r:"o",pt:"«ó» claro — nunca se fecha em «u» como no português",w:"око",wp:"olho",g:"igual"},
  {u:"П",l:"п",r:"p",pt:"«p»",w:"парк",wp:"parque",g:"nova"},
  {u:"Р",l:"р",r:"r",pt:"«r» vibrado, como em «caro» — parece P, mas é R!",w:"рука",wp:"mão",g:"falsa"},
  {u:"С",l:"с",r:"s",pt:"«s» sempre surdo, como em «sol» — parece C, mas é S!",w:"сонце",wp:"sol",g:"falsa"},
  {u:"Т",l:"т",r:"t",pt:"«t» (nunca «tch»)",w:"театр",wp:"teatro",g:"igual"},
  {u:"У",l:"у",r:"u",pt:"«u» como em «uva» — parece Y, mas é U!",w:"вулиця",wp:"rua",g:"falsa"},
  {u:"Ф",l:"ф",r:"f",pt:"«f»",w:"фото",wp:"fotografia",g:"nova"},
  {u:"Х",l:"х",r:"kh",pt:"som gutural, como o «j» espanhol de «jamón» — parece X!",w:"хліб",wp:"pão",g:"falsa"},
  {u:"Ц",l:"ц",r:"ts",pt:"«ts» como em «tsé-tsé»",w:"цукор",wp:"açúcar",g:"nova"},
  {u:"Ч",l:"ч",r:"ch",pt:"«tch» como em «tchau»",w:"чай",wp:"chá",g:"nova"},
  {u:"Ш",l:"ш",r:"sh",pt:"«ch» como em «chave»",w:"школа",wp:"escola",g:"nova"},
  {u:"Щ",l:"щ",r:"shch",pt:"«chtch» — «ch» seguido de «tch»",w:"що",wp:"o quê",g:"nova"},
  {u:"Ь",l:"ь",r:"(sem som)",pt:"sinal brando: não tem som próprio, amolece a consoante anterior (um «i» levíssimo)",w:"сіль",wp:"sal",g:"nova"},
  {u:"Ю",l:"ю",r:"yu",pt:"«iu» como em «iurta»",w:"юнак",wp:"rapaz, jovem",g:"nova"},
  {u:"Я",l:"я",r:"ya",pt:"«iá» como em «iate»",w:"яблуко",wp:"maçã",g:"nova"},
];

const ALPHA_GROUPS = {
  igual: ["Amigas", "Parecem e soam (quase) como em português. Começa por aqui."],
  falsa: ["Falsas amigas", "Parecem letras latinas mas soam de outra maneira. São as que mais enganam!"],
  nova:  ["Novas", "Letras que não existem no nosso alfabeto. Aprende-as aos poucos."],
};

const ALPHA_TIPS = `
<p>O ucraniano escreve-se com o <b>alfabeto cirílico</b> — 33 letras. A boa notícia: <b>lê-se quase como se escreve</b>. Cada letra tem praticamente sempre o mesmo som.</p>
<ul>
<li>As vogais <b>não se reduzem</b> como em português: <i>молоко</i> lê-se «mo-lo-kó», não «mulucó».</li>
<li>O <b>acento tónico</b> é livre e não se escreve. Ouve sempre a palavra (🔊) e imita.</li>
<li><b>Я, Ю, Є, Ї</b> são vogais «com i à frente»: ia, iu, ié, ii.</li>
<li>O apóstrofo (<b>'</b>) separa consoante e vogal: <i>п'ять</i> = «p-iat», <i>м'ясо</i> = «m-iasso».</li>
<li>A escrita à mão (cursiva) é diferente da impressa: т escreve-se como um «m», д como um «g», и como um «u». Pratica no separador ✍️.</li>
</ul>`;

// -------------------------------------------------------------
// LIÇÕES (gramática progressiva)
// -------------------------------------------------------------
const LEVELS = [
  {n:1, name:"Nível 1 · Primeiros passos", cefr:"A1", months:"Meses 1–2"},
  {n:2, name:"Nível 2 · O presente e o espaço", cefr:"A1+", months:"Meses 3–4"},
  {n:3, name:"Nível 3 · Passado, futuro e casos", cefr:"A2", months:"Meses 5–6"},
  {n:4, name:"Nível 4 · Falar como um nativo", cefr:"A2+/B1", months:"Meses 7–9"},
  {n:5, name:"Nível 5 · Conversa a sério", cefr:"B1", months:"Meses 10–12"},
];

const UNITS = [
// ---------------- NÍVEL 1 ----------------
{ id:"u01", level:1, icon:"👋", title:"Olá! Cumprimentos e sobrevivência",
  intro:`<p>As primeiras frases que vais usar todos os dias. Repara que o ucraniano tem duas formas de tratamento, como o português: <b>ти</b> (tu) e <b>ви</b> (você/o senhor, e também «vós»).</p>
  <p><b>Будь ласка</b> serve para «por favor» <i>e</i> para «de nada». <b>Дякую</b> é «obrigado/a» (não muda com o género).</p>`,
  vocab:[["привіт","olá"],["добрий день","bom dia / boa tarde"],["доброго ранку","bom dia (de manhã)"],["добрий вечір","boa noite (ao chegar)"],["на добраніч","boa noite (ao deitar)"],["до побачення","adeus"],["бувай","tchau"],["дякую","obrigado/a"],["будь ласка","por favor / de nada"],["вибачте","desculpe"],["так","sim"],["ні","não"],["добре","bem / está bem"],["як справи?","como estás?"],["мене звати","chamo-me"],["дуже приємно","muito prazer"]],
  sentences:[["Привіт! Як справи?","Olá! Como estás?"],["Добре, дякую.","Bem, obrigado."],["Мене звати Анна.","Chamo-me Ana."],["Як тебе звати?","Como te chamas?"],["Дуже приємно!","Muito prazer!"],["Вибачте, я не розумію.","Desculpe, não percebo."],["До побачення!","Adeus!"]]
},
{ id:"u02", level:1, icon:"🧑", title:"Eu, tu, ele… e o verbo «ser»",
  intro:`<p>Os pronomes pessoais são a base de tudo. E há uma ótima notícia: <b>no presente, o verbo «ser/estar» (бути) normalmente desaparece</b>!</p>
  <p><i>Я студент.</i> = «Eu [sou] estudante.» &nbsp; <i>Вона вдома.</i> = «Ela [está] em casa.»</p>
  <p>Para negar, põe <b>не</b> antes da palavra: <i>Я не студент.</i> Para perguntar, basta a entoação: <i>Ти студент?</i></p>
  <p><b>Це</b> = «isto/isso é»: <i>Це кава.</i> = «Isto é café.»</p>
  <p><b>Género dos nomes</b> (vai ser importante): terminam em consoante → masculino (<i>стіл</i>); em <b>-а/-я</b> → feminino (<i>мама</i>); em <b>-о/-е</b> → neutro (<i>вікно</i>). Muitas profissões têm forma feminina: студент → студентка.</p>`,
  tables:[{caption:"Pronomes pessoais", head:["Ucraniano","Português"], rows:[["я","eu"],["ти","tu"],["він","ele"],["вона","ela"],["воно","ele/ela (neutro)"],["ми","nós"],["ви","vós / você (formal)"],["вони","eles / elas"]]}],
  vocab:[["я","eu"],["ти","tu"],["він","ele"],["вона","ela"],["воно","ele/ela (neutro)"],["ми","nós"],["ви","vós / você"],["вони","eles / elas"],["це","isto / isto é"],["не","não (antes do verbo)"],["студент","estudante (m)"],["студентка","estudante (f)"],["лікар","médico"],["вчитель","professor"],["вчителька","professora"],["португалець","português"],["португалка","portuguesa"],["українець","ucraniano"],["українка","ucraniana"]],
  sentences:[["Я студент.","Sou estudante."],["Вона лікар.","Ela é médica."],["Ти українець?","És ucraniano?"],["Ні, я португалець.","Não, sou português."],["Він не вчитель.","Ele não é professor."],["Ви студентка?","É estudante? (formal, f)"],["Це кава.","Isto é café."],["Ми студенти.","Somos estudantes."]]
},
{ id:"u03", level:1, icon:"❓", title:"Onde? Como? Aqui, ali…",
  intro:`<p>Com as palavras interrogativas e alguns advérbios de lugar já consegues orientar-te numa cidade.</p>
  <p>Atenção à diferença: <b>де</b> = onde (posição), <b>куди</b> = para onde (movimento), <b>звідки</b> = de onde (origem). O mesmo com <b>тут/там</b> (aqui/ali, posição) e <b>сюди/туди</b> (para cá/para lá).</p>`,
  vocab:[["що","o quê"],["хто","quem"],["де","onde"],["куди","para onde"],["звідки","de onde"],["коли","quando"],["як","como"],["чому","porquê"],["скільки","quanto / quantos"],["тут","aqui"],["там","ali / lá"],["ось","eis / aqui está"],["сюди","para cá"],["туди","para lá"],["близько","perto"],["далеко","longe"],["ліворуч","à esquerda"],["праворуч","à direita"],["прямо","em frente"]],
  sentences:[["Де туалет?","Onde é a casa de banho?"],["Туалет там, ліворуч.","A casa de banho é ali, à esquerda."],["Хто це?","Quem é?"],["Що це?","O que é isto?"],["Звідки ти?","De onde és?"],["Я з Португалії.","Sou de Portugal."],["Як це сказати українською?","Como se diz isto em ucraniano?"],["Це далеко?","É longe?"],["Ні, це близько.","Não, é perto."]]
},
{ id:"u04", level:1, icon:"🏠", title:"Ter e possessivos (meu, teu…)",
  intro:`<p>Em ucraniano, «eu tenho» diz-se literalmente «junto de mim há»: <b>У мене є</b> + coisa.</p>
  <p><i>У мене є брат.</i> = «Tenho um irmão.» &nbsp; <i>У тебе є машина?</i> = «Tens carro?»</p>
  <p>Os possessivos concordam com o <b>género da coisa possuída</b>: <i>мій брат</i>, <i>моя сестра</i>, <i>моє вікно</i>, <i>мої друзі</i>. Já <b>його</b> (dele), <b>її</b> (dela) e <b>їхній</b> (deles) indicam o dono.</p>
  <p>Também existe o verbo <b>мати</b> (ter): <i>Я маю час</i> — mais formal, vês na unidade 6.</p>`,
  tables:[
    {caption:"«Eu tenho…»", head:["Ucraniano","Português"], rows:[["у мене є","eu tenho"],["у тебе є","tu tens"],["у нього є","ele tem"],["у неї є","ela tem"],["у нас є","nós temos"],["у вас є","vós tendes / você tem"],["у них є","eles têm"]]},
    {caption:"Possessivos", head:["","masc.","fem.","neutro","plural"], rows:[["meu","мій","моя","моє","мої"],["teu","твій","твоя","твоє","твої"],["nosso","наш","наша","наше","наші"],["vosso/seu","ваш","ваша","ваше","ваші"],["dele / dela","його / її","його / її","його / її","його / її"]]}
  ],
  vocab:[["мій","meu"],["моя","minha"],["твій","teu"],["твоя","tua"],["наш","nosso"],["ваш","vosso / seu"],["його","dele"],["її","dela"],["брат","irmão"],["сестра","irmã"],["мама","mãe"],["тато","pai"],["друг","amigo"],["подруга","amiga"],["собака","cão"],["кіт","gato"],["машина","carro"],["телефон","telemóvel"],["дім","casa"]],
  sentences:[["У мене є брат.","Tenho um irmão."],["У тебе є машина?","Tens carro?"],["Це моя сестра.","Esta é a minha irmã."],["Це наш дім.","Esta é a nossa casa."],["Де твій телефон?","Onde está o teu telemóvel?"],["У неї є кіт.","Ela tem um gato."],["Його мама лікар.","A mãe dele é médica."],["У нас є собака.","Temos um cão."]]
},
{ id:"u05", level:1, icon:"🔢", title:"Números, idade e preços",
  intro:`<p>Os números são essenciais para preços, horas e idade.</p>
  <p><b>Idade:</b> diz-se «a mim são X anos»: <i>Мені двадцять років.</i> A palavra «ano» muda com o número:
  <b>1 рік</b>, <b>2–4 роки</b>, <b>5–20 років</b>. Depois de 20 olha-se só para o último dígito: 21 рік, 22 роки, 25 років.</p>
  <p>O mesmo para o dinheiro: 1 гривня, 2–4 гривні, 5+ гривень (a moeda ucraniana).</p>`,
  tables:[{caption:"Números", head:["",""], rows:[["0 нуль","10 десять"],["1 один","11 одинадцять"],["2 два","12 дванадцять"],["3 три","13 тринадцять"],["4 чотири","14 чотирнадцять"],["5 п'ять","15 п'ятнадцять"],["6 шість","20 двадцять"],["7 сім","30 тридцять"],["8 вісім","40 сорок"],["9 дев'ять","50 п'ятдесят"],["60 шістдесят","90 дев'яносто"],["70 сімдесят","100 сто"],["80 вісімдесят","1000 тисяча"]]}],
  vocab:[["один","um"],["два","dois"],["три","três"],["чотири","quatro"],["п'ять","cinco"],["шість","seis"],["сім","sete"],["вісім","oito"],["дев'ять","nove"],["десять","dez"],["двадцять","vinte"],["тридцять","trinta"],["сорок","quarenta"],["сто","cem"],["тисяча","mil"],["рік","ano"],["гривня","grívnia (moeda)"],["коштує","custa"]],
  sentences:[["Скільки тобі років?","Quantos anos tens?"],["Мені двадцять п'ять років.","Tenho vinte e cinco anos."],["Мені двадцять один рік.","Tenho vinte e um anos."],["Скільки це коштує?","Quanto custa isto?"],["Це коштує сто гривень.","Custa cem grívnias."],["У мене два брати.","Tenho dois irmãos."]]
},
// ---------------- NÍVEL 2 ----------------
{ id:"u06", level:2, icon:"📖", title:"Verbos no presente · 1.ª conjugação",
  intro:`<p>Os verbos ucranianos conjugam-se como os portugueses: muda a terminação conforme a pessoa. Há <b>dois grupos</b>.</p>
  <p><b>1.ª conjugação</b> (a maioria dos verbos em <b>-ати</b>, <b>-яти</b>, <b>-увати</b>): terminações <b>-ю, -єш, -є, -ємо, -єте, -ють</b>.</p>
  <p>Os verbos em <b>-увати</b> trocam -ува- por <b>-у-</b>: працювати → я працю<b>ю</b>.</p>
  <p>Não há diferença entre «leio» e «estou a ler»: <i>я читаю</i> serve para as duas.</p>`,
  conj:[
    {inf:"читати",pt:"ler",forms:["читаю","читаєш","читає","читаємо","читаєте","читають"]},
    {inf:"знати",pt:"saber / conhecer",forms:["знаю","знаєш","знає","знаємо","знаєте","знають"]},
    {inf:"працювати",pt:"trabalhar",forms:["працюю","працюєш","працює","працюємо","працюєте","працюють"]},
    {inf:"мати",pt:"ter",forms:["маю","маєш","має","маємо","маєте","мають"]},
    {inf:"розуміти",pt:"perceber",forms:["розумію","розумієш","розуміє","розуміємо","розумієте","розуміють"]},
  ],
  vocab:[["читати","ler"],["знати","saber / conhecer"],["працювати","trabalhar"],["розуміти","perceber"],["слухати","ouvir / escutar"],["гуляти","passear"],["відпочивати","descansar"],["думати","pensar"],["мати","ter"],["питати","perguntar"],["снідати","tomar o pequeno-almoço"],["вивчати","estudar / aprender"],["книга","livro"],["музика","música"],["українська мова","língua ucraniana"]],
  sentences:[["Я читаю книгу.","Estou a ler um livro."],["Ти знаєш?","Sabes?"],["Він працює в банку.","Ele trabalha num banco."],["Ми вивчаємо українську мову.","Estamos a aprender ucraniano."],["Ви розумієте?","Percebe?"],["Вони слухають музику.","Eles ouvem música."],["Я не знаю.","Não sei."],["Що ти думаєш?","O que pensas?"]]
},
{ id:"u07", level:2, icon:"🗣️", title:"Verbos no presente · 2.ª conjugação e irregulares",
  intro:`<p><b>2.ª conjugação</b> (muitos verbos em <b>-ити</b>, <b>-іти</b>): terminações <b>-ю/-у, -иш, -ить, -имо, -ите, -ять/-ать</b>.</p>
  <p>Na 1.ª pessoa, algumas consoantes ganham um <b>л</b>: робити → я роб<b>л</b>ю, любити → я люб<b>л</b>ю, спати → я сп<b>л</b>ю.</p>
  <p>Alguns verbos muito usados são irregulares — aprende-os de cor, aparecem em todo o lado: <b>хотіти, могти, їсти, пити, жити, йти</b>.</p>
  <p><b>Falar uma língua:</b> <i>говорити українською</i> (literalmente «falar em ucraniano»).</p>`,
  conj:[
    {inf:"говорити",pt:"falar",forms:["говорю","говориш","говорить","говоримо","говорите","говорять"]},
    {inf:"робити",pt:"fazer",forms:["роблю","робиш","робить","робимо","робите","роблять"]},
    {inf:"любити",pt:"amar / gostar muito",forms:["люблю","любиш","любить","любимо","любите","люблять"]},
    {inf:"хотіти",pt:"querer",forms:["хочу","хочеш","хоче","хочемо","хочете","хочуть"]},
    {inf:"могти",pt:"poder",forms:["можу","можеш","може","можемо","можете","можуть"]},
    {inf:"їсти",pt:"comer",forms:["їм","їси","їсть","їмо","їсте","їдять"]},
    {inf:"пити",pt:"beber",forms:["п'ю","п'єш","п'є","п'ємо","п'єте","п'ють"]},
    {inf:"жити",pt:"viver",forms:["живу","живеш","живе","живемо","живете","живуть"]},
    {inf:"йти",pt:"ir (a pé)",forms:["йду","йдеш","йде","йдемо","йдете","йдуть"]},
  ],
  vocab:[["говорити","falar"],["робити","fazer"],["любити","amar / adorar"],["бачити","ver"],["вчити","aprender / ensinar"],["хотіти","querer"],["могти","poder"],["їсти","comer"],["пити","beber"],["жити","viver"],["йти","ir (a pé)"],["спати","dormir"],["допомогти","ajudar"],["трохи","um pouco"],["додому","para casa"]],
  sentences:[["Що ти робиш?","O que estás a fazer?"],["Я трохи говорю українською.","Falo um pouco de ucraniano."],["Я хочу пити.","Tenho sede."],["Ти можеш допомогти?","Podes ajudar?"],["Де ви живете?","Onde vive? (formal)"],["Я живу в Лісабоні.","Vivo em Lisboa."],["Вона п'є каву.","Ela bebe café."],["Я люблю тебе.","Amo-te."],["Вони йдуть додому.","Eles vão para casa."]]
},
{ id:"u08", level:2, icon:"📍", title:"Preposições de lugar e o locativo",
  intro:`<p>O ucraniano tem <b>7 casos</b>: os nomes mudam a terminação conforme a função na frase. Parece assustador, mas vamos um a um.</p>
  <p>O <b>locativo</b> responde a «<b>onde?</b>» e usa-se depois de <b>в/у</b> (em, dentro de) e <b>на</b> (em cima de; e em certos lugares).</p>
  <ul><li>A maioria ganha <b>-і</b>: місто → у міст<b>і</b>, кімната → у кімнат<b>і</b>, Київ → у Києв<b>і</b>.</li>
  <li>Muitos masculinos ganham <b>-у</b>: парк → у парк<b>у</b>, банк → у банк<b>у</b>.</li>
  <li>Antes de -і, г→з, к→ц, х→с: книга → у кни<b>з</b>і, рука → у ру<b>ц</b>і.</li></ul>
  <p><b>в</b> e <b>у</b> são a mesma palavra — alternam só para soar melhor (у entre consoantes, в depois de vogal).</p>
  <p>Com <b>на</b>: на роботі (no trabalho), на вокзалі (na estação), на кухні (na cozinha), на пошті (nos correios).</p>`,
  tables:[{caption:"Nominativo → Locativo", head:["O quê?","Onde?","Português"], rows:[["стіл","на столі","na mesa"],["кухня","на кухні","na cozinha"],["робота","на роботі","no trabalho"],["Київ","у Києві","em Kyiv"],["місто","у місті","na cidade"],["Україна","в Україні","na Ucrânia"],["школа","у школі","na escola"],["магазин","у магазині","na loja"],["парк","у парку","no parque"],["банк","у банку","no banco"]]}],
  vocab:[["в / у","em (dentro de)"],["на","em / em cima de"],["кімната","quarto / sala"],["кухня","cozinha"],["стіл","mesa"],["робота","trabalho"],["школа","escola"],["магазин","loja"],["вулиця","rua"],["місто","cidade"],["Україна","Ucrânia"],["університет","universidade"],["ресторан","restaurante"],["вокзал","estação"],["вдома","em casa"]],
  sentences:[["Книга на столі.","O livro está em cima da mesa."],["Мама на кухні.","A mãe está na cozinha."],["Я на роботі.","Estou no trabalho."],["Він живе в Києві.","Ele vive em Kyiv."],["Ми в ресторані.","Estamos no restaurante."],["Вона працює в школі.","Ela trabalha numa escola."],["Ти в Україні?","Estás na Ucrânia?"],["Він на вокзалі.","Ele está na estação."]]
},
{ id:"u09", level:2, icon:"🎯", title:"O acusativo: objeto direto e destino",
  intro:`<p>O <b>acusativo</b> marca o <b>objeto direto</b> (o que se vê, come, compra…) e o <b>destino</b> depois de в/на com verbos de movimento.</p>
  <ul><li>Femininos <b>-а → -у</b>: кава → каву, книга → книгу; <b>-я → -ю</b>: пісня → пісню.</li>
  <li>Masculinos de <b>coisas</b> não mudam: хліб → хліб, фільм → фільм.</li>
  <li>Masculinos de <b>seres vivos</b> ganham <b>-а</b>: брат → брата, друг → друга.</li>
  <li>Neutros não mudam: вікно → вікно.</li></ul>
  <p><b>Para onde?</b> я йду <b>в</b> парк / <b>на</b> роботу / <b>в</b> школу. Compara: «Я <b>в</b> школ<b>і</b>» (onde: locativo) vs «Я йду <b>в</b> школ<b>у</b>» (para onde: acusativo).</p>
  <p>Pronomes no acusativo: мене, тебе, його, її, нас, вас, їх.</p>`,
  conj:[{inf:"дивитися",pt:"ver / olhar",forms:["дивлюся","дивишся","дивиться","дивимося","дивитеся","дивляться"]},{inf:"купувати",pt:"comprar",forms:["купую","купуєш","купує","купуємо","купуєте","купують"]}],
  vocab:[["кава","café"],["вода","água"],["хліб","pão"],["суп","sopa"],["фільм","filme"],["пісня","canção"],["газета","jornal"],["лист","carta"],["подарунок","presente"],["купувати","comprar"],["дивитися","ver / olhar"],["парк","parque"],["мене","me (a mim)"],["тебе","te (a ti)"]],
  sentences:[["Я п'ю воду.","Bebo água."],["Вона читає газету.","Ela lê o jornal."],["Ми купуємо хліб.","Compramos pão."],["Я бачу брата.","Vejo o irmão."],["Я йду на роботу.","Vou para o trabalho."],["Ми йдемо в парк.","Vamos ao parque."],["Ти любиш каву?","Gostas de café?"],["Він дивиться фільм.","Ele vê um filme."]]
},
// ---------------- NÍVEL 3 ----------------
{ id:"u10", level:3, icon:"⏪", title:"O passado",
  intro:`<p>O passado é fácil: tira <b>-ти</b> ao infinitivo e junta uma terminação que concorda com o <b>género</b> (não com a pessoa!).</p>
  <ul><li>masculino: <b>-в</b> → читав</li><li>feminino: <b>-ла</b> → читала</li><li>neutro: <b>-ло</b> → читало</li><li>plural: <b>-ли</b> → читали</li></ul>
  <p>Portanto um homem diz <i>я читав</i> e uma mulher <i>я читала</i>. Com ми/ви/вони usa-se sempre o plural.</p>
  <p>Irregulares comuns: бути → був/була/були · могти → міг/могла/могли · йти → йшов/йшла/йшли · їсти → їв/їла/їли.</p>`,
  tables:[{caption:"Passado de бути (ser/estar)", head:["","бути"], rows:[["він / я (m)","був"],["вона / я (f)","була"],["воно","було"],["ми, ви, вони","були"]]}],
  vocab:[["вчора","ontem"],["минулого тижня","na semana passada"],["раніше","antes"],["тоді","então / naquela altura"],["вже","já"],["ще не","ainda não"],["нещодавно","recentemente"],["був","estava / foi (m)"],["була","estava / foi (f)"],["були","estavam / foram"],["працював","trabalhava (m)"],["знав","sabia (m)"]],
  sentences:[["Вчора я працював.","Ontem trabalhei. (m)"],["Вчора я працювала.","Ontem trabalhei. (f)"],["Де ти був?","Onde estiveste? (m)"],["Ми були в Києві.","Estivemos em Kyiv."],["Вона читала книгу.","Ela lia um livro."],["Що ви робили вчора?","O que fizeram ontem?"],["Я не знав.","Eu não sabia."],["Я вже їв.","Já comi."]]
},
{ id:"u11", level:3, icon:"⏩", title:"O futuro",
  intro:`<p>Para o futuro dos verbos «normais» (imperfetivos) há duas formas equivalentes:</p>
  <ul><li><b>буду + infinitivo</b>: я буду читати (vou ler)</li><li><b>infinitivo + -му, -меш…</b>: я читатиму</li></ul>
  <p>A primeira é a mais fácil para começar. O futuro de бути também é «estarei/serei»: <i>Завтра я буду вдома.</i></p>
  <p>Há ainda um terceiro tipo de futuro, com verbos perfetivos — vês na unidade 14.</p>`,
  conj:[{inf:"бути (futuro)",pt:"ser / estar (futuro)",forms:["буду","будеш","буде","будемо","будете","будуть"]},{inf:"читати (futuro)",pt:"ler (futuro sintético)",forms:["читатиму","читатимеш","читатиме","читатимемо","читатимете","читатимуть"]}],
  vocab:[["завтра","amanhã"],["післязавтра","depois de amanhã"],["наступного тижня","na próxima semana"],["наступного року","no próximo ano"],["скоро","em breve"],["пізніше","mais tarde"],["потім","depois"],["вихідні","fim de semana"],["плани","planos"],["відпустка","férias"],["буду","serei / vou (+ inf.)"]],
  sentences:[["Завтра я буду працювати.","Amanhã vou trabalhar."],["Що ти будеш робити?","O que vais fazer?"],["Ми будемо вдома.","Vamos estar em casa."],["Я буду читати книгу.","Vou ler um livro."],["Він працюватиме завтра.","Ele vai trabalhar amanhã."],["Наступного року я буду в Україні.","No próximo ano vou estar na Ucrânia."],["Потім ми будемо гуляти.","Depois vamos passear."]]
},
{ id:"u12", level:3, icon:"🧩", title:"O genitivo: «de», «sem», «não há»",
  intro:`<p>O <b>genitivo</b> é o caso mais usado depois do nominativo. Usa-se para:</p>
  <ul><li><b>Posse</b>: книга брата = o livro do irmão</li>
  <li><b>Não haver</b>: немає + genitivo → <i>У мене немає часу</i> (não tenho tempo)</li>
  <li><b>Quantidades</b>: багато, мало, скільки, e números 5+</li>
  <li>Depois de <b>без</b> (sem), <b>для</b> (para), <b>до</b> (até / para), <b>від</b> (de, desde), <b>біля</b> (perto de), <b>після</b> (depois de), <b>з</b> (de, origem)</li></ul>
  <p><b>Terminações:</b> fem. -а → <b>-и</b> (мама → мами), -я → <b>-і</b> (кухня → кухні); masc. → <b>-а</b> (брат → брата) ou <b>-у</b> (час → часу, цукор → цукру, парк → парку); neutro -о → <b>-а</b> (місто → міста).</p>`,
  vocab:[["немає","não há / não tenho"],["без","sem"],["для","para"],["до","até / para (a)"],["від","de / desde"],["біля","perto de"],["після","depois de"],["багато","muito"],["мало","pouco"],["час","tempo"],["гроші","dinheiro"],["цукор","açúcar"],["молоко","leite"],["допомога","ajuda"]],
  sentences:[["У мене немає часу.","Não tenho tempo."],["Кава без цукру.","Café sem açúcar."],["Це подарунок для мами.","É um presente para a mãe."],["Я йду до магазину.","Vou à loja."],["Тут немає води.","Aqui não há água."],["Банк біля парку.","O banco é perto do parque."],["У мене багато роботи.","Tenho muito trabalho."],["Після роботи я відпочиваю.","Depois do trabalho descanso."],["Це книга брата.","É o livro do irmão."]]
},
{ id:"u13", level:3, icon:"❤️", title:"O dativo: gostar, precisar, sentir",
  intro:`<p>O <b>dativo</b> é o caso de «a quem». E é com ele que se exprimem <b>gostos e estados</b>:</p>
  <ul><li><b>Gostar</b>: «agrada-me» → <i>Мені подобається Київ</i>. Se a coisa for plural: <i>подобаються</i>.</li>
  <li><b>Precisar</b>: <i>Мені потрібна допомога</i> / <i>Мені треба йти</i> (tenho de ir)</li>
  <li><b>Sensações</b>: <i>Мені холодно</i> (tenho frio), <i>мені сумно</i> (estou triste)</li>
  <li>Objeto indireto: <i>Я дзвоню мамі</i> (ligo à mãe)</li></ul>
  <p>Terminações: fem. → <b>-і</b> (мамі), masc. → <b>-ові / -у</b> (братові, другові), neutro → <b>-у</b> (місту).</p>`,
  tables:[{caption:"Pronomes no dativo", head:["","dativo"], rows:[["я","мені"],["ти","тобі"],["він","йому"],["вона","їй"],["ми","нам"],["ви","вам"],["вони","їм"]]}],
  conj:[{inf:"писати",pt:"escrever",forms:["пишу","пишеш","пише","пишемо","пишете","пишуть"]},{inf:"давати",pt:"dar",forms:["даю","даєш","дає","даємо","даєте","дають"]}],
  vocab:[["мені","a mim"],["тобі","a ti"],["подобається","agrada (gostar)"],["потрібно","é preciso"],["треба","é preciso / tenho de"],["холодно","frio"],["жарко","calor"],["сумно","triste"],["весело","divertido"],["цікаво","interessante"],["давати","dar"],["допомагати","ajudar"],["дзвонити","telefonar"],["писати","escrever"],["квіти","flores"]],
  sentences:[["Мені подобається Київ.","Gosto de Kyiv."],["Тобі подобається борщ?","Gostas de borsch?"],["Мені холодно.","Tenho frio."],["Мені потрібна допомога.","Preciso de ajuda."],["Мені треба йти.","Tenho de ir."],["Я дзвоню мамі.","Ligo à mãe."],["Я даю братові книгу.","Dou o livro ao irmão."],["Їй подобаються квіти.","Ela gosta de flores."]]
},
// ---------------- NÍVEL 4 ----------------
{ id:"u14", level:4, icon:"🔁", title:"Aspeto verbal: perfetivo e imperfetivo",
  intro:`<p>É a grande «chave» dos verbos eslavos. Quase todos os verbos vêm em <b>pares</b>:</p>
  <ul><li><b>Imperfetivo</b>: ação em curso, repetida ou sem foco no resultado — <i>читати</i> (ler, estar a ler)</li>
  <li><b>Perfetivo</b>: ação completa, única, com resultado — <i>прочитати</i> (ler até ao fim)</li></ul>
  <p>No passado é parecido com o nosso imperfeito vs. pretérito perfeito: <i>я читав</i> «eu lia / estive a ler» vs <i>я прочитав</i> «eu li (acabei)».</p>
  <p>Os perfetivos <b>não têm presente</b>: conjugados nas terminações do presente, dão <b>futuro</b>! <i>Я зроблю</i> = «Eu farei / faço (já)».</p>
  <p>Repara também na <b>dupla negação</b>: <i>Він нічого не сказав</i> = «Ele não disse nada.»</p>`,
  tables:[{caption:"Pares mais úteis", head:["Imperfetivo","Perfetivo","Português"], rows:[["робити","зробити","fazer"],["читати","прочитати","ler"],["писати","написати","escrever"],["купувати","купити","comprar"],["говорити","сказати","dizer"],["бачити","побачити","ver"],["вчити","вивчити","aprender"],["пити","випити","beber"],["їсти","з'їсти / поїсти","comer"],["починати","почати","começar"],["приходити","прийти","chegar / vir"],["дзвонити","подзвонити","ligar"],["давати","дати","dar"]]}],
  conj:[{inf:"зробити (futuro)",pt:"fazer (perfetivo)",forms:["зроблю","зробиш","зробить","зробимо","зробите","зроблять"]},{inf:"сказати (futuro)",pt:"dizer (perfetivo)",forms:["скажу","скажеш","скаже","скажемо","скажете","скажуть"]},{inf:"купити (futuro)",pt:"comprar (perfetivo)",forms:["куплю","купиш","купить","купимо","купите","куплять"]}],
  vocab:[["зробити","fazer (perf.)"],["прочитати","ler (perf.)"],["написати","escrever (perf.)"],["купити","comprar (perf.)"],["сказати","dizer (perf.)"],["побачити","ver (perf.)"],["почати","começar (perf.)"],["подзвонити","ligar (perf.)"],["завжди","sempre"],["нічого","nada"],["весь вечір","a noite toda"],["щодня","todos os dias"]],
  sentences:[["Я читав книгу весь вечір.","Estive a ler o livro a noite toda."],["Я прочитав книгу.","Li o livro (todo)."],["Завтра я куплю хліб.","Amanhã compro pão."],["Я завжди купую хліб тут.","Compro sempre o pão aqui."],["Що ти зробив?","O que fizeste?"],["Я тобі подзвоню.","Eu ligo-te."],["Він нічого не сказав.","Ele não disse nada."],["Ми вже поїли.","Já comemos."]]
},
{ id:"u15", level:4, icon:"🤝", title:"O instrumental: «com», profissões, transportes",
  intro:`<p>O <b>instrumental</b> usa-se para:</p>
  <ul><li><b>з</b> + instr. = «com»: кава з молок<b>ом</b>, зі мною (comigo)</li>
  <li><b>Instrumento / meio</b>: писати ручк<b>ою</b>, їхати поїзд<b>ом</b> (de comboio)</li>
  <li><b>Profissão / tornar-se</b>: працювати лікар<b>ем</b>, стати вчител<b>ем</b></li>
  <li>Preposições de posição: <b>під</b> (debaixo), <b>над</b> (por cima), <b>за</b> (atrás), <b>перед</b> (em frente / antes), <b>між</b> (entre)</li>
  <li>Verbos como <i>цікавитися</i> (interessar-se por) e <i>займатися</i> (praticar)</li></ul>
  <p>Terminações: masc./neutro <b>-ом</b> (-ем nos «moles»: вчитель → вчителем), fem. <b>-ою</b> (-ею/-єю nos «moles»: кухня → кухнею).</p>`,
  tables:[{caption:"Pronomes com з (com)", head:["","instrumental"], rows:[["я","зі мною"],["ти","з тобою"],["він","з ним"],["вона","з нею"],["ми","з нами"],["ви","з вами"],["вони","з ними"]]}],
  vocab:[["з / із / зі","com"],["під","debaixo de"],["над","por cima de"],["за","atrás de"],["перед","em frente de / antes de"],["між","entre"],["ручка","caneta"],["автобус","autocarro"],["поїзд","comboio"],["літак","avião"],["стати","tornar-se"],["цікавитися","interessar-se por"],["займатися","praticar / dedicar-se"],["ліжко","cama"],["історія","história"],["спорт","desporto"]],
  sentences:[["Я п'ю каву з молоком.","Bebo café com leite."],["Ти підеш зі мною?","Vens comigo?"],["Кіт під ліжком.","O gato está debaixo da cama."],["Я працюю вчителем.","Trabalho como professor."],["Ми їдемо поїздом.","Vamos de comboio."],["Він займається спортом.","Ele pratica desporto."],["Я цікавлюся історією.","Interesso-me por história."],["Перед роботою я снідаю.","Antes do trabalho tomo o pequeno-almoço."],["Аптека між банком і магазином.","A farmácia fica entre o banco e a loja."]]
},
{ id:"u16", level:4, icon:"🚆", title:"Verbos de movimento",
  intro:`<p>Em ucraniano, «ir» depende de <b>como</b> e <b>quantas vezes</b> vais:</p>
  <ul><li><b>йти</b> — ir <b>a pé</b>, agora, numa direção · <b>ходити</b> — a pé, habitualmente / ida e volta</li>
  <li><b>їхати</b> — ir <b>de transporte</b>, agora · <b>їздити</b> — de transporte, habitualmente</li>
  <li><b>летіти / літати</b> — voar</li></ul>
  <p><b>Prefixos</b> dão a direção (e tornam o verbo perfetivo): <b>при-</b> chegar (прийти, приїхати), <b>ви-</b> sair (вийти), <b>за-</b> passar por (зайти), <b>пере-</b> atravessar (перейти), <b>по-</b> partir (піти, поїхати).</p>`,
  conj:[{inf:"ходити",pt:"ir a pé (habitual)",forms:["ходжу","ходиш","ходить","ходимо","ходите","ходять"]},{inf:"їхати",pt:"ir de transporte (agora)",forms:["їду","їдеш","їде","їдемо","їдете","їдуть"]},{inf:"їздити",pt:"ir de transporte (habitual)",forms:["їжджу","їздиш","їздить","їздимо","їздите","їздять"]}],
  vocab:[["ходити","ir a pé (habitual)"],["їхати","ir de transporte"],["їздити","andar de transporte (habitual)"],["летіти","voar"],["прийти","chegar (a pé)"],["приїхати","chegar (de transporte)"],["вийти","sair"],["піти","ir-se embora"],["поїхати","partir (de transporte)"],["часто","muitas vezes"],["іноді","às vezes"],["о сьомій","às sete"]],
  sentences:[["Я йду в магазин.","Vou (agora) à loja."],["Я часто ходжу в парк.","Vou muitas vezes ao parque."],["Ми їдемо в Київ.","Vamos para Kyiv."],["Він щодня їздить на роботу автобусом.","Ele vai todos os dias para o trabalho de autocarro."],["Коли ти прийдеш?","Quando é que vens?"],["Поїзд приїжджає о сьомій.","O comboio chega às sete."],["Я вийшов з дому.","Saí de casa."],["Куди ти йдеш?","Para onde vais?"]]
},
// ---------------- NÍVEL 5 ----------------
{ id:"u17", level:5, icon:"📢", title:"Imperativo: pedidos e instruções",
  intro:`<p>O imperativo forma-se a partir do presente:</p>
  <ul><li>читаєш → <b>читай!</b> (tu) / <b>читайте!</b> (vós, formal)</li>
  <li>говориш → <b>говори!</b> / <b>говоріть!</b></li>
  <li>пишеш → <b>пиши!</b> / <b>пишіть!</b></li></ul>
  <p>«Vamos…!»: <b>ходімо</b>, <b>читаймо</b>, ou <b>давай(те)</b> + verbo.</p>
  <p>Com <b>будь ласка</b> fica educado. Na negação usa-se normalmente o imperfetivo: <i>Не хвилюйся!</i></p>`,
  vocab:[["скажіть","diga"],["дайте","dê"],["покажіть","mostre"],["почекайте","espere"],["повторіть","repita"],["повільніше","mais devagar"],["допоможіть","ajude"],["заходьте","entre"],["сідайте","sente-se"],["давай","vamos (lá)"],["ходімо","vamos (a pé)"],["не хвилюйся","não te preocupes"],["рахунок","conta"],["кіно","cinema"]],
  sentences:[["Скажіть, будь ласка, де вокзал?","Diga-me, por favor, onde é a estação?"],["Повторіть, будь ласка.","Repita, por favor."],["Говоріть повільніше, будь ласка.","Fale mais devagar, por favor."],["Почекайте хвилинку.","Espere um minuto."],["Дайте, будь ласка, рахунок.","A conta, por favor."],["Не хвилюйся!","Não te preocupes!"],["Ходімо в кіно!","Vamos ao cinema!"],["Заходьте, сідайте.","Entre, sente-se."]]
},
{ id:"u18", level:5, icon:"💭", title:"Condicional: «gostaria», «se…»",
  intro:`<p>O condicional é simples: <b>passado + би (б)</b>.</p>
  <ul><li><i>Я б хотів каву</i> (homem) / <i>Я б хотіла каву</i> (mulher) = «Queria um café»</li>
  <li><i>Що б ти робив?</i> = «O que farias?»</li></ul>
  <p><b>Se real</b> → <b>якщо</b> + futuro: <i>Якщо буде час, я подзвоню.</i></p>
  <p><b>Se hipotético</b> → <b>якби</b> + passado …, <b>би</b> + passado: <i>Якби я мав гроші, я б купив машину.</i></p>`,
  vocab:[["би / б","(partícula do condicional)"],["якщо","se (real)"],["якби","se (hipotético)"],["хотів би","gostaria (m)"],["хотіла б","gostaria (f)"],["можна","pode-se / posso?"],["дощ","chuva"],["погода","tempo (meteorologia)"],["шкода","é pena"],["мрія","sonho"],["мріяти","sonhar"]],
  sentences:[["Я б хотів каву.","Queria um café. (m)"],["Я б хотіла каву.","Queria um café. (f)"],["Якщо буде час, я подзвоню.","Se houver tempo, ligo."],["Якщо завтра буде дощ, ми будемо вдома.","Se amanhã chover, ficamos em casa."],["Якби я мав гроші, я б купив машину.","Se tivesse dinheiro, comprava um carro."],["Що б ти робив?","O que farias?"]]
},
{ id:"u19", level:5, icon:"🔗", title:"Frases complexas: que, porque, para que…",
  intro:`<p>Para falar com fluidez precisas de <b>ligar ideias</b>. Os conectores mais importantes:</p>
  <ul><li><b>що</b> — que: <i>Я думаю, що…</i></li><li><b>бо / тому що</b> — porque · <b>тому</b> — por isso</li>
  <li><b>який / яка / яке / які</b> — que, o qual (concorda em género!)</li><li><b>коли</b> — quando · <b>поки</b> — enquanto</li>
  <li><b>щоб</b> — para / para que (+ infinitivo ou passado): <i>Він хоче, щоб я подзвонив</i> = «Ele quer que eu ligue»</li>
  <li><b>але</b> — mas · <b>а</b> — e (contraste) · <b>або</b> — ou · <b>хоча</b> — embora</li></ul>
  <p>Em ucraniano escreve-se <b>sempre vírgula</b> antes de що, який, коли, щоб, бо…</p>`,
  vocab:[["що","que (conjunção)"],["бо","porque"],["тому що","porque"],["тому","por isso"],["який","que / o qual"],["щоб","para que"],["але","mas"],["або","ou"],["хоча","embora"],["поки","enquanto"],["людина","pessoa"],["втомився","cansei-me / estou cansado"],["задоволений","contente / satisfeito"]],
  sentences:[["Я думаю, що це добре.","Acho que isso é bom."],["Я вчу українську, бо хочу поїхати в Україну.","Aprendo ucraniano porque quero ir à Ucrânia."],["Це людина, яка мені допомогла.","É a pessoa que me ajudou."],["Коли я був малим, я жив у Порту.","Quando era pequeno, vivia no Porto."],["Я прийшов, щоб тобі допомогти.","Vim para te ajudar."],["Він хоче, щоб я подзвонив.","Ele quer que eu ligue."],["Я втомився, але задоволений.","Estou cansado, mas contente."],["Хоча йде дощ, ми йдемо гуляти.","Embora esteja a chover, vamos passear."]]
},
{ id:"u20", level:5, icon:"🎙️", title:"Conversa: opiniões e histórias",
  intro:`<p>A última unidade dá-te as «palavras-cola» que fazem a conversa soar natural. Usa-as sempre que falares!</p>
  <p>Daqui para a frente o mais importante é <b>falar muito</b>: conta o teu dia, descreve fotos, dá opiniões. Usa o modo 🎤 <b>Falar</b> e procura conversas com nativos (ver Plano).</p>`,
  vocab:[["по-моєму","na minha opinião"],["я вважаю","considero / acho"],["я згоден","concordo (m)"],["я згодна","concordo (f)"],["мабуть","provavelmente"],["звичайно","claro"],["насправді","na verdade"],["наприклад","por exemplo"],["отже","portanto"],["взагалі","em geral"],["до речі","a propósito"],["на жаль","infelizmente"],["на щастя","felizmente"],["мені здається","parece-me"],["мати рацію","ter razão"]],
  sentences:[["По-моєму, це дуже цікаво.","Na minha opinião, isto é muito interessante."],["Я з тобою згоден.","Concordo contigo."],["На жаль, я не можу.","Infelizmente não posso."],["До речі, ти був у Львові?","A propósito, já estiveste em Lviv?"],["Мабуть, ти маєш рацію.","Provavelmente tens razão."],["Розкажи про себе.","Fala-me de ti."],["Насправді все не так просто.","Na verdade, não é assim tão simples."],["Мені здається, що завтра буде холодно.","Parece-me que amanhã vai estar frio."]]
},
];

// -------------------------------------------------------------
// VOCABULÁRIO POR TEMAS
// -------------------------------------------------------------
const THEMES = [
{ id:"familia", icon:"👨‍👩‍👧", title:"Família e pessoas", level:1, words:[["батьки","pais"],["дідусь","avô"],["бабуся","avó"],["син","filho"],["донька","filha"],["чоловік","marido / homem"],["дружина","esposa"],["жінка","mulher"],["дитина","criança"],["діти","crianças / filhos"],["онук","neto"],["дядько","tio"],["тітка","tia"],["родина","família"],["хлопець","rapaz / namorado"],["дівчина","rapariga / namorada"]]},
{ id:"comida", icon:"🍲", title:"Comida e bebida", level:1, words:[["м'ясо","carne"],["риба","peixe"],["курка","frango"],["сир","queijo"],["яйце","ovo"],["масло","manteiga"],["овочі","legumes"],["фрукти","fruta"],["яблуко","maçã"],["картопля","batata"],["помідор","tomate"],["рис","arroz"],["борщ","borsch (sopa de beterraba)"],["вареники","varenyky (pastéis cozidos)"],["сніданок","pequeno-almoço"],["обід","almoço"],["вечеря","jantar"],["вино","vinho"],["пиво","cerveja"],["сік","sumo"],["чай","chá"],["сіль","sal"]]},
{ id:"cidade", icon:"🏙️", title:"Na cidade", level:2, words:[["площа","praça"],["аптека","farmácia"],["лікарня","hospital"],["пошта","correios"],["церква","igreja"],["кав'ярня","café (estabelecimento)"],["ринок","mercado"],["міст","ponte"],["зупинка","paragem"],["аеропорт","aeroporto"],["музей","museu"],["театр","teatro"],["готель","hotel"],["туалет","casa de banho"],["вулиця","rua"],["метро","metro"]]},
{ id:"casa", icon:"🛋️", title:"Casa", level:2, words:[["квартира","apartamento"],["спальня","quarto de dormir"],["вітальня","sala de estar"],["ванна кімната","casa de banho"],["стілець","cadeira"],["вікно","janela"],["двері","porta"],["ключ","chave"],["шафа","armário"],["холодильник","frigorífico"],["підлога","chão"],["стеля","teto"],["сходи","escadas"],["лампа","candeeiro"],["диван","sofá"]]},
{ id:"tempo", icon:"🕒", title:"Tempo e frequência", level:1, words:[["день","dia"],["ніч","noite"],["ранок","manhã"],["вечір","fim da tarde / noite"],["тиждень","semana"],["місяць","mês"],["година","hora"],["хвилина","minuto"],["сьогодні","hoje"],["зараз","agora"],["ніколи","nunca"],["завжди","sempre"],["часто","muitas vezes"],["іноді","às vezes"],["рано","cedo"],["пізно","tarde"],["котра година?","que horas são?"]]},
{ id:"dias", icon:"📅", title:"Dias e meses", level:2, words:[["понеділок","segunda-feira"],["вівторок","terça-feira"],["середа","quarta-feira"],["четвер","quinta-feira"],["п'ятниця","sexta-feira"],["субота","sábado"],["неділя","domingo"],["січень","janeiro"],["лютий","fevereiro"],["березень","março"],["квітень","abril"],["травень","maio"],["червень","junho"],["липень","julho"],["серпень","agosto"],["вересень","setembro"],["жовтень","outubro"],["листопад","novembro"],["грудень","dezembro"]]},
{ id:"cores", icon:"🎨", title:"Cores", level:1, words:[["червоний","vermelho"],["помаранчевий","laranja"],["жовтий","amarelo"],["зелений","verde"],["блакитний","azul-claro"],["синій","azul"],["фіолетовий","roxo"],["рожевий","cor-de-rosa"],["білий","branco"],["чорний","preto"],["сірий","cinzento"],["коричневий","castanho"]]},
{ id:"corpo", icon:"🫀", title:"Corpo e saúde", level:3, words:[["голова","cabeça"],["обличчя","cara"],["око","olho"],["очі","olhos"],["вухо","orelha"],["ніс","nariz"],["рот","boca"],["зуб","dente"],["волосся","cabelo"],["рука","mão / braço"],["нога","perna / pé"],["серце","coração"],["спина","costas"],["живіт","barriga"],["палець","dedo"],["болить","dói"],["хворий","doente"],["ліки","medicamentos"]]},
{ id:"adjetivos", icon:"✨", title:"Adjetivos essenciais", level:2, words:[["великий","grande"],["маленький","pequeno"],["новий","novo"],["старий","velho"],["молодий","jovem"],["гарний","bonito"],["поганий","mau"],["добрий","bom / bondoso"],["гарячий","quente"],["холодний","frio"],["дорогий","caro"],["дешевий","barato"],["швидкий","rápido"],["повільний","lento"],["легкий","fácil / leve"],["важкий","difícil / pesado"],["цікавий","interessante"],["нудний","aborrecido"],["смачний","saboroso"],["щасливий","feliz"]]},
{ id:"viagem", icon:"✈️", title:"Viagens", level:3, words:[["подорож","viagem"],["квиток","bilhete"],["паспорт","passaporte"],["валіза","mala"],["літак","avião"],["таксі","táxi"],["карта","mapa"],["номер","quarto (de hotel)"],["бронювання","reserva"],["кордон","fronteira"],["обмін валют","câmbio"],["туди і назад","ida e volta"],["відправлення","partida"],["прибуття","chegada"],["платформа","plataforma"]]},
{ id:"meteo", icon:"🌦️", title:"Tempo meteorológico e estações", level:3, words:[["сонце","sol"],["дощ","chuva"],["сніг","neve"],["вітер","vento"],["хмара","nuvem"],["тепло","está calor (agradável)"],["холодно","está frio"],["жарко","está muito calor"],["зима","inverno"],["весна","primavera"],["літо","verão"],["осінь","outono"],["градус","grau"],["йде дощ","está a chover"],["йде сніг","está a nevar"]]},
{ id:"emocoes", icon:"😊", title:"Emoções e estados", level:3, words:[["радий","contente"],["сумний","triste"],["втомлений","cansado"],["злий","zangado"],["задоволений","satisfeito"],["наляканий","assustado"],["спокійний","calmo"],["голодний","com fome"],["зайнятий","ocupado"],["вільний","livre"],["закоханий","apaixonado"],["здивований","surpreendido"],["нервовий","nervoso"],["самотній","sozinho / solitário"]]},
{ id:"trabalho", icon:"💼", title:"Trabalho e estudos", level:4, words:[["офіс","escritório"],["колега","colega"],["начальник","chefe"],["зустріч","reunião / encontro"],["проєкт","projeto"],["зарплата","salário"],["компанія","empresa"],["комп'ютер","computador"],["завдання","tarefa"],["клієнт","cliente"],["досвід","experiência"],["іспит","exame"],["урок","aula"],["питання","pergunta / questão"],["відповідь","resposta"],["слово","palavra"]]},
{ id:"verbos", icon:"⚙️", title:"Mais verbos úteis", level:4, words:[["відкривати","abrir"],["закривати","fechar"],["починати","começar"],["закінчувати","acabar"],["чекати","esperar"],["шукати","procurar"],["знаходити","encontrar"],["пам'ятати","lembrar-se"],["забувати","esquecer"],["платити","pagar"],["готувати","cozinhar / preparar"],["прибирати","arrumar / limpar"],["співати","cantar"],["танцювати","dançar"],["плавати","nadar"],["грати","jogar / tocar"],["сміятися","rir"],["плакати","chorar"],["відповідати","responder"],["пояснювати","explicar"]]},
];

// -------------------------------------------------------------
// PLANO DE 12 MESES
// -------------------------------------------------------------
const PLAN = [
  {m:1, goal:"Alfabeto + Unidades 1–2", app:"Domina as 33 letras (ler, ouvir e escrever à mão). Cumprimentos e pronomes.", out:"Ouve 10 min/dia de ucraniano mesmo sem perceber (música, YouTube). Muda o teclado do telemóvel para incluir ucraniano."},
  {m:2, goal:"Unidades 3–5 + temas Família, Comida, Cores, Tempo", app:"Perguntas, possessivos, números. Revisão diária sem falhar.", out:"Lê em voz alta 5 min/dia: placas, menus, letras de músicas. Começa um caderno escrito à mão."},
  {m:3, goal:"Unidades 6–7", app:"Verbos no presente — o motor da língua. Faz o treino de conjugação até sair automático.", out:"Escreve 3 frases por dia sobre o teu dia. Começa um podcast para principiantes."},
  {m:4, goal:"Unidades 8–9 + temas Cidade, Casa, Dias, Adjetivos", app:"Locativo e acusativo: onde e para onde.", out:"🗣️ Primeira aula com um tutor nativo (30 min/semana). Ou um parceiro de intercâmbio de línguas."},
  {m:5, goal:"Unidades 10–11", app:"Passado e futuro: já consegues contar histórias.", out:"Conta ao tutor o que fizeste no fim de semana. Vê desenhos animados/séries infantis em ucraniano."},
  {m:6, goal:"Unidades 12–13 + temas Corpo, Viagens, Meteorologia, Emoções", app:"Genitivo e dativo. Revê todas as frases do Nível 1–3.", out:"Diário escrito: 5 linhas por dia. Conversa 2×/semana. Marco: nível A2."},
  {m:7, goal:"Unidade 14", app:"Aspeto verbal — volta a esta unidade várias vezes.", out:"Séries com legendas em ucraniano. Apanha 5 palavras novas por episódio e junta-as ao teu caderno."},
  {m:8, goal:"Unidade 15 + temas Trabalho, Verbos", app:"Instrumental. Modo «Ditado» das frases todos os dias.", out:"Lê notícias simples ou contos curtos adaptados. Grava-te a falar 2 min e ouve."},
  {m:9, goal:"Unidade 16", app:"Verbos de movimento. Modo 🎤 Falar com todas as frases.", out:"Conversas de 45–60 min. Tenta pensar em ucraniano nas tarefas do dia-a-dia."},
  {m:10, goal:"Unidade 17–18", app:"Imperativo e condicional.", out:"Podcasts para nível intermédio. Escreve mensagens a nativos (chats, fóruns)."},
  {m:11, goal:"Unidade 19", app:"Frases complexas: liga ideias.", out:"Conversa 3×/semana. Lê um livro curto adaptado. Explica opiniões sobre temas do dia-a-dia."},
  {m:12, goal:"Unidade 20 + revisão geral", app:"Revê todas as unidades e mantém a revisão diária.", out:"Meta: conversa de 30 min sem mudar para português. Se puderes, uma viagem! Marco: B1 — semi-fluência."},
];
