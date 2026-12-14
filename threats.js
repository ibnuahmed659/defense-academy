chapters.push('Threat Actors','Social Engineering','Malware Fundamentals','Detection & Triage','Incident Response')
const threatRef=refs.length
refs.push(...[["NIST · Risk Assessments","https://csrc.nist.gov/pubs/sp/800/30/r1/final"],["CISA · Insider Threat","https://www.cisa.gov/topics/physical-security/insider-threat-mitigation"],["FTC · Phishing","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"],["FBI · Business Email Compromise","https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-scams-and-crimes/business-email-compromise"],["NIST · Malware Prevention","https://csrc.nist.gov/pubs/sp/800/83/r1/final"],["CISA · Ransomware Guide","https://www.cisa.gov/sites/default/files/2023-06/stopransomware_guide_508c.pdf"],["NIST · Incident Response","https://csrc.nist.gov/pubs/sp/800/61/r3/final"],["OWASP · Logging","https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"],["FTC · QR Codes","https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information"]])
const threatCourse=`Threats, Actors & Assets|An Unusual Request|Possible Harm|What We Know|Evidence Sorter|0
Kala saar waxa la ilaalinayo, waxa dhacay iyo cidda laga yaabo inay ka dambaysay.
Module 07 wuxuu ku dhammaaday Request C73. Account-ka S17 ayaa dalbaday Receipt R8 oo uu leeyahay S42. Portal-ku wuxuu qoray Deny. Subaxdii xigtay waxaa xafiiska soo gaaray su’aal ah in ardaygu isku dayey inuu akhriyo xog qof kale. Maxaad uga jawaabi kartaa Log-kaas keliya?|Asset waa wax ay hay’addu qiime u leedahay. Halkan waxaa qiimo leh xogta lacagta, saxnaanta Receipt-ka iyo awoodda ardaygu ugu baahan yahay inuu ku diiwaangashado.
Threat waa xaalad ama dhacdo waxyeello keeni karta. In xogta R8 ay gaarto cid aan loo oggolayn waa Threat. Threat Actor waa qof ama koox fal waxyeello leh ka dambayn karta. Account ID wuxuu tilmaamayaa Account lagu diiwaangeliyey hawsha.|Kala saar meesha xogtu ka timid iyo waxa ay caddayn karto. Policy Log wuxuu sheegay go’aan. Diiwaanka Response-ka ayaa laga yaabaa inuu muujiyo waxa loo celiyey Browser-ka.
Waxaa suuragal ah in Link hore uu tixraac khaldan lahaa ama in qof uu si ula kac ah u dalbaday R8. Labadaba baaritaan ayaa loo baahan yahay. Xogta hadda jirta kama dooran karto midkood.|Markaad qorayso Report, ku bilow dhacdada la arkay. Xus C73 iyo waqtiga. Dabadeed sheeg waxa weli maqan. Sidaas ayaad u ilaalinaysaa saxnaanta Report-ka iyo sumcadda qofka.
Maxaa kaaga baahan caddayn dheeraad ah marka aad aragto Account ID?|Qor hal su’aal oo aad uga jawaabi karto Response Log.
Kala saar saddexda kaadh. Mid kasta dooro nooca uu yahay.
Maxaa si toos ah looga og yahay C73?|S17 ayaa xog xaday|Policy ayaa diiday Read R8|Qof ayaa beddelay R8|1|Deny wuxuu tilmaamayaa go’aan gaar ah. Sababta qofka ku dhalisay codsiga weli lama oga.
Asset:Wax hay’addu qiime u leedahay.|Threat Actor:Qof ama koox sababi karta fal waxyeello leh.|Evidence:Xog lagu taageeri karo go’aan ama sheegasho.
~
Motives & Attribution|Competing Explanations|Intent|Confidence|Hypothesis Board|0
Qiimee waxa taageeraya sharaxaad suurtagal ah iyo waxa aan weli ku filnayn aqoonsiga Threat Actor.
Waaxdu waxay heshay saddex warbixin. Mid waxay ku saabsan tahay dalab lacag, mid xog cilmiyeed, midna adeeg istaagay. Saddexduba waxay saamayn karaan jaamacadda, laakiin su’aalaha baaritaanku way kala duwan yihiin.|Cybercrime waxaa badanaa ka dambeeya faa’iido dhaqaale. Espionage waxaa lagu raadiyaa xog qiimo gaar ah leh. Hacktivism waxaa lala xiriirin karaa farriin bulsho ama siyaasadeed. Ujeeddooyinku way is dhex geli karaan.
Motive waa waxa la doonayo in la gaaro. Capability waa awoodda lagu fulin karo hawsha. Opportunity waa duruufda suurtagelin karta. Qof heli karay xog ma aha in si toos ah loogu tiriyo cidda falka geysatay.|Attribution waa qiimaynta cidda ka dambaysay dhacdo. Hal cinwaan IP ah waxaa wada adeegsan kara dad badan. Magac lagu saxiixay farriin qof kale ayaa adeegsan kara.
Hypothesis waa sharaxaad la tijaabin karo. Haddii dalabka lacagtu sharxo dhacdada, raadi xiriir u dhexeeya dalabka iyo diiwaanka lacag bixinta. Is weydii xogtee kaa dhigi lahayd inaad beddesho fikraddaada.|Confidence waxay ku xiran tahay tayada iyo madaxbannaanida Evidence-ka. Saddex Email oo isla farriin soo gudbinaya waxay weli yeelan karaan hal il.
Maxaa kuu kala saaraya Motive iyo cidda falka geysatay?|Maxaa dhacaya haddii saddex Report laga soo guuriyey isla Email?
Dooro sharraxaadda ay xogtu taageerayso. Tixgeli waxa ka maqan kaadh kasta.
Saddex qof ayaa isku farriin soo gudbiyey. Immisa ilood oo asal ah ayaa la hubiyey?|Hal|Saddex|Lix|0|Gudbin badan kaligeed ma abuureyso ilo madax bannaan.
Attribution:Qiimaynta cidda ka dambaysay dhacdo.|Hypothesis:Sharaxaad lagu tijaabin karo caddayn.|Confidence:Heerka kalsoonida lagu qabo qiimayn.
~
Insider Risk & Third Parties|Trusted Access|Unintended Harm|Access Review|Access History|1
Kala saar khalad dhacay, awood aan loo baahnayn iyo fal ula kac ah.
Shaqaale ayaa Report u diray waax khaldan. Qof kale ayaa weli haysta Role hore. Shirkad jaamacadda u qabata adeeg ayaa dhammeystay heshiiskii, laakiin Account-keedu weli wuu shaqaynayaa. Xaggee dhibaatadu ka bilaabatay mid kasta?|Insider Risk wuxuu la xiriiraa awood ama aqoon qof ka helay xiriirka uu hay’adda la leeyahay. Waxaa ku jiri kara shaqaale iyo Contractor la siiyey awood gudaha ah.
Qof si kama’ ah u doortay cinwaan khaldan wuxuu keeni karaa Data Exposure. Qof si ula kac ah u gudbiyey xog isaguna wuxuu keeni karaa isla natiijada. Saamaynta isku midka ahi ma caddeyso in ujeeddadu isku mid ahayd.|Third Party waa hay’ad kale oo adeeg bixisa. Go’aami qofka masuulka ka ah Account kasta, hawsha loo oggolaaday iyo maalinta ay baahidu dhammaanayso.
Marka dhacdo la soo sheego, xaddid xogta sii faafaysa sida ay xeerarka hay’addu qabaan. Diiwaangeli waqtiga iyo cidda ay xogtu gaartay. Ka taxaddar inaad eedayn ka hormariso xaqiiqada.|Dib ugu laabo Account Lifecycle ee Module 07. Isbarbar dhig taariikhda heshiiska, Role-ka hadda jira iyo go’aankii ugu dambeeyey ee Access Review.
Maxay yihiin laba sababood oo xog ugu gaari karto waax khaldan?|Qeex goorta dib loo eegayo Account shirkad adeeg bixisa.
Akhri dhacdada oo dooro hawsha mudnaanta leh. Ha qiyaasin ujeeddo aan la xaqiijin.
Heshiis wuu dhammaaday, Account wali waa Active. Maxaa la xaqiijiyey?|Xog baa la xaday|Qof baa si ula kac ah uga tagay|Gelitaan u baahan dib u eegis|2|Xaaladda Account-ka waa la arkay. Adeegsigiisa iyo ujeeddada ayaa u baahan xog dheeraad ah.
Insider Risk:Khatar ka iman karta cid xiriir la leh hay’adda.|Third Party:Hay’ad dibadeed oo ku lug leh adeeg ama xog.|Data Exposure:Xog la heli karo iyadoo aan loo oggolayn.
~
Phishing & Social Pressure|Unexpected Message|Pressure|Independent Check|Inbox Review|2
Aqoonso dalab u baahan in la hakiyo oo dooro hab madax bannaan oo lagu xaqiijiyo.
Arday ayaa helay Email sheegaya in Receipt-kiisu cilad leeyahay. Wuxuu ku soo beegmay maalintii ugu dambaysay ee diiwaangelinta. Maxaa ku adkayn kara inuu si deggan u qiimeeyo farriinta?|Social Engineering waa adeegsiga xiriirka dadka iyo kalsoonidooda si loogu riixo fal. Phishing waa farriin khiyaano leh oo isku dayaysa inay qofka ku qanciso inuu bixiyo xog ama sameeyo hawl.
Kala qaad saddex arrimood. Maxaa lagaa doonayaa? Maxay tahay cawaaqibka haddii aad fuliso? Xaggee si madax bannaan looga xaqiijin karaa? Degdeg, xil sare ama cabsi khasaaro waxay saameyn karaan go’aanka.|Email sax ah wuu degdegi karaa. Mid khiyaano lehna luqaddiisu aad bay u hagaagsanaan kartaa. Hal calaamad looma adeegsan karo in farriin dhan lagu xukumo.
Portal-ka ka fur Bookmark aad horay u xaqiijisay. Haddii arrintu weli mugdi ku jirto, kala xiriir waaxda lambarka ku jira Directory-ga rasmiga ah. Ka fogow inaad xaqiijinta ku tiirsanaato xogta isla farriinta ku jirta.|Haddii qof hore u falceliyey, ku dhiirrigeli inuu si dhaqso ah u sheego waxa dhacay. Cabsida canaantu waxay dib u dhigi kartaa helidda xog muhiim ah.
Maxaa waqtiga kama dambaysta ahi ka beddeli karaa go’aanka?|Soo jeedi hab lagu xaqiijiyo arrinta haddii Email la heli waayo.
Kaadhadhku waa soo koobid farriimo. Dooro tallaabada ku habboon xogta hadda jirta.
Xaggee ayaad si madax bannaan uga hubin kartaa arrinta?|Lambarka farriintu keentay|Portal hore loo xaqiijiyey|Reply isla farriinta|1|Portal-ka hore loo yiqiin wuxuu kuu siinayaa marin ka madax bannaan farriinta.
Social Engineering:Ku riixidda qof hawl iyadoo laga faa’iidaysanayo kalsooni ama cadaadis.|Phishing:Farriin khiyaano leh oo qofka ku boorrisa fal ama bixinta xog.|Bookmark:Tixraac Browser lagu kaydiyey.
~
Smishing, Vishing & QR Codes|Three Channels|Destination|Safe Contact|Channel Switch|8
Dooro meel lagu kalsoon yahay marka dalabku ka yimaado SMS, wicitaan ama QR Code.
SMS, wicitaan iyo boorar la dhejiyey dhammaantood waxay kuu gudbin karaan dalab isku mid ah. Habka farriintu kuu soo gaartay iyo meesha laguugu yeerayo waa laba arrimood oo kala duwan.|Smishing waa Phishing ku yimaada SMS. Vishing wuxuu adeegsadaa cod ama wicitaan. QR Code wuxuu matali karaa qoraal, URL ama xog kale oo qalab akhrin karo.
Markaad eegto boorar, magaca ku qoran warqadda iyo halka QR Code kuu tilmaamayo waxaa laga yaabaa inay kala duwan yihiin. Haddii qalabku ku tuso URL, eeg Hostname-ka ka hor intaadan sii socon. Haddii aad shaki qabto, adeegga si toos ah uga fur App-ka la yaqaan.|Caller ID wuxuu muujin karaa magac aad taqaan. Haddii wicitaan lama filaan ahi dalbado Code gaar kuu ah, jooji wada hadalka oo waaxda ka wac lambar aad hore u taqaanay.
Marin labaad wuxuu faa’iido leeyahay marka uu ka madax bannaan yahay kii hore. SMS-ka ku jira lambar cusub oo dib loogu waco wuxuu weli ka yimid isla farriintii.|Haddii QR Code lagu arkay goob dadweyne oo aad ka shakiday, sheeg halka uu ku dheggan yahay si maamulka goobtu u hubiyo. Uma baahnid inaad booqato meesha uu tilmaamayo.
Waa maxay farqiga u dhexeeya Caller ID iyo aqoonsi la xaqiijiyey?|Maxaa Bookmarks ama Directory rasmi ah ka dhiga marin ka madax bannaan SMS?
Kala saar nooca farriinta. Kadib akhri sida aad go’aanka u xaqiijin lahayd.
QR Code ma caddaynayaa in meesha uu tilmaamayo lagu kalsoonaan karo?|Maya, waa hab xog lagu matalo|Haa, haddii uu daabacan yahay|Haa, haddii uu weyn yahay|0|Meesha uu tilmaamayo waxay u baahan tahay hubin gaar ah.
Smishing:Phishing adeegsada SMS.|Vishing:Khiyaano ku salaysan cod ama wicitaan.|QR Code:Hab xog loogu matalo calaamado laba jiho leh.
~
Business Email Compromise|Payment Change|Call Back|Dual Approval|Payment Desk|3
Qiimee isbeddelka Payment Details adigoo kala saaraya xaqiijinta codsiga iyo ansixinta lacagta.
Shirkadda jaamacadda u keenta qalabka ayaa soo dirtay Invoice. Lambarka Invoice-ka iyo lacagta waa kuwii la filayey, balse Account-ka lacagta loo dirayo wuu is beddelay. Xogtee ayaad u baahan tahay inaad si gaar ah u xaqiijiso?|Business Email Compromise ama BEC waa khiyaano adeegsan karta Email ganacsi ama iska dhigid si loo beddelo habka lacag ama xog loo gudbiyo.
Invoice sax ah iyo Payment Details sax ah waa laba sheegasho oo kala duwan. Waaxda Finance waxay marka hore hakisaa beddelka. Shaqaale ayaa adeegsanaya xiriir hore uga jiray diiwaanka shirkadda si uu u hubiyo dalabka.|Dual Approval wuxuu u baahan yahay qof labaad oo awood u leh go’aanka. Qofka labaad waa inuu arkaa natiijada xaqiijinta. Haddii labaduba ku tiirsan yihiin hal Email oo keliya, shakigii asalka ahaa wali wuu jiraa.
Haddii wareejin hore u dhacday oo khalad la tuhmo, la xiriir Bank-ga sida ugu dhakhsaha badan adigoo adeegsanaya xiriirkiisa rasmiga ah. Isla waqtigaas wargeli kooxda ku shaqada leh oo ilaali diiwaannada.|Lab-ku wuxuu leeyahay xeer jaamacadeed. Isbeddel kasta wuxuu u baahan yahay xaqiijin madax bannaan iyo laba qof oo kala duwan. Labadaas shuruudood midna lagama boodi karo.
Maxay magaca shirkadda iyo Invoice ID keliya kuu caddayn waayeen?|Qor waxa shaqaalaha labaad u baahan yahay inuu arko.
Dooro tallaabada ugu horreysa ee ku habboon marxaladda lacag bixinta.
Waa maxay sababta loo adeegsanayo lambarkii hore ee shirkadda?|Si hawshu u dheeraato|Si Invoice loo tirtiro|Si isbeddelka meel kale looga xaqiijiyo|2|Diiwaankii hore wuxuu siinayaa Finance marin aan ku xirnayn Email-ka cusub.
Business Email Compromise:Khiyaano adeegsanaysa xiriir ganacsi si lacag ama xog loo leexiyo.|Dual Approval:Go’aan u baahan laba qof oo kala duwan.
~
Malware Classification|Program|Behavior|Classification|Behavior Cards|4
Sharax sababta hal Malware uu uga tirsanaan karo in ka badan hal nooc.
Shaqaale ayaa helay digniin ku saabsan Software loo soo bandhigay inuu yahay qalab akhrinaya Documents. Warbixintu waxay sheegtay in Software-ku si qarsoodi ah u ururiyey xog. Haddii qof ku tilmaamo Trojan mid kalena ku tilmaamo Spyware, ma is khilaafeen?|Malware waa Software loo sameeyey inuu fuliyo hawlo waxyeello leh. Magaca nooca waxaa mararka qaar lagu saleeyaa sida uu isu muujiyo, marna sida uu u faafo ama shaqada uu qabto.
Virus wuxuu ku xirmaa wax kale sida File ama Program si uu u tarmo. Worm wuxuu awood u leeyahay inuu iskii ugu sii faafo Systems kale. Trojan wuxuu iska soo bandhigaa hawl la doonayo isagoo wata hawl kale oo qarsoon.|Spyware wuxuu ururiyaa xog si qarsoodi ah. Ransomware waxaa lagu gartaa baad ku xiran xog ama adeeg laga hor istaagay isticmaalihiisa. Labada magac waxay tilmaamayaan ujeeddo ama saameyn.
Warbixinta tusaalaha koowaad waxaa lagu tilmaami karaa Trojan marka la eegayo sida Software-ku isu soo bandhigay, iyo Spyware marka la eegayo shaqada la xaqiijiyey.|Kala saar waxa warbixintu sheegtay iyo waxa laga yaabo inuu Software-ku sameeyo. Haddii aadan hayn caddayn muujinaysa isfaafin, ha ku darin go’aankaaga.
Maxay laba magac mararka qaar ugu wada saxnaan karaan hal Program?|Nooca faafidda iyo saamaynta xogta u kala qor laba sadar.
Warbixin kasta waxay xoogga saaraysaa hal sifo. Dooro erayga sida dhow u qeexaya.
Kee tilmaamaya Software iskii ugu faafi kara Systems kale?|Worm|Trojan|Spyware|0|Worm waxaa lagu kala gartaa awoodda isfaafinta.
Malware:Software loo sameeyey hawl waxyeello leh.|Virus:Malware ku tarma isagoo ku xirma wax kale.|Worm:Malware awood u leh isfaafin.|Trojan:Software qariya hawl waxyeello leh isagoo isu ekaysiinaya wax la doonayo.|Spyware:Software si qarsoodi ah u ururiya xog.
~
Delivery, Execution & Impact|Delivery|Execution|Impact|Event Ladder|4
Xaddid sheegashadaada adigoo raacaya marxaladda ugu dambaysa ee Evidence-ku taageerayo.
Mail Gateway wuxuu diiwaangeliyey in Attachment gaaray Inbox. Endpoint-ku wuxuu sheegay in File la kaydiyey. Maamulka ayaa ku weydiiyey in Program-kaasi shaqeeyey. Maxaa kaa maqan?|Delivery wuxuu ka hadlayaa halka shaygu gaaray. Execution wuxuu ka hadlayaa in Code la fuliyey. Impact wuxuu ka hadlayaa waxa ku dhacay xogta, adeegga ama qofka.
Diiwaanka Email wuxuu xoojin karaa Delivery. Process Event oo isla qalabka iyo isla File-ka la xiriira wuxuu taageeri karaa Execution. Warbixin sheegaysa in Files muhiim ahi aanay furmayn waxay taageeri kartaa Impact ku dhacay adeegga.|Hash-ka Module 06 wuxuu kaa caawin karaa inaad kala garato laba Files oo magac wadaaga. Isku ekaanshaha Hash kaligiis ma caddeeyo goorta File la furay ama hawsha uu fuliyey.
Mararka qaar qalabku ma diiwaangeliyo dhammaan hawlaha. Haddii Endpoint-ku uusan waqtigaas soo dirayn dhacdooyin, maqnaanshaha Process Event ma caddeyn karo in waxba dhicin.|Ku qor Report-ka marxaladda la hubiyey iyo waxa xiga ee aan la xaqiijin. Haddii adeeggu istaagay, caddaynta sababta weli waxay u baahan kartaa baaritaan.
Maxaa kuu kala saaraya File la kaydiyey iyo Code la fuliyey?|Sidee ayaad u qori lahayd xaalad aan Endpoint Log la hayn?
Dooro marxaladda ugu dambaysa ee si cad loogu hayo Evidence. Ha furin wax File ah.
Mail Log wuxuu xaqiijiyey in Attachment gaaray Inbox. Maxaa la hubiyey?|Impact|Delivery|Execution|1|Inbox-ku wuxuu caddeynayaa gaarsiinta oo keliya.
Delivery:Marxaladda shay gaaro halka loo diray.|Execution:Dhacdo muujinaysa in Code la fuliyey.|Impact:Saamaynta dhacdo ku yeelato xog ama adeeg.|Endpoint:Qalab sida Laptop oo adeegyada la xiriira.
~
Ransomware & Backups|Service Loss|Recovery Point|Restore Test|Recovery Clock|5
Xisaabi inta xog ee u baahan dib u dhis oo qiimee in Backup lagu soo celin karo adeeg.
Saacadda 11:00 ayaa xafiisku ogaaday in Files badan aan la furi karin. Waxaa sidoo kale soo baxday farriin dalbanaysa lacag. Xafiiska wuxuu hayaa laba Backups. Kee ayaa loo diyaarin karaa soo celin?|Ransomware wuxuu hor istaagi karaa isticmaalka xogta ama Systems-ka. Mararka qaar waxaa sidoo kale la sheegtaa in xog dibadda loo qaaday. Mid kasta oo ka mid ah sheegashooyinkaas u raadi caddayn u gaar ah.
Recovery Point Objective ama RPO waa muddada xog lumisteeda la aqbali karo. Haddii xogtii ugu dambaysay ee la soo celin karo tahay 09:30, hakadkuna bilaabmay 11:00, farqigu waa 90 daqiiqo. Marka RPO yahay 60 daqiiqo, farqigu wuxuu ka weyn yahay xadka 30 daqiiqo.|Recovery Time Objective ama RTO waa waqtiga loo qoondeeyey soo celinta adeegga. Backup cusub oo qaata waqti dheer inuu soo noqdo wuxuu buuxin karaa RPO isagoo dhaafaya RTO.
Backup gooni loo ilaaliyey iyo Restore Test lagu sameeyo meel ka soocan adeegga shaqaynaya waxay yareeyaan hubanti la’aanta. Hubi in nuqulku sax yahay, la furi karo, oo aysan ku jirin dhibaatada la baarayo.|Xogta ku dhex jirta farqiga waqtiga mararka qaar waxaa laga soo dhisi karaa Receipts kale. Sidaa darteed farqigu wuxuu muujinayaa xog halis ku jirta ilaa la dhammeeyo isbarbar dhigga.
Haddii Backup la qaaday 10:30, intee ayaa u dhexaysa 11:00?|Sidee Backup u buuxin karaa RPO laakiin u dhaafi karaa RTO?
Hakadku waa 11:00. RPO waa 60 daqiiqo. RTO waa 120 daqiiqo. Dooro xadka la dhaafay.
09:30 ilaa 11:00 waa imisa marka lagu cabbiro daqiiqado?|30|60|90|2|Hal saac iyo badh waa 90 daqiiqo.
Ransomware:Malware xannibi kara xog ama adeeg si lacag loo dalbado.|RPO:Xadka waqtiga xog lumisteeda la aqbali karo.|RTO:Waqtiga loogu talagalay in adeeg la soo celiyo.
~
Indicators & Context|A Signal|Baseline|Context|Signal Review|7
Qiimee calaamad adigoo barbar dhigaya hawsha caadiga ah ee qalabka.
Labada qalab ee Finance iyo Library waxay subaxdii 02:00 direen xog ka badan intii maalintii. Finance wuxuu waqtigaas leeyahay Backup jadwalaysan. Library shaqadiisu waxay ku dhammaataa 18:00. Labada dhacdo ma isku qiime baa?|Indicator waa calaamad la xiriiri karta dhacdo mudan baaritaan. Baseline wuxuu qeexaa waxa caadi ahaan ka dhaca qalab ama adeeg muddo la yaqaan.
Isbarbar dhig saacadda, qalabka, halka xogtu aaday iyo diiwaanka hawlaha loo oggolaaday. Qalab kasta u dooro Baseline ku habboon. Celceliska dhammaan jaamacadda wuxuu qarin karaa isbeddel gaaban oo waax keliya ka dhacay.|Haddii hawsha Finance ku beegantahay jadwalka laakiin halka xogtu aaday ay ka duwan tahay tii la ansixiyey, waqtiga keliya kama dhigi karo dhacdada mid la sharaxay.
Indicator of Compromise ama IOC wuxuu noqon karaa raad sida Hash lala xiriiriyey dhacdo waxyeello leh. Xusuusnow in raad File laga arkay aanu keligiis xaqiijin Execution.|U kala qor qiimaynta saddex qaybood. Waxa la filayey, waxa la arkay iyo halka farqigu yaal. Haddii diiwaanka qalabku maqan yahay, si cad u sheeg.
Maxaa Backup caadi uga dhigi kara hal qalab oo mid kale shaki uga abuuri kara?|Haddii jadwalku sax yahay balse meesha xogtu aaday cusub tahay, maxaad hubin lahayd?
Kala saar xaalad la sharaxay, mid u baahan baaritaan iyo mid aan xog ku filan laga hayn.
Maxaa Baseline looga baahan yahay?|In lagu fahmo isbeddelka marka loo eego hawshii caadiga ahayd|In dhammaan Alerts la tirtiro|In cid lagu eedeeyo|0|Baseline wuxuu bixiyaa xaaladda lagu fasirayo waxa la arkay.
Baseline:Hawlaha caadi ahaan laga filayo adeeg ama qalab.|IOC:Raad lala xiriirin karo dhacdo amni.|Indicator:Calaamad u baahan in xaaladdeeda lagu fasirto.
~
Alert Quality|The Alert|Ground Truth|False Positives|Detection Matrix|6
Kala saar True Positive, False Positive iyo False Negative marka natiijada baaritaanka la hayo.
System wuxuu soo saaray 12 Alerts. Dib u eegis ayaa xaqiijisay in 3 ka mid ahi la xiriireen dhacdadii la raadinayey. Sagaalka kale waxay ahaayeen hawlo loo oggolaaday. Ma ku filan tahay tirada 12 in lagu qiimeeyo tayada System-ka?|Alert waa digniin. Ground Truth halkan waa natiijada baaritaan madax bannaan oo lagu qiimeeyey in dhacdadii la raadinayey jirtay.
True Positive wuxuu dhacaa marka digniintu sax u qabato dhacdadii la raadinayey. False Positive waa digniin baxday iyadoo dhacdadaas la waayey. False Negative waa dhacdo jirtay oo aan digniin laga bixin. True Negative waa xaalad aan dhacdadu jirin oo aan digniin laga bixin.|Tusaalahan Precision waa 3 loo qaybiyey 12 oo ah 25%. Waxay ka jawaabaysaa inta digniinood ee sax ahayd.
Haddii baaritaan dheeraad ahi helo laba dhacdo oo kale oo digniin la’aan ku dhaafay, waxaa jiray shan dhacdo oo dhab ah. Recall waa 3 loo qaybiyey 5 oo ah 60%. Labada xisaabood isku tiro ma qaybsanayaan.|Marka aad aragto boqolkiiba, is weydii waxa hoosta laga qaybiyey iyo in xogta la hayaa matalayso dhammaan dhacdooyinka la qiimeeyey. Tirooyinkani waa tusaale cashar.
Maxaa Precision iyo Recall u kala duwan yihiin?|Immisa digniin oo khaldan ayaa tusaalaha ku jirta?
Matrix-ku wuxuu muujinayaa tirada dhacdooyinka tusaalaha. U bixi xaaladda la iftiimiyey magaca saxda ah.
Saddex Alert oo sax ah iyo sagaal khaldan. Precision waa imisa?|60%|25%|75%|1|Saddexda saxda ah ayaa loo qaybiyey 12-kii Alerts oo dhan.
False Positive:Digniin ku saabsan dhacdo aan jirin.|False Negative:Dhacdo jirtay oo aan digniin laga bixin.|Precision:Saamiga Alerts saxda ah ee dhammaan Alerts.|Recall:Saamiga dhacdooyinka dhabta ah ee la qabtay.
~
Incident Triage|Scope|Urgency|Priority|Priority Queue|6
Kala hormari dhacdooyin adigoo eegaya waxa saameyntu gaartay iyo in dhibaatadu sii socoto.
Hal Laptop ayaa soo saaray 40 Alerts oo ku saabsan isla File la xannibay. Dhinaca kale hal Report ayaa sheegaya in saddex waaxood aanay heli karin diiwaanka imtixaanka maanta. Kee ayaad marka hore u gudbin lahayd kooxda heeganka?|Triage waa habka ugu horreeya ee lagu kala qiimeeyo dhacdooyinka iyadoo waqtiga iyo awoodda kooxda la tixgelinayo.
Scope wuxuu tilmaamayaa inta qalab, Accounts ama adeeg ee saameyntu gaartay. Severity wuxuu ka tarjumayaa baaxadda waxyeellada. Urgency wuxuu eegaa sida ugu dhaqsaha badan ee go’aan loogu baahan yahay.|Jaamacaddan P1 waxay u qoondeysaa adeeg muhiim ah oo hadda istaagay ama waxyeello sii fidaysa. P2 waa dhacdo shaki culus leh oo xaddidan. P3 waa dhacdo la hakiyey oo u baahan hubin caadi ah. Hay’adaha kale waxay yeelan karaan xeerar kale.
Haddii adeeg muhiim ahi istaago, wax ka qabashada saameynta uma baahna in marka hore la magacaabo Threat Actor. Kooxdu waxay bilaabi kartaa hubinta adeegga iyo ururinta caddaynta isku mar.|Marka xog cusub soo baxdo, dib u qiimee Priority. Qor sababta aad u beddeshay si qofka wareegga dambe yimaada u fahmo go’aankaaga.
Maxay tirada Alerts u qarin kartaa baaxadda dhibaatada?|Sheeg xog P2 u beddeli karta P1.
Adeegso xeerka jaamacadda. P1 waa hakad muhiim ah ama waxyeello sii fidaysa. P2 waa shaki culus oo xaddidan. P3 waa dhacdo la hakiyey.
Diiwaanka imtixaanku hadda wuu istaagay saddex waaxood. Kee ku habboon?|P3|P2|P1|2|Adeeg muhiim ah ayaa hadda maqan. Tani waxay buuxinaysaa P1 ee tusaalahan.
Triage:Qiimaynta iyo kala hormarinta dhacdooyinka.|Scope:Baaxadda waxa dhacdadu gaartay.|Severity:Heerka waxyeellada.|Urgency:Sida ugu dhakhsaha badan ee tallaabo loogu baahan yahay.
~
Reporting & Containment|First Report|Containment|Coordination|Response Desk|5
Dooro tallaabo ku habboon xilka qofka soo sheegaya iyo baaxadda dhacdada.
Shaqaale ayaa arkay in dhowr Files aysan furmayn. Saaxiibkiis ayaa isla arrinta arkay. Qofka ugu horreeya ee maqla dhibaatada uma baahna inuu ogaado sababta oo dhan si uu u gudbiyo Report waxtar leh.|Ku qor waqtiga iyo Time Zone, qalabka ay dhibaatadu saameysay, waxa shaashadda ka muuqday iyo wixii hore loo qabtay. Adeegso marinka Incident Reporting ee hay’addu dejisay.
Containment waa xaddididda waxyeellada inta baaritaanku socdo. Marka Ransomware la tuhmo, kooxda loo oggolaaday waxay si degdeg ah uga sooci kartaa Network-ka Systems-ka la saameeyey iyada oo la raacayo qorshaha hay’adda.|Go’aanku wuxuu u baahan yahay in la tixgeliyo adeegyada ku tiirsan qalabka iyo caddaynta lumi karta. Shaqaale aan masuul ka ahayn hawsha waa inuu joojiyaa adeegsiga qalabka ay dhibaatadu ka muuqato oo la xiriiraa kooxda masuulka ah.
Haddii marin isgaarsiineed laftiisa la tuhmo, kooxda ha isticmaasho marin kale oo horay loogu heshiiyey. Ha u sii gudbin Attachment laga shakisan yahay shaqaalaha oo dhan.|Diiwaangeli cidda ansixisay tallaabada, goorta la fuliyey iyo waxa ka dambeeyey. Xaddididda dhibaatadu waa bilow. Weli waa in la ogaado sababta iyo waxa u baahan in la saxo.
Maxaa lagu bilaabi karaa ka hor inta aan sababta la aqoon?|Yaa loo oggolaaday inuu beddelo xaaladda Network-ka ee tusaalahan?
Akhri xilka qofka iyo xaaladda jirta. Dooro baahida ugu horreysa.
Maxay tahay ujeeddada Containment?|Xaddididda waxyeellada|Magacaabidda qofka falka geystay|Tirtiridda Logs|0|Containment wuxuu yareeyaa fursadda dhibaatadu ugu sii fidi karto adeegyo kale.
Containment:Wax ka qabasho lagu xaddidayo dhibaatada.|Incident Reporting:Gaarsiinta xogta dhacdo kooxda masuulka ah.
~
Evidence & Timelines|Local Time|UTC|Sequence|Timeline Builder|7
U rog waqtiyo kala duwan hal Time Zone oo kala saar isku xigxigga iyo sababta.
Mail Log wuxuu qoray 08:57 UTC. Laptop ku yaal Muqdisho wuxuu muujiyey 12:01 EAT. Ma afar saacadood ayay dhacdooyinku kala dambeeyeen? Ka hor inta aadan kala hormarin, hubi Time Zone kasta.|EAT waa UTC oo lagu daray saddex saacadood. 12:01 EAT waxay u dhigantaa 09:01 UTC. Marka labada saacad ay sax yihiin farqigu waa afar daqiiqo.
Hayso Timestamp-kii asalka ahaa iyo Time Zone-kiisa. Samee qiime kale oo UTC ah si loo barbar dhigo. Haddii saacadda Laptop-ku laba daqiiqo ka horreyso waqtiga saxda ah, 12:01 EAT ee uu muujiyey waxay u dhigantaa 08:59 UTC marka la saxo.|Clock Skew waa farqiga u dhexeeya saacadaha. Haddii aadan ogayn inta uu yahay, sheeg in kala horreynta dhacdooyinka aad isugu dhow aysan hubnayn.
Email soo gaaray afar daqiiqo ka hor inta File aanu furmi waayin wuxuu mudan yahay baaritaan. Isku xigxigga keliya ma muujinayo in Email-ku dhibaatada sababay. Raadi isku xir sida File Hash, Device ID iyo Process Event.|Ilaali nuqulka asalka ah adigoo raacaya habraaca kooxda. Qor cidda ururisay caddaynta, waqtiga iyo cidda loo sii gudbiyey si loo raadraaci karo gacmihii ay martay.
Maxaa la lumin karaa haddii aad beddesho waqtiga asalka ah?|Haddii saacadda qalabku dib u dhacdo, maxaa lagu samaynayaa waqtiga uu muujiyey?
U beddel EAT waqtiga UTC. Kadib sax farqiga saacadda haddii la sheegay. Dhammaan dhacdooyinku waxay dhaceen isla maalintaas.
12:01 EAT oo saacaddu sax tahay waa immisa UTC?|15:01|09:01|08:01|1|Ka jar saddex saacadood si EAT loogu beddelo UTC.
Timestamp:Waqtiga lagu lifaaqay dhacdo.|Clock Skew:Farqiga saacadaha qalab kala duwan.|Chain of Custody:Diiwaanka cidda qabatay caddayn iyo goorta la kala wareejiyey.
~
Recovery & Lessons Learned|Clean Restore|Validation|Follow-Up|Release Gate|6
Go’aami in adeeg diyaar u yahay soo celin oo qor hawl dib looga hubin karo hagaajinta.
Kooxdu waxay sheegtay in Server-ku dib u shaqaynayo. Shaqaalaha Finance waxay sheegeen in qaar ka mid ah Receipts ay wali maqan yihiin. Labada war mid walba wuu saxnaan karaa. Maxaa loo baahan yahay ka hor inta aan la shaacin soo noqoshada adeegga?|Eradication waxaa loogu talagalay in laga saaro sababaha dhibaatada la xaqiijiyey. Recovery wuxuu ku saabsan yahay in adeeggu si ammaan ah dib ugu fulin karo shaqadiisa.
Marka hore hubi in dhibaatadii la xaddiday lana saxay, nuqulka la soo celiyeyna la xaqiijiyey. Kooxda adeeggu waxay dib u eegtaa Receipts la yaqaan iyo wadarta lacagta. Waxay hubisaa in S17 akhrin karo R7, halka R8 weli laga diidayo.|Jaamacaddan waxay u baahan tahay in tijaabooyinka xogta iyo Permissions labaduba gudbaan, masuulka adeegguna ansixiyo. Kadib waxaa la sii kormeeraa wixii khalad soo noqda.
Lessons Learned waa dib u eegis lagu ogaado wixii shaqeeyey iyo waxa ay tahay in la hagaajiyo. Halkii laga qori lahaa in Backup la wanaajiyo, magacaab koox, hawl iyo taariikh la hubin karo.|Tusaale ahaan Finance iyo IT waxay toddobaadka soo socda samaynayaan Restore Test. Waxay diiwaangelinayaan muddada, xogta maqan iyo in RPO iyo RTO la buuxiyey. Taasi waxay siinaysaa dib u eegista dambe caddayn la cabbiri karo.
Maxaa Server shaqaynaya uga duwanaan karaa adeeg diyaar ah?|Qor hawl leh cid masuul ka ah, waqti iyo natiijo la hubin karo.
Kooxdu waxay xaqiijisay in sababta la saxay. Eeg Data, Permissions iyo Approval. Dooro go’aanka xiga.
Maxaa caddayn fiican u ah in adeeggu shaqadiisii dib u qaban karo?|Server-ku wuu shidmay|Hal bog ayaa furmay|Xogta, Permissions iyo hawlihii loo baahnaa ayaa la tijaabiyey|2|Adeegga waxaa lagu qiimeeyaa shaqada uu dadka u qabto iyo ilaalinta xogta.
Eradication:Ka saaridda sababaha la xaqiijiyey ee dhibaatada.|Recovery:Soo celinta adeeg ammaan ah oo shaqadiisa gudan kara.|Lessons Learned:Dib u eegis dhalisa tallaabooyin la cabbiri karo.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=threatRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const threatDeck=[
['Asset|Observed Event|Hypothesis',
'Finance|Xogta lacagta ee ku qoran R8.|0|Xogtu qiime ayay leedahay, waana waxa la ilaalinayo.',
'Policy Log|09:03 UTC · C73 · Read R8 · Deny|1|Kani waa go’aan si toos ah loo diiwaangeliyey.',
'Review|Waxaa suurtagal ah in Link hore uu lahaa tixraac khaldan.|2|Si aad u hubiso, raadi tixraacii hore iyo Request-ka la xiriira.'],
['Financial motive|Information gathering|Insufficient evidence',
'Claim|Qof ayaa lacag ku dalbaday in xog la soo celiyo.|0|Dalabku wuxuu taageerayaa ujeeddo dhaqaale. Aqoonsiga qofka iyo awooddiisa weli lama hubin.',
'Network|Hal IP ayaa ka muuqda laba dhacdo. Ujeeddada lama yaqaan.|2|IP isku mid ahi wuxuu yeelan karaa isticmaaleyaal kala duwan.',
'Review|Baaritaanku wuxuu xaqiijiyey ururinta qarsoon ee daraasado aan la daabicin.|1|Ururinta xogtu waa la arkay. Cidda ka faa’iidaysan lahayd weli lama yaqaan.'],
['Limit exposure|Review access|Keep approved access',
'Contract|Heshiiskii wuu dhammaaday. Account weli waa Active.|1|Hubi heshiis cusub iyo baahida hadda jirta. Jooji gelitaan aan loo baahnayn sida xeerku qabo.',
'Mail|Report gaar ah ayaa hadda gaaray waax khaldan.|0|Wargeli kooxda masuulka ah oo xaddid faafidda xogta.',
'Review|Heshiis ansax ah, Role xaddidan iyo ansixin hadda jirta.|2|Xogtu waxay taageeraysaa baahida hadda jirta. Jid u yeel dib u eegista xigta.'],
['Verify independently|Report interaction|Use official portal',
'Inbox|Dalab lama filaan ah ayaa ku saabsan R7. Weli waxba lama furin.|0|Hakinta hawsha iyo xiriir gaar ah ayaa kuu oggolaanaya in dalabka la hubiyo.',
'Help Desk|Arday ayaa sheegay inuu xog ku bixiyey bog uu hadda ka shakisan yahay.|1|Si degdeg ah ugu gudbi kooxda amniga wixii dhacay. Ha ku darin Password-ka Report-ka.',
'Registrar|Waaxda ayaa si madax bannaan u xaqiijisay arrinta. Hawsha waxay ku jirtaa Portal-ka la yaqaan.|2|Hawsha ka dhammaystir Portal-ka rasmiga ah ee aad si toos ah u furtay.'],
['Smishing|Vishing|QR Code',
'Call|Wicitaan ayaa dalbaday Code uu qofku hadda helay.|1|Jooji wicitaanka oo isticmaal xiriirka rasmiga ah. Ha bixin Code-ka.',
'Poster|Calaamad la akhrin karo ayaa lagu dul dhejiyey boor hore.|2|Wargeli maamulka goobta. Adeegga si toos ah uga fur App la yaqaan.',
'SMS|Farriin gaaban ayaa si khiyaano leh u dalbatay lacag.|0|Ka hubi adeegga marinka la yaqaan oo Report u gudbi kooxda masuulka ah.'],
['Call back|Second approval|Contact bank',
'Before transfer|Payment Details cusub. Weli ma jirto xaqiijin madax bannaan.|0|Ka wac shirkadda lambarkii hore ugu jiray diiwaanka.',
'After transfer|Lacagtii waa baxday. Shirkaddu way diidday isbeddelka.|2|Si degdeg ah ula xiriir Bank-ga iyo kooxda masuulka ah. Soo celinta lacagtu dammaanad ma leh.',
'Verified|Xiriirkii hore ayaa xaqiijiyey beddelka. Qof keliya ayaa ansixiyey.|1|Qof labaad ha eego caddaynta oo madax bannaan ha u go’aamiyo.'],
['Virus|Worm|Trojan',
'Behavior A|Program wuxuu isu soo bandhigay adeeg la doonayo isagoo qarinaya hawl kale oo waxyeello leh.|2|Sifada halkan la tilmaamay waa iska dhigista adeeg la doonayo.',
'Behavior B|Warbixintu waxay xaqiijisay isfaafin madax bannaan oo Systems kale gaartay.|1|Sifada go’aaminta leh waa isfaafinta.',
'Behavior C|Malware wuxuu ku tarmaa isagoo isku lifaaqaya Files kale oo wax lagu fuliyo.|0|Ku tiirsanaanta File uu ku tarmo ayaa tilmaamaysa Virus.'],
['Delivery|Execution|Impact',
'Mail Gateway|Attachment wuxuu gaaray Inbox. Endpoint Log maqan.|0|Ma jiro xog kugu filan oo aad ku xaqiijiso ama ku diiddo Execution.',
'Endpoint|Process Event ayaa xaqiijiyey in isla File la fuliyey. Saamayn lama hubin.|1|Process Event iyo aqoonsiga File ayaa taageeraya Execution.',
'Service Desk|Kooxdu waxay xaqiijisay in diiwaankii imtixaanka aan la isticmaali karin.|2|Saamaynta adeegga waa la xaqiijiyey. Sababta weli waa la baarayaa.'],
['RPO exceeded|RTO exceeded|Both met',
'Backup A|09:30 · Restore 90 min|0|Farqiga xogtu waa 90 daqiiqo. RPO waxaa la dhaafay 30 daqiiqo.',
'Backup B|10:30 · Restore 145 min|1|Xogtu waxay u dhexaysaa 30 daqiiqo. Soo celintu waxay RTO dhaaftay 25 daqiiqo.',
'Backup C|10:00 · Restore 120 min|2|Labada waqti waxay la siman yihiin xadkooda. Saxnaanta xogta waa in gooni loo hubiyo.'],
['Expected|Investigate|Missing context',
'Finance|02:00 · Backup la ansixiyey. Waqtiga, halka loo diray iyo wadarta waa kuwii la filayey.|0|Evidence-ka hadda jira wuxuu la jaanqaadayaa jadwalkii la oggolaaday.',
'Library|02:00 · Meel cusub ayaa xog loo diray. Wax hawl ah looma oggolaan waqtigan.|1|Ka fiirso diiwaanka isbeddellada iyo xogta adeegga. Sababta weli lama xaqiijin.',
'Unknown device|Waxaa la helay tiro Bytes ah oo keliya. Aqoonsiga Device iyo waqtiga lama hayo.|2|Hel Device ID iyo waqtiga si aad u doorato Baseline sax ah.'],
['True Positive|False Positive|False Negative|True Negative',
'Review A|Digniin ayaa baxday. Baaritaanku wuxuu xaqiijiyey hawl caadi ah.|1|Digniintu ma waafaqin natiijada baaritaanka.',
'Review B|Dhacdo dhab ah ayaa la xaqiijiyey. Wax digniin ah ma jirin.|2|Dhacdo ayaa dhaaftay iyadoo aan la qaban.',
'Review C|Digniin ayaa baxday. Dhacdadii la raadinayey waa la xaqiijiyey.|0|Digniinta iyo xaqiiqada la baaray way is waafaqeen.',
'Review D|Digniin ma jirin. Baaritaanku ma helin dhacdadii la raadinayey.|3|Labada dhinacba waxay tilmaamayaan in dhacdadu maqnayd.'],
['P1|P2|P3',
'Endpoint|40 Alerts oo isla File la xiriira. Waa la xannibay, wax saameyn ah lama arag.|2|Hawsha waa la hakiyey. Xaqiiji xogta adigoo raacaya habka caadiga ah.',
'Campus|Hal Report. Saddex waaxood ma heli karaan adeegga imtixaan hadda socda.|0|Saameynta ballaaran ee adeegga muhiimka ah ayaa mudnaan leh.',
'Finance|Caddayn xooggan oo hawl aan la oggolayn ah. Hal qalab oo keliya, faafid lama arag.|1|Waxaa jira shaki culus oo xaddidan. Haddii waxyeelladu faafto dib u qiimee.'],
['Report now|Coordinate isolation|Alternate channel',
'Staff|Shaqaale ayaa arkay Files aan furmayn. Kooxdu wali ma oga.|0|Jooji adeegsiga qalabka oo gudbi Report adigoo raacaya habraaca hay’adda.',
'Communications|Kooxdu waxay u baahan tahay xiriir. Email-ka hay’adda ayaa la tuhmayaa.|2|Adeegso marin kale oo horay loogu heshiiyey.',
'Response team|Kooxda loo oggolaaday ayaa heshay calaamado waxyeello ku sii fidaysa Systems kale.|1|Si waafaqsan qorshaha u xaddid Systems-ka ay saameysay oo qor waxa la qabtay.'],
['08:59 UTC|09:01 UTC|09:03 UTC',
'Clock A|12:01 EAT · Saacadda waa sax.|1|12:01 laga jaray saddex saacadood waa 09:01 UTC.',
'Clock B|12:01 EAT · Saacaddu laba daqiiqo ayay ka horreysaa waqtiga saxda ah.|0|09:01 ka jar labadii daqiiqo ee dheeraadka ahaa.',
'Clock C|12:01 EAT · Saacaddu laba daqiiqo ayay ka dambaysaa waqtiga saxda ah.|2|09:01 ku dar labada daqiiqo ee ka maqan.'],
['Reconcile records|Fix permissions|Release & monitor',
'Check A|R7 waa la helay. Laba Receipts oo kale ayaa ka maqan wadarta.|0|Dib u eeg farqiga oo hubi diiwaanka lacagta ka hor soo celinta.',
'Check B|Wadarta waa sax. Tijaabadii S17 waxay oggolaatay akhriska R8 ee S42.|1|Milkiilaha saxda ah u xaddid Read oo ku celi tijaabada.',
'Check C|Xogta iyo Permissions waa sax. Masuulka adeeggu wuu ansixiyey soo celinta.|2|Soo celi adeegga sida qorshuhu qabo oo sii kormeer shaqadiisa.']
].map(([labels,...cases])=>({labels:labels.split('|'),cases:cases.map(t=>t.split('|'))}))
let threatIndex=0,threatAnswers=[]
function threatReset(){threatIndex=0;threatAnswers=[]}
function threatSet(q){threatIndex=q;draw()}
function threatChoose(q){threatAnswers[threatIndex]=q;draw()}
function threatLab(j){
let {cases,labels}=threatDeck[j],pick=threatAnswers[threatIndex]
return '<p>'+threatCourse[j].tip+'</p><div class="switches">'+cases.map((r,k)=>btn('threatSet('+k+')','Case '+(k+1)+(threatAnswers[k]===+r[2]?' ✓':''),'outline '+(k===threatIndex?'active':''))).join('')+'</div>'+labels.map((t,q)=>btn('threatChoose('+q+')',t,'option outline '+(pick===q?'active':''))).join('')+'<div class="switches">'+btn('threatReset();draw()','Reset')+(pick===+cases[threatIndex][2]&&threatIndex<cases.length-1?btn('threatSet('+(threatIndex+1)+')','Next Case','primary'):'')+'</div>'
}
function threatChart(j,k){
if(j===8){
let [gap,time]=[[90,90],[30,145],[60,120]][k]
return '<div class="tchart"><b>Recovery Targets · Minutes</b>'+[['Data gap',gap,60],['Restore time',time,120]].map(([t,v,max])=>'<div>'+t+' · '+v+' / '+max+' min</div><div class="tbar"><i style="width:'+v/1.6+'%"></i><span style="left:'+max/1.6+'%"></span></div>').join('')+'<small>Dhererka Bar-ku wuxuu muujinayaa daqiiqadaha. Xariiqda madow waa xadka loo dejiyey.</small></div>'
}
if(j===10){
let pos=[1,2,0,3][k],cell=(n,t)=>'<td class="'+(pos===n?'focus':'')+'">'+t+'</td>'
return '<div class="tchart"><b>Detection Matrix · 30 Events</b><table class="iamGrid"><tr><th>Alert</th><th>Event</th><th>No event</th></tr><tr><th>Yes</th>'+cell(0,3)+cell(1,9)+'</tr><tr><th>No</th>'+cell(2,2)+cell(3,16)+'</tr></table><small>Safku wuxuu sheegayaa in digniin la bixiyey. Tiirku wuxuu muujinayaa natiijada baaritaanka. Tirooyinku waa tusaale.</small></div>'
}
return ''
}
function threatPanel(j){
let {cases,labels}=threatDeck[j],k=threatIndex,[title,fact,key,reason]=cases[k],pick=threatAnswers[k],done=cases.filter((r,q)=>+r[2]===threatAnswers[q]).length
return '<div class="webConsole seal tpanel"><h3>'+threatCourse[j].h[3]+' <small>Simulation · '+done+' / '+cases.length+'</small></h3><article><b>CASE '+pad(k+1)+' &nbsp; / &nbsp; '+title+'</b><p>'+fact+'</p></article>'+threatChart(j,k)+'<div class="iamCall" role="status">'+(pick===undefined?'Akhri caddaynta, dabadeed dooro jawaabta ku habboon.':pick===+key?'<b class="pass">✓ '+labels[pick]+'</b><br>'+reason:'<b class="fail">Isku day mar kale.</b><br>'+reason)+(done===cases.length?'<br><b>Dhammaan xaaladaha waad saxday.</b>':'')+'</div></div>'
}
const threatNodes=['Receipt|Policy Log|Evidence','Claim|Review|Confidence','Contract|Account|Review','Email|Pause|Verify','SMS|Call|QR Code','Invoice|Call back|Approval','Software|Behavior|Category','Inbox|Process|Impact','Service|Backup|Restore','Signal|Baseline|Context','Alert|Review|Result','Scope|Urgency|Priority','Report|Containment|Update','Local time|UTC|Timeline','Backup|Test|Monitor']
function threatScene(j,k){
if(k===3)return threatPanel(j)
let labels=threatNodes[j].split('|'),pts=[[125,254],[380,153],[635,254]],highlight=['#ffcf65','#a8c6ff','#8ce3bf'][j%3]
let mail=rect(-58,-83,116,79,cream,7)+path('M-56 -8L0 -55L56 -8',highlight)+path('M-56 -80L0 -34L56 -80Z','#d6e6ff')
let doc=rect(-42,-105,84,108,cream,7)+rect(-31,-90,62,16,highlight,4)+rep(4,r=>rect(-30,-62+14*r,r===3?39:60,4,ink))
let glass=doc+path('M20 -31L56 7','none','stroke-width="14"')+circ(7,-47,32,highlight)+circ(7,-47,24,cream)+path('M-5 -45l8 8 15 -20','none','stroke-width="5"')
let alert=path('M0 -106L56 -9Q60 0 50 0H-50Q-60 0 -56 -9Z',gold)+rect(-5,-68,10,36,ink,4)+circ(0,-17,5,ink)
let monitor=rect(-60,-96,120,82,ink,9)+rect(-53,-89,106,66,cream,5)+path('M-13 -14L-22 -2H22L13 -14Z',highlight)+path('M-46 -51H-24L-14 -71L0 -39L16 -62L23 -51H46','none','stroke="#304fe6" stroke-width="4"')
let clock=circ(0,-52,48,highlight)+circ(0,-52,39,cream)+path('M0 -80V-52L20 -42','none','stroke-width="5"')+circ(0,-52,4,ink)
let shapes=[mail,doc,glass,alert,monitor,clock,rack(),phone().replace('$100','SMS')],order=[[1,4,2],[0,2,1],[1,6,2],[0,3,2],[7,7,1],[1,7,2],[4,2,1],[0,4,3],[6,6,2],[4,1,2],[3,2,1],[1,5,3],[0,6,1],[5,5,1],[6,2,4]][j]
return svg(cloud(42,87,.74)+cloud(622,90,.65)+cable(...pts[0],...pts[1])+cable(...pts[1],...pts[2])+pts.map(([x,y],z)=>g(x,y,base(85,k===z)+'<g class="float">'+shapes[order[z]]+'</g>')+label(x,y+82,labels[z],k===z)).join('')+label(380,428,threatCourse[j].h[k]||'Knowledge Check',false))
}
const threatCase=[
['Unexpected invoice','08:57 UTC · Finance wuxuu helay Invoice leh Payment Details cusub. Wax lacag ah wali lama dirin. Yaa xaqiijinaya isbeddelka?','Qofka ku jawaaba isla Email-ka|Xiriirka shirkadda ee hore loogu xaqiijiyey Directory-ga|Lambarka cusub ee Invoice-ka',1,'Haki beddelka oo xaqiiji adigoo adeegsanaya xiriir madax bannaan.'],
['Four minutes','12:01 EAT · Laptop-ka Finance ayaa diiwaangeliyey in File la kaydiyey. Saacaddu waa sax. Immisa daqiiqo ayaa ka dambaysay Email-kii 08:57 UTC?','Afar daqiiqo|Saddex saacadood|Hal daqiiqo',0,'12:01 EAT waxay la mid tahay 09:01 UTC. Labada dhacdo afar daqiiqo ayaa u dhexaysa.'],
['Missing evidence','09:04 UTC · Ma jiro Process Log waqtigan. Maamulka ayaa weydiiyey in Attachment uu sababay cilad. Maxaa Report-ka lagu qorayaa?','Attachment wuxuu sababay ciladda|Code lama fulin|Kaydinta File ayaa la hubiyey, Execution iyo sababta lama xaqiijin',2,'Raadi File Hash, Process Events iyo diiwaanka adeegga si aad u tijaabiso xiriirka.'],
['Service outage','09:10 UTC · Saddex waaxood ayaa waayey diiwaanka imtixaanka socda. Laba qalab ayaa sheegay Files aan furmayn. Maxaa mudnaanta leh?','Sug in Threat Actor la magacaabo|U gudbi P1 oo la xiriir kooxda Incident Response|Xir dhacdada maadaama Process Log maqan yahay',1,'Adeeg muhiim ah ayaa istaagay. Kooxda loo oggolaaday ha xaddiddo waxyeellada oo ha ilaaliso caddaynta.'],
['Recovery decision','Hakadku wuxuu bilaabmay 09:10. Nuqul la xaqiijiyey waa 08:30. RPO waa 60 daqiiqo. Labada tijaabo ee Data iyo Permissions weli lama samayn. Maxaa xiga?','Farqigu waa 40 daqiiqo. Hubi xogta iyo Permissions ka hor ansixinta|Farqigu wuxuu ka badan yahay 60 daqiiqo|Isla markiiba ku dhawaaq in adeeggu shaqaynayo',0,'RPO waa la buuxiyey. Hubi wixii dhacay muddada 40-ka daqiiqo ah iyo in xeerarkii gelitaanku shaqaynayaan.']]
const threatFields=['Verified Timeline','Unknowns','Response & Recovery']
function threatProject(s=0){
if(s===5){
state.threatPass=true;persist();sidebar()
pop('Incident Brief','<p>Qor dhacdooyinka adigoo waqtiga u beddelaya UTC. Kala saar caddaynta iyo shakiga. Sheeg cidda tallaabada xigta qaadaysa. Adeegso xogta tusaalahan oo keliya. Qoraalka waxaa lagu kaydiyaa Browser-kaaga.</p><details><summary>Case Notes</summary>'+threatCase.map(r=>'<p>'+r[1]+'</p>').join('')+'</details>'+threatFields.map((t,q)=>'<label>'+t+'<textarea id="thField'+q+'" rows="3"></textarea></label>').join('')+btn('threatDownload()','Download Report','primary')+btn('threatProject()','Retry'))
threatFields.forEach((_,q)=>{let t=el('thField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}});return}
const r=threatCase[s]
pop('The Four-Minute Gap','<small>Decision '+(s+1)+' / 5</small><progress max="5" value="'+(s+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((v,q)=>btn('threatJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="thResult" role="status"></div>')
}
function threatJudge(s,q){let r=threatCase[s],ok=q===r[3];el('thResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[4]+'</p>'+(ok?btn('threatProject('+(s+1)+')',s===4?'Write Report':'Continue','primary'):'')}
function threatDownload(){let a=document.createElement('a');a.download='Incident-Brief.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Four-Minute Gap\n\n'+threatFields.map((t,q)=>t+'\n'+(state['thField'+q]||'')).join('\n\n')+'\n\nDecision Review\n'+threatCase.map(r=>r[0]+' — '+r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
