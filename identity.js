chapters.push('Digital Identity','Authentication','Session Security','Access Control','Federation & Audit')
const iamRef=refs.length
refs.push(...[["NIST · Identity Proofing","https://pages.nist.gov/800-63-4/sp800-63a.html"],["NIST · Authentication","https://pages.nist.gov/800-63-4/sp800-63b.html"],["OWASP · Authorization","https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"],["W3C · WebAuthn","https://www.w3.org/TR/webauthn-2/"],["OWASP · Sessions","https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"],["OpenID Connect Core","https://openid.net/specs/openid-connect-core-1_0.html"],["RFC 9700 · OAuth","https://www.rfc-editor.org/rfc/rfc9700.html"],["OWASP · Logging","https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"],["NIST · Account Management","https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"]])
const iamCourse=`Identity & Proofing|New Student|Evidence|Enrollment|Enrollment Desk|0
Kala saar qofka sheeganaya aqoonsi, caddaynta la keenay iyo go’aanka lagu abuurayo Account.
Module 06 waxaad xaqiijisay Signature-ka Receipt R7. Hadda qof ayaa soo bandhigay nuqulkiisa oo dalbaday Account arday. Signature-ku wuxuu kaa caawinayaa inaad hubiso cidda bixisay Receipt-ka. Sidee ku ogaanaysaa in qofka wata uu yahay ardaygii loogu talagalay?|Digital Identity waa xog qof ama adeeg ku metesha System gaar ah. Identity Proofing waa hab lagu helo kalsooni ku saabsan xiriirka qofka iyo aqoonsiga uu sheeganayo.
Jaamacaddu waxay marka hore kala saartaa ardayda isku magaca ah iyadoo adeegsanaysa diiwaanka gelitaanka. Tani waa Resolution. Waxay markaas hubisaa in caddayntu sax tahay oo weli ansax tahay. Tani waa Validation.|Verification waxay isku xirtaa qofka dalbanaya iyo caddaynta la hubiyey. Jaamacadda tusaalaha ahi waxay arrintan ku dhammaysaa xafiiska diiwaangelinta. Markaas ayay Account-ka ku xirtaa ardayga.
In qofku ka jawaabo Email waxay muujin kartaa inuu maamulo cinwaankaas xilligaas. Kaligeed kama jawaabto su’aasha ah cidda jaamacaddu diiwaangelisay.|Xogta la ururinayo ku salee adeegga la dalbaday. Qof akhrinaya jadwal dadweyne uma baahna inuu bixiyo isla caddaynta laga rabo qof dalbanaya shahaado.
Maxaa weli kaa maqan marka Receipt-ku sax yahay?|Sheeg xog aan loo baahnayn marka jadwal dadweyne la akhrinayo.
Beddel xaaladda diiwaanka iyo xiriirka qofka. Saadaali in Account la abuuri karo.
Receipt sax ah ayaa la keenay. Maxaa Verification hubisaa?|Qiimaha Receipt-ka|Xiriirka qofka iyo caddaynta|Dhererka File-ka|1|Receipt sax ahi qof kale ayuu gacanta ugu jiri karaa.
Digital Identity:Xog qof ama adeeg ku metesha System.|Identity Proofing:Hubinta xiriirka qofka iyo aqoonsiga la sheegtay.|Enrollment:Habka aqoonsi loogu diiwaangeliyo adeeg.
~
Identifiers & Accounts|Two Names|Account ID|Record Owner|Identity Mapper|0
Dooro qiime lagu xiriirin karo Account iyo Receipt xitaa marka magaca ama Email-ku is beddelo.
Laba arday ayaa isku magac ah. Database-ku wuxuu u kala yaqaan S17 iyo S42. Markii S17 beddelay Email-kiisa, ma in Receipt-kiisa R7 laga gooyaa Account-kiisa?|Identifier waa qiime lagu kala garto waxyaabo ku dhex jira meel la qeexay. Display Name waxaa loogu talagalay akhriska dadka. Waxaa dhici karta inuu soo noqdo ama is beddelo.
Portal-ku wuxuu Account kasta u sameeyaa Account ID joogto ah oo aan cid kale dib loogu qoondeyn. Receipt R7 wuxuu leeyahay owner_id = S17. Marka Email la beddelo waxaa is beddela cinwaanka lagala xiriiro ardayga. owner_id sidii hore ayuu u harayaa.|Marka dalab yimaado Server-ku wuxuu aqoonsiga ka helaa Session la hubiyey. Xogta milkiilaha wuxuu ka akhriyaa Database-ka. Labadaas qiime ayuu isbarbar dhigaa marka uu fulinayo xeerka milkiilaha.
S17 oo ay laba jaamacadood kala bixiyeen waxaa yeelan kara laba qof. Marka diiwaanno la isku daro, ilaali halka Identifier kasta ka yimid.|Account ID kaligiis ma aha caddayn Login. Qofka yaqaan S17 wali waa inuu xaqiijiyaa inuu maamulo Account-kaas.
Maxay isku ekaanshaha magacyadu u abuuri kartaa khalad?|Haddii ardaygu beddelo Email, safkee ayaa u baahan in la cusboonaysiiyo?
Dooro Account iyo Email. Eeg in xiriirka R7 is beddelayo.
Qiimahee ayaa ku habboon owner_id ee tusaalahan?|Account ID joogto ah|Display Name|Email la beddeli karo|0|Account ID-ga joogtada ahi wuxuu ilaalinayaa xiriirka xitaa marka xogta kale la saxo.
Identifier:Qiime wax lagu kala garto gudaha meel la qeexay.|Display Name:Magac loogu talagalay in dadka loo muujiyo.|Account:Diiwaan ay ku xiran yihiin aqoonsi iyo adeegyo.
~
Account Lifecycle|Joiner|Mover|Leaver|Role Review|8
Go’aami goorta loo baahan yahay in la bixiyo, la beddelo ama laga noqdo Permission.
Arday S17 ayaa muddo kooban ka shaqaynaya Library-ga jaamacadda. Wuxuu u baahan yahay inuu diiwaangeliyo amaahda buugaagta. Bil ka dib wuxuu ku laabanayaa waxbarashadiisa oo keliya.|Account Lifecycle wuxuu raacaa isbeddellada ku dhaca xiriirka qofka iyo hay’adda. Joiner waa marka loo diyaarinayo adeegyada shaqadiisa koowaad.
Marka qofku u wareego shaqo kale waxaa loo yaqaan Mover. Isbarbar dhig Permissions-ka uu hadda haysto iyo kuwa shaqada cusub u baahan tahay. Ka saar kuwii hore ee aan loo baahnayn ka hor inta aanad u darin kuwo kale.|Haddii Permissions cusub la iska daro mar kasta, waxaa uruuri kara awoodo ka badan shaqada hadda jirta. Tan waxaa loo yaqaan Privilege Creep.
Marka shaqadii Library-gu dhammaato, ka saar Role-ka Library-ga oo dib u eeg Sessions-kii ku xirnaa. Ardaynimadu way sii jiri kartaa. Marka dhammaan xiriirrada la soo afjaro, Leaver Process ayaa daboolaya joojinta Account-ka iyo gelitaannada kale.|Diiwaanka amaahdii hore wuxuu weli muhiim u noqon karaa Audit. Go’aanka kaydinta diiwaankaas waa ka gaar joojinta gelitaanka.
Maxaa sii jira marka shaqadii ku meelgaarka ahayd dhammaato?|Qor laba meelood oo laga hubinayo in xilkii hore dhammaaday.
Dooro marxalad iyo hawl. Kala saar ardaynimada iyo shaqada Library-ga.
Shaqadii Library-ga ayaa dhammaatay, S17 weli waa arday. Maxaa habboon?|Sii hay dhammaan awoodihii|Tirtir Receipt-yadii hore|Ka saar Role-ka Library-ga oo hubi Sessions|2|Xiriirka ardaynimada weli wuu jiraa.
Account Lifecycle:Marxaladaha Account laga bilaabo abuurid ilaa xiritaan.|Privilege Creep:Uruurinta Permissions aan shaqada hadda loo baahnayn.|Provisioning:Diyaarinta Account iyo Permissions loo baahan yahay.
~
Authentication Factors|Login|Factors|Independence|Factor Builder|1
Ku kala saar laba tallaabo iyo laba nooc oo Authentication Factor ah.
Portal-ku wuxuu ku weydiiyey Password, dabadeed PIN aad xasuusato oo aad isla Portal-ka geliso. Laba jeer ayaad jawaabtay. Ma jiraan laba nooc oo kala madax bannaan oo caddayn ah?|Authentication waa hab lagu xaqiijiyo in qofku gacanta ku hayo Authenticator ku xiran Account. Factor wuxuu qeexaa waxa caddayntu ku dhisan tahay.
Knowledge Factor waa wax aad taqaan sida Password. Possession Factor wuxuu ku dhisan yahay wax aad haysato sida Security Key. Inherence Factor wuxuu la xiriiraa astaamaha qofka sida Fingerprint.|Password iyo PIN labadaba waxaa tusaalahan lagu xaqiijinayaa waxa qofku yaqaan. Ku darista Security Key oo la xaqiijiyey waxay keentaa nooc labaad. MFA waxay u baahan tahay wax ka badan hal nooc oo Factor ah.
Hal Authenticator ayaa fulin kara MFA. Tusaale ahaan Security Key u baahan PIN gudaha Key-ga lagu hubiyo wuxuu isu geyn karaa haysashada qalabka iyo aqoonta PIN-ka.|Ha ku qiimayn heerka Authentication tirada bogagga Login-ka. Weydii waxa la xaqiijiyey iyo in xaqiijintaasi khasab ahayd.
PIN lagu geliyo Portal iyo PIN lagu furo Security Key maxay ku kala duwan yihiin?|Maxaa dhacaya haddii labada su’aaloodba lagu jawaabo wax la xasuusto?
Dooro labada caddayn. Eeg tirada Factor Types ee kala duwan. Key-gu halkan wuxuu caddeynayaa Possession oo keliya.
Password iyo PIN labadaba Portal-ka ayaa loo diray. Immisa nooc oo Factor ah ayaa jira?|Laba|Hal|Saddex|1|Labada jawaaboodba waxay caddeynayaan Knowledge.
Authenticator:Wax lagu caddeeyo maamulka Account.|MFA:Authentication adeegsata noocyo Factors kala duwan.|Possession Factor:Caddayn ku dhisan haysashada Authenticator.
~
Passkeys & WebAuthn|Registration|Challenge|Origin|Passkey Ceremony|3
Raac sida Public Key loo diiwaangeliyo iyo waxa Server-ku hubiyo marka Login la sameeyo.
Module 06 waxaad ku saxiixday Receipt. WebAuthn wuxuu adeegsadaa fikrad la mid ah. Marka Passkey la diiwaangeliyo, Authenticator ayaa sameeya Key Pair ku xiran adeegga. Adeegga oo halkan ah portal.example waxaa loo yaqaan Relying Party ama RP.|Server-ku wuxuu kaydiyaa Public Key iyo Credential ID. Private Key looma diro Server-ka. Qaar ka mid ah Passkeys waxaa si ammaan ah loogu wadaagi karaa qalabka qofka.
Marka Login cusub la bilaabo, Server-ku wuxuu soo saaraa Challenge cusub. Browser-ku wuxuu xogta ku daraa Origin, oo ay ku jiraan Scheme, Host iyo Port. Authenticator-ku wuxuu saxiixaa xog ay ku jiraan RP ID Hash iyo Hash-ka Client Data.|Server-ku wuxuu hubiyaa Challenge, Origin, RP ID Hash, Signature iyo shuruudaha sida User Verification. Challenge waa in uu ku xirnaadaa hawshan oo aanu hore u dhammaan.
Fingerprint ama PIN lagu furo Authenticator waxaa lagu hubin karaa qalabka gudihiisa. Portal-ku wuxuu helaa natiijada xaqiijinta. Uma baahna inuu kaydsado Fingerprint-ka.|Lab-ku wuxuu soo koobayaa laba hubin isagoo u qaadanaya in inta kale ay sax tahay. Ma jirto Passkey dhab ah oo lagu abuurayo qalabkaaga.
Maxaa Challenge cusub loogu baahan yahay mar kasta?|Maxaa kuu caddaynaya in jawaabtu la xiriirto adeegga la filayey?
Dooro Challenge iyo Origin. Eeg labada hubin ee RP-gu sameeyo.
Maxaa RP-gu u kaydiyaa inuu ku hubiyo Signature-ka?|Public Key|PIN-ka qalabka|Fingerprint|0|Authenticator-ku wuxuu ilaaliyaa Private Key. RP-gu wuxuu adeegsadaa Public Key.
Passkey:Credential ku dhisan Public Key Cryptography oo adeeg gaar ah ku xiran.|Relying Party:Adeeg ku tiirsan xaqiijinta aqoonsiga.|Challenge:Qiime cusub oo jawaabta ku xira hawl gaar ah.
~
Account Recovery|Lost Device|Recovery|Notification|Recovery Review|1
Qorshee sida qof loo soo celin karo Account-kiisa iyo sida loo joojin karo Authenticator lumay.
S17 wuxuu waayey qalabkii uu ugu geli jiray Portal-ka. Wuxuu weli haystaa Receipt R7 oo ay ku qoran yihiin magaciisa iyo lambarkiisa. Shaqaalaha Help Desk maxay ku xaqiijin karaan codsigiisa?|Account Recovery waa hab loogu soo celiyo qof awooddii uu ku maamuli lahaa Account-kiisa. Shuruudaha loo dejiyo waxay saamayn ku leeyihiin amniga Account-ka oo dhan.
Jaamacaddan waxay horay ugu diyaarisay ardayga Recovery Code hal mar shaqeeya. Xeerkeedu wuxuu sidoo kale dalbanayaa xaqiijin laga helo marin gaar ah oo horay loo diiwaangeliyey. Haddii labaduba maqan yihiin waxaa jira hannaan dib loogu hubiyo aqoonsiga.|Magaca, Student ID iyo Receipt hore waxay caawin karaan helidda diiwaanka. Kaligood kuma filna in Authenticator cusub lagu xiro.
Marka Recovery la oggolaado, burin Recovery Code-kii la adeegsaday, ka saar Authenticator-kii lumay, dib u eeg Sessions-ka oo la socodsii qofka isbeddelka adigoo adeegsanaya xiriir hore loo xaqiijiyey.|Ogeysiisku wuxuu qofka siinayaa fursad uu ku sheego isbeddel aanu filayn. Waa tallaabo ka dambaysa go’aanka, mana buuxin karto caddayn hore uga maqnayd.
Maxay tahay sababta aan loogu tiirsanaan karin xiriir maanta la soo gudbiyey?|Sidee dib loogu caawin karaa qof aan haysan Recovery Code?
Tijaabi xeerka jaamacaddan. Dooro xaaladda Code-ka iyo xaqiijinta labaad.
Maxaa lagu sameeyaa Recovery Code hal mar shaqeeya marka la adeegsado?|Dib u dir|Ku qor Log|Ka dhig mid aan mar kale shaqayn|2|Code-kan waxaa loo oggolaaday hal adeegsi.
Account Recovery:Hab dib loogu helo maamulka Account.|Recovery Code:Qiime horay loo diyaariyey oo lagu taageero soo celinta Account.|Revocation:Ka noqoshada ansaxnimada ama awood la bixiyey.
~
Sessions & Cookies|Login State|Cookie|Server State|Session Inspector|4
Sharax sida Server-ku isugu xiro laba Requests iyo sababta Cookie keliya uusan u dammaanad qaadin Session shaqaynaya.
S17 ayaa galay Portal-ka. Wuxuu marka hore furay jadwalka, dabadeed Receipt R7. Laba HTTP Requests ayuu Browser-ku diray. Sidee ayuu Server-ku mar labaad u garanayaa Account-ka?|HTTP laftiisu ma xasuusto Login hore. Application-ka tusaalaha ahi wuxuu sameeyaa Session, oo ah xog uu Server-ku hayo oo tilmaamaysa Account-ka iyo xaaladda gelitaankiisa.
Server-ku wuxuu Browser-ka u diraa Cookie sidda Session ID aan laga saadaalin karin Account ID. Browser-ku wuxuu Cookie ku daraa Requests-ka ku habboon. Server-ku wuxuu raadiyaa Session-ka u dhigma oo hubiyaa inuu weli ansax yahay.|Secure wuxuu xaddidaa dirista Cookie-ga si loogu gudbiyo xiriir sugan. HttpOnly wuxuu ka horjoogsadaa JavaScript inuu si toos ah u akhriyo Cookie-ga. SameSite wuxuu xaddidaa xaaladaha Cookie loo raaciyo Requests ka imanaya Site kale.
Xitaa marka Cookie uu Browser-ka ku jiro, Server-ku wuxuu diidi karaa Session uu buriyey ama waqtigiisu dhammaaday. Haddii Session-ku sax yahay waxaa xiga hubinta Permission-ka R7.|Session ID waa xog xasaasi ah. Summadda A ee Lab-ka waa magac tusaale ah oo lagu raacayo xaaladda, mana aha qiime dhab ah.
Xaggee ku kaydsan yahay xiriirka Account iyo Session ee tusaalahan?|Maxaa dhici kara haddii Browser-ku sii hayo Cookie hore?
Dooro waxa Browser-ku dirayo iyo xaaladda Session-ka Server-ka. Go’aanku wuxuu khuseeyaa Session oo keliya.
Cookie waa la diray laakiin Session waa la buriyey. Maxaa dhacaya?|Login cusub ayaa loo baahan yahay|Cookie ayaa soo celiya Session|Dhammaan Receipts waa la akhrin karaa|0|Server-ku wuxuu hubiyaa Session-ka ka hor inta aanu aqbalin.
Session:Xaalad xiriirisa Requests dhowr ah iyo Account.|Session ID:Qiime tixraaca Session.|HttpOnly:Dejin xaddidaysa in Script uu akhriyo Cookie.
~
Timeouts & Logout|Two Clocks|Idle Limit|Logout|Session Timeline|4
Xisaabi waqtiga ugu horreeya ee Session ku dhammaanayo marka laba xad ay wada jiraan.
Session ayaa bilaabmay 09:00. Hawshii ugu dambaysay waxay dhacday 09:45. Xeerka Portal-kan wuxuu dhigayaa Idle Timeout oo ah 20 daqiiqo iyo Absolute Timeout oo ah 60 daqiiqo. Xilligee ayaa xiga Login cusub?|Idle Timeout wuxuu xaddidaa muddada hawl la’aanta. Absolute Timeout wuxuu xaddidaa wadarta waqtiga tan iyo bilowgii Session-ka.
Hawshii 09:45 waxay Idle Limit gaarsiinaysaa 10:05. Absolute Limit waa 10:00. Labada shuruudood waa in la wada buuxiyaa, sidaas darteed 10:00 ayaa Session-ku dhacayaa.|Haddii hawshii ugu dambaysay ahayd 09:30 oo uu jiray dhaqdhaqaaq joogto ah ka hor, Idle Limit ayaa marka hore dhacaya 09:50. Lab-ku wuxuu isbarbar dhigayaa dalabyo kala madax bannaan.
Logout wuxuu waqtigaas ka soo hormarin karaa labada xad. Application-kan wuxuu Server-ka ka buriyaa Session-ka wuxuuna Browser-ka farayaa inuu tirtiro Cookie-ga.|Xiritaanka Tab ma aha caddayn Logout. Qalab la wadaago markaad isticmaalayso, dooro Logout oo hubi in bogga xasaasiga ahi mar kale u baahan yahay Login.
Maxaa 10:05 looga sii shaqayn karin?|Xisaabi labada xad haddii hawshii ugu dambaysay ahayd 09:35.
Bilowgu waa 09:00. Beddel hawshii ugu dambaysay iyo waqtiga Request-ka. Waqtiyadu waa tusaale.
Idle Limit waa 10:05, Absolute Limit waa 10:00. Goorma ayuu Session-ku dhacayaa?|10:05|10:00|10:20|1|Xadka ugu horreeya ayaa joojinaya Session-ka.
Idle Timeout:Xad ku xiran muddada hawl la’aanta.|Absolute Timeout:Xad ku xiran muddada guud ee Session.|Logout:Hawl lagu soo afjaro gelitaanka.
~
Step-Up Authentication|Sensitive Action|Fresh Proof|New Session ID|Step-Up Gate|1
Kala saar Permission, xoogga Authentication iyo waqtigii ugu dambeeyey ee la xaqiijiyey qofka.
S17 ayaa akhrin kara Receipt-kiisa. Wuxuu hadda rabaa inuu beddelo cinwaanka loo adeegsado Account Recovery. Portal-ku wuxuu waydiiyey inuu mar kale xaqiijiyo aqoonsigiisa. Maxaa iska beddelay?|Hawsha labaad waxay taabanaysaa awoodda qofku u leeyahay inuu mustaqbalka helo Account. Sidaas darteed jaamacaddu waxay dalbanaysaa caddayn ka xoog badan midda lagu akhriyo Receipt.
Step-Up Authentication wuxuu kordhiyaa heerka Authentication marka hawl gaar ahi u baahan tahay. Reauthentication waa in qofku mar kale caddeeyo inuu weli maamulo Account. Mararka qaar labadaba waa la wada dalbaa.|Tusaalahan beddelka Recovery Email wuxuu u baahan yahay MFA la xaqiijiyey shantii daqiiqo ee u dambaysay. MFA shalay dhacday way ka xoog badnaan kartaa Password keliya, laakiin waqtigeedu hadda shuruudda ma buuxinayo.
Marka heerka gelitaanku kordho, Portal-ku wuxuu beddelaa Session ID oo meesha ka saaraa kii hore. Isla markaas waa inuu hubiyaa in Account-ku oggol yahay hawsha la dalbaday.|Xaqiijin cusub oo lagu sameeyo Account S17 ma siinayso awood uu ku beddelo Recovery Email-ka S42.
Maxay ku kala duwan yihiin xoogga caddaynta iyo waqtigeedu?|Sidee bay jawaabtu isu beddelaysaa haddii S17 akhrinayo Receipt oo keliya?
Session-ka iyo lahaanshuhu waa sax. Dooro hawsha iyo caddaynta ugu dambaysay.
MFA sax ah ayaa la sameeyey saacad ka hor. Xeerku wuxuu dalbanayaa shan daqiiqo. Maxaa xiga?|Sii Role cusub|Beddel Account ID|Dalbo xaqiijin cusub|2|MFA way dhacday laakiin waqtigeedu wuxuu ka baxsan yahay xadka loo dejiyey hawshan.
Step-Up Authentication:Kordhinta heerka Authentication ee hawl gaar ah.|Reauthentication:Dib u xaqiijinta qof hore u galay.|Session Rotation:Beddelidda Session ID iyadoo kii hore la burinayo.
~
Authorization & Ownership|Two Receipts|Owner Check|Default Deny|Receipt Policy|2
Qiimee Request kasta iyadoo la eegayo qofka, hawsha iyo Record-ka la dalbaday.
S17 si sax ah ayuu u galay Portal-ka. Waxaa jira laba Receipts. R7 waxaa leh S17, R8 waxaa leh S42. Ardaygu wuxuu xaq u leeyahay inuu akhriyo Receipt isaga u gaar ah. Maxay jawaabtu noqonaysaa marka la dalbado R8?|Authentication wuxuu caddeeyey Account-ka. Authorization wuxuu go’aamiyaa in Account-kaas loo oggol yahay hawsha ku saabsan Record-kan.
Subject waa cidda hawsha dalbanaysa. Action waa waxa la doonayo in la sameeyo. Resource waa shayga hawshu ku socoto. Tusaalahan saddexdu waa S17, Read iyo R8.|Server-ku wuxuu ka helaa Subject-ka Session la xaqiijiyey. Milkiilaha R8 wuxuu ka soo qaadaa diiwaanka. Read waxaa la oggol yahay marka milkiiluhu la mid yahay Subject-ka. Ardaydu ma laha Delete Permission xitaa marka ay iyagu milkiilayaal yihiin.
Deny by Default wuxuu ka dhigan yahay in la diido hawsha haddii uusan jirin xeer si cad u oggolaanaya. Haddii owner_id maqan yahay, Application-ku waa inuu si ammaan ah u joojiyaa go’aanka.|In UI laga qariyo Button waxay caawisaa isticmaalaha. Go’aanka waxaa lagu fuliyaa Server-ka mar kasta oo hawsha la dalbado.
Maxaa is beddelay marka R7 lagu beddelay R8?|S17 ma tirtiri karaa R7 haddii uu akhrin karo?
Dooro Subject, Resource iyo Action. Saadaali natiijada ka hor intaadan furin faahfaahinta.
S17 ayaa dalbaday Read ee R8 oo uu leeyahay S42. Maxaa sax ah?|Deny|Allow sababta Login|Allow sababta Read|0|Xeerka ardaygu wuxuu dalbanayaa in milkiiluhu la mid yahay Subject-ka.
Authorization:Go’aaminta cidda hawl gaar ah ka qaban karta Resource.|Subject:Cidda dalbanaysa hawsha.|Resource:Waxa hawshu ku socoto.|Deny by Default:Diidid marka oggolaansho cad maqan yahay.
~
Role-Based Access Control|Role|Permission|Least Privilege|Permission Matrix|2
Dhis xiriirka Account, Role iyo Permission oo hel awoodaha ka badan shaqada.
Waaxda maaliyaddu waxay leedahay shaqaale diiwaangeliya Receipt iyo kuwo hubiya wadarta lacagaha. Haddii qof kasta si gooni ah loo siiyo Permissions, maxaa dhici kara marka tobannaan qof isku shaqo qabtaan?|RBAC wuxuu Permissions ku ururiyaa Roles la xiriira shaqooyinka. Account-ka waxaa lagu xiraa Role ku habboon shaqadiisa.
Tusaalahan Clerk wuxuu samayn karaa Read iyo Issue. Auditor wuxuu samayn karaa Read iyo Export. Assistant wuxuu samayn karaa Read oo keliya. Permission Matrix ayaa muujisa Role kasta iyo hawsha uu qaban karo.|Marka shaqaale loo diro akhriska diiwaanka oo keliya, dhammaan saddexda Roles way buuxinayaan hawsha. Assistant ayaa siinaya awoodda ugu yar ee ku filan.
Least Privilege wuxuu ku weydiinayaa waxa dheeraadka ah ee Role-ku u oggolaanayo qofka. Export wuxuu abuuri karaa nuqul xog badan leh. Waa in loo baahan yahay sabab cad oo lagu bixiyo.|RBAC halkan wuxuu go’aaminayaa nooca hawsha. Haddii waax walba leedahay Records u gaar ah, waxaa loo baahan yahay xeer kale oo xaddida Records-ka la gaari karo.
Maxaa ka maqan go’aan ku salaysan Role oo keliya?|Dooro Role oggol Issue balse aan bixin Export.
Dooro Role iyo hawl. Akhri safka Role-ka, dabadeed eeg halka uu ka gaarayo Action-ka.
Shaqadu waxay u baahan tahay Read keliya. Role kee ayaa ugu yar?|Clerk|Assistant|Auditor|1|Assistant wuxuu bixiyaa Read oo keliya.
RBAC:Maamulka Permissions iyadoo la adeegsanayo Roles.|Role:Urur Permissions ku xiran shaqo.|Least Privilege:Bixinta awoodda ugu yar ee shaqada ku filan.
~
Attribute-Based Access Control|Attributes|Conditions|Missing Data|Policy Builder|2
Isku xir shuruudo kala duwan oo ogow goorta xog maqan ay joojinayso hawsha.
Auditor ayaa leh Export Permission. Xeerka jaamacaddu wuxuu dhigayaa inuu soo saari karo xogta waaxdiisa oo keliya, isagoo isticmaalaya qalab ay jaamacaddu maamusho.|ABAC wuxuu qiimeeyaa Attributes la xiriira Subject, Resource, Action ama xaaladda dalabka. Attribute wuxuu noqon karaa magaca waaxda ama xaaladda maamulka qalabka.
Marka hore hubi in Role-ku oggol yahay Export. Marka xigta isbarbar dhig waaxda Auditor-ka iyo waaxda Report-ka. Ugu dambayn hubi in qalabka si rasmi ah loo maamulo.|Xeerku wuxuu adeegsadaa AND. Dhammaan shuruuduhu waa inay sax noqdaan. Haddii waaxdu sax tahay laakiin qalabka aan la maamulin, go’aanku waa Deny.
Haddii xogta qalabku maqan tahay, ma jirto caddayn lagu oggolaan karo Export. Diiwaangeli sababta si kooxda maamulka u kala saari karto qalab aan la maamulin iyo xog aan la heli karin.|Hubi halka Attribute walba ka yimaado iyo inta uu cusub yahay. Waaxda shaqaalaha waxaa laga soo qaadan karaa diiwaanka shaqaalaha ee la xaqiijiyey.
Maxaa ku dhacaya go’aanka haddii hal shuruud qaldanto?|Sidee u kala saari lahayd Unknown iyo Unmanaged marka aad dib u eegayso Log?
Auditor-ku wuxuu ka tirsan yahay Finance. Dooro Report iyo Device. Isbarbar dhig shuruudaha.
Waaxdu waa sax. Xaaladda Device waa Unknown. Maxaa xeerku farayaa?|Allow|Beddel Role|Deny ilaa la xaqiijiyo|2|Xeerka AND wuxuu u baahan yahay in shuruud kasta la xaqiijiyo.
ABAC:Go’aan lagu saleeyo Attributes iyo xeerar.|Attribute:Sifo laga helay xog la tixraacayo.|Policy:Xeer qeexa xaaladaha hawl la oggolaan karo.
~
OAuth 2.0 & Scopes|Calendar App|Delegation|Scope|Consent Review|6
Go’aami awoodda ugu yar ee loo baahan yahay marka App kale adeeg uga baahan yahay API.
Ardaygu wuxuu rabaa Calendar App u soo bandhiga jadwalka jaamacadda. Waa maxay sababta Calendar App ugu baahnaan lahaa inuu beddelo jadwalka haddii hawshiisu tahay akhris keliya?|OAuth 2.0 waa hab lagu oggolaado in Client helo awood xaddidan oo uu ku isticmaalo Resource Server. Tusaalahan ardaygu waa Resource Owner, Calendar App waa Client, API-ga jadwalkuna waa Resource Server.
Client-ku wuxuu ardayga u gudbiyaa Authorization Server. Marka shuruudaha la buuxiyo oo oggolaansho la helo, Authorization Code Flow wuxuu Client-ka siiyaa Code uu ugu beddelan karo Access Token. PKCE wuxuu Code-ka ku xiraa codsigii bilaabay hawsha.|API-gu wuxuu hubiyaa in Access Token-ku ansax yahay, isaga loogu talagalay, leeyahay Scope ku filan oo uu xeerka Resource-ku oggol yahay hawsha. Magacyada Scopes halkan jaamacadda ayaa qeexday.
schedule.read wuxuu tusaalahan u oggolaanayaa akhris. schedule.write waa awood gooni ah. Write si toos ah uma bixinayo Read haddii API-gu uusan sidaas qeexin.|Scope ku filan kaligiis ma go’aamiyo jadwalka ardayga la gaari karo. Hubinta milkiilaha ee casharkii hore weli way shaqaynaysaa.
Waa maxay sababta App-ku ugu baahnayn Password-ka Portal-ka?|Maxaa ka dheeraad ah haddii App akhriya jadwal uu dalbado labada Scopes?
Access Token-ku waa ansax oo API-ga saxda ah ayuu ku socdaa. Doorashadaadu waxay beddelaysaa Scope iyo Action oo keliya.
Calendar App wuxuu u baahan yahay akhris keliya. Kee ayaa ku filan?|schedule.write|schedule.read|Labada Scopes|1|schedule.read ayaa buuxinaya baahida iyadoo aan awood beddel lagu darin.
OAuth 2.0:Hab Client loogu oggolaado awood xaddidan.|Scope:Xad qeexaya awood la siiyey Client.|Access Token:Credential loo bandhigo API marka la dalbanayo adeeg.
~
OpenID Connect & SSO|Campus Login|ID Token|Audience|Token Routing|5
Kala saar waxa Client ku xaqiijiyo Login iyo waxa API loogu bandhigo adeeg.
Ardaygu wuxuu galay Campus Portal. Markuu furay Library App, wuxuu arkay in jaamacaddu hore u garanayso. Labada App mid walba wuxuu yeelan karaa Session u gaar ah iyagoo ku tiirsan isla Identity Provider.|Single Sign-On ama SSO wuxuu qofka u oggolaadaa inuu dhowr adeeg ka faa’iidaysto hal Authentication oo ay ku kalsoon yihiin. OpenID Connect wuxuu ku daraa OAuth 2.0 hab uu Client ku helo xog ku saabsan Authentication.
ID Token wuxuu xambaarsan yahay Claims. Issuer ama iss wuxuu sheegayaa cidda soo saartay. Subject ama sub wuxuu tilmaamayaa aqoonsiga uu Issuer-ku bixiyey. Audience ama aud wuxuu tilmaamayaa Client loogu talagalay.|Library App wuxuu raacaa hubinta Protocol-ka oo ay ku jiraan Signature, Issuer, Audience, waqtiga dhicitaanka iyo nonce haddii la diray. Tusaalahan wuxuu aqoonsiga u kaydiyaa isku darka iss iyo sub.
ID Token loogu talagalay Library App waxaa loo adeegsadaa Login-ka App-kaas. API-ga jadwalku wuxuu u baahan yahay Access Token isaga ku socda. Xitaa Signature sax ah ma beddelo ujeeddada Token-ka.|Logout laga sameeyey hal App mar walba ma soo afjaro Sessions-ka Apps kale. Hubi sida adeeg kasta iyo Identity Provider u maamulaan Logout.
Maxaa dhici kara haddii laba Issuers ay bixiyaan isla sub?|Maxaa API-gu weli hubinayaa marka Access Token sax ahi yimaado?
ID Token waxaa loo bixiyey Library App. Access Token waxaa loo bixiyey Schedule API. Eeg meesha mid walba ku habboon yahay.
Waa maxay shaqada aud?|Xaddididda dhererka Token|Kaydinta Password|Tilmaamidda cidda loogu talagalay Token|2|Audience waa in uu la jaanqaadaa adeegga qaadanaya Token-ka.
OpenID Connect:Protocol Client ugu xaqiijiyo Authentication isagoo ku tiirsan Identity Provider.|ID Token:Xog sheegaysa Authentication oo loo soo saaray Client.|Audience:Cidda Token-ka loogu talagalay.|Issuer:Cidda soo saartay Token-ka.
~
Audit Logs & Access Reviews|Decision Log|Evidence|Review|Audit Timeline|7
Dib u dhis dhacdo adigoo kala saaraya waxa Log-ku caddaynayo iyo waxa weli u baahan baaritaan.
09:00 waxaa la xaqiijiyey Login-ka S17. 09:02 waxaa la oggolaaday Read R7. 09:03 waxaa la diiday Read R8. Ma soo gabagabayn kartaa in S17 akhriyey R8?|Audit Log waa diiwaan loo adeegsado in dib loogu eego hawlaha iyo go’aannada. Saddexdan dhacdo waxay tilmaamayaan Login iyo laba go’aan oo kala duwan.
Diiwaanka ku dar waqtiga leh Time Zone, Account ID, Action, Resource ID, go’aanka iyo Reason Code. Correlation ID wuxuu kuu oggolaanayaa inaad la xiriiriso go’aanka iyo diiwaanka adeegga bixiyey jawaabta.|Allow wuxuu caddaynayaa in Policy-gu oggolaaday. Si aad u ogaato in xogtu ka baxday Server-ka, eeg diiwaanka Response-ka la xiriira. Taasina kaligeed ma sheegayso in qofku indhihiisa ku akhriyey.
Access Review wuxuu weydiinayaa haddii Permissions-ka maanta jira weli shaqada ku habboon yihiin. Isbarbar dhig Roles, waqtiga ay dhacayaan iyo shaqada qofka. Ma jiro sabab Login kasta loogu kaydiyo Token ama Password.|Xaddid cidda akhrin karta Logs, ilaali saxnaantooda oo raac muddada kaydinta ee hay’adda. Marka xog kaa maqan tahay si cad ugu qor Report-ka.
Maxaa u dhexeeya go’aanka Allow iyo Response la diray?|Maxaa caddayn dheeraad ah u noqon kara Request-ka 09:03?
Dooro dhacdo. Raac Correlation ID oo kala saar go’aanka Policy iyo jawaabta la hayo.
Log-gu wuxuu leeyahay Read R8 Deny. Maxaa hadda la xaqiijiyey?|Policy ayaa diiday Request-kan|Qofka ayaa akhriyey R8|Dhammaan Requests waa la diiday|0|Go’aanka hal Request ayaa la diiwaangeliyey. Natiijo kale waxay u baahan tahay caddayn dheeraad ah.
Audit Log:Diiwaan dib loogu eegi karo dhacdooyin iyo go’aanno.|Correlation ID:Qiime isku xira diiwaanno hal hawl la xiriira.|Access Review:Dib u eegista baahida Permissions hadda jira.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=iamRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const iamOptions=[
['Record|Valid|Invalid','Identity|Verified|Pending'],
['Account|S17|S42','Email|Original|Updated'],
['Stage|Student|Library job|Job ended|Left campus','Action|View grades|Lend book'],
['First|Password|Security Key','Second|PIN|Security Key'],
['Challenge|Fresh|Used','Origin|Expected|Different'],
['Recovery Code|Unused|Used|Missing','Second check|Verified|Pending'],
['Cookie|Sent|Missing','Session|Active|Revoked|Expired'],
['Last activity|09:30|09:45','Request|09:49|09:55|10:00','Logout at 09:48|No|Yes'],
['Action|Read receipt|Change email','Proof|Password|MFA · 2 min|MFA · 1 hour'],
['Subject|S17|S42','Resource|R7|R8','Action|Read|Delete'],
['Role|Assistant|Clerk|Auditor','Action|Read|Issue|Export'],
['Report|Finance|Library','Device|Managed|Unmanaged|Unknown'],
['Scope|Read|Write|Both','Action|Read|Write'],
['Token|ID Token|Access Token','Destination|Library App|Schedule API'],
['Event · UTC|09:00|09:02|09:03']
].map(row=>row.map(t=>t.split('|')))
let iamPick=[0,0,0],iamGuess=-1
function iamReset(){iamPick=[0,0,0];iamGuess=-1}
function iamSet(q,v){iamPick[q]=v;iamGuess=-1;draw()}
function iamLab(j){
return '<p>'+iamCourse[j].tip+'</p>'+iamOptions[j].map(([t,...opts],q)=>'<small>'+t+'</small><div class="switches">'+opts.map((v,k)=>btn('iamSet('+q+','+k+')',v,'outline '+(iamPick[q]===k?'active':''))).join('')+'</div>').join('')+'<div class="switches">'+btn('iamReset();draw()','Reset')+'</div><small>Simulation · Xogta halkan waa tusaale keliya.</small>'
}
const iamMatrix=[[1,0,0],[1,1,0],[1,0,1]]
function iamModel(j,p){
let [a,b,c]=p,[x,y,z]=iamOptions[j].map((o,t)=>o[1+p[t]])
switch(j){
case 0:return [['Record valid',!a],['Identity verified',!b],'Labada hubin waa in la dhammaystiraa ka hor Enrollment.']
case 1:return [['Account',x],['Email',b?'Updated':'Original'],['R7 owner = Account',!a],'Milkiilaha R7 waa S17 xitaa marka Email la beddelo.']
case 2:return [['Stage',x],['Account active',a!==3],['Required role',b?a===1:a!==3],b?'Lend book waxaa loo baahan yahay Role-ka Library-ga ee shaqada ku meelgaarka ah.':'View grades waxaa loo baahan yahay ardaynimo firfircoon.']
case 3:return [['First factor',a?'Possession':'Knowledge'],['Second factor',b?'Possession':'Knowledge'],['Two factor types',a!==b],'Lab-ku wuxuu qiimeeyaa in labada caddayn ay buuxinayaan shuruudda MFA. PIN iyo Password waa isla nooc.']
case 4:return [['Expected RP','portal.example'],['Fresh challenge',!a],['Origin matches',!b],'Jawaabtu waa inay ku xirnaataa hawshan iyo Origin-ka la oggol yahay.']
case 5:return [['Recovery Code',x],['Unused code',!a],['Second check',!b],'Haddii shuruuduhu maqan yihiin, adeegso hannaanka dib loogu hubiyo aqoonsiga.']
case 6:return [['Cookie sent',!a],['Session active',!b],'Cookie waa tixraac. Server-ku waa inuu hayaa Session ansax ah.']
case 7:return [['Idle limit',a?'10:05':'09:50'],['Absolute limit','10:00'],['Before both limits',b<(a?2:1)],['No logout',!c],'Request-ku waa inuu ka horreeyaa labada xad isla markaana aanu Logout dhicin.']
case 8:return [['Action',x],['Proof',y],['Proof sufficient',!a||b===1],'Beddelka Email wuxuu u baahan yahay MFA cusub oo aan ka weynayn shan daqiiqo.']
case 9:return [['Owner',b?'S42':'S17'],['Subject = Owner',a===b],['Read only',!c],'Read wuxuu ku kooban yahay milkiilaha. Ardaygu ma haysto Delete Permission.']
case 10:return [['Role',x],['Action',y],['Permission granted',!!iamMatrix[a][b]],'Akhri safka Role-ka iyo tiirka hawsha. Calaamadda ✓ waxay tilmaamaysaa Permission jirta.']
case 11:return [['Role','Finance Auditor'],['Same department',!a],['Device managed',!b],b===2?'Xaaladda Device-ka lama hayo. Sug xog lagu kalsoonaan karo.':'Labada shuruudood waa inay wada sax yihiin si Export loo oggolaado.']
case 12:return [['Granted',a===2?'read + write':'schedule.'+x.toLowerCase()],['Action',y],['In scope',a===2||a===b],'Read iyo Write waa laba awoodood oo kala gaar ah. Xeerka milkiilaha weli waa la hubiyaa.']
case 13:return [['Token',x],['Audience',a?'Schedule API':'Library App'],['Destination',y],['Purpose matches',a===b],'ID Token wuxuu u socdaa Client-ka. Access Token-kan waxaa loogu talagalay API-ga jadwalka.']
case 14:return [['Correlation ID','C'+(71+a)],['Subject','S17'],['Action',['Login','Read R7','Read R8'][a]],['Response log',['Session created','200 · 412 bytes','Unavailable'][a]],['Policy accepted',a!==2],['Waxaa la sameeyey Session. Xogta Receipt weli lama dalban.','Server-ku wuxuu diiwaangeliyey jawaab iyo tirada Bytes. Ma ogin in ardaygu akhriyey.','Milkiilaha R8 waa S42. Waxaa la hayaa Deny. Diiwaanka Response-ka lama hayo.'][a]]
}}
const iamBonus=['Receipt R7 ayaa laba jeer loo diiwaangeliyey. Waaxdu waxay bilowday Refund. Shaqaale F1 ayaa diyaariyey codsiga. F1 wuxuu sidoo kale si ku meelgaar ah u leeyahay Approver Role.|Separation of Duties waa kala qaybinta hawl muhiim ah si qof keliya aanu u wada samayn dhammaan go’aannada muhiimka ah.', 'Hal hab ayaa ka hortaga in qof loo wada qoondeeyo laba Roles oo aan is waafaqi karin. Waxaa loo yaqaan Static Separation of Duties. Hab kale wuxuu eegaa hawsha gaarka ah iyo cidda hore uga qayb qaadatay.|Tusaalahan qofku wuu yeelan karaa laba Roles, laakiin ma ansixin karo Refund uu isagu diyaariyey. Server-ku wuxuu hubiyaa Approver Permission iyo in reviewer_id ka duwan yahay creator_id.', 'Sidoo kale hubi in codsigu weli yahay Pending. Haddii mar hore la ansixiyey, go’aan labaad looma baahna. Hubinta iyo beddelidda xaaladda waa in si wadajir ah loo fuliyo, sidii Transactions ee Module 05.|Ku dar diiwaanka cidda diyaarisay, cidda go’aanka gaartay, waqtiga iyo natiijada. Tani waxay sahlaysaa in go’aanka dib loo eego.']
function iamGuessNow(g){iamGuess=g;draw()}
function iamPanel(j){
const rows=iamModel(j,iamPick),note=rows.pop(),ok=rows.every(r=>r[1]!==false),shown=iamGuess!==-1
if(!shown){
const prompts=['Create account?','Link to R7?','Permit action?','MFA satisfied?','Accept response?','Approve recovery?','Accept session?','Session valid?','Proof sufficient?','Permit request?','Grant permission?','Allow export?','Within scope?','Correct destination?','Policy accepted?']
const context=['Enrollment policy','R7 → S17','Student / Library','Distinct factor types','portal.example','Two required checks','Server-side session','09:00 → 10:00 · 20 min idle','MFA ≤ 5 min for changes','R7 → S17 · R8 → S42','Role permissions','Finance + Managed','Schedule API','Library · ID / API · Access','R7 → S17 · R8 → S42']
const raw=iamOptions[j].map((o,q)=>[o[0],o[iamPick[q]+1]])
if(j===14)raw.push(rows[2],rows[3])
rows.splice(0,rows.length,['Context',context[j]],...raw,['Decision',prompts[j]])
}
let matrix=j===10?'<table class="iamGrid"><thead><tr><th>Role</th><th>Read</th><th>Issue</th><th>Export</th></tr></thead><tbody>'+iamMatrix.map((r,t)=>'<tr><th>'+iamOptions[10][0][t+1]+'</th>'+r.map((v,q)=>'<td class="'+(iamPick[0]===t&&iamPick[1]===q?'focus':'')+'">'+(v?'✓':'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table>':''
return '<div class="webConsole seal iamPanel"><h3>'+iamCourse[j].h[3]+' <small> / Simulation</small></h3>'+matrix+rows.map(([t,v])=>'<div class="secLine"><b>'+t+'</b><code class="'+(typeof v==='boolean'?(v?'pass':'fail'):'')+'">'+(typeof v==='boolean'?v?'✓ Pass':'× Fail':v)+'</code></div>').join('')+'<div class="iamCall" aria-live="polite">'+(shown?'<strong class="'+(ok?'pass':'fail')+'">'+(ok?'✓ Allow':'× Deny')+'</strong> · '+(iamGuess===Number(ok)?'Waad saxday. ':'Dib u eeg shuruudaha. ')+note:'<b>Saadaali go’aanka</b><div>'+btn('iamGuessNow(1)','Allow')+btn('iamGuessNow(0)','Deny')+'</div>')+'</div></div>'
}
const iamPaths=['Applicant|Evidence|Account','S17|Account ID|R7','Student|Library|Exit','Password|Security Key|MFA','Challenge|Authenticator|Signature','Lost device|Recovery Code|New device','Browser|Cookie|Session','09:00|Last activity|Timeout','Session|Fresh MFA|Update','S17|Owner check|Receipt','Account|Role|Permission','Finance|Managed device|Export','Calendar App|Consent|Schedule API','Campus IdP|ID Token|Library App','Request|Policy|Audit Log']
function iamScene(j,k){
if(k===3)return iamPanel(j)
const nodes=iamPaths[j].split('|'),coords=[[130,248],[380,155],[630,248]],shade=['#8ee2c0','#ffcf65','#adc4ff'][j%3]
const badge=rect(-53,-90,106,87,cream,10)+rect(-53,-90,106,22,shade,8)+rect(-15,-99,30,16,ink,5)+rect(-41,-55,28,39,shade,4)+rep(3,r=>rect(-5,-54+r*14,42-r*6,4,ink))
const key=circ(-23,-55,30,gold)+rect(-5,-65,64,21,gold,5)+path('M28 -45v13h10v-13M45 -45v9h10v-9',gold)+circ(-30,-55,10,cream)
const clock=circ(0,-53,48,shade)+circ(0,-53,40,cream)+path('M0 -85V-53L23 -39','none','stroke-width="5"')+circ(0,-53,4,ink)
const sheet=rect(-43,-100,86,106,cream,7)+rect(-32,-88,64,14,shade,3)+rep(3,r=>g(-27,-57+r*20,rect(-5,-5,10,10,shade)+path('M10 0h45')))
const board=rect(-56,-91,112,75,ink,8)+rect(-49,-84,98,60,'#dce6ff',5)+path('M-10 -16L-17 -4H17L10 -16Z',cream)+txt(0,-47,['ID','S17','Role','MFA','RP','Code','SID','TTL','MFA','R7','RBAC','ABAC','API','SSO','Log'][j],21)
const shapes=[badge,key,clock,sheet,board,rack()],order=[[0,3,4],[0,4,3],[0,4,2],[4,1,0],[5,1,3],[4,1,4],[4,3,5],[2,4,2],[0,1,4],[0,4,3],[0,3,1],[0,4,3],[4,3,5],[5,0,4],[4,5,3]][j]
return svg(cloud(63,86,.65)+cloud(607,87,.8)+cable(...coords[0],...coords[1])+cable(...coords[1],...coords[2])+coords.map(([x,y],z)=>g(x,y,base(86,k===z)+'<g class="float">'+shapes[order[z]]+'</g>')+label(x,y+84,nodes[z],k===z)).join('')+label(380,424,iamCourse[j].h[k]||'Knowledge Check',false))
}
const iamCase=[
['The missing receipt','09:00 UTC · S17 Login ✓. 09:02 · C72 Read R7 Allow. 09:03 · C73 Read R8 Deny. Milkiilaha R8 waa S42. Maxay xogtani taageeraysaa?','Login-ku wuu fashilmay|Xeerka milkiilaha ayaa diiday C73|S17 wuu akhriyey R8',1,'Kala saar Login-ka S17 iyo Authorization-ka Request kasta.'],
['Response evidence','C72 wuxuu leeyahay 200 iyo 412 Bytes. C73 ma laha Response Log. Maxaad ku qori lahayd Report-ka?','C73 waa la diiday, balse Response-ka lama hayo|C73 wuxuu celiyey 412 Bytes|S17 ayaa arkay labada Receipts',0,'Correlation ID kasta u raac diiwaankiisa. Ha u wareejin caddaynta C72 dhacdada C73.'],
['Expired role','Shaqadii Library-ga ee S17 shalay ayay dhammaatay. Wuxuu weli haystaa Lend book. Maxaad saxaysaa?','Jooji waxbarashadiisa|Sii hay awoodda ilaa sanadka soo socda|Ka saar Role-ka shaqada oo hubi Sessions-ka',2,'Ilaali adeegyada ardayga ee weli loo baahan yahay. Dib u eeg in isbeddelku dhaqan galay.'],
['Calendar consent','S17 wuxuu codsaday Calendar App soo bandhiga jadwalka oo keliya. Dooro Scope ku habboon.','schedule.write|schedule.read|Labada Scopes',1,'Oggolow akhriska jadwalka oo keliya. API-gu waa inuu weli hubiyaa milkiilaha.'],
['Refund approval','F1 ayaa diyaariyey Refund. F1 iyo F2 waa Approvers. F3 waa Clerk. Refund waa Pending. Dooro qof buuxinaya Separation of Duties.','F2|F1|F3',0,'F2 wuxuu leeyahay Role loo baahan yahay, waana qof ka duwan F1.']
]
const iamFields=['Evidence','Missing Evidence','Access Changes']
function iamProject(s=0){
if(s===5){
state.iamPass=true;persist();sidebar()
pop('Access Review Report','<p>Qor waxa C72 iyo C73 caddeeyeen, waxa weli maqan iyo sida aad u hubin lahayd in Role-kii hore laga saaray. Adeegso xogta tijaabada oo keliya. Qoraalkaagu wuxuu ku kaydsan yahay Browser-kan.</p>'+iamFields.map((t,q)=>'<label>'+t+'<textarea id="iamField'+q+'" rows="3"></textarea></label>').join('')+btn('iamDownload()','Download Report','primary')+btn('iamProject()','Retry'))
iamFields.forEach((_,q)=>{let t=el('iamField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}});return}
const r=iamCase[s]
pop('The Access Review','<small>Decision '+(s+1)+' / 5</small><progress max="5" value="'+(s+1)+'"></progress><h3>'+r[0]+'</h3>'+(s===4?'<details><summary>Separation of Duties</summary>'+iamBonus.map(t=>'<p>'+t.replaceAll('|','</p><p>')+'</p>').join('')+'</details><p>Qofka diyaariyey Refund ma ansixin karo isla codsigaas.</p>':'')+'<p>'+r[1]+'</p>'+r[2].split('|').map((v,q)=>btn('iamJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="iamResult" role="status"></div>')
}
function iamJudge(s,q){let r=iamCase[s],ok=q===r[3];el('iamResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[4]+'</p>'+(ok?btn('iamProject('+(s+1)+')',s===4?'Write Report':'Continue','primary'):'')}
function iamDownload(){
let a=document.createElement('a');a.download='Access-Review.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Access Review\n\n'+iamFields.map((t,q)=>t+'\n'+(state['iamField'+q]||'')).join('\n\n')+'\n\nDecision Review\n'+iamCase.map(r=>r[0]+' — '+r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
