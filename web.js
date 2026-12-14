chapters.push('Programming Basics','Browser & DOM','HTTP in Depth','Databases & SQL','APIs & Architecture')
const webRef=refs.length
refs.push(...[["Python · Control Flow","https://docs.python.org/3/tutorial/controlflow.html"],["MDN · JavaScript Arrays","https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections"],["MDN · DOM","https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction"],["MDN · Cookies","https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"],["IETF · HTTP Semantics","https://www.rfc-editor.org/rfc/rfc9110.html"],["PostgreSQL · Transactions","https://www.postgresql.org/docs/current/tutorial-transactions.html"],["PostgreSQL · Joins","https://www.postgresql.org/docs/current/tutorial-join.html"],["Django · Queries","https://docs.djangoproject.com/en/5.2/topics/db/queries/"],["MDN · WebSockets","https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"],["GraphQL · Queries","https://graphql.org/learn/queries/"],["MDN · Web Storage","https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API"],["MDN · HTTP Caching","https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"],["MDN · Fetch","https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"],["GNU · Bash","https://www.gnu.org/software/bash/manual/bash.html"],["Microsoft · Queue Consumers","https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers"],["MDN · HTML","https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax"],["MDN · URL","https://developer.mozilla.org/en-US/docs/Web/API/URL"],["Python · Errors","https://docs.python.org/3/tutorial/errors.html"]])
const webCourse=`Variables & Data Types|One Seat Left|Strings and Numbers|Business Rules|Type Explorer|0
Kala saar qiime qoraal ah, qiime tiro ah iyo xeerka go’aaminaya in boos la heli karo.
Bogga jaamacaddu wuxuu leeyahay hal kursi ayaa ka bannaan fasalka Networks. Waxaad ku qortay 1 meesha lagu dalbanayo kuraasta. Maxay ku kala duwan yihiin 1 aad aragto iyo qiimaha uu Code-ku helayo?|Variable waa magac lagu tixraaco qiime. Python marka aad qorto seats = 1, magaca seats wuxuu tixraacayaa Integer. Haddii aad qorto seats = "1", qiimuhu waa String. Calaamadaha xigashadu waxay qeexayaan sida Code-ka loo akhriyo.
Field-ka qoraalka ee HTML wuxuu bixiyaa String. Python marka la isku daro "1" iyo "2" waxaa soo baxa "12". Haddii marka hore loo beddelo Integers, wadartu waxay noqotaa 3. Isla calaamadda + ayaa u shaqaysa sida Data Type-ku qabo.|Boolean wuxuu noqon karaa True ama False. Isbarbar dhigga requested == 1 wuxuu weydiinayaa in tiradu la mid tahay 1. Hal calaamad oo = ah halkan waxay u qoondeysaa qiime magac.
In qoraal loo rogi karo Integer waa hubin koowaad. Tirada 0 waa Integer sax ah, balse codsi eber kursi ah uma adeegayo ujeeddada. Xeerka tusaalahan wuxuu u baahan yahay ugu yaraan hal kursi, mana oggola tiro ka badan inta bannaan.|Marka aad Code akhrinayso, raac halka qiimuhu ka yimid, nooca uu hadda yahay iyo xeerka hawsha. Saddexdan su’aalood ayaa sharxaya sababta muuqaal sax ahi u keeni karo go’aan khaldan.
Maxay "1" iyo 1 ugu kala duwan yihiin Python?|Isbarbar dhig qoraalka 01, tirada 0 iyo meel madhan. Kee la beddeli karaa balse aan la oggolayn?
Dooro Input. Raac beddelka Python iyo go’aanka hal kursi oo bannaan.
Maxay Python ka soo saartaa "1" + "2"?|3|"12"|True|1|Labada qiime waa Strings, sidaas darteed + wuxuu isku xiraa qoraalka.
Variable:Magac lagu tixraaco qiime.|String:Taxane calaamado qoraal ah.|Integer:Tiro dhan.|Boolean:Qiime laba xaaladood oo run ama been ah leh.
~
Lists, Arrays & Loops|Course Records|Iteration|Counting Correctly|Loop Stepper|1
Raac isbeddelka Variable marka Loop uu mid mid u maro saddex fasal.
Maamulaha jaamacaddu wuxuu rabaa laba tiro. Imisa fasal ayaa furan? Immisa kursi ayaa guud ahaan bannaan? Saddexda fasal waxaa kala bannaan 1, 0 iyo 3 kursi.|Python wuxuu taxanahan ku hayn karaa List. JavaScript wuxuu ku hayn karaa Array. Labadaba Index 0 wuxuu tixraacayaa shayga ugu horreeya. Object wuxuu isu xiri karaa magaca fasalka iyo tirada kuraasta.
JavaScript-ka Lab-ka wuxuu ku bilaabmaa open = 0 iyo seats = 0. Loop-ka for...of wuxuu soo qaataa Object kasta. Condition-ku wuxuu eegaa in free ka weyn yahay 0. Haddii ay run tahay open wuxuu kordhaa hal, seats-na waxaa lagu daraa free.|Marka fasalka labaad la gaaro, free waa 0. Labada qiime sidii hore ayay ahaanayaan, laakiin Loop-ku wuxuu u gudbayaa fasalka saddexaad. Ha ku khaldin ka boodista hal shaqo iyo joojinta Loop oo dhan.
Natiijadu waa laba fasal oo furan iyo afar kursi. Haddii qof laba jeer ku daro isla Record-ka, xisaabtu way raaci doontaa labadaba haddii aan la kala saarin. Ka fikir waxa hal shay uga dhigan yahay su’aashaada.|Haddii ujeeddadu tahay fasallo gaar ah, isticmaal aqoonsi sida Course ID. Magac keliya ma kala saari karo laba fasal oo kala waqti ah oo wada wata magaca Networks.
Waa maxay farqiga u dhexeeya ku dar 1 iyo ku dar free?|Jooji Loop-ka marka fasalka labaad la gaaro. Saadaali labada tiro ka hor tallaabada ugu dambaysa.
Tallaabo kasta waxay ku tusaysaa Record-kii ugu dambeeyey ee la akhriyey iyo wadarta ilaa markaas.
Haddii Array-gu yahay [1, 0, 3], imisa qiime ayaa ka weyn 0?|4|3|2|2|Qiimayaasha 1 iyo 3 ayaa ka weyn 0. Wadartoodu waa 4.
List:Qaab Python ku hayo taxane walxo ah.|Array:Qaab xog isdaba joog ah loogu tixraaco Index.|Loop:Code hawl ku celceliya.|Object:Qaab xogta la xiriirta loogu ururiyo Properties.
~
Functions & Error Handling|A Reusable Rule|Input and Return|Expected Failures|Function Tracer|17
Kala saar Parameter, Argument, Return iyo Exception adigoo raacaya hal Function.
Qaybta ardayga iyo qaybta maamulka labaduba waxay rabaan inay ogaadaan in dalabku ku habboon yahay kuraasta bannaan. Haddii xeerka laba meelood si gooni ah loogu qoro, maxaa dhici kara marka mid keliya la cusboonaysiiyo?|Function waa qayb Code ah oo loo magacaabay hawl. Python dhexdiisa def check(raw, free) wuxuu qeexayaa laba Parameters. Markaad qorto check("2", 1), waxaad gudbisay laba Arguments.
Function-ku wuxuu isku dayaa int(raw). Haddii raw uu yahay qoraal aan tiro noqon karin, Python wuxuu keenaa ValueError. Qaybta except ValueError ayaa siin karta jawaab la fahmi karo. Haddii beddelku guulaysto, Function-ku wuxuu barbar dhigaa dalabka iyo free.|Return wuxuu natiijada ku celiyaa cidda wacday Function-ka. Print wuxuu qoraal u gudbiyaa meel wax laga arko. Inaad aragtay “Accepted” oo la daabacay ma caddaynayso in Database wax lagu qoray.
Bash markaad ku qorto seats=1, Shell-ku wuxuu magaca u hayaa qiime qoraal ahaan loo adeegsan karo. Haddii barnaamij Python ah uu ka akhriyo Argument ka yimid Shell, waa inuu fahmaa qaabka qoraalkaas.|Khalad la filayey si gaar ah u maaree. Haddii Database la waayo, in lagu jawaabo “Tiro khaldan” waxay qofka u diraysaa dhinac qaldan. Kala saar Input khaldan, boos la’aan iyo cilad adeeg.
Haddii user-ku dalbado 2 kursi oo hal keliya bannaan yahay, ValueError ma dhacayaa?|Isbarbar dhig "two" iyo "2". Labaduba ma guulaysanayaan, laakiin maxay sababuhu ku kala duwan yihiin?
Dooro Argument oo eeg laanta Function-ka ay hawshu marayso. Tusaaluhu wuxuu matalaa Python fudud.
Maxaa natiijada Function-ka gaarsiiya Code-kii wacay?|return|print|magaca File-ka|0|Return wuxuu celinayaa qiimaha. Print keligii wuxuu soo bandhigayaa qoraal.
Function:Qayb Code ah oo loo yeeri karo si ay hawl u qabato.|Parameter:Magac ku jira qeexidda Function-ka.|Argument:Qiimaha loo gudbiyo Function marka la wacayo.|Exception:Dhacdo beddesha socodka caadiga ah ee Code-ka.
~
HTML, CSS & JavaScript|A Course Card|Structure and Style|Native Controls|Component Studio|15
Kala saar qaabka macluumaadka, muuqaalka iyo falcelinta bogga.
Kaarka fasalka wuxuu leeyahay cinwaan, tirada kuraasta iyo Button lagu dalbado. Haddii midabku lumo, qofku weli ma fahmi karaa waxa loo sheegayo iyo hawsha uu samayn karo?|HTML wuxuu qeexaa qaybaha bogga. Heading wuxuu magacaabaa qayb, Paragraph wuxuu xambaarsan yahay sharaxaad, Button wuxuu bixiyaa hawl qofku kicin karo.
CSS waxaa loo adeegsadaa sida qaybahaas loo muujiyo. Selector ayaa doorta Element, Property-na wuxuu qeexaa waxa la beddelayo. Tusaale ahaan color wuxuu saameeyaa qoraalka, padding wuxuu sameeyaa meel bannaan oo gudaha ah.|JavaScript wuxuu ka jawaabi karaa dhacdo sida click. Wuxuu beddeli karaa qoraalka ama wuxuu diri karaa Request. Qaybahaasi way wada shaqeeyaan laakiin mid walba wuxuu xallinayaa baahi gaar ah.
Button ay dadku u qaataan inuu xiran yahay sababta oo ah waa cawl wuxuu weli qaban karaa click. Attribute-ka disabled ee Button-ka ayaa xaddidaya falcelinta caadiga ah ee Browser-ka.|Sharax sababta Button-ku u xiran yahay adigoo isticmaalaya qoraal. Backend-ku waa inuu mar kasta qiimeeyaa dalabka marka uu yimaado, waayo kuraasta way is beddeli karaan inta boggu furan yahay.
Haddii CSS la waayo, maxaa wali kuu sheegaya cinwaanka kaarka?|Isbarbar dhig kaarka HTML keliya iyo kaarka CSS leh, kadib isku day Button-ka.
Dooro qaabka kaarka. Marxaladda Interactive, taabo Reserve si aad u aragto isbeddelka gudaha Browser-ka.
Maxaa qeexaya in Element uu yahay Button caadi ah?|Midabka buluugga|HTML|Font-ka|1|HTML Button wuxuu leeyahay macne iyo hab falcelin uu Browser-ku garanayo.
HTML:Luuqad qeexda qaab dhismeedka bogga.|CSS:Xeerar maamula muuqaalka bogga.|JavaScript:Luuqad fulisa hawlo sida falcelinta Events.|Attribute:Faahfaahin dheeraad ah oo ku xiran HTML Element.
~
DOM & Events|The Live Document|Event Propagation|State and View|Event Explorer|2
Raac jidka click oo kala saar waxa ku jira DOM iyo waxa Server-ku hayo.
Marka HTML soo gaaro Browser-ka, Browser-ku wuxuu qoraalka u kala saaraa qaybo wuxuuna ka dhisaa DOM. Document wuxuu xidid u yahay geed ay ku jiraan Elements iyo Text Nodes.|Kaarka fasalka, Button-ku wuxuu ku dhex jiraa Article. Article-kuna wuxuu ku dhex jiraa Main. Xiriirkaas ayaa go’aamiya waddada ay maraan Events badan.
Markaad Button riixdo, click wuxuu leeyahay Target. Capturing wuxuu u socdaalaa dhinaca Target-ka, kadibna haddii Event-ku leeyahay Bubbling, wuxuu dib ugu soo gudbaa waalidka. Listener wuxuu sugayaa dhacdo si uu hawl uga qabto.|Haddii Listener-ku saaran yahay Article oo aad gujiso Button-ka ku jira, target wuxuu noqon karaa Button halka currentTarget yahay Article. Lab-ku wuxuu soo koobayaa jidka saddexdan Elements oo keliya.
JavaScript wuxuu textContent u qori karaa “Booked”. Taasi waxay beddeshaa waxa DOM-ku muujiyo. Haddii aan Request loo dirin Server, qofka kale ee fasalka eegaya ma helayo boos cusub oo la xaqiijiyey.|Marka UI-ku muujiyo natiijo ku meel gaar ah, kala saar “Sending” iyo “Confirmed”. Natiijada rasmiga ahi waa inay la jaanqaaddaa wixii Backend-ku xaqiijiyey.
Haddii click keliya ay maqlaan laba Listeners, ma khasab baa in qofku laba jeer riixay?|Riix Button oo eeg sida Article uu u noqdo currentTarget iyadoo target wali yahay Button.
Taabo Button ama bannaanka Article-ka. Liiska hoose wuxuu diiwaangeliyaa Events-ka dhabta ah ee tusaalahan.
Halka Listener-ka hadda shaqaynayaa ku xiran yahay maxaa tilmaama?|status|target keliya|currentTarget|2|currentTarget wuxuu tilmaamaa Element-ka Listener-ka hadda fulinaya.
DOM:Qaabka Browser-ku xusuusta ugu matalo Document.|Event:Dhacdo uu barnaamijku ka falcelin karo.|Listener:Function loo yeero marka dhacdo la cayimay timaaddo.|Bubbling:Marxalad Event uga sii gudbi karo waalidiinta Target-ka.
~
Rendering & Browser Storage|The First Render|Two Storage Areas|Stale Data|Storage Simulator|10
Saadaali waxa ku haraya Tab cusub, Reload iyo xiritaanka Tab.
Marka jadwalka la furo, Server wuxuu soo diri karaa HTML ay durba ku qoran yihiin fasalladu. Taas waxaa loo yaqaan Server-Side Rendering. Qaab kale, Browser-ku wuxuu helaa bog aasaasi ah, kadib JavaScript ayaa xogta kasoo dalbada API oo dhisa liiska.|Habka labaad waa tusaale Client-Side Rendering. Labada qaab waa la isku dari karaa. Waxa ugu horreeya ee ardaygu arko iyo halka xogta rasmiga ahi taallo waa laba su’aalood.
localStorage wuxuu kaydiyaa String values ku xiran Origin, wuxuuna caadi ahaan sii jiraa kulammo kala duwan. sessionStorage wuxuu ku xiran yahay Origin iyo kulanka Tab-ka. Reload caadi ah kama tirtiro sessionStorage.|Tusaalahan Tab cusub wuxuu bilaabmaa si madax bannaan oo aan laga koobiyeeyn kii hore. Tab-ka cusub wuxuu helaa Theme-kii ku jiray localStorage laakiin ma helo Draft-kii ku jiray sessionStorage ee Tab-kii hore.
Storage-ka Browser-ka waa la nadiifin karaa. Dejinta gaarka ah ee Browser-ku waxay xaddidi kartaa waxa la kaydinayo. Ha ku tiirsanaan kaydkan keliya si aad u xaqiijiso in arday la diiwaangeliyey.|Haddii UI-ku xasuusto hal kursi oo shalay bannaan, Backend-ku waa inuu xaqiijiyaa inta maanta bannaan. Xogta kuu fududaynaysa soo bandhigidda iyo xogta go’aanka rasmiga ah kala saar.
Maxaa ku habboon in Theme-ku ku sii jiro marka Tab la xiro?|Qor Draft, samee Reload, kadib fur Tab madax bannaan. Maxaa la wada helayaa?
Ku tijaabi kayd mala-awaal ah. Progress-kaaga dhabta ah iyo Browser Storage-ka kale lama beddelayo.
Tusaalahan maxaa Tab cusub ka helayaa localStorage?|Theme|Draft-ka sessionStorage|Session-ka Server-ka oo dhan|0|Theme waxaa lagu kaydiyey localStorage oo ay wadaagaan Tabs-ka isla Origin-kan.
Rendering:Habka xogta loogu diyaariyo muuqaalka bogga.|Origin:Isku darka Scheme, Host iyo Port.|localStorage:Kayd Browser oo caadi ahaan sii jira kulammo kala duwan.|sessionStorage:Kayd ku xiran Origin iyo kulanka Tab-ka.
~
URL & HTTP Messages|Anatomy of a URL|Request and Response|What Stays Local|URL Inspector|16
Kala saar Scheme, Host, Path, Query iyo Fragment ee URL.
Browser-ka waxaad ka furtay https://campus.example/courses?term=2#networking. URL-kan hal qayb ayuu ka raadinayaa liiska koorsooyinka. Qaybtee gaarta Server-ka marka bogga markii ugu horreysa la dalbado?|Scheme waa https, Host waa campus.example, Path-na waa /courses. Calaamadda su’aasha kadib waxaa yimaada Query. Fragment wuxuu ka bilaabmaa #.
HTTP/1.1 Request waxaa tusaale u ah GET /courses?term=2 HTTP/1.1. Header-ka Host wuxuu tilmaamayaa magaca goobta. Headers kale waxay sharxi karaan nooca xogta Client-ku doorbidayo.|Response-ka waxaa ku jira Status Code, Headers iyo mararka qaar Body. Content-Type wuxuu tilmaami karaa in Body-gu yahay HTML ama JSON. HTTP/2 iyo HTTP/3 waxay leeyihiin hab ka duwan oo fariinta loo gudbiyo, laakiin macnaha hawshu wuu sii jiraa.
Fragment-ka Browser-ka ayaa u adeegsan kara inuu u boodo qayb bogga ka mid ah. Toos uguma jiro Request Target-ka. JavaScript ku jira bogga ayaa haddana akhrin kara oo hawl ka qaban kara.|Query-ga waxaa laga yaabaa inuu ka muuqdo History iyo Logs. Isticmaal tusaalooyin aan sir ahayn markaad baranayso qaybaha URL-ka.
Maxay isku Path iyo Query u yeelan karaan laba URL oo muuqaal ahaan kala duwan?|Beddel Fragment keligii. Kadib beddel term. Isbarbar dhig Request Target-ka.
Dooro Term iyo Fragment. Browser-ka ayaa qaybaha URL-ka kala saaraya gudaha Lab-ka.
Qaybtee si caadi ah aan loogu darin HTTP Request Target?|Path|Fragment|Query|1|Fragment waxaa maamula Client-ka. Path iyo Query waxay qayb ka noqon karaan Request Target.
URL:Cinwaan tilmaama Resource.|Query:Qayb URL ah oo gudbin karta doorashooyin sida term.|Fragment:Qayb URL ah oo Client-ku u adeegsan karo tixraac gudaha ah.|Content-Type:Header tilmaama nooca xogta farriinta.
~
Methods, Status & Cache|Choosing a Method|Interpreting Status|Revalidation|HTTP Exchange|4
Dooro Method ku habboon oo faham waxa Status Code xog ahaan kuu xaqiijiyey.
Daawashada jadwalka iyo samaynta diiwaangelin cusub waa laba hawlood. GET wuxuu codsadaa matalaadda Resource. POST wuxuu u gudbiyaa Resource xog si uu uga shaqeeyo. Tusaalahan POST guulaystay ayaa abuuraya Enrollment.|PUT wuxuu abuuri karaa ama beddeli karaa matalaadda Resource cinwaankiisa la yaqaan. PATCH wuxuu codsadaa beddel qayb ah. DELETE wuxuu codsadaa in xiriirka cinwaanka iyo Resource-ka hadda laga saaro.
200 wuxuu tilmaamayaa guul, 201 waxaa lagu sheegayaa abuuris, 204-na guul aan lahayn Body. 404 wuxuu sheegi karaa in Resource la waayey. Marka kursigii ugu dambeeyey hore loo qaatay, API-geenna wuxuu doortay 409 Conflict.|3xx dhammaantood isku shaqo ma qabtaan. 303 wuxuu Client-ka u tilmaami karaa meel uu natiijada GET uga soo qaato. 304 wuxuu la xiriiraa xaqiijinta nuqul hore.
ETag waa aqoonsi matalaad. Haddii Browser-ku hayo nuqul oo uu diro If-None-Match, Server-ku wuxuu ku soo celin karaa 304 marka nuqulku wali sax yahay. Haddii uu is beddelay, 200 iyo Body cusub ayaa iman kara.|304 ma keenayo jadwal cusub oo madhan. Client-ku wuxuu adeegsan karaa xogtii u kaydsanayd. Kala saar Body aan la soo dirin iyo liis cusub oo aan waxba ku jirin.
Maxay ku kala duwan yihiin 204 iyo 304?|Dooro GET leh ETag isku mid ah, kadib beddel nooca Server-ka. Eeg Body-ga.
Isku beddel hawsha iyo in kursigu wali bannaan yahay. Eeg sababta ay natiijadu isu beddeshay.
GET leh If-None-Match ayaa helay 304. Maxaa lagu samaynayaa nuqulkii ku habboonaa?|U qaado in liisku madhan yahay|Abuur Enrollment|Dib u adeegso nuqulka la xaqiijiyey|2|304 wuxuu u oggolaanayaa Cache-ka inuu isticmaalo matalaaddii hore ee ku habboonayd.
HTTP Method:Qayb sheegaysa hawsha Client-ku dalbanayo.|Status Code:Tiro kooban oo qeexda natiijada HTTP.|ETag:Aqoonsi lagu kala garto matalaadaha Resource.|Revalidation:Hubinta in nuqul Cache ku jira wali ku habboon yahay.
~
Cookies & Sessions|Remembering a Login|Session Lookup|Logout and Expiry|Session Timeline|3
Kala saar Cookie ku jirta Browser iyo Session uu Server-ku maamulo.
HTTP Request kasta si gooni ah ayaa loo fahmi karaa. Marka ardaygu Login sameeyo, sidee ayuu Server-ku ku xiriiriyaa dalabka xiga iyo Account-kii la xaqiijiyey?|Qaabkan Server-ku wuxuu abuuraa Session uu hayo. Response-ku wuxuu wataa Set-Cookie oo Browser-ka siinaya Session ID. Tusaalaha muuqda waa calaamad waxbarasho oo aan shaqo kale lahayn.
Marka Request kale ku habboon yahay shuruudaha Cookie-ga, Browser-ku wuxuu la diri karaa Cookie. Server-ku wuxuu ID-ga ku raadiyaa Session ansax ah. Markaas ayuu hubiyaa waxa Account-ku u fasaxan yahay.|Secure wuxuu xaddidaa dirista Cookie-ga ilaa xiriir ammaan ah. HttpOnly wuxuu ka ilaaliyaa in JavaScript uu Cookie-ga si toos ah uga akhriyo document.cookie. SameSite wuxuu saameeyaa goorta lala diro codsiyada ka yimaada xaalado cross-site ah.
Logout waa inuu soo afjaraa Session-ka Server-ka ee qaabkan. Browser-ka waxaa kaloo loo sheegi karaa inuu tirtiro Cookie-ga. Session-ku wuu dhici karaa xitaa marka Browser-ku wali haysto aqoonsigii hore.|Haddii App-ku muujiyo magac uu hore u kaydiyey, taasi ma xaqiijinayso Session nool. Weydii waxa Server-ku xaqiijiyey codsigii ugu dambeeyey.
Cookie jirta ma caddayn kartaa in Session wali ansax yahay?|Isbarbar dhig Expired iyo Logout. Maxaa labadaba looga baahan yahay Login cusub?
Dooro marxalad. Tusaalahani ma akhriyo Cookies-kaaga ama Accounts dhab ah.
Server-ku wuu joojiyey Session, Browser-kuna wali ID-gii hore ayuu hayaa. Maxaa sax ah?|Dib u xaqiiji Login|Aqbal ID-ga keliya|Ku tiirsanow magaca bogga|0|ID keliya ma buuxinayo shuruudda ah in Session-ku ansax yahay.
Cookie:Xog yar oo Browser-ku kaydin karo kuna dari karo Requests ku habboon.|Session:Xaalad adeeg ku xiriiriyo hawlo kala dambeeya.|Session ID:Aqoonsi lagu raadiyo Session.|HttpOnly:Attribute xaddida gelitaanka Cookie-ga ee JavaScript.
~
Tables, Keys & Joins|Three Tables|Matching Keys|Missing Relationships|Join Explorer|6
Raac sida Student iyo Course la isugu xiro adigoon ku tiirsanaan magacyo isu eg.
Laba arday ayaa isku magac ah. Mid wuxuu qaatay Networks, kan kalena waxba wali ma dooran. Haddii liiska lagu raadiyo magaca oo keliya, sidee loo kala garanayaa?|Relational Database wuxuu xogta u habeeyaa Tables. Row wuxuu matalaa hal diiwaan. Column wuxuu qeexaa qayb sida name ama id. Primary Key wuxuu si gaar ah u aqoonsadaa Row.
Students wuxuu hayaa aqoonsiga iyo magaca. Courses wuxuu hayaa koorsooyinka. Enrollments wuxuu isku xiraa student_id iyo course_id. Labadani waxay noqon karaan Foreign Keys tixraacaya Tables kale.|JOIN wuxuu isu keenayaa Rows iyadoo la raacayo shardi. Haddii arday 7 uu qaato laba koorso, magaca ardaygaas wuxuu ka muuqan karaa laba saf natiijada. Taasi khasab ma aha laba Student oo isku mid ah.
INNER JOIN wuxuu soo saaraa Rows is helay. LEFT JOIN wuxuu ilaalinayaa safafka bidix, waxaana meelaha xogta dhinaca midig ka maqan lagu muujinayaa NULL. NULL looma qaadan karo magaca koorso ama tirada eber.|Haddii aad rabto ardayda aan weli is qorin, marka hore ilaali liiska Students. Dabadeed raadi safafka aan lahayn aqoonsi Enrollment oo ku habboon.
Maxay laba saf oo magaca Ali wata u noqon karaan qof keliya?|Raadi Student 8 ee LEFT JOIN. Muxuu uga maqnaa INNER JOIN?
Dooro nooca JOIN. Labada Ali waxay kala leeyihiin ID 7 iyo 8. ID 7 wuxuu leeyahay laba Enrollment.
Haddii aad rabto in ardayda aan waxba qaadan ay muuqdaan, maxaad ka bilaabaysaa?|INNER JOIN oo keliya|Students LEFT JOIN Enrollments|Magaca fasalka|1|Students ayaa bidix yaal, sidaas darteed safafka aan wax la wadaagin Enrollments way sii muuqanayaan.
Table:Qaab xog loo habeeyo oo leh Rows iyo Columns.|Primary Key:Aqoonsi gaar u ah Row.|Foreign Key:Tixraac xog ku jirta Table kale ama isla Table-ka.|JOIN:Hawl isku keenta Rows iyadoo shardi la raacayo.
~
SQL, ORM & Documents|Asking for Data|Filtering and Projection|Choosing a Model|Query Workbench|7
Akhri SQL Query iyo Django ORM Query oo soo saaraya isla natiijada.
Ardaygu wuxuu rabaa magacyada fasallada weli kursi leh. Labada go’aan ee ugu horreeya waa Rows-ka loo baahan yahay iyo Columns-ka laga soo bandhigayo.|SQL dhexdiisa FROM wuxuu tilmaamaa Table, WHERE wuxuu kala xulaa Rows, SELECT-na wuxuu sheegaa xogta soo baxaysa. ORDER BY wuxuu kala hormariyaa natiijada. Haddii aan kala horrayn la sheegin, ha ku tiirsanaan safka ugu horreeya.
Django Model wuxuu matali karaa Course. Course.objects.filter(free__gt=0) wuxuu qeexayaa QuerySet ku kooban koorsooyinka leh free ka weyn 0. values_list wuxuu soo saari karaa qayb ka mid ah Fields-ka.|ORM wuxuu fududeeyaa xiriirka Code iyo Database. QuerySet badanaa wuxuu sugayaa ilaa xogta loo baahdo ka hor fulinta. Code gaaban weli wuxuu keeni karaa shaqo badan haddii uu soo celiyo xog aan loo baahnayn.
Qaar ka mid ah NoSQL Databases waxay xogta u hayaan Documents. Course iyo faahfaahintiisa oo hal Document ku jira ayaa sahlaya akhris wadajir ah. Nuqullo badan oo xog isku mid ah se way kala duwanaan karaan marka la beddelo.|Doorashada ku salee hawsha akhriska, sida xogtu u beddelmayso iyo shuruudaha isku xirnaanta. SQL iyo ORM halkan waxay tilmaamayaan isla Relational Database.
Haddii aad rabto laba Column oo keliya maxaa meesha ka baxaya markaad beddesho SELECT?|Dooro Open iyo Title. Kala beddel SQL iyo Django oo fiiri in magacyadu is beddelaan.
Ka dooro qaabka Query-ga, Filter-ka iyo Fields-ka. Natiijadu waxay ka imanaysaa saddex Record oo maxalli ah.
Qaybtee SQL ayaa kala xulaysa Rows-ka shuruud ku habboon?|ORDER BY|FROM|WHERE|2|WHERE ayaa tijaabisa shuruudda saf kasta. ORDER BY wuxuu maamulaa kala horraynta.
SQL:Luuqad lagula shaqeeyo Relational Database.|ORM:Hab Objects iyo xogta Database la isugu xiriiriyo.|QuerySet:Django dhexdiisa qeexid urur Records ah oo la sii kala xuli karo.|NoSQL:Qoys Databases ah oo adeegsada qaabab kale sida Documents.
~
Transactions & Concurrency|The Last Seat|Atomic Changes|Two Requests|Seat Reservation|5
Sharax sida laba dalab oo isku mar yimid looga ilaalin karo inay wada helaan kursiga ugu dambeeya.
Ali iyo Omar waxay wada arkeen hal kursi. Mid walba wuxuu doortay Reserve. Xogta ay arkeen sax ayay ahayd markii bogga la furay. Goorma ayaa go’aanka kursiga la gaarayaa?|Laba tallaabo ayaa loo baahan yahay. Tirada kuraasta waa inay hal ka yaraataa, waxaana la qorayaa Enrollment. Haddii mid dhaco oo tan kale fashilanto, xogtu way kala leexanaysaa.
Transaction wuxuu isu geeyaa hawlo. Atomicity waxay u baahan tahay inay wada hirgalaan ama laga wada noqdo. Consistency waxay la xiriirtaa ilaalinta xeerarka la qeexay. Isolation wuxuu maamulaa isdhexgalka hawlaha isla socda. Durability waa sii jiritaanka natiijo la xaqiijiyey.|Commit wuxuu xaqiijiyaa isbeddellada. Rollback wuxuu ka noqdaa kuwa aan weli la xaqiijin. Transaction keligiis ma dhiso xeer aan la qeexin, sida in free aanu noqon karin tiro taban.
Qaabkan, dalabka koowaad wuxuu sugaa xaqa wax ka beddelka Row-ga, kadibna wuxuu dhimayaa tirada keliya haddii free ka weyn yahay eber. Haddii waxba aan laga beddelin, Enrollment lama qoro. Labada tallaabo waxaa la sameeyaa hal Transaction dhexdiisa.|Dalabka labaad wuxuu ku xukuman yahay tirada markaas taalla. Haddii kii hore laga noqdo, kursigu wuu soo noqonayaa. Midkoodna kuma filna inuu muujiyaa sawir hore oo ahaa “Available”.
Maxaa dhici kara haddii tirada la dhimo balse Enrollment uusan qormin?|Dalbo kursiga, dooro Rollback, kadib u oggolow qofka kale inuu dalbado.
Dooro Ali ama Omar. Inta Transaction-ku furan yahay isku day codsiga labaad. Kadib dooro Commit ama Rollback.
Haddii qorista Enrollment ay fashilanto kahor Commit, maxaa ilaalinaya tirada?|Rollback isla Transaction-ka|Reload Browser|Beddel CSS|0|Rollback wuxuu ka noqdaa dhimista aan wali la xaqiijin.
Atomicity:In hawlaha Transaction wada hirgalaan ama wada noqdaan.|Commit:Xaqiijinta isbeddellada Transaction.|Rollback:Ka noqoshada wax aan wali la xaqiijin.|Isolation:Xeerarka kala ilaalinta Transactions isku mar shaqaynaya.
~
REST, GraphQL & JSON|An API Contract|Resources and Fields|Parsing the Result|API Response Builder|9
Isbarbar dhig xogta laga helayo REST iyo GraphQL adigoo kala saaraya Request iyo Response.
Frontend-ku wuxuu rabaa inuu muujiyo magaca fasalka iyo tirada kuraasta. API Contract wuxuu qeexaa waxa Client-ku codsan karo, qaabka jawaabta iyo sida khaladaadka loo fahmo.|REST waa qaab naqshadayn. Tusaalaheenna GET /courses/7 wuxuu soo celinayaa matalaadda fasal gaar ah. GraphQL wuxuu oggolaanayaa in Client-ku doorto Fields ka mid ah Schema-ga la oggolaaday.
JSON wuxuu qoraal ahaan u matali karaa Objects, Arrays, Strings, Numbers, Booleans iyo null. Magaca Field-ku waa String. Qiimaha 1 iyo "1" waa laba nooc. XML wuxuu xog ku habayn karaa Elements iyo Attributes.|Jawaabta GraphQL waxaa ku jiri kara data iyo errors isku mar. Xitaa marka HTTP uu yiraahdo 200, App-ku waa inuu hubiyaa xogta ay hawshiisu u baahan tahay iyo haddii khalad la soo sheegay.
REST API wuu taageeri karaa xulashada Fields haddii loo naqshadeeyey. GraphQL-na ma siinayo Client-ka xorriyad ka baxsan waxa Server-ku fasaxayo. Server-ku waa inuu qiimeeyaa cidda xaqa u leh Field kasta oo u baahan xaddidaad.|Ka fikir waxa hal kaar dhab ahaan muujinayo. Haddii uu u baahan yahay title oo keliya, gudbinta dhammaan macluumaadka ardayda waxba uma kordhinayso.
Maxay schema iyo Permission u yihiin laba su’aalood?|Dooro title keliya. Isbarbar dhig Response-ka labada API ee tusaalahan.
Dooro REST ama GraphQL. Ka beddel Fields-ka GraphQL oo eeg JSON-ka si toos ah.
GraphQL Response leh HTTP 200 maxaa kale oo la eegaa?|Midabka bogga|data iyo errors|Cabbirka Screen-ka|1|Guusha HTTP keliya kama garan kartid in dhammaan Fields la helay.
API:Heshiis qeexa sida software u wada xiriiro.|REST:Qaab naqshadeed ku dhisan Resources iyo interface mideysan.|GraphQL:Luuqad lagu doorto xog ku qeexan Schema.|JSON:Qaab qoraal loogu matalo xog habaysan.|XML:Qaab xog loogu qoro Elements iyo Attributes.
~
Fetch & WebSockets|Waiting for Data|Promise States|Live Updates|Live Seat Feed|12
Kala saar soo celinta Response, akhrinta Body iyo isbeddel dambe oo ka imanaya Server.
Bogga ma khasab baa inuu wada cusboonaado si loo ogaado in kursigii la qaatay? JavaScript wuxuu isticmaali karaa fetch si uu xog u dalbado una sii wado hawlo kale inta la sugayo.|Promise wuxuu metelaa natiijo iman karta. Wuxuu noqon karaa pending, fulfilled ama rejected. await wuxuu sugayaa natiijada gudaha Function-ka async ee hadda socda.
Marka Response Headers yimaadaan, fetch wuxuu bixin karaa Response. HTTP 404 caadi ahaan ma keeno in Promise-ka fetch la diido. Eeg response.ok ama status ka hor intaadan xogta u qaadan guul. Akhrinta response.json() waa tallaabo kale oo fashilmi karta.|Haddii xidhiidhku fashilmo kahor Response, App-ku wuxuu u baahan yahay hab uu uga jawaabo xaaladdaas. Ha tusin “0 seats” haddii dhab ahaantii aad weyday xogtii.
Polling wuxuu marar kala duwan diri karaa Requests cusub. WebSocket wuxuu siin karaa labada dhinac xiriir ay farriimo ku kala diraan intuu furan yahay. Haddii xiriirku xirmo, App-ku waa inuu ka fikiraa sidii uu mar kale u heli lahaa xog la hubo.|Lab-ka, labada habba marka hore waxay helaan 1. Server-ku wuxuu isu beddelaa 0. Fiiri goorta Browser-ku ogaado isbeddelka iyo meesha go’aanka rasmiga ahi yaallo.
Maxaa u dhexeeya natiijo sax ah oo eber ah iyo xog aan la helin?|Dooro Polling kadib qaado kursiga. Isku day WebSocket oo la barbar dhig.
Lab-ku wuxuu matalaa farriimo gudaha Browser-ka. Dooro habka xiriirka kadib beddel xogta Server-ka.
fetch wuxuu soo helay HTTP 404. Maxaa habboon?|U beddel 0 seats|U qaado in JSON sax yahay|Hubi status ama response.ok|2|HTTP Error Response wuu soo gaari karaa Code-ka sidii Response caadi ah.
Fetch API:Hab Browser-ku ku dalban karo Resources.|Promise:Object metela natiijo la sugayo.|Polling:Dalab soo noqnoqda oo lagu hubiyo xog cusub.|WebSocket:Xiriir furan oo labada dhinac farriimo ku diri karaan.
~
Application Architecture|One App, Many Jobs|Queues and Workers|Retries and Guarantees|Delivery Pipeline|14
Kala saar xaqiijinta diiwaangelinta iyo gaarsiinta Email-ka ka dambeeya.
Jaamacaddu waxay diiwaangelisay Ali, laakiin Email-kii xaqiijinta ma soo gaarin. Ma habboon tahay inuu kursiga mar kale dalbado? Jawaabtu waxay ku xiran tahay meelihii ay kala mareen diiwaangelinta iyo dirista Email-ka.|Monolith wuxuu hawlo kala duwan ku xiri karaa hal Application la geeyo. Microservices waxay u kala saari karaan adeegyo si madax bannaan loo geeyo. Labadaba waa lagu dhisi karaa qaybo nadiif ah ama kuwo si adag isugu tiirsan.
Tusaalahan Enrollment iyo xog tilmaamaysa in Email la diro ayaa wada gala hal Transaction. Xogta dambe waxaa lagu hayaa Outbox. Hab kale ayaa ka qaada oo geeya Message Queue. Worker ayaa hawsha ka qaata Queue oo diraya Email-ka.|Serverless Function wuxuu kaloo noqon karaa Worker la kiciyo marka farriin timaaddo. Infrastructure wali wuu jiraa, laakiin qayb maamulka ka mid ah waxaa qabta adeeg bixiyaha.
Haddii Worker-ku diro Email kadibna uu waayo fursadda uu ku xaqiijin lahaa hawsha, Message-ku mar kale ayuu soo noqon karaa. Tusaalaha, adeegga diristu wuxuu xasuustaa Event ID si isla dhacdada dib loogu aqoonsado.|Kala saar afar caddayn oo kala ah Enrollment la xaqiijiyey, Message la geeyey Queue, Email la aqbalay iyo Email qofku helay. Mid kasta wuxuu ka jawaabayaa su’aal ka duwan tan kale.
Haddii Queue hakato, maxaa kuu sheegi kara in kursiga la haysto?|Raac xaaladda Retry. Maxaa keenay in tirada Emails aysan laba u noqon tusaalahan?
Dooro marxalad. Eeg cidda haysa hawsha iyo waxa wali aan la xaqiijin.
Email maqan kadib Commit guulaystay, maxaa marka hore la eegaa?|Enrollment-ka jira iyo xaaladda dirista|Dib u qor Enrollment kale|Tirtir Account-ka|0|Caddaynta diiwaangelinta iyo tan diristu waa kala duwan yihiin. Dib u qorid degdeg ahi waxay keeni kartaa ku celcelis.
Monolith:Application qaybaheeda loo geeyo hal cutub ahaan.|Microservices:Adeegyo yaryar oo si gooni ah loo geyn karo.|Message Queue:Meel farriin ku sugto in laga shaqeeyo.|Worker:Qayb fulisa hawlo loo soo diray.|Outbox:Diiwaan hawlo la gudbin doono oo lala xaqiijiyo isbeddelka asalka ah.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=webRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const coursesWeb=[{id:7,title:'Networks',free:1},{id:8,title:'Linux',free:0},{id:9,title:'Python',free:3}]
const webOptions=[
[['Input',['1','01','0','2','empty','one']]],
[['Loop',['Start','Step 1','Step 2','Step 3']]],
[['Argument',['1','2','two','0']]],
[['Card',['HTML','CSS','Interactive']]],
[],[],
[['Term',['1','2']],['Fragment',['networking','linux','none']]],
[['Request',['GET','GET + ETag','POST']],['Server',['Available','Full']]],
[['Stage',['Login','Request','Expired','Logout']]],
[['Query',['Students','Enrollments','INNER JOIN','LEFT JOIN']]],
[['Syntax',['SQL','Django ORM']],['Filter',['All','Open','Full']],['Fields',['Title','Title + Free']]],
[],
[['API',['REST','GraphQL']],['Fields',['Title','Title + Free']]],
[['Mode',['Polling','WebSocket']]],
[['Stage',['Commit','Queue','Send','Retry','Received']]]
]
let w
function resetWeb(){w={v:[0,0,0],theme:'Dark',tab:1,draft:['Networks',''],event:[],owner:'',pending:'',info:'',live:1,display:1,card:false}}
resetWeb()
function chooseWeb(z,k){w.v[z]=k;if(i===73){w.display=w.live=1}if(i===63)w.card=false;draw()}
function webChange(action){
 if(action==='card')w.card=true
 if(i===65&&action!=='Reload')w.info=''
 if(action==='Theme')w.theme=w.theme==='Dark'?'Light':'Dark'
 if(action==='Write draft')w.draft[w.tab-1]='Networks'
 if(action==='Reload')w.info='Reload ma tirtirin kaydka Tab-kan.'
 if(action==='Switch tab')w.tab=3-w.tab
 if(action==='Close tab'){w.draft[w.tab-1]='';w.tab=3-w.tab}
 if(action==='Ali'||action==='Omar'){
 if(w.owner)w.info='409 Conflict · Kursiga waxaa helay '+w.owner+'.'
 else if(w.pending)w.info=action===w.pending?'Dalabkan weli waa furan yahay.':action+' waa inuu sugaa. Row-ga waxaa haya '+w.pending+'. Isku day mar kale marka Transaction-ku dhammaado.'
 else{w.pending=action;w.info='Waxaa la diyaariyey isbeddelka '+action+'. Weli lama xaqiijin.'}}
 if(action==='Commit'&&w.pending){w.owner=w.pending;w.pending='';w.info='201 Created · '+w.owner+' ayaa helay kursiga.'}
 if(action==='Rollback'&&w.pending){w.pending='';w.info='Isbeddelkii waa laga noqday. Kursigii mar kale waa bannaan yahay.'}
 if(action==='Take seat'){w.live=0;if(w.v[0])w.display=0}
 if(action==='Poll now')w.display=w.live
 if(action==='Reset')resetWeb()
 draw()
}
const escWeb=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function webModel(j){
const [a,b,c]=w.v, [x,y,z]=webOptions[j].map(([,v],q)=>v[w.v[q]])
switch(j){
 case 0:{let val=x==='empty'?'':x,num=/^[0-9]+$/.test(val)?Number(val):null
 return ['Python','raw = '+JSON.stringify(val)+'\nrequested = int(raw)\nallowed = 1 <= requested <= 1',[['String',JSON.stringify(val)],['Integer',num??'ValueError'],['Decision',num===null?'Invalid input':num===1?'True':'False']],num===null?'Beddelidda tiradu ma guulaysan. Condition-ka lama gaarin.':num===1?'Qiimuhu waa hal. Hal kursi ayaa bannaan.':'Tiradu waa sax qaab ahaan, laakiin shuruudda hal kursi ma buuxinayso.']}
 case 1:{let open=0,seats=0
 for(const row of coursesWeb.slice(0,a)){if(row.free>0){open++;seats+=row.free}}
 return ['JavaScript','let open = 0, seats = 0;\nfor (const row of courses) {\n  if (row.free > 0) {\n    open++; seats += row.free;\n  }\n}',coursesWeb.map((r,k)=>[r.title,r.free+' seats',k<a?'Visited':'Waiting']),a?'Waxaa la akhriyey '+a+' Record. '+(a===2?'Linux wuxuu lahaa 0, waxba laguma darin.':'Labada tiro waxay cabbirayaan wax kala duwan.'):'Tallaabada koowaad waxay akhrinaysaa Networks.','Open: '+open+'   ·   Seats: '+seats]}
 case 2:return ['Python','def check(raw, free):\n    try:\n        n = int(raw)\n    except ValueError:\n        return "Invalid"\n    return 1 <= n <= free',[['Call','check("'+x+'", 1)'],['Branch',a===2?'except ValueError':'Comparison'],['Return',['True','False','Invalid','False'][a]]],['Hal kursi ayaa la dalbaday, waana bannaan yahay.','Beddelku wuu guulaystay. Tiradu way ka badan tahay kuraasta.','Qoraalku tiro ma noqon karo. Waxaa la galay except.','Dalabka waa inuu ugu yaraan hal noqdaa.'][a]]
 case 3:return [x,['<article>\n  <h2>Networks</h2>\n  <button>Reserve</button>\n</article>','article { padding: 16px; }\nbutton { background: #3558ef;\n  color: white; }','button.addEventListener("click", () => {\n  statusText.textContent = "Selected";\n  button.disabled = true;\n});'][a],[],a===2?'Riix Reserve. Isbeddelku wuxuu ka dhacayaa kaarka oo keliya.':'Button-kan wali ma laha Listener. Dooro Interactive si aad ugu xirto hawl.']
 case 4:return ['DOM Events','main → article → button\nbutton → article → main',w.event.length?w.event:[['Phase','Target','Current Target']],w.event.length?'Eeg Target-ka aan is beddelin iyo Element-ka hadda maqlaya Event-ka.':'Guji Button ama Article si aad u abuurto diiwaan.']
 case 5:return ['Storage simulator','Origin: https://campus.example\nActive tab: '+w.tab,[['Storage','Tab 1','Tab 2'],['localStorage',w.theme,w.theme],['sessionStorage',w.draft[0]||'Empty',w.draft[1]||'Empty']],w.info||'Theme waa la wadaagaa. Draft wuxuu u gaar yahay Tab-ka aad dooratay. Close tab wuxuu dib u furayaa booskaas isagoo madhan.']
 case 6:{let u=new URL('https://campus.example/courses?term='+x+(b===2?'':'#'+y));return ['URL',u.href,[['Origin',u.origin],['Path',u.pathname],['Query',u.search],['Fragment',u.hash||'—']],'Request Target-ka kuma jiro Fragment. Haddii Fragment keliya is beddelo, Browser-ku mararka qaarkood dalab kale ma diro.','GET '+u.pathname+u.search]}
 case 7:{let fresh=a===1&&!b,status=a===2?b?'409 Conflict':'201 Created':fresh?'304 Not Modified':'200 OK'
 return ['HTTP/1.1',a===2?'POST /enrollments HTTP/1.1\nHost: campus.example\nContent-Type: application/json\n\n{"course":7}':'GET /courses/7 HTTP/1.1\nHost: campus.example'+(a?'\nIf-None-Match: "v1"':''),[['Status',status],['Body',fresh?'—':a===2?b?'Course full':'Enrollment 42':'{"free":'+(1-b)+'}'],[a===2?'Result':'ETag',a===2?b?'Rejected':'Created':b?'"v2"':'"v1"']],fresh?'ETag wuu is waafaqay. Client-ku wuxuu adeegsan karaa nuqulkii v1.':a===2?b?'Kursigii waa la qaatay. Dalabku ma abuurin Enrollment.':'Waxaa la sameeyey Enrollment.':'Jawaabtu waxay wadataa xogta hadda taalla.']}
 case 8:return ['Session simulator',['Set-Cookie: sid=demo; Secure; HttpOnly','GET /me\nCookie: sid=demo','GET /me\nCookie: sid=demo','Set-Cookie: sid=; Max-Age=0'][a],[['Browser',a===3?'No cookie':'sid=demo'],['Server',['Active','Active','Expired','Revoked'][a]],['Next GET /me',a<2?'200 OK':'401 Unauthorized']],['Server-ku wuxuu diyaariyey Session cusub.','Cookie-ga waxaa loo helay Session ansax ah.','Cookie wali wuu jiraa laakiin waqtigii Session-ka wuu dhammaaday.','Tusaalaha, Server-ku wuu joojiyey Session-ka, Browser-kuna wuxuu tirtiray Cookie-ga.'][a]]
 case 9:{let people=[[7,'Ali'],[8,'Ali']],enroll=[[7,'Networks'],[7,'Linux']]
 let joined=people.flatMap(([id,name])=>{let matching=enroll.filter(t=>t[0]===id);return matching.length?matching.map(t=>[id,name,t[1]]):a===3?[[id,name,'NULL']]:[]})
 return ['SQL',a<2?'SELECT * FROM '+x.toLowerCase()+';':'SELECT s.id, s.name, e.course\nFROM students s\n'+x+' enrollments e\nON s.id = e.student_id;',a===0?[['ID','Name'],...people]:a===1?[['Student ID','Course'],...enroll]:[['ID','Name','Course'],...joined],['Laba ID oo kala duwan ayaa wadaaga magaca Ali.','Labada Enrollment waxaa wada leh Student 7. Halkan magaca Course ayaa la soo koobay.','Labada safba waxay tilmaamayaan ID 7.','Student 8 waa la ilaaliyey iyadoo Course-ku yahay NULL.'][a]]}
 case 10:{let records=coursesWeb.filter(r=>b===0||(b===1?r.free>0:r.free===0))
 return [x,a?'(Course.objects'+['','.filter(free__gt=0)','.filter(free=0)'][b]+'.order_by("id")\n  .values_list("title"'+(c?', "free"':'' )+'))':'SELECT title'+(c?', free':'')+' FROM courses\n'+['','WHERE free > 0\n','WHERE free = 0\n'][b]+'ORDER BY id;',[c?['Title','Free']:['Title'],...records.map(t=>c?[t.title,t.free]:[t.title])],records.length+' saf ayaa la helay. Beddel Fields-ka si aad u beddesho Columns-ka adigoo aan beddelin safafka.']}
 case 11:return ['Transaction simulator',w.pending?'BEGIN;\nUPDATE courses SET free = free - 1\nWHERE id = 7 AND free > 0;\n-- 1 row updated · enrollment staged':w.owner?'COMMIT;\n-- Enrollment confirmed':'-- Course 7 · ready for a request',[['Committed free',w.owner?0:1],['Pending',w.pending||'—'],['Confirmed',w.owner||'—']],w.info||'Hal kursi ayaa haray. Dooro qofka ugu horreeya.']
 case 12:{let data={title:'Networks'};if(b||!a)data.free=1;return [x,a?'query { course(id: 7) { title'+(b?' free':'')+' } }':'GET /courses/7 HTTP/1.1',[],a?'GraphQL wuxuu soo celiyey Fields-ka la doortay.':'Tusaalahan REST wuxuu soo celinayaa matalaad go’an.',JSON.stringify(a?{data:{course:data}}:{id:7,...data},null,2)]}
 case 13:return ['Delivery model',a?'Server → WebSocket → Browser':'Browser → GET /courses/7 → Server',[['Server free',w.live],['Browser free',w.display],['View',w.display===w.live?'Current':'Stale']],w.display!==w.live?'Boggu wuxuu wali hayaa xog hore. Riix Poll now.':a?'Xiriirka furan ayaa gudbinaya isbeddelka tusaalahan.':'Labada tiro hadda way isku mid yihiin.']
 case 14:return ['Event · E42',['Enrollment → Outbox','Outbox → Queue','Worker → Mail API','Queue → Worker → Mail API','Mail API → Inbox'][a],[['Enrollment','Confirmed'],['Task',['Outbox','Queued','Sent · ACK lost','Deduplicated','Delivered'][a]],['Email accepted',a>=2?1:0],['Inbox',a===4?'Confirmed':'Unknown']],['Kursigu waa la xaqiijiyey. Email wali lama dirin.','Farriinta E42 ayaa sugaysa Worker.','Adeeggu wuu aqbalay Email, balse Queue ma helin xaqiijin.','Adeegga diristu wuu aqoonsaday E42. Mar labaad ma dirin.','Helitaanka Email-ka waxaa halkan lagu xaqiijiyey caddayn kale.'][a]]
}}
function webActionButtons(j){
const list={5:['Theme','Write draft','Reload','Switch tab','Close tab'],11:['Ali','Omar','Commit','Rollback'],13:w.v[0]?['Take seat']:['Take seat','Poll now']}[j]||[]
return list.map(t=>'<button class="outline" '+((['Commit','Rollback'].includes(t)&&!w.pending)||(t==='Take seat'&&!w.live)?'disabled':'')+' onclick="webChange(\''+t+'\')">'+t+'</button>').join('')
}
function webLab(j){
let [lang,line,rows,why]=webModel(j)
return '<p>'+webCourse[j].tip+'</p>'+webOptions[j].map(([t,options],z)=>j===12&&z===1&&!w.v[0]?'':'<small>'+t+'</small><div class="switches">'+options.map((v,k)=>btn('chooseWeb('+z+','+k+')',v,'outline '+(k===w.v[z]?'active':''))).join('')+'</div>').join('')+'<div class="switches">'+webActionButtons(j)+btn("webChange('Reset')",'Reset')+'</div><div class="hint" id="webHint" role="status">'+why+'</div>'
}
function webTable(rows,j){
return '<table class="webtable">'+rows.map((row,k)=>'<tr class="'+([4,5,9,10].includes(j)&&k===0?'webHead':j===1&&k===w.v[0]-1?'webHit':'')+'">'+row.map(cell=>'<td>'+escWeb(cell)+'</td>').join('')+'</tr>').join('')+'</table>'
}
function webEvents(){
let main=el('eventMain');if(!main)return
let names={eventMain:'main',eventCard:'article',eventBtn:'button'}
function record(e){if(e.currentTarget===main&&e.eventPhase!==3)w.event=[['Phase','Target','Current Target']]
let name=names[e.currentTarget.id],phase=['','Capture','Target','Bubble'][e.eventPhase]
if(e.eventPhase!==2||w.event.at(-1)[2]!==name)w.event.push([phase,names[e.target.id],name])
el('eventLog').innerHTML=webTable(w.event,4);el('webHint').textContent=webModel(4)[3]}
for(let id of Object.keys(names)){el(id).addEventListener('click',record,true);el(id).addEventListener('click',record)}
}
function webPanel(j){
let [lang,line,rows,why,result]=webModel(j),a=w.v[0]
let extra=j===3?'<div class="courseCard '+(a?'styled':'')+'"><h3>Networks</h3><span>'+(w.card?'Selected':'1 seat')+'</span><button '+(a===2&&!w.card?'onclick="webChange(\'card\')"':'')+(w.card?' disabled':'')+'>Reserve</button></div>':j===4?'<div id="eventMain">main<div id="eventCard">article <button id="eventBtn">Reserve</button></div></div>':''
return '<div class="webConsole"><div class="codeHead"><i></i><i></i><i></i><span>'+lang+'</span></div><pre>'+escWeb(line)+'</pre>'+extra+'<div id="eventLog">'+webTable(rows,j)+'</div>'+(result?'<pre class="webOut">'+escWeb(result)+'</pre>':'')+'</div>'
}
const webNodes=['Input|Integer|Decision','Array|Loop|Totals','Argument|Function|Return','HTML|CSS|JavaScript','Main|Article|Button','Browser|Storage|Tab','Browser|URL|Host','Client|HTTP|Server','Cookie|Session ID|Session','Students|Enrollments|Courses','Query|Database|Rows','Request|Transaction|Commit','Client|API|JSON','Server|Update|Browser','Outbox|Queue|Worker']
function webShape(j,q){
const t=webNodes[j].split('|')[q],mint='#86deb8',coral='#fe9873'
if(/Database|Storage|Students|Enrollments|Courses|Session$|Outbox|Transaction/.test(t)){
return rep(3,k=>g(0,-k*27,path('M-60 -27v25c0 30 120 30 120 0v-25Z',['#4f77df','#81aaff','#a9d4ff'][k])+'<ellipse cy="-27" rx="60" ry="21" fill="#d7eaff"/>'+circ(-37,1,3,cream)))}
if(/Server|Worker|Host/.test(t))return rack()
if(/Client|Browser/.test(t))return netDevice('pc')
if(/Loop|Function|API|Decision/.test(t))return chip(0,-20,true,t==='API'?'API':'{ }')
if(/Queue|Array|Rows/.test(t))return rep(3,k=>g(-22+22*k,-k*20,box(0,-15,52,16,[coral,mint,gold][k],cream,'#668ada')))
return g(0,-54,'<g class="float">'+rect(-64,-54,128,106,cream,9)+rect(-64,-54,128,21,[mint,gold,coral][q],8)+rep(3,k=>circ(-50+k*11,-44,2.6,ink))+txt(0,2,/HTML|XML/.test(t)?'&lt;/&gt;':/JSON|JavaScript/.test(t)?'{ }':t==='Button'?'Click':'•••',22)+rect(-42,16,84,8,blue,4)+rect(-42,31,55,6,'#abc3fc',3)+'</g>')
}
function webScene(j,k){
if(k===3)return webPanel(j)
let labels=webNodes[j].split('|'),p=[[126,263],[380,152],[633,263]]
let art=cloud(90,111,.68)+cloud(590,106,.68)+tree(248,360,.8)+tree(503,366,.6)+cable(...p[0],...p[1])+cable(...p[1],...p[2])
return svg(art+p.map(([x,y],q)=>g(x,y,base(93,k===q)+webShape(j,q))+label(x,y+83,labels[q],k===q)).join('')+label(380,416,webCourse[j].h[k]||'Knowledge Check',false))
}
const webCase=[
['The last seat','09:00 · Browser-ku wuxuu muujinayaa hal kursi. 09:01 · Arday kale ayaa haysta Confirmation. Maxaa go’aaminaya in dalab cusub la aqbalo?','Qoraalka Button-ka|Xogta Database marka dalabka la fulinayo|Theme-ka',1,'Free waxaa la hubiyaa markii isbeddelka la samaynayo.'],
['Request review','Waxaa la doonayaa in Enrollment cusub la abuuro. API-gu wuxuu qeexay POST /enrollments. Maxaa la dirayaa?','GET /courses/7|Fragment #reserve|POST /enrollments oo wata Course ID',2,'Dir codsiga la qeexay. Server-ku wuxuu ka xaqiijinayaa Session-ka cidda dalbanaysa.'],
['The response','09:02 · HTTP 409, Body-gu waa Course full. UI-gu wali wuxuu leeyahay “Booked”. Maxaa loo baahan yahay?','Sax UI-ga oo soo qaado xogta hadda taalla|U qaado in 409 yahay Receipt|Samee Enrollment kale si otomaatig ah',0,'Xaaladda ku meel gaarka ah ee UI-ga waa in la saxo. 409 halkan wuxuu qeexayaa in boosku dhammaaday.'],
['A second course','09:05 · Fasalka Python wuxuu leeyahay hal kursi. Tirada waa la dhimay, laakiin qorista Enrollment way fashilantay ka hor Commit. Maxaa sax ah?','Commit tirada oo keliya|Rollback labada tallaabo ee isla Transaction-ka|U dir Email guul ah',1,'Tiradu waa inay la socotaa Enrollment la xaqiijiyey.'],
['Confirmation','09:08 · Isku day cusub oo guulaystay wuxuu helay Enrollment 42. Outbox-ku wuxuu muujinayaa Email sugaya. Maxaa loo sheegayaa ardayga?','Email-ka waa la helay|Kursi kale dalbo|Diiwaangelinta waa la xaqiijiyey, Email-ka wali waa la sugayaa',2,'Kala saar waxa Database-ku xaqiijiyey iyo waxa aan weli soo gaarin Inbox.']]
function webProject(stage=0){
if(stage===webCase.length){
state.webPass=true;persist();sidebar()
pop('Enrollment Review','<p>Kala saar dhacdooyinkii labada fasal. Xus waqtiga, caddaynta iyo waxa Frontend-ku tusayo ardayga. Ha isticmaalin xog qof dhab ah.</p>'+['Browser State','API Evidence','Database & Delivery'].map((name,z)=>'<label>'+name+'<textarea rows="3" id="wField'+z+'"></textarea></label>').join('')+btn('saveWebReport()','Download Report','primary')+btn('webProject()','Retry'))
for(let z=0;z<3;z++){let t=el('wField'+z);t.value=state['wField'+z]||'';t.oninput=()=>{state['wField'+z]=t.value;persist()}}return}
let r=webCase[stage]
pop('The Last Seat','<small>Decision '+(stage+1)+' / 5</small><progress max="5" value="'+(stage+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((t,k)=>btn('webAnswer('+stage+','+k+')',t,'option outline')).join('')+'<div role="status" id="webFeedback"></div>')}
function webAnswer(stage,k){let r=webCase[stage],ok=r[3]===k;el('webFeedback').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Ka fiirso mar kale. ')+r[4]+'</p>'+(ok?btn('webProject('+(stage+1)+')',stage===4?'Write Report':'Continue','primary'):'')}
function saveWebReport(){let a=document.createElement('a');a.download='Enrollment-Review.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Last Seat\n\n'+['Browser State','API Evidence','Database & Delivery'].map((t,k)=>t+'\n'+(state['wField'+k]||'')).join('\n\n')+'\n\nReview\n'+webCase.map(r=>r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
