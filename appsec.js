chapters.push('Trust & Input','Data & Code','Browser & API Security','Files & Services','Business Logic & Release')
const guardRef=refs.length
refs.push(...[["OWASP · Threat Modeling","https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html"],["OWASP · Input Validation","https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"],["OWASP · Mass Assignment","https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html"],["OWASP · SQL Injection Prevention","https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"],["OWASP · Cross Site Scripting Prevention","https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"],["OWASP · DOM based XSS Prevention","https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html"],["OWASP · Authorization","https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"],["OWASP · Cross-Site Request Forgery Prevention","https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"],["OWASP · File Upload","https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"],["OWASP · Server Side Request Forgery Prevention","https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"],["OWASP · Error Handling","https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"],["OWASP · Transaction Authorization","https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html"],["MDN · CORS","https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"],["OWASP · ASVS","https://owasp.org/www-project-application-security-verification-standard/"],["MDN · Idempotent","https://developer.mozilla.org/en-US/docs/Glossary/Idempotent"]])
const guardCourse=`Trust Boundaries|A New Portal|Data Flow|Authority|Trust Map|0
Raac xogta codsi ka bilaabata Browser ilaa Database oo magacow halka laga xaqiijinayo qiimaha iyo milkiilaha.
Kadib dhacdadii Module 08, jaamacaddu waxay dib u eegaysaa sida ardaydu u dalbadaan nuqulka shahaadada. S17 wuxuu doortay laba nuqul. Boggu wuxuu tusay in lacagtu tahay $10. Marka uu gujiyo Submit, xaggee ayay tahay in lacagta rasmiga ah laga xisaabiyo?|Web Application wuxuu ka kooban yahay qaybo masuuliyado kala duwan leh. Browser-ku wuxuu ardayga ka qaadaa doorashadiisa. Server-ku wuxuu xaqiijiyaa codsiga. Database-ku wuxuu hayaa diiwaanka rasmiga ah.
Trust Boundary waa meel ay ku kala duwan yihiin cidda xogta maamusha ama heerka kalsoonida lagu qabi karo. Marka doorashada ardaygu ka gudubto Browser una gudubto API, xogtu waxay u baahan tahay hubin. In lagu soo gudbiyey HTTPS waxay ilaalinaysaa safarkeeda.|Server-ku wuxuu ka helaa Account ID Session ansax ah. Wuxuu qiimaha nuqulka ka helaa diiwaanka khidmadaha. Kadib ayuu tirada uu ardaygu doortay ku dhuftaa qiimahaas marka uu hubiyo inay jirto tiro la oggol yahay.
Threat Modeling waa in naqshadda la eego iyadoo la isweydiinayo waxa la ilaalinayo, waxa khaldami kara iyo habka lagu ogaan karo in ilaalintu shaqaynayso. Halkan waxaan rabnaa in arday kasta laga qaado khidmadda saxda ah.|Haddii qiimuhu is beddelay intii boggu furnaa, soo bandhig qiimaha cusub oo mar kale oggolaansho weydii ardayga. Xisaab sax ahi weli waxay u baahan tahay in qofku oggolaado lacagta laga qaadayo.
Maxaa kala duwan marka Browser-ku muujiyo qiime iyo marka Server-ku diiwaangeliyo lacag?|Xaggee laga heli karaa caddeynta ah in ardaygu arkay qiimaha cusub?
Dooro halka laga helayo Account, qiimaha iyo xaaladda oggolaanshaha. Eeg halka codsigu ku joogsado.
Maxaa lagu saleeyaa khidmadda rasmiga ah?|Wadarta hore uga muuqatay bogga|Qiimaha rasmiga ah iyo tirada la hubiyey|Magaca Account-ka|1|Qiimaha Server-ku ka helay diiwaanka iyo tirada la ansixiyey ayaa saldhig u ah xisaabta.
Trust Boundary:Meel ay isku beddesho cidda xogta maamusha ama kalsoonida lagu qabo.|Threat Modeling:Qiimaynta khataraha naqshadda iyo sida loo xaddido.|Data Flow:Jidka xogtu marto iyo hawlaha lagu sameeyo.
~
Input Validation|Three Copies|Type Check|Business Rule|Quantity Validator|1
Kala saar Syntax iyo macnaha qiimaha marka API uu aqbalayo tiro nuqullo ah.
Xafiisku hal mar wuxuu oggol yahay hal ilaa saddex nuqul. Foomka Browser-ku wuxuu leeyahay saddex doorasho. Marka API-gu helo codsiga, sidee buu u hubinayaa in tiradaasi shaqada ku habboon tahay?|Input Validation waa qiimaynta xogta ka hor inta aan hawsha lagu fulin. Hubinta Browser-ku waxay caawisaa ardayga. Server-ku wuxuu masuul ka yahay xeerarka rasmiga ah.
Heshiiska API-gan wuxuu dhigayaa in copies uu yahay JSON Number oo tiro dhan ah. Qiimaha 2 wuxuu buuxinayaa shuruuddaas. Qoraalka “2” waa String. Qiimaha 1.5 waa Number laakiin ma aha tiro dhan. Tani waa hubinta nooca iyo qaabka.|Qiimaha 0 waa tiro dhan. Hase yeeshee codsi eber nuqul ah ma buuxinayo xeerka xafiiska. Tani waa Semantic Validation oo eegta in qiimuhu macno u samaynayo hawsha la doonayo.
Allowlist wuxuu tilmaamaa waxa la aqbali karo. Tusaalahan waxaa ku filan tiro dhan oo u dhexeysa 1 iyo 3. Haddii Field uu maqan yahay, codsiga u celi sharaxaad ka caawinaysa ardayga inuu saxo.|Ha u beddelin 1.5 laba nuqul adigoon qofka weydiin. Go’aan noocaas ah wuxuu beddeli lahaa lacagta laga qaadayo. Lab-ku wuxuu si gooni ah u muujinayaa tallaabada xogtu ku joogsato.
Maxaa 0 ugu gudbi karaa hubinta nooca halka uu ku dhacayo hubinta xadka?|Qor waxa aad filayso marka copies uu noqdo 1, 3 iyo 4.
Dooro qiime. Lab-ku wuxuu adeegsadaa Number.isInteger iyo xadka 1 ilaa 3. Isbarbar dhig 2 iyo String-ka “2”.
Qiimehee ayaa ah Integer balse ka baxsan xadka?|0|1.5|“2”|0|Eber waa tiro dhan laakiin hal nuqul ayaa ugu yar.
Input Validation:Hubinta qaabka iyo macnaha xogta soo gasha.|Allowlist:Waxyaabaha si cad loo oggol yahay.|Semantic Validation:Hubinta in qiime ku habboon yahay hawsha.
~
Mass Assignment|Editable Fields|Request Model|Protected Fields|Field Mapper|2
Go’aami Fields-ka qofku wax ka beddeli karo iyo kuwa uu Server-ku go’aamiyo.
Ardaygu wuxuu beddeli karaa luqadda warqadda iyo tirada nuqullada. Diiwaanka Database-ka waxaa kale oo ku jira ownerId iyo paymentStatus. Sababta oo ah xogtani isku Record ayay ku jirtaa, ma isku awood baa loo baahan yahay si loo beddelo?|Mass Assignment wuxuu khatar noqdaa marka Application-ku si ballaaran xogta soo gasha ugu xiro Fields gudaha ah, isagoo aan kala saarin kuwa qofku wax ka beddeli karo.
Request Model waa qeexidda xogta lagu oggol yahay hawl gaar ah. Tusaalahan codsiga cusub wuxuu qaataa copies iyo language. Labadaba waxaa lagu sameeyaa Validation. ownerId wuxuu ka imanayaa Session la xaqiijiyey.|paymentStatus wuxuu marka hore noqonayaa Pending. Adeegga lacag bixinta oo la xaqiijiyey iyo xeerka shaqada ayaa go’aaminaya goorta uu noqon karo Paid. Labada Field ee dambe waxay leeyihiin ilo iyo waqtiyo kala duwan.
Xafiisku wuxuu go’aansaday in Request kasta oo wata Field aan heshiiska ku jirin la diido si loo ogaado khaladaadka isku xirka. Adeeg kale wuxuu dooran karaa inuu iska dhaafo Fields dheeraad ah. Waxa muhiimka ahi waa in aan lagu beddeli karin xogta la ilaaliyey.|Marka Developer ku daro Field cusub Database-ka, Request Model gaar ah ayaa ka caawiya in aanu si kama’ ah ugu soo biirin waxa ardaygu wax ka beddeli karo.
Maxaa paymentStatus u baahan yahay il ka duwan language?|Sidee loo maareynayaa Field cusub oo loo sameeyey shaqaalaha keliya?
Dooro Fields. Xeerkan wuxuu u baahan yahay copies iyo language oo keliya. Qiimayaasha labadaba waxaa loo qaatay inay sax yihiin.
Yaa go’aaminaya in khidmadda la bixiyey?|Ardayga marka uu doorto luqad|Browser-ka marka uu boggu xirmo|Adeegga lacag bixinta ee la xaqiijiyey iyo xeerka Server-ka|2|Payment Status wuxuu ku xiran yahay caddeynta lacag bixinta.
Mass Assignment:Ku xiridda xog badan Fields gudaha ah hal mar.|Request Model:Qeexidda xogta la oggol yahay ee codsi gaar ah.|Field:Hal qayb oo magac leh oo ka tirsan xog.
~
SQL Injection Prevention|Search by Name|Parameters|Query Shape|Parameter Viewer|3
Sharax sida Parameterized Query u kala hayso SQL iyo qiimayaasha ardayga.
Xafiisku wuxuu hayaa magac ay ku jirto calaamadda xigashada sida O’Neil. Magac sax ah waa in loo kaydin karo sida uu qofku u qoray. Maxaa dhici kara haddii luqadda SQL iyo magaca la isku dhex qoro iyagoo ah qoraal keliya?|SQL Injection waa Vulnerability timaadda marka xog loogu talagalay qiime ay wax ka beddeli karto sida Database-ku u fahmo amarka SQL.
Parameterized Query wuxuu qeexaa qaabka SQL isaga oo meelo u qoondeeya qiimayaasha. Driver-ka Database-ka ayaa qiimayaasha u gudbiya hab waafaqsan API-giisa. Magaca la raadinayo wuxuu ahaanayaa qiime.|Tusaalaha SQLite ee Lab-ka calaamadda su’aashu waa Placeholder. Qiimaha magaca wuxuu leeyahay meel u gaar ah. Marka magaca la beddelo qaabka Query-gu sidii hore ayuu ahaanayaa. Drivers kale waxay leeyihiin calaamado kale.
Meel loo baahan yahay magaca Column ama jihada Sort mar walba looma isticmaali karo Parameter qiime qaata. Developer-ku wuxuu doorashada qofka ku xiri karaa tiro yar oo Query Templates ah oo uu hore u diyaariyey.|Parameterization waxay ilaalisaa kala soocidda amarka iyo qiimaha. Haddii xogtu u gaar tahay arday, weli waa in Query-ga lagu xaddido Account-ka la xaqiijiyey. Xusuuso Ownership ee Module 07.
Maxay u muhiim tahay in calaamadaha magac sax ah la ilaaliyo?|Maxaa is beddela marka aad doorato Sort kale halkii aad magac ka beddeli lahayd?
Dooro magac iyo Sort. Lab-ku wuxuu muujinayaa SQLite Template iyo Parameters si gooni ah. Ma jiro Database la xiriirayo.
Halkee ayaa magaca la raadinayo loo gudbiyaa?|Parameter gaar ah|Magaca Table-ka|Qaybta qeexaysa Sort|0|Driver-ku wuxuu magaca u qaataa qiime u gaar ah Placeholder.
SQL Injection:Marka xog beddeli karto macnaha amar SQL.|Parameterized Query:Query kala saarta qaabka amarka iyo qiimayaasha.|Placeholder:Meel calaamad u ah qiime gooni loo gudbinayo.
~
Cross-Site Scripting|Student Note|Output Context|Safe Display|Text Renderer|4
Dooro habka ku habboon in qoraal ardaygu qoray loo soo bandhigo isagoo aan isu beddelin tilmaamo Browser-ku fuliyo.
Arday ayaa qoray in laba nuqul ay ka yar yihiin saddex. Calaamadda ka yar ee qoraalka ku jirta macne ayay u leedahay ardayga. HTML-na isla calaamaddaas waxay qayb ka noqon kartaa qaab dhismeedka bogga.|Cross-Site Scripting ama XSS waxay dhacdaa marka xog aan la aamini karin ay sababto in Code aan loo oggolayn uu ku dhex shaqeeyo bog uu qof kale isticmaalayo.
Output Context waa meesha xogta lagu darayo. Qoraal ku jira Paragraph, qiime Attribute ah iyo URL mid kasta wuxuu leeyahay xeerar u gaar ah. Output Encoding ku habboon meeshaas ayaa calaamadaha xogta ka dhigaya kuwo qoraal ahaan loo fahmo.|Haddii aad u baahan tahay qoraal keliya, textContent ayaa ku siinaya hab toos ah oo aad ku dejiso Text Node. Haddii si ula kac ah loo oggol yahay Rich Text, adeegso HTML Sanitizer lagu kalsoon yahay oo xaddidaya waxa la oggol yahay.
Stored XSS wuxuu la xiriiraa xog la kaydiyey oo markii dambe bogga lagu soo celiyey. Reflected XSS wuxuu la xiriiraa xog codsiga ka timid oo isla jawaabta lagu soo daray. Meesha ay xogtu ka timid iyo sida loo soo bandhigay labadaba waa in la fahmaa.|In qoraal Database lagu kaydiyey kama dhigna in meel kasta lagu soo bandhigi karo. Isla qoraalkaas waxa laga yaabaa in berri loo adeegsado meel kale oo leh xeerar ka duwan.
Haddii qoraalku yahay magac, ma loo baahan yahay Rich Text?|Maxaa laga fiirinayaa haddii qoraal caadi ah loo beddelo URL?
Dooro muunad. Browser-ku wuxuu adeegsadaa textContent. Isbarbar dhig waxa aad arkayso iyo sida HTML u matalo isla Text Node.
Habkee ku habboon in magac keliya lagu muujiyo Paragraph?|HTML aan la hubin|textContent|Beddelidda magaca File-ka|1|textContent wuxuu gelinayaa qoraal iyada oo aan loo fasirin HTML.
XSS:Vulnerability keeni karta in Code aan la oggolayn ku shaqeeyo bogga.|Output Encoding:Matalaad xogta ku habboon meesha lagu soo bandhigayo.|Sanitizer:Qalab ka saaraya ama xaddidaya qaybaha aan la oggolayn ee nuxurka.
~
DOM Security|Data Source|Transformation|Safe Sink|DOM Trace|5
Raac xogta JavaScript ka akhriyo il ilaa meesha ay ku dambayso oo kala saar Text iyo URL.
Bogga shahaadada ayaa muujinaya luqadda uu ardaygu doortay isaga oo aan Server-ka ka dalban bog cusub. Xeerka JavaScript ayaa akhriyey doorashada oo beddelay DOM. Maxaa kuu sheegaya sida Browser-ku u fasiri doono qiimahaas?|Source waa meesha ay xogtu ka soo gasho hawsha. Sink waa meesha loo gudbiyo si ay saameyn u yeelato. Tusaale ahaan qoraal waxaa loo muujin karaa cinwaan ama wuxuu go’aamin karaa meesha Link uu aadayo.
Transformation sida trim waxay ka saari kartaa meelaha bannaan ee bilowga iyo dhammaadka. Isbeddelkaasi ma xaqiijinayo in qiimuhu yahay meel loo oggol yahay in loo gudbo. Hubintu waa inay ku habboonaataa Sink-ka.|DOM-based XSS waxay ku lug leedahay habka JavaScript ee Browser-ka u farsameeyo xogta. Erayada Stored iyo Reflected waxay tilmaami karaan jidka xogtu soo martay. DOM-based wuxuu tilmaamayaa halka ay dhibaatada farsamayntu ka dhacday.
Haddii ujeedadu tahay cinwaan, isticmaal textContent. Haddii ujeedadu tahay in ardayga loo gudbiyo qayb gaar ah, isticmaal aqoonsi kooban oo loo beddelo meel horay loo oggolaaday. Doorashada aan ku jirin diiwaankaas ha yeelato jawaab cad.|Lab-ku wuxuu soo bandhigayaa magaca meesha la oggol yahay. Ma furayo bog kale. Eeg sida isla doorashada loo diidi karo marka loo adeegsado meel loo gudbayo, iyadoo qoraal ahaan loo muujin karo.
Maxay trim ka beddeshaa qoraalka, maxayse ka tagtaa?|Raac qiimaha Notes marka loo adeegsado cinwaan iyo marka loo adeegsado meel loo gudbayo.
Dooro Source iyo Sink. La soco sida trim iyo xeerka meelaha la oggol yahay u beddelaan go’aanka.
Maxaa go’aaminaya habka ugu dambeeya ee xogta loogu diyaariyo Browser-ka?|Dhererka magaca Variable|Tirada Functions|Sink-ka iyo waxa loogu talagalay|2|Sida xogta loo fasirayo ayaa ku xiran meesha loo gudbiyo.
Source:Meesha xogtu ka bilaabato hawl.|Sink:Meesha xog la isticmaalo oo ay saameyn ku yeelato.|DOM-based XSS:XSS ka dhalata sida JavaScript-ka boggu u farsameeyo xogta.
~
Broken Access Control|Two Orders|Object Policy|Response Fields|API Response Builder|6
Kala saar oggolaanshaha hawl, lahaanshaha Record iyo Fields-ka loo celinayo qofka.
S17 wuxuu leeyahay codsi C17, S42 wuxuu leeyahay C42. Shaqaalaha daabacaaddu waxay u baahan yihiin tirada nuqullada, balse uma baahna faahfaahinta lacagta. Hal API ayaa u adeega dhammaantood. Maxaa Response walba lagu saleeyaa?|Broken Access Control wuxuu dhacaa marka System uu oggolaado xog ama hawl ka baxsan awoodda qofka. Login sax ah wuxuu kuu sheegayaa Account-ka ku jira Session-ka. Go’aanka hawsha wali wuu kuu harsan yahay.
Marka koowaad hubi in Role-ku leeyahay awoodda hawsha. Marka labaad eeg in Record-kan uu ka mid yahay kuwa qofka loo oggol yahay. IDOR wuxuu tilmaamaa xaalad tixraac Object loo adeegsado iyadoo aan si ku filan loo hubin oggolaanshaha. API-yada dhibaatadan waxaa badanaa lagu magacaabaa BOLA.|Marka saddexaad dooro Fields-ka qofkaasi u baahan yahay. U samee Response gaar ah oo kooban. Xog Browser-ka loo diray ayaa durba gaartay Client-ka xitaa haddii UI-gu aanu soo bandhigin.
Xeerka jaamacaddan wuxuu u oggol yahay ardayga inuu arko ID, tirada iyo Payment Status ee codsigiisa. Shaqaalaha daabacaaddu waxay arki karaan ID iyo tirada codsiyada loo qoondeeyey. Lab-ka labadaba waa loo qoondeeyey.|Cilad ku timaadda hubinta lahaanshaha waa in ay joojisaa soo saaridda Record-ka. Waxaa gooni loo diiwaangelin karaa go’aanka iyo Request ID iyadoo aan xogta oo dhan lagu darin Log.
Haddii ID-gu adag yahay in la xasuusto, maxaa wali la hubinayaa?|Yaa u baahan Payment Status marka la daabacayo warqadda?
Dooro Account iyo Order. Eeg Fields-ka uu xeerku u oggolaaday iyo sababta mararka qaar aan wax xog ah loo celin.
Maxaa la sameeyaa haddii shaqaalaha Print aysan u baahnayn Payment Status?|Ka reeb Response-kooda|Ku qari midabka bogga|U dir dhammaan xogta|0|Response-ka ayaa lagu koobayaa xogta shaqada loo baahan yahay.
Broken Access Control:Codsi helay awood ka baxsan xeerka loo dejiyey.|IDOR:Tixraac Object oo aan si ku filan loo hubin cidda adeegsan karta.|BOLA:Hubin aan dhammaystirnayn oo ku saabsan awoodda Object gaar ah.
~
Cross-Site Request Forgery|A Familiar Session|Request Intent|CSRF Defense|Form Decision|7
Faham sababta Session sax ahi keligiis uusan u muujin in isbeddel laga bilaabay Form-ka loogu talagalay.
Portal-ku wuxuu Session ku aqoonsadaa Cookie. Browser-ku xaalado gaar ah ayuu si toos ah Cookie ugu raaciyaa Request. Marka cinwaanka lagu soo dirayo shahaadada la beddelayo, sidee ayuu Server-ku u kala garanayaa Session-ka iyo asalka codsiga?|Cross-Site Request Forgery ama CSRF waa khatar ku dhacda adeeg ku tiirsan Credentials uu Browser-ku si toos ah u raacin karo codsi ka yimid meel kale.
Habka Synchronizer Token wuxuu Form-ka ku daraa CSRF Token uu Server-ku la xiriiriyey Session-ka. Marka codsi wax beddelaya yimaado, Server-ku wuxuu hubiyaa Token-ka ka hor inta aanu wax qorin. Frameworks badan waxay leeyihiin hab diyaar u ah hawshan.|SameSite wuxuu xaddidaa goorta Browser-ku raaciyo Cookies marka codsigu ka yimaado Site kale. Hubinta Origin waxay bixin kartaa ilaalin dheeraad ah. Xeerka tusaalahan wuxuu si cad u dalbanayaa Origin la oggol yahay iyo Token sax ah.
Samee hawlaha wax beddelaya adigoo adeegsanaya Method ku habboon. GET waxaa loo qoondeeyaa akhris. Doorashada POST kaligeed ma xaqiijiso asalka codsiga.|Token sax ah wuxuu taageeraa in codsiga lala xiriirin karo habkii loogu talagalay. Weli waa in la hubiyaa awoodda Account-ka iyo xogta la beddelayo. Isbeddel xasaasi ah wuxuu u baahan karaa xaqiijin cusub.
Maxay ku kala duwan yihiin Session Cookie iyo CSRF Token?|Haddii Token sax yahay balse cinwaanku u gaar yahay qof kale, maxaa go’aanka beddelaya?
Tusaalahan Permission iyo xogta cinwaanku waa sax. Dooro xaaladda Session, Token iyo Origin. Xeerku wuxuu dalbanayaa saddexdaba.
Session waa Active, CSRF Token waa maqan yahay. Maxaa xeerka tusaaluhu dhigaya?|Oggolow maadaama POST la adeegsaday|Jooji isbeddelka|Ku beddel GET|1|Form-kan wuxuu u baahan yahay Token uu Server-ku hubiyo.
CSRF:Codsi aan qofku doonayn oo ku tiirsan Credentials uu Browser-ku si toos ah u raacin karo.|CSRF Token:Qiime uu Server-ku ku hubiyo codsi wax beddelaya.|SameSite:Dejin lagu xaddido goorta Cookie loo diro codsi ka yimid Site kale.
~
Same-Origin Policy & CORS|Two Origins|Read Permission|Preflight|Origin Comparator|12
Isbarbar dhig laba Origins oo kala saar awoodda Browser-ku u leeyahay inuu akhriyo Response iyo oggolaanshaha Server-ka.
Portal iyo Calendar waxay wada leeyihiin jaamacad keliya. Mid wuxuu ku shaqeeyaa portal.example, kan kalena calendar.example. Haddii Calendar uu u baahdo jadwal dadweyne oo Portal bixiyo, maxaa Browser-ku eegayaa?|Origin wuxuu ka kooban yahay Scheme, Host iyo Port. Labada URL ee kala Path ah waxay wadaagi karaan Origin. Kala duwanaanshaha Host ama Port wuxuu beddeli karaa Origin xitaa haddii labada adeeg hal hay’ad leedahay.
Same-Origin Policy waxay xaddidaysaa sida Script ku jira hal Origin uu u akhriyi karo xog Origin kale. CORS waa hab Server-ku ugu sheego Browser-ka Origins-ka uu u oggol yahay akhriska Response. Lab-kan wuxuu adeegsadaa GET dadweyne oo aan lahayn Credentials.|Qaar ka mid ah Requests waxay ka hor mariyaan OPTIONS loo yaqaan Preflight. Browser-ku wuxuu hubiyaa in Method iyo Headers la oggol yahay. Requests kale ayaa gaari kara Server-ka iyadoo Browser-ku markii dambe ka hor istaagayo Script-ka inuu akhriyo Response.
Haddii Portal uu leeyahay xog gaar ah, Server-ku wuxuu u baahan yahay Authentication iyo Authorization u gaar ah. CORS ma go’aamiyo lahaanshaha Receipt. Marka Credentials la isticmaalayo waxaa jira shuruudo dheeraad ah oo ku saabsan Origin cad iyo oggolaanshaha Credentials.|Lab-ka wuxuu isbarbar dhigaa URL-yada gudaha Browser-ka. Natiijadu waxay ku salaysan tahay xaalad Response hore u yimid. Wax xiriir Network ah lama samaynayo.
Maxaa kala duwan marka la beddelo Path iyo marka la beddelo Port?|Haddii Browser-ku joojiyo akhriska, ma ku filan tahay inaad sheegto in Server-ku aanu helin Request?
Dooro meesha Script-ku joogo iyo oggolaanshaha Response. Target-ku waa https://portal.example/schedule. Ku tijaabi isla Host oo Port kale leh.
Waa kuwee saddexda qaybood ee go’aamiya Origin?|Path, Query iyo Fragment|Host, Path iyo File|Scheme, Host iyo Port|2|Path keligiis ma beddelo Origin.
Same-Origin Policy:Xeer Browser ku xaddido xiriirka xogta ee Origins kala duwan.|CORS:Hab lagu oggolaado akhriska Response ka yimid Origin kale.|Preflight:Codsi OPTIONS oo hubiya in codsiga xiga loo oggol yahay shuruudaha CORS.
~
Secure File Uploads|An Attachment|File Checks|Private Storage|Upload Review|8
Sharax sababta oggolaanshaha File loo kala qaado nooca, cabbirka, hubinta nuxurka iyo meesha lagu kaydinayo.
Arday ayaa raacinaya codsiga warqad PDF ah. Magaca File-ka wuxuu ku dhammaadaa .pdf. Browser-ku wuxuu sheegay application/pdf. Labadan macluumaad waxay ka yimaadeen isla Client-ka. Maxay dhab ahaan kuu caddeeyeen?|File Upload wuxuu keenayaa xog uu adeeggu u kaydin karo dadka ama uu ku farsamayn karo Software kale. Hubinta waxay ka bilaabataa waxa adeeggu u baahan yahay. Xafiiskan wuxuu aqbalaa PDF ilaa 2 MiB oo keliya.
Server-ku wuxuu hubiyaa cabbirka iyo nooca la oggol yahay, ka dibna adeegsadaa qalab ku habboon hubinta qaabka iyo nuxurka. File Signature wuxuu ka caawin karaa aqoonsiga nooca File. Kaligiis ma dammaanad qaado in nuxurku ammaan yahay.|Qaybta aan weli la hubin waxaa lagu hayaa Quarantine. Xafiisku wuxuu siinayaa magac uu Server-ku sameeyey wuxuuna ku kaydinayaa meel gaar ah oo aan si toos ah loo daabicin. Hawlaha hubintu waxay ku xiran yihiin khatarta adeegga.
Marka File-ku gudbo hubinta, codsi kasta oo lagu akhrinayo wuxuu u baahan yahay hubinta Permission. Xitaa File si sax ah loo hubiyey wuxuu yeelan karaa macluumaad qofeed.|Lab-ku wuxuu soo koobayaa xeerka go’aanka. Xaaladda Review Pending waxay ka duwan tahay Rejected. Pending waxay tilmaamaysaa hawl wali u baahan in la dhammaystiro.
Muxuu magaca File-ku keligiis kuugu filnayn?|Marka File-ku ansax yahay yaa loo oggol yahay inuu akhriyo?
Dooro nooc, cabbir iyo xaaladda Review. Lab-ku wuxuu isticmaalayaa xog tusaale ah oo keliya. Looma baahna inaad File geliso.
File sax ah oo wali sugaya Review xaggee lagu hayaa sida xeerkan qabo?|Quarantine|Bog dadweyne|Email arday kasta|0|Xafiisku wuxuu sugayaa dhammaystirka hubinta ka hor inta aanu sii dayn.
File Signature:Calaamado ka caawin kara aqoonsiga qaabka File.|Quarantine:Meel gooni ah oo lagu xaddido wax sugaya hubin.|MiB:Hal unug oo u dhigma 1,048,576 Bytes.
~
Server-Side Request Forgery|External Service|Destination Policy|Egress Control|Service Registry|9
Sharax sababta Server-ku ugu baahan yahay xeer qeexaya adeegyada uu la xiriiri karo.
Portal-ku wuxuu u baahan yahay inuu ka helo Template shahaado adeeg jaamacaddu maamusho. Ardaygu wuxuu dooranayaa luqad. Ma u baahan yahay inuu isagu qeexo halka Server-ku ka soo qaadanayo Template-ka?|Server-Side Request Forgery ama SSRF waa Vulnerability suuragelin karta in Server-ku codsi u diro meel ka baxsan ujeeddada loo oggolaaday. Server-ku wuxuu yeelan karaa xiriirro iyo awood ka duwan kuwa Browser-ka.
Xafiisku wuxuu bixiyaa laba Template IDs oo la yaqaan. Server-ku wuxuu ID kasta ku xiriiriyaa adeeg hore loo ansixiyey. Qaabkan ardaygu wuxuu doortaa shahaadada uu u baahan yahay, maamulka adeegguna wuxuu maamulaa meesha laga soo qaadayo.|Haddii adeeggu u baahdo inuu raaco Redirect, meesha cusub waxay u baahan tahay hubin u gaar ah. Xafiiska tusaalaha ahi gebi ahaanba ma raaco Redirect. Xeerkaasi waa ku habboon yahay maadaama adeegyada loo baahan yahay hore loo yaqaan.
Egress Control wuxuu xaddidaa xiriirrada ka baxaya System-ka. Tani waxay ku daraysaa xad kale oo ka madax bannaan xeerka Application-ka. Waxaa kale oo loo baahan yahay Timeout iyo xad ku saabsan xogta la qaadanayo.|Haddii adeeggu maqnaado, dib u dhig soo saarista Template oo isticmaalaha u sheeg xaaladda. Ha beddelin xeerka kalsoonida si hawshu mar keliya u dhammaato.
Waa maxay doorashada ardaygu xaqa u leeyahay?|Haddii adeeggii la ansixiyey kuu tilmaamo meel kale, maxaa marka hore la hubinayaa?
Dooro Template ID, xeerka Network-ka iyo jawaabta adeegga. Waa Simulation gudaha ah oo aan dirin Request.
Maxaa ardaygu u baahan yahay inuu doorto?|Network Policy|Template ID la oggol yahay|Awoodda Server-ka|1|ID-ga la yaqaan ayaa Server-ka u oggolaanaya inuu goobta ka helo diiwaankiisa.
SSRF:Vulnerability sababi karta in Server-ku codsi u diro meel aan loo oggolayn.|Egress Control:Xaddidaad lagu maamulo xiriirrada ka baxaya System.|Redirect:Jawaab tilmaamaysa meel kale oo loo gudbo.
~
Secure Error Handling|Failed Request|Two Audiences|Trace ID|Error Console|10
U kala saar macluumaadka ardaygu u baahan yahay iyo xogta kooxda hawlgalku ugu baahan tahay baaritaanka.
Ardayga waxaa u soo baxay farriin ah in codsiga la dhammeystiri waayey. Ma inuu mar kale isku dayo, ma inuu tirada saxo mise xafiiska ha la xiriiro? Error wanaagsan wuxuu siinayaa tilmaam ku habboon waxa hadda la og yahay.|Error Handling waa habka Application-ku u maareeyo hawl fashilantay. Farriinta dadka loo soo bandhigo waxay u baahan tahay inay faa’iido leedahay iyadoo aan soo bandhigin faahfaahin gudaha ah.
Xeerka API-gan wuxuu adeegsadaa 400 marka tirada la aqbali waayo, 403 marka hawsha aan loo oggolayn iyo 503 marka adeeg lagama maarmaan ahi si ku meelgaar ah u maqan yahay. Jawaab kasta waxaa la socda Trace ID si kooxda loogu gudbiyo wixii dhacay.|Log gaar ah ayaa hayn kara waqtiga, magaca adeegga, Trace ID iyo Reason Code. Stack Trace waxaa loo xaddidaa goob baaritaan oo la ilaaliyo markii loo baahdo. Password, Session ID iyo nuxurka shahaadada ha ku darin farriinta.
Haddii lacag bixin jawaabteedu kaa maqnaato, Error keligiis ma caddaynayo in lacagtu aanay bixin. Ka hubi xaaladda Transaction-ka diiwaanka rasmiga ah ka hor intaadan ku celin hawsha.|Trace ID wuxuu u fududeeyaa kooxda baaritaanka inay hesho dhacdada saxda ah. Qofka yaqaan Trace ID uma helayo awood uu ku akhriyo dhammaan Logs.
Maxay tahay sababta ardayga loogu sheego xadka tirada ee la oggol yahay?|Haddii adeeggu maqnaado maxaa Log-ka ka caawinaya kooxda hawlgalka?
Dooro cilad, kadib kala eeg Public Response iyo Internal Log. Raadi qiimaha labadaba isku xira.
Maxaa qofku u gudbin karaa Help Desk si loo helo dhacdada?|Session Cookie|Password|Trace ID|2|Trace ID waxaa loo sameeyey raadraaca dhacdada iyadoo aan lala wadaagin xogta gelitaanka.
Trace ID:Aqoonsi isku xiri kara diiwaannada codsi.|Stack Trace:Taxanaha meelaha Code-ku maray markii cilad dhacday.|Reason Code:Qiime kooban oo tilmaama sabab la diiwaangeliyey.
~
Business Logic & State|Application States|Allowed Transitions|Approval Rules|Order Workflow|11
Go’aami xaaladaha uu codsi mari karo iyo shuruudaha ka horreeya daabacaadda.
Ardaygu wuxuu buuxiyey Form sax ah, wuxuu leeyahay Account ansax ah, wuxuuna doortay laba nuqul. Xafiiska daabacaaddu wali ma bilaabi karo shaqada. Waxaa maqan caddayntii lacagta. Sidee bay naqshaddu u xasuusan kartaa marxaladda codsiga?|Business Logic waa xeerarka go’aamiya sida hawsha dhabta ahi u socoto. Vulnerability waxay ka iman kartaa kala horreyn khaldan xitaa marka qiime kasta gooni ahaan sax yahay.
State Machine wuxuu qeexaa xaaladaha iyo isbeddellada loo oggol yahay. Codsigu wuxuu ka bilaabmaa Draft. Markuu ardaygu oggolaado khidmadda rasmiga ah wuxuu u gudbaa Pending. Adeegga lacagtu markuu xaqiijiyo isla codsiga iyo isla wadarta ayuu noqon karaa Paid.|Shaqaalaha Print waxay amri karaan daabacaad marka codsigu yahay Paid. Marka daabacaadda la xaqiijiyo wuxuu noqdaa Printed. Lab-ku wuxuu matalaa hawlahan la xaqiijiyey oo keliya. Tallaabo aan ku habboonayn xaaladda hadda jirta waxba ma beddelayso.
Server-ku wuxuu akhriyaa xaaladda rasmiga ah ka hor tallaabo kasta. Xaqiijinta lacagta waa in lagu xiraa codsiga, wadarta iyo qofka ama adeegga awoodda u leh. Haddii khidmadda muhiimka ahi is beddesho, oggolaanshihii hore dib ayaa loo eegaa.|Haddii laba hawlood isku mar yimaadaan waa in hubinta xaaladda iyo beddelkeedu wada socdaan. Xasuuso Transactions ee Module 05. Natiijada suurowda marka codsi la celiyo ayaan casharka dambe ku eegaynaa.
Maxaa Form sax ahi uusan u caddeyn in lacag la bixiyey?|Maxaa la rabaa in la ilaaliyo marka Print la codsado laba jeer?
Ka bilow Draft. Isku day Print ka hor Payment, kadib raac tallaabooyinka saxda ah. Eeg sida History isu beddesho.
Maxaa xaaladda ka beddelaya Pending una gudbinaya Paid?|Xaqiijin lacag oo ku xiran codsiga iyo wadarta saxda ah|Furista bogga|Daabacaad|0|Adeegga la oggol yahay ayaa xaqiijiya lacagta codsigan.
Business Logic:Xeerarka go’aamiya habka hawshu u socoto.|State Machine:Qaab qeexaya xaalado iyo sida mid looga gudbo mid kale.|Transition:Isbeddel ka yimaada xaalad una gudba xaalad kale.
~
Retries & Idempotency|Missing Response|Same Operation|Duplicate Prevention|Retry Ledger|14
Kala saar tirada Requests iyo inta jeer ee hawsha loo diiwaangeliyey inay dhacday.
Server-ku wuxuu xaqiijiyey lacagta codsiga. Ka hor inta aysan jawaabtu gaarin Browser-ka waxaa go’ay xiriirkii. Ardaygu wuxuu arkay Timeout. Maxaa la sameeyaa si hal khidmad aan mar labaad looga qaadin?|Idempotency waxaa loola jeedaa in ku celcelinta hawl isku mid ahi ay ku yeelato Server-ka isla saamayntii loogu talagalay hal mar. Jawaabta mar labaad waa laga yaabaa inay faahfaahin ahaan ka duwanaato tii ugu horreysay.
Xafiisku wuxuu u sameeyaa hawl kasta Idempotency Key. Server-ku wuxuu ku xiraa Account, nooca hawsha iyo xogta codsiga. Haddii isla hawshii oo isla xog ah soo noqoto, waxaa la heli karaa natiijadii hore. Haddii wadartu ka duwan tahay, Server-ku wuxuu dalbanayaa dib u eegis.|POST kaligiis ma dammaanad qaado habkan. Application-ku waa inuu si cad u qeexaa xeerka, inta uu diiwaanka haynayo iyo sida uu ula dhaqmo hawl wali socota.
Haddii laba codsi isku mar yimaadaan, in marka hore la eego diiwaanka kadibna si gooni ah wax loo qoro waxay keeni kartaa in labaduba ka gudbaan hubinta. Unique Constraint iyo Transaction ayaa caawin kara. Haddii adeeg lacag oo dibadeed ku lug leeyahay, xaqiiji sidoo kale xaaladda adeeggaas.|Lab-ku wuxuu matalaa hal Account iyo hal hawl oo dhammaatay marka ugu horreysa. Wuxuu kala tirinayaa dalabyada iyo inta hawlood ee la xaqiijiyey. Xogtu waxay ku jirtaa xusuusta bogga oo keliya.
Timeout ma kuu sheegayaa in lacagtu baxday iyo in kale?|Maxaa la sameeyaa marka isla Key uu la socdo qiime cusub?
Riix Submit $10 labo jeer. Kadib isku day $15 adigoo wata isla Key-ga. Isbarbar dhig Requests iyo Payments.
Isla Key iyo isla codsi hore loo dhammeeyey ayaa soo noqday. Maxaa xeerku sameeyaa?|Abuur lacag bixin kale|Soo celi natiijadii hore|Tirtir diiwaanka|1|Abuurista hawl kale waxay jebin lahayd ujeeddada Idempotency.
Idempotency:Ku celcelinta hawl iyadoo saamaynta loogu talagalay ay la mid tahay hal mar.|Idempotency Key:Aqoonsi la xiriiriya isku dayada isla hawl.|Unique Constraint:Xeer Database oo diida in qiime loo qoondeeyey gaar ahaansho uu ku soo noqdo.
~
Security Regression Testing|A Change|Expected Results|Release Decision|Release Checklist|13
U beddel Security Requirement tijaabooyin la cabbiri karo oo dib loo fulin karo marka Software is beddelo.
Kooxda Portal-ku waxay beddeshay sida loo daabaco codsiyada. Tijaabadii ugu horreysay waxay xaqiijisay in ardaygu arki karo codsigiisa. Maxaa wali loo baahan yahay si loo ogaado in xogta ardayga kale la ilaalinayo?|Security Requirement waa xeer la filayo in Software-ku ilaaliyo. Regression Test wuxuu hubiyaa in isbeddel cusub aanu jebin hab hore u shaqaynayey.
Tijaabo kasta qor waxa bilowga jira, hawsha la dalbanayo iyo natiijada la filayo. Tusaale ahaan S17 wuxuu leeyahay C17. Marka uu dalbado C17 waa inuu helo xogtiisa. Marka uu dalbado C42 waa inuusan helin xogta S42. Labaduba waa qayb ka mid ah hal xeer.|Tijaabo kale waxay hubisaa in Print aanu helin Payment Status. Mid saddexaad waxay xaqiijisaa in ku celcelinta hal dalab aanay abuureyn laba lacag bixin. Natiijo kasta waa inay la xiriirtaa nooca Software-ka la qiimeeyey.
Xeerka Release-ka ee jaamacaddan wuxuu dalbanayaa in dhammaan hubinnada muhiimka ahi gudbaan. Haddii Test aan la fulin, sababta qor oo sug natiijada. Haddii mid fashilmo, sax, ku celi oo diiwaangeli natiijada cusub.|In Tests-ka la qeexay ay wada gudbaan waxay caddayn u tahay shuruudaha la tijaabiyey. Had iyo jeer sheeg xadka waxa la qiimeeyey. OWASP ASVS wuxuu kaa caawin karaa xulashada shuruudo dheeraad ah oo la xiriira adeegga.
Maxay labada tijaabo ee S17 u wada muhiim yihiin?|Qor shuruud kuu gaar ah oo la xiriirta File Upload iyo natiijada laga filayo.
Dooro Version ka dibna orodsi Tests-ka tusaalaha. Isbarbar dhig sababta Release loo hakiyey iyo waxa la saxay.
Hal Test oo muhiim ah lama fulin. Xeerka jaamacaddu muxuu farayaa?|U qaado inuu gudbay|Ka saar Report-ka|Sug caddayn inta aan la ansixin|2|Natiijo aan la hayn ma buuxinayso shuruudda ah in Test walba gudbo.
Regression Test:Tijaabo hubisa in isbeddel cusub aanu jebin wax hore u shaqaynayey.|Release:Nooc Software ah oo loo diyaariyey in la isticmaalo.|ASVS:Hagaha OWASP ee shuruudaha lagu qiimeeyo amniga Application.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=guardRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const guardOptions=[
['Identity|Session|Unknown','Price|Fee registry|Display only','Approval|Confirmed|Pending'],
['copies|2|"2"|1.5|0|1|3|4|Missing'],
['copies|Included|Missing','language|Included|Missing','Additional field|None|ownerId|paymentStatus'],
['Name|Ali|O\'Neil|Ayaan','Sort|Name|Created'],
['Note|2 < 3|A & B|<b>R7</b>'],
['Source| Somali |English|Notes','Sink|Text|Destination'],
['Account|S17|S42|Print','Order|C17|C42'],
['Session|Active|Expired','CSRF Token|Valid|Missing|Invalid','Origin|Approved|Unknown'],
['Script URL|Portal|Calendar|Portal 8443','Response|No CORS header|Calendar allowed'],
['Type check|PDF|Other','Size|1 MiB|2 MiB|3 MiB','Review|Pending|Passed|Rejected'],
['Template|SO|EN|Unknown','Egress|Allowed|Blocked','Service|Direct|Redirect'],
['Error|Quantity|Permission|Outage','View|Public Response|Internal Log'],
['Action|Submit|Confirm payment|Print'],
['Operation K17|Submit $10|Submit $15'],
['Version|A|B|C','Tests|Run tests']
].map(group=>group.map(v=>v.split('|')))
let guard
function guardReset(){guard={v:[0,0,0],stage:0,history:[],amount:0,count:0,message:'',tested:false}}
guardReset()
const guardStages=['Draft','Pending','Paid','Printed']
function guardUpdate(j,q,k){
let s=guard
s.v[q]=k
if(j===12){
let allowed=s.stage===k
if(allowed)s.stage++
s.message=allowed?'Tallaabada waa la xaqiijiyey.':'Tallaabada lama oggola xaaladdan. Xogtii hore way taagan tahay.'
s.history.push(guardOptions[j][0][k+1]+' → '+(allowed?guardStages[s.stage]:'Denied'))
}
if(j===13){
let amount=k?15:10
s.count++
if(!s.amount){s.amount=amount;s.message='Lacagta waa la diiwaangeliyey. Receipt P17 ayaa la sameeyey.'}
else s.message=s.amount===amount?'Waa isla codsigii. Waxaa la soo celiyey P17. Lacag kale lama diiwaangelin.':'Wadartu way ka duwan tahay tii hore. Hawsha waa la joojiyey si dib loogu eego.'
s.history.push('#'+s.count+'   $'+amount+' → '+(s.amount!==amount?'Conflict':s.count===1?'Created':'Reused'))
}
if(j===14)s.tested=q===1
if(s.history.length>3)s.history.shift()
}
function guardSelect(q,k){guardUpdate(i-120,q,k);draw()}
function guardLab(j){
return '<p>'+guardCourse[j].tip+'</p>'+guardOptions[j].map(([title,...opts],q)=>'<small>'+title+'</small><div class="switches">'+opts.map((v,k)=>btn('guardSelect('+q+','+k+')',escWeb(v),j===12||j===13||j===14&&q===1?'outline':'outline '+(guard.v[q]===k?'active':''))).join('')+'</div>').join('')+btn('guardReset();draw()','Reset')+'<p class="note">Lab-kan wuxuu ku shaqeeyaa Browser-kaaga. Xogta tusaalaha meel kale looma diro.</p>'
}
function guardModel(j){
let s=guard,[a,b,c]=s.v,[x,y,z]=guardOptions[j].map((o,t)=>o[s.v[t]+1])
switch(j){
case 0:return [['Account',a?'Unknown':'S17'],['Order','2 copies'],['Fee source',y],['Total',b?'Pending':'2 × $5 = $10'],['Decision',a||b||c?'Hold':'Ready'],a?'Aqoonsi la xaqiijiyey ayaa loo baahan yahay.':b?'Ka soo qaado qiimaha diiwaanka khidmadaha.':c?'Wadarta waa la xisaabiyey. Sug oggolaanshaha ardayga.':'Waxaa la hayaa Account, qiime rasmi ah iyo oggolaansho.']
case 1:{
let num=[2,'2',1.5,0,1,3,4,undefined][a],int=Number.isInteger(num),ok=int&&num>=1&&num<=3
return [['JSON',a===7?'{}':JSON.stringify({copies:num})],['Integer',int?'Pass':'Fail'],['Range 1–3',int?ok?'Pass':'Fail':'Skipped'],['Total',ok?'$'+num*5:'—'],ok?'Tirada waa la aqbalay. Nuqulkiiba waa $5.':a===7?'Field-ka copies ayaa maqan.':!int?'Soo gudbi Number tiro dhan ah.':'Tirada waa inay u dhexeysaa 1 iyo 3.']}
case 2:return [['Fields',[a?'':'copies',b?'':'language',c?z:''].filter(Boolean).join(', ')||'∅'],['Model','copies + language'],['Result',a||b||c?'Rejected':'Created'],['Server fields',a||b||c?'No changes':'ownerId = S17 · paymentStatus = Pending'],c?'Field-ka dheeraadka ah waxaa maamula Server-ka.':a||b?'Labada Field ee loo baahan yahay mid ama labaduba way maqan yihiin.':'Server-ka ayaa ku daray milkiilaha iyo xaaladda bilowga ah.']
case 3:return [['SQLite template','SELECT id FROM orders WHERE owner_id = ? AND name = ? ORDER BY '+(b?'created_at':'name')],['Parameters',JSON.stringify(['S17',x])],['Sort template',y], 'Queries-ka waxaa laga doortaa laba qaab oo hore loo qoray. Magacu waa qiime gaar ah xitaa marka uu leeyahay calaamad xigasho.']
case 4:{
const p=document.createElement('p');p.textContent=x
return [['Input',x],['DOM API','p.textContent = note'],['Visible text',p.textContent],['HTML',p.outerHTML],['Child elements',p.children.length],'Browser-ku wuxuu sameeyey Text Node. Calaamadaha magaca ku jira ma abuurin Elements cusub.']}
case 5:{
let value=x.trim(),target=new Map([['Somali','/so'],['English','/en']]).get(value)
return [['Source',JSON.stringify(x)],['trim()',value],['Sink',b?'Route map':'textContent'],['Result',b?target||'No match':value],b?target?'Meeshan waxay ku jirtaa diiwaanka. Link lama furin.':'Qiimahan looma qoondeyn meel loo gudbo.':'Qiimaha waxaa loo muujin karaa qoraal ahaan.']}
case 6:{
let ok=a===2||a===b,order={id:y,copies:b?1:2}
if(a!==2&&ok)order.paymentStatus=b?'Paid':'Pending'
return [['Account',x],['Order owner',b?'S42':'S17'],['Policy',ok?'Allow':'Deny'],['Response',ok?JSON.stringify(order):'No record'],!ok?'Order-kan waxaa leh arday kale.':a===2?'Print wuxuu helay labada Field ee shaqadiisa lagama maarmaanka u ah.':'Ardaygu wuxuu helay xogta codsigiisa.']}
case 7:return [['Method','POST'],['Session',x],['CSRF Token',y],['Origin',z],['Decision',a||b||c?'Stop':'Accept'],a?'Marka hore xaqiiji Session-ka.':b?'Token sax ah ayaa loo baahan yahay.':c?'Origin-ka lama xaqiijin.':'Saddexda shuruudood ee tusaalaha waa la buuxiyey.']
case 8:{
let origin=new URL(['https://portal.example/start','https://calendar.example','https://portal.example:8443'][a]).origin,target=new URL('https://portal.example/schedule').origin,same=origin===target,allow=b?'https://calendar.example':''
return [['Script origin',origin],['API origin',target],['Access-Control-Allow-Origin',allow||'—'],['Script read',same||allow===origin?'Allowed':'Blocked'],same?'Labada Origin waa isku mid. Path-ku wuu kala duwan yahay.':allow===origin?'Origin-kan waxaa si cad loogu oggolaaday akhriska.':'Script-ku ma akhrin karo jawaabta. Tusaalahan Request-ku horay ayuu u gaaray Server-ka.']}
case 9:return [['File type',x],['Size',y],['Review',a||b===2?'Skipped':z],['Status',a||b===2||c===2?'Rejected':c?'Private storage':'Quarantine'],a?'Xafiisku wuxuu oggol yahay PDF oo keliya.':b===2?'File-ku wuxuu ka weyn yahay 2 MiB.':c===2?'Natiijada Review waa diidmo.':c?'Si gaar ah u kaydi oo hubi Permission marka la akhrinayo.':'Sug inta hubintu dhammaanayso.']
case 10:return [['Template ID',x],['Registry',a===2?'No match':'Certificate · '+x],['Egress',a===2?'Skipped':y],['Response',a===2||b?'—':z],['Status',a===2||b||c?'Stop':'Ready'],a===2?'Aqoonsigan kuma jiro diiwaanka.':b?'Network Policy ayaa xaddiday xiriirka.':c?'Xafiisku ma raaco Redirect.':'Adeegga la yaqaan ayaa si toos ah u bixiyey Template-ka tusaalaha.']
case 11:return [['View',y],['Trace ID','T-'+(734+a)],['HTTP',[400,403,503][a]],[b?'Reason code':'Message',b?['COPIES_RANGE','POLICY_DENIED','PRINT_UNAVAILABLE'][a]:['Dooro 1 ilaa 3 nuqul.','Laguuma oggola hawshan.','Adeegga daabacaadda hadda lama heli karo.'][a]],b?'Kooxda hawlgalka ayaa raaci karta Trace ID.':'Farriinta iyo Trace ID ayaa ku filan in caawimaad la helo.']
case 12:return [['Order','C17 · $10'],['State',guardStages[s.stage]],['Next allowed',['Submit','Confirm payment','Print','Complete'][s.stage]],['Recent actions',s.history.join('\n')||'—'],s.message||'Tijaabi tallaabo kala horreynta ka baxsan, dabadeed u gudub Pending.']
case 13:return [['Key','K17'],['Requests',s.count],['Payments',s.amount?1:0],['Amount','$'+s.amount],['Recent actions',s.history.join('\n')||'—'],s.message||'Dooro hal wadar. Isku day mar kale adigoo adeegsanaya isla Key-ga.']
case 14:{
let tests=[['Pass','Fail','Pass','Pass'],['Pass','Pass','Pass','Pending'],['Pass','Pass','Pass','Pass']][a],passed=s.tested?tests.filter(t=>t==='Pass').length:0
return [['Version',x],...['Read own','Deny other','Print fields','Retry once'].map((n,t)=>[n,s.tested?tests[t]:'Not run']),['Release',passed===4?'Ready':'Hold'],!s.tested?'Dooro Run tests si aad u aragto natiijooyinka la matalay.':[ 'Hubinta lahaanshaha ayaa fashilantay. Sax oo ku celi Test-ka.','Tijaabada Retry wali ma dhammaan. Sug natiijada.','Afarta hubin way gudbeen. Go’aankani wuxuu ku kooban yahay afartan shuruudood.'][a]]}
}}
function guardPanel(j){
let rows=guardModel(j),note=rows.pop()
return '<div class="webConsole seal gatePanel" role="status"><h3>'+guardCourse[j].h[3]+'<small>'+(j===4?'DOM API':j===1||j===5||j===8?'Browser Lab':'Simulation')+'</small></h3>'+rows.map(([key,value])=>'<div class="secLine"><b>'+key+'</b><code>'+escWeb(value)+'</code></div>').join('')+(j===14?'<div class="gateBars">'+rows.slice(1,5).map(([,v])=>'<i class="'+v.split(' ')[0]+'"></i>').join('')+'</div>':'')+'<div class="webOut">'+note+'</div></div>'
}
const guardNodes=['Browser|Server|Database','Input|Validation|Total','Form|Request Model|Order','Search|Parameters|Database','Note|Text Node|Browser','Source|Transform|Sink','Account|Policy|Response','Session|Token|Origin','Script|API|Browser','File|Review|Storage','Template ID|Registry|Service','Error|Trace ID|Log','Draft|Payment|Printed','Request|Ledger|Receipt','Change|Tests|Release']
const guardExamples=['2 copies|$5 each|$10','2|1 – 3|$10','language|copies|Pending','Ali|S17 · Ali|orders','2 < 3|textContent|2 < 3',' Notes |trim()|Notes','S17|C17|2 copies','Active|Valid|Approved','Calendar|Schedule|Read','PDF|2 MiB|Private','SO|Approved|Direct','503|T-736|Print','C17|$10|1 order','K17|1 payment|P17','Version C|4 / 4|Ready']
function guardScene(j,k){
if(k===3)return guardPanel(j)
const labels=guardNodes[j].split('|'),example=guardExamples[j].split('|'),swatches=['#a9c5ff','#ffd06d','#87dfbe']
let columns=labels.map((name,z)=>{
const active=k===z,shade=swatches[z],x=132+248*z
const screen=rect(-62,-87,124,83,ink,10)+rect(-55,-80,110,67,cream,6)+rect(-55,-80,110,16,shade,4)+rep(3,t=>circ(-45+t*9,-72,2,ink))+path('M-12 -4L-18 5H18L12 -4Z',cream)
const paper=rect(-54,-97,108,106,shade,7)+rect(-60,-102,108,106,cream,7)+rect(-47,-88,82,12,shade,3)+path('M-45 -62H34 M-45 -17H14')
const gate=rect(-53,-92,106,94,ink,12)+rect(-47,-86,94,82,shade,9)+path('M-24 -62L-12 -50L10 -72','none','stroke-width="5"')+rect(-46,-47,92,30,cream,5)
const kind=[0,1,3,4,5,8].includes(j)&&z===0||[4,5,6,8].includes(j)&&z===2?screen:z===1?gate:paper
return g(x,231,base(93,active)+'<g class="float">'+kind+txt(kind===paper?-5:0,kind===gate?-27:-35,escWeb(example[z]),14)+'</g>')+label(x,318,name,active)+g(x,86,circ(0,0,17,active?blue:cream)+txt(0,5,pad(z+1),14,active?'white':ink))
}).join('')
return svg(path('M130 86H630','none','stroke-dasharray="5 8" opacity=".4"')+path('M256 119V346M504 119V346','none','stroke-dasharray="4 10" opacity=".22"')+rep(2,t=>g(219+248*t,201,path('M0 0H68M58 -9L68 0L58 9','none','stroke-width="3"')+'<g class="gateDot">'+circ(0,0,6,swatches[t])+'</g>'))+columns+label(380,410,guardCourse[j].h[k]||'Knowledge Check',false))
}
const guardCase=[
['Order total','S17 wuxuu doonayaa laba nuqul. Qiimihii hore wuxuu ahaa $4. Diiwaanka khidmadda hadda wuxuu muujinayaa $5 nuqulkiiba. Maxaa la sameeyaa?','Qaado $8 adigoo raacaya wadartii hore|Muuji $10 oo sug oggolaansho cusub|Qaado $10 adigoon ogeysiin',1,'Server-ku wuxuu xisaabinayaa qiimaha rasmiga ah. Ardaygu waa inuu arkaa wadarta is beddeshay.'],
['Public note','Qoraalka ardayga waxaa lagu muujinayaa Paragraph. Rich Text looma baahna. Habkee ayaad dooranaysaa?','textContent|U fasir HTML|Ku tiirsanow tirada xarfaha',0,'Qoraal keliya waxaa ku filan Text Node.'],
['Print queue','C17 waxaa loo qoondeeyey Print. Shaqaaluhu waxay u baahan yihiin Order ID iyo tirada oo keliya. Maxaa loo celinayaa?','Record oo dhan|Payment Status iyo Email|C17 iyo 2 copies',2,'Response gaar ah ayaa xaddidaya xogta gaarta shaqaalaha.'],
['Timeout','Ledger-ku wuxuu xaqiijiyey K17, $10 iyo Receipt P17. Jawaabtii way dib dhacday. Isla Account ayaa ku celiyey isla hawshii iyo wadartii. Maxaa la sameeyaa?','Soo celi P17 adigoon lacag kale qaadin|Qaado $10 labaad|Tirtir P17',0,'Request labaad uma baahna Payment labaad. Hubi in isla hawsha iyo xogta la hayo.'],
['Release review','Read own, Print fields iyo Retry way gudbeen. Tijaabada Deny other wali lama fulin. Xeerku wuxuu u baahan yahay afarta natiijo. Maxaad go’aaminaysaa?','Sii daa Version-ka|Haki ilaa Deny other la xaqiijiyo|Calaamadee inuu gudbay',1,'Security Requirement muhiim ah ayaa wali u baahan caddayn. Tijaabi oo dib u eeg natiijada.']]
const guardFields=['Security Requirements','Expected Results','Release Decision']
function guardProject(s=0){
if(s===5){
state.guardPass=true;persist();sidebar()
pop('Security Review','<p>Qor waxa la ilaalinayo, natiijada aad ka filayso tijaabada S17 iyo C42 iyo sababta go’aanka Release-ka. Adeegso xogta tusaalahan oo keliya. Qoraalka waxaa lagu kaydiyaa Browser-kaaga.</p><details><summary>Case Notes</summary>'+guardCase.map(r=>'<p>'+r[1]+'</p>').join('')+'</details>'+guardFields.map((t,q)=>'<label>'+t+'<textarea id="guardField'+q+'" rows="3"></textarea></label>').join('')+btn('guardDownload()','Download Report','primary')+btn('guardProject()','Retry'))
guardFields.forEach((_,q)=>{let t=el('guardField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}});return}
const r=guardCase[s]
pop('The Certificate Portal','<small>Decision '+(s+1)+' / 5</small><progress max="5" value="'+(s+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((v,q)=>btn('guardJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="guardResult" role="status"></div>')
}
function guardJudge(s,q){let r=guardCase[s],ok=q===r[3];el('guardResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[4]+'</p>'+(ok?btn('guardProject('+(s+1)+')',s===4?'Write Report':'Continue','primary'):'')}
function guardDownload(){let a=document.createElement('a');a.download='Security-Review.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Certificate Portal\n\n'+guardFields.map((t,q)=>t+'\n'+(state['guardField'+q]||'')).join('\n\n')+'\n\nDecision Review\n'+guardCase.map(r=>r[0]+' — '+r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
