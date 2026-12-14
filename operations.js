chapters.push('Security Operations','Detection Engineering','Incident Response','Final Capstone')
const opsRef=refs.length
refs.push(...[["NIST · Incident Response","https://csrc.nist.gov/pubs/sp/800/61/r3/final"],["OWASP · Logging","https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"],["NIST · Log Management","https://csrc.nist.gov/pubs/sp/800/92/final"],["Google · Precision & Recall","https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"],["NIST · Forensics","https://csrc.nist.gov/pubs/sp/800/86/final"],["NIST · CSF 2.0","https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"],["NIST · Risk Assessment","https://csrc.nist.gov/pubs/sp/800/30/r1/final"],["OWASP · Authorization","https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"],["NIST · Control Assessments","https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"],["AWS · CloudTrail","https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-events.html"]])
const opsCourse=`SOC Triage|The Exam Desk|Event or Incident|First Decision|Triage Desk|0
Kala saar Event, Alert iyo Incident adigoo qiimaynaya caddeynta jirta.
Saacaddu waa 08:12. Laba daqiiqo ka hor, Portal-kii Module 11 wuxuu aqbalay Request lagu dalbanayo natiijo. Hadda waxaa soo baxay Alert sheegaya in aqoonsiga ardayga iyo kan diiwaanku kala duwan yihiin. Maxaad marka hore hubin lahayd?|Security Operations Center ama SOC waa kooxda la socota dhacdooyinka amniga, baarta waxa laga shakiyo oo isku xirta dadka wax ka qabanaya.
Event waa wax ka dhacay System-ka oo la arkay. Alert waa digniin u baahan qiimayn. Incident waxaa loo aqoonsadaa dhacdo buuxisa shuruudaha ay hay’addu u dejisay waxyeello ama khatar u baahan jawaab.|Tusaale ahaan, macallin loo fasaxay fasal dhan ayaa akhriyi kara diiwaan aanu lahayn. Ardayga waxaa loo fasaxay oo keliya diiwaankiisa.
Triage waa qiimaynta hore ee lagu kala hormariyo shaqada. Hubi Role, cidda leh diiwaanka iyo waxa dhab ahaan la celiyey. Haddii xog gaar ah si aan la oggolayn loo gudbiyey, u gudbi kooxda Incident Response.|Qor waxa aad ogtahay iyo waxa aad wali u baahan tahay. Labadaas oo la kala saaro ayaa qofka shaqada kaa guddoomaya ka badbaadinaya inuu malo u qaato xaqiiqo.
Maxay kala duwanaanshaha labada ID keligeed kuu sheegi la’dahay?|Yaa xaqiijin kara fasalka loo oggolaaday macallinka?
Diiwaanka waxaa leh S42. Dooro Role iyo natiijada Request-ka. Macallinka tusaalahan waxaa loo fasaxay fasalka S42.
Maxaa ugu xoog badan caddeynta Incident-kan?|Alert keliya|Xogta S42 oo gaartay S17 fasax la’aan|Laba ID oo kala duwan|1|Waxa la xaqiijiyey in xog gaar ah ay ka gudubtay xadka loo dejiyey.
SOC:Koox la socota dhacdooyinka amniga oo isku xirta wax ka qabashadooda.|Triage:Qiimayn hore oo lagu go’aamiyo waxa mudnaanta leh.
~
Security Logging|One Request|Useful Fields|Data Minimization|Log Designer|1
Dooro xog kuu oggolaanaysa inaad dib u dhisto go’aan adigoo ilaalinaya xogta ardayga.
Gateway wuxuu diiwaangeliyey HTTP 200. Taasi ma sheegaysaa in natiijada S42 loo soo diray S17? Application ayaa mararka qaar 200 ku soo celiya bog madhan ama fariin qalad ah.|Log waxtar leh wuxuu ka jawaabaa su’aal gaar ah. Halkan waxaan rabnaa in la ogaado cidda wax dalbatay, waxa la dalbaday iyo waxa la oggolaaday.
Ku xiriir dhacdooyinka Request ID sida R81. Application-ku wuxuu qori karaa waqtiga, Actor ID, Record Owner, Action iyo Outcome. Ku dar nooca waxa la celiyey adigoon koobiyeyn natiijada.|Tusaale ahaan, R81 oo wata actor=S17, owner=S42, action=read iyo outcome=denied ayaa sharxaya go’aan aanu HTTP Status keligiis muujinayn.
Xitaa ID kooban wuxuu qof la xiriiri karaa haddii lagu daro xog kale. Xaddid cidda arki karta Logs-ka iyo muddada loo haynayo baahidaas.|Ka reeb Passwords, Session Tokens iyo dhibcaha ardayga. Haddii aad rabto inaad ogaato in natiijo la celiyey, calaamad sida result_sent ayaa ku filnaan karta.
Maxay tahay su’aasha HTTP 200 aanu ka jawaabi karin?|Maxaa dhibaato ah haddii Logs ay koobbi ka noqdaan Database-ka?
Isku day inaad muujiso go’aanka Application-ka adigoon gelin dhibco ama Session Token. Fields-ka xasaasiga ah waa magacyo keliya.
Maxaa isku xiri kara Gateway Log iyo App Log iyada oo aan Token la qorin?|Password|Grade|Request ID|2|Request ID ay labada dhinac wada qoreen ayaa lagu raaci karaa hawsha.
Security Log:Diiwaan dhacdooyin lagaga jawaabi karo su’aalo amni.|Data Minimization:Ku koobidda xogta inta hawshu u baahan tahay.
~
SIEM Correlation|Three Clocks|Event Time|Matching Records|Timeline Builder|2
Isu keen laba Log oo kala Time Zone ah oo garo halka caddeyntu ka go’do.
Gateway wuxuu qoray 05:10 UTC. Application-ku wuxuu qoray 08:10 EAT. Saddex saacadood ma kala horreeyeen? EAT waxay UTC ka horreysaa saddex saacadood, sidaas darteed labadu waxay tilmaami karaan isla daqiiqadda.|SIEM wuxuu isku keenaa Logs kala yimid meelo badan si loo raadiyo xiriir ka dhexeeya dhacdooyinka.
Normalization waa marka Fields kala magac ah ama waqtiyo kala qaab ah loo rogo hab la isbarbar dhigi karo. Asalka ilaali si dib loogu hubiyo qaabka loo rogay.|Event Time wuxuu sheegayaa markii hawshu dhacday. Ingestion Time waa markii SIEM helay diiwaanka. Log soo daahay wuxuu u ekaan karaa hawl dambe haddii la eego waqtiga soo gelitaanka.
R81 ayaa ka muuqda Gateway iyo Application. Hubi in Gateway uu samaynayo ID gaar u ah Request kasta oo uu sii gudbinayo. Haddii kale isku ekaanshaha ID-ga ayaa marin habaabin kara.|Marka laba Request isku ilbiriqsi yimaadaan, waqtiga keliya kuma kala saari kartid. Eeg ID-ga iyo hawsha la qabtay labadaba.
08:10 EAT waa imisa UTC?|Maxaa is beddelaya haddii Log-ku soo daaho lix daqiiqo?
Gateway wuxuu qoray R81 05:10 UTC. App-ku wuxuu qoray 08:10 EAT. Beddel ID iyo waqtiga uu SIEM helay App Log.
Muxuu Log soo daahay si toos ah u beddelaa?|Ingestion Time|Event Time|Actor ID|0|Waqtiga helitaanka ayaa dambeeya iyadoo waqtiga dhacdadu sidii yahay.
SIEM:Hab lagu ururiyo laguna falanqeeyo xogta dhacdooyinka amniga.|Ingestion Time:Waqtiga diiwaanku soo gaaray meesha lagu ururinayo.|Event Time:Waqtiga dhacdadu ka dhacday halka laga diiwaangeliyey.
~
Detection Rules|A Testable Claim|Rule Conditions|Exceptions|Rule Studio|1
Samee Detection Rule lagu kala saari karo isku day la diiday iyo xog la gudbiyey.
Kooxdu waxay rabtaa inay ogaato haddii arday loo soo celiyo natiijada arday kale. Xeerka bilowga ahi wuxuu soo saarayaa Alert mar kasta oo ID-yadu kala duwan yihiin.|Xeerkaas wuxuu qabanayaa akhris macallin loo oggol yahay iyo codsi la diiday. Labaduba waxay kordhinayaan shaqada iyaga oo aan caddayn in arday xog helay.
Qeex saddex shardi oo isku mar la doonayo. Role waa Student, Actor wuu ka duwan yahay Owner, Application-kuna wuxuu xaqiijiyey result_sent.|Haddii Outcome maqan yahay, lama oga in xog la diray. U samee hawl lagu hubinayo tayada Logging-ka. Field maqan ha u qaadan denied.
Tijaabi xaalad la filayo in Alert soo baxo iyo kuwo aan laga filayn. Dib u eeg xeerka haddii jaamacaddu fasaxdo in wakiil loo magacaabo arday.|Attempts la diiday waxaa loo samayn karaa xeer kale oo leh ujeeddo iyo mudnaan u gaar ah. Saxnaanta xeerka waxaa lagu qiimeeyaa su’aasha uu ka jawaabayo.
Maxaa ka khaldan xeer eega ID keliya?|Sidee loo kala saaraa xog maqan iyo go’aan diidmo ah?
Dooro Role, Owner iyo Outcome. Eeg marka saddexda shardi wada buuxsamaan.
Outcome maqan muxuu kuu sheegayaa?|Xog baa baxday|Caddeyn baa dhiman|Waa la diiday|1|Field-ka maqan kama ogaan karno go’aanka Application-ka.
Detection Rule:Shuruudo qeexaya dhacdooyinka u baahan in la eego.|Outcome:Natiijada hawl la fuliyey ama la diiday.
~
Precision & Recall|Ten Known Cases|Two Denominators|The Trade-off|Detection Metrics|3
Xisaabi Precision iyo Recall oo sheeg mid kasta waxa uu kaaga digayo.
Waxaad haysataa 100 dhacdo oo hore loo baaray. Toban waa dhacdooyinka aad raadinayso. Xeerku wuxuu soo saaray 16 Alert, siddeed ka mid ahna waa sax.|True Positive waa dhacdo sax ah oo la helay. False Positive waa digniin aan buuxin ujeeddada. False Negative waa dhacdo la rabay oo xeerka ka baxsatay.
Precision wuxuu weydiinayaa inta saxda ah ee ka mid ah digniinaha. Siddeed loo qaybiyey 16 waa 50%. Recall wuxuu weydiinayaa inta la helay ee ka mid ah dhammaan dhacdooyinkii la rabay. Siddeed loo qaybiyey toban waa 80%.|Xeer aan waligiis digniin bixin wuxuu si sax ah uga aamusi lahaa 90 dhacdo haddana wuu seegi lahaa tobanka muhiimka ah.
Marka xeerka la adkeeyo waxaa dhici karta in shaqadu yaraato iyadoo ay bataan dhacdooyinka la seegay. Go’aanka ku salee khasaaraha ka dhalan kara labadaba.|Tirooyinka Lab-ku waa tusaale la sameeyey. Marka la qiimaynayo xog cusub, baar qayb ka mid ah dhacdooyinka aan digniin dhalin si aad u raadiso waxa la seegay.
Maxaa qaybiyaha Precision uga duwan yahay kan Recall?|Waa maxay qiimaha laba Incident oo la seegay?
Beddel Rule-ka. Tirada dhacdooyinka runta ahi waa 10 mar kasta. Isbarbar dhig labada boqolley.
Waxaa sax ah 6 Alert oo ka mid ah 8. Waa imisa Precision?|60%|80%|75%|2|Lix loo qaybiyey siddeed waa 0.75.
Precision:Saamiga digniinaha saxda ah ee dhammaan digniinaha.|Recall:Saamiga dhacdooyinka la helay ee dhammaan kuwii la rabay.|False Negative:Dhacdo la rabay oo aan la soo sheegin.
~
Evidence Handling|The Original|Hash Check|Chain of Custody|Evidence Ledger|4
Kala saar hubinta in File is beddelay iyo diiwaangelinta cidda gacanta ku haysay.
Waxaa laguu soo dhiibay File ka kooban App Logs. Qof kale ayaa raba inuu waqtiga u rogo EAT si Timeline loo sameeyo. Sidee ayaa labadiinuba u shaqayn kartaan iyadoo asalku dhawran yahay?|Kaydi asalka meel gelitaankeedu xaddidan yahay. Qor meesha laga helay, cidda soo qaaday iyo goorta. Ku shaqee nuqul la kala garan karo.
Module 06 waxaad ku baratay Hash. Xisaabi SHA-256 marka File la qabto, dabadeed barbar dhig Hash-ka nuqulka ka hor falanqaynta. Isbeddel yar oo qoraalka ah ayaa keeni kara Hash kale.|Haddii aad UTC u rogto EAT, nuqulkaas u qor inuu yahay mid laga soo saaray asalka. Ha filan inuu yeesho isla Hash-kii hore.
Chain of Custody waa diiwaanka wareejinta caddeynta. Qor cidda bixisay, cidda qabatay, goorta iyo ujeeddada.|Hash is waafaqay ma caddeeyo in wixii ku qornaa Log markii hore run ahaayeen. Diiwaan wareejin oo dhammaystiranna ma saxayo farqi ku jira Bytes-ka.
Maxaa loo ilaalinayaa asalka?|Maxaad baari lahayd haddii Hash-ku kala duwanaado?
Dooro nuqul iyo xaaladda wareejinta. Lab-ku wuxuu matalayaa natiijooyinka isbarbardhigga Hash. File dhab ah lama akhrinayo.
Hash isku mid ah kaligiis muxuu taageerayaa?|Bytes isku mid ah|Qoraa la yaqaan|Log run ah|0|Hash-ku wuxuu kaa caawinayaa hubinta Integrity-ga nuqulka.
Chain of Custody:Diiwaan muujinaya cidda qabatay ama wareejisay caddeyn iyo goorta.|Working Copy:Nuqul falanqayn loo adeegsado iyadoo asalka la ilaalinayo.
~
Incident Scoping|The First Record|Scope and Confidence|Coverage Gaps|Scope Review|9
Kala saar tirada la xaqiijiyey iyo inta aan xog ku filan laga hayn.
Baaritaankii R81 wuxuu muujiyey in Application-ku natiijada S42 u diray Session-ka S17. Yaa kale oo ay arrintani saamaysay? Si aad uga jawaabto, kala saar Request, diiwaan iyo qof.|R81 iyo R82 labaduba waxay soo celiyeen natiijada S42. Waxaa jira laba gudbin oo khuseeya hal diiwaan. Haddii aad tiriso safafka Log-ka oo keliya, tirada dadka waad buunbuunin kartaa.
Scope wuxuu qeexayaa halka iyo muddada baaritaanku daboolayo. Ka bilow goortii Version-ka la geliyey ilaa goortii la xaddiday. Hubi App Logs, Gateway iyo halka xogta lagu kaydiyo.|Module 11 wuxuu muujiyey in S3 GetObject uu yahay Data Event. Haddii Trail-ku bilaabmay 09:00, kama jawaabi karo su’aal ku saabsan 08:10.
Kala saar tirada ugu yar ee caddeyntu taageerto iyo muddada aan la hubin. Haddii R83 aan lagu hayn Outcome, ku qor inuu baaritaan u baahan yahay.|Haddii Portal-ku isticmaalay Role wadaag ah, S3 wuxuu muujin karaa Role-kaas. Ku xiro App Log si aad u garato Session-kii hawsha bilaabay.
Maxay laba Request u matali karaan hal qof?|Maxay xogta maqani ka beddelaysaa Report-ka?
R81 iyo R82 waxay u direen S17 isla diiwaanka S42. R83 wuxuu khuseeyaa S51. Beddel Outcome-kiisa oo eeg tirada diiwaannada gaarka ah.
R81 iyo R82 oo keliya imisa diiwaan oo kala duwan ayaa la xaqiijiyey?|Laba|Hal|Saddex|1|S42 ayaa labada jeerba la celiyey.
Incident Scope:Xadka saameynta iyo muddada ay caddeyntu daboolayso.|Evidence Gap:Qayb aan laga hayn caddeyn ku filan.
~
Containment Decisions|An Active Exposure|Limit the Impact|Verify the Boundary|Containment Desk|0
Dooro tallaabo joojinaysa gudbinta khaldan adigoo qiimaynaya adeegyada kale ee ay saameynayso.
Waa 08:15. Ardaydu waxay wali gudbinayaan imtixaan. Ciladda la arkay waxay ku jirtaa akhrinta natiijada. Kooxda hawlgalka ayaa xaqiijisay in akhrinta iyo gudbintu leeyihiin laba jid oo la kala xaddidi karo.|Containment waa tallaabo lagu koobayo waxyeellada inta xal waara la diyaarinayo. Ujeeddadu waa in xog kale aanay si khaldan u bixin.
Haddii la hakiyo Results oo keliya, ardaydu wali way gudbin karaan. Haddii Portal-ka oo dhan la hakiyo, labada hawloodba way istaagayaan. Haddii la joojiyo digniinaha, waxba iskama beddelayaan jidka xogta.|Doorashada ku salee waxa la xaqiijiyey. Haddii waddooyin kale oo xogtu marto jiraan, xaddididda hal jid kuma filna.
Qor qofka oggolaaday isbeddelka iyo waqtiga. Hubi in akhrintii la xannibay iyo in gudbin cusub ay gaartay Database-ka. La soco khaladaad ku soo kordhay adeegyada kale.|Samee qorshe Rollback oo cad haddii tallaabadu joojiso shaqo muhiim ah. Ha soo celin jidka xogta khaldan adigoon ilaalin kale diyaarin.
Waa maxay khasaaraha xiritaanka Portal-ka oo dhan?|Maxaad cabbiraysaa daqiiqadda ka dambaysa isbeddelka?
Dooro tallaabo. Isku day inaad hakiso akhrinta adigoo ilaalinaya gudbinta. Lab-kan hal jid ayaa laga akhriyaa natiijooyinka.
Tallaabadee ku habboon labada jid ee kala madaxa bannaan?|Jooji Alerts|Xir dhammaan adeegyada|Haki Results oo keliya|2|Waxaa istaagaysa akhrintii khaldan iyadoo gudbintu sii socoto.
Containment:Tallaabo lagu koobayo waxyeellada dhacdo socota.|Rollback:Ku noqoshada xaalad hore oo la qorsheeyey.
~
Eradication & Recovery|The Missing Check|Positive and Negative Tests|Safe Return|Release Gate|7
Xaqiiji in ciladdii la saxay oo hawshii saxda ahayd wali suurtagal tahay.
Kooxdu waxay ogaatay in Portal-ku hubiyey in ardaygu soo galay balse uusan hubin cidda leh natiijada. Module 07 wuxuu kala saaray Authentication iyo Authorization. Halkan waxaa ka maqnaa tii labaad.|Eradication waxay ka shaqaysaa ka saaridda sababta dhibaatada. Kooxdu waxay ku dartay Server-ka hubin lagu sameeyo lahaanshaha diiwaan kasta ka hor inta aan xog la celin.
Imtixaanka koowaad wuxuu eegayaa in S17 heli karo natiijadiisa. Kan labaad wuxuu eegayaa in S17 laga diido natiijada S42 oo aan Response-ku wadan xogteeda.|Haddii dhammaan codsiyada la diido, tijaabada labaad way guulaysanaysaa halka tii hore fashilmayso. Haddii dhammaan la aqbalo, dhibtii hore ayaa jirta.
Recovery waxay u baahan tahay in adeegga si la hubiyey loo soo celiyo. Hubi in Version-ka la tijaabiyey uu gaaray dhammaan Instances iyo in Logs-ka cusub la helayo.|Lab-kan wuxuu eegayaa laba shardi oo keliya. Shaqada dhabta ah ku dar Role kasta, dhammaan jidadka Results iyo hab lagu joojin karo soo celinta haddii ciladdu soo noqoto.
Maxay tijaabada S17 keligeed u seegi kartaa?|Sidee hal Instance oo duug ahi u soo celin karaa dhibaatada?
Dooro Version iyo inta Instances ee la cusboonaysiiyey. Eeg go’aanka marka labada tijaabo la isku daro.
Kee xaqiijinaya labada dhinac ee xeerka Student?|Own Allow iyo Other Deny|Deny labadaba|Allow labadaba|0|Lahaanshaha saxda ah waa la oggolaaday, kan kalena waa la diiday.
Eradication:Ka saaridda sababta dhibaatada iyo wixii sii haynaya.|Regression Test:Tijaabo lagu hubiyo in cilad hore aysan soo noqon.
~
Capstone Evidence Review|Case R81|Cross-layer Evidence|Competing Claims|Evidence Board|1
Dhis gunaanad ay taageerayaan caddeymo ka kala yimid qaybo kala duwan oo Portal-ka ah.
Waxaad la wareegtay kiiska R81. Kooxdu waxay kuu diyaarisay saddex diiwaan. A waa Gateway Log sheegaya R81 iyo HTTP 200. B waa App Log muujinaya Session-ka S17 oo leh Role Student. C waa Delivery Log oo muujinaya in R81 loo celiyey natiijada S42.|Dhammaan diiwaannadu waxay leeyihiin Request ID uu sameeyey Gateway-ku. Xeerka jaamacaddu wuxuu ardayga u oggol yahay natiijadiisa oo keliya.
A iyo B waxay caddeeyaan in codsigu la xiriiray Session-ka S17. Wali ma garanaysid nooca waxa la celiyey. A iyo C waxay sheegayaan waxa baxay balse kuma siinayaan Role-ka dalbaday.|B iyo C oo la isku xiray ayaa muujinaya in natiijada S42 loo celiyey Session arday kale. A wuxuu ku darayaa caddeyn ku saabsan socodka Request-ka.
Kala saar “Session-ka S17 ayaa helay Response” iyo “qofka S17 ayaa ula kac u akhriyey.” Tan labaad waxay u baahan tahay xog ka badan tan aad haysato.|TLS wuxuu ilaaliyey xiriirka. Haddii Application-ku xog khaldan ku soo diro xiriirkaas, TLS ma go’aamiyo cidda leh diiwaanka. Xusuuso kala duwanaanshaha u dhexeeya ilaalinta jidka iyo oggolaanshaha xogta.
Labadee diiwaan ayaa isku xiraya Role iyo natiijada?|Maxaa wali aan laga ogayn qofka isticmaalay Session-ka?
Daar ama dami A, B iyo C. Raadi labada ugu yar ee caddeynaya in xeerka Student la jebiyey.
Maxaa laga ogaan karaa B iyo C marka la isku daro?|Ujeeddada qofka|Session-ka loo celiyey xogta S42|Dhammaan xogtii baxday|1|Waxay xiriirinayaan Session iyo Delivery, halka ujeeddada aan la xaqiijin.
Delivery Log:Diiwaan sheegaya waxa adeeggu celiyey.|Corroboration:Caddeyn kale oo taageerta ama xoojisa gunaanad.
~
Incident Communication|The First Update|Different Audiences|Next Update|Briefing Desk|0
Diyaari warbixin kooban oo kala saaraysa xaqiiqo, waxa aan la hubin iyo tallaabada xigta.
Waa 08:20. Ardaydu waxay rabaan inay ogaadaan in gudbintoodu shaqaynayso. Maamulka wuxuu rabaa inuu ogaado inta ay waxyeelladu gaartay. Kooxda farsamadu waxay u baahan tahay Request ID si ay baaritaanka u sii waddo.|Ka bilow go’aanka qofka warka helaya laga rabo. Kadib dooro xogta ugu yar ee ka caawinaysa go’aankaas.
Fariinta ardayda waxaa ku filan in Results hakad ku jiro, gudbintuna shaqaynayso, iyo goorta warka xiga la filayo. Ka reeb magacyada iyo aqoonsiyada kiiska.|Maamulka u sheeg tirada ugu yar ee la xaqiijiyey, su’aalaha wali furan iyo cidda baaraysa. Kooxda baaraysa sii tixraaca R81 iyadoo loo marayo jidka loo oggolaaday.
Haddii aadan garanayn goorta adeeggu soo noqonayo, ballanqaad waqti warka xiga la siin doono. Ha u beddelin waqtigaas ballanqaad ah in ciladdu dhammaanayso.|Waqtiga ku lifaaq Time Zone. Muujinta 08:45 EAT waxay kooxaha meelo kala duwan jooga ka caawinaysaa inay ka fogaadaan isfaham la’aan.
Maxay ardaydu u baahan yihiin inay ogaadaan hadda?|Waa maxay farqiga u dhexeeya Next Update iyo Recovery Time?
Dooro cidda warka loo diyaarinayo iyo xaaladda adeegga. Akhri qoraalka is beddelaya. Wax fariin ah lama dirayo.
Wali lama oga goorta ciladdu dhammaanayso. Maxaad sheegi kartaa?|Magacyada ardayda|Waqti furitaan oo la qiyaasay inuu hubaal yahay|Waqtiga warka xiga|2|Kooxdu way xakamayn kartaa goorta ay war bixinayso.
Status Update:War kooban oo ku saabsan xaaladda hadda jirta iyo tallaabada xigta.|Audience:Kooxda loo diyaarinayo warka.
~
Post-Incident Review|Two Timelines|Measure the Delay|Close the Loop|Review Clock|0
Cabbir muddada ogaanshaha iyo xaddididda kadibna qeex tallaabo la xaqiijin karo.
R81 wuxuu dhacay 08:10. Alert wuxuu soo baxay 08:12. Results waxaa la hakiyey 08:15. Tusaalahan tababarka ah u qaado in adeegga la soo celiyey 08:40. Final Project-ka waxaad heli doontaa waqtiyo kale oo ku xiran tijaabooyin dheeraad ah. Haddii aad sheegto in jawaabtu qaadatay 30 daqiiqo, maxaa ka qarsoomaya kooxda?|Kala saar waqtiga la ogaaday iyo waqtiga la xaddiday. Labada daqiiqo ee hore waxay la xiriiraan ogaanshaha. Saddexda ku xigtay waxay la xiriiraan go’aanka iyo fulinta hakinta.
Intii u dhexeysay hakinta iyo soo celinta waxaa jiray 25 daqiiqo oo hagaajin iyo tijaabo ah. Haddii aad rabto inaad muddadaas yarayso, dedejinta Alert keliya kuma filna.|Kani waa hal Incident. Mean Time to Detect wuxuu u baahan yahay in muddada ogaanshaha lagu celceliyo dhacdooyin la isu barbar dhigi karo. Qor meesha aad ka bilaabayso iyo meesha aad ku joojinayso cabbir kasta.
Post-Incident Review wuxuu raadiyaa sababta habkii shaqadu u oggolaaday qaladka. Tusaalahan waxaa maqnaa tijaabo hubinaysa in ardayga laga diido xogta qof kale.|Qor tallaabo la cabbiri karo. Kooxda Portal ha ku darto labada tijaabo shanta jid ka hor Version-ka xiga. Qof kale ha xaqiijiyo natiijada. U gudub Final Project si aad u qorto go’aankaaga.
Maxaad hagaajin lahayd haddii waqtiga ugu badan ku baxo tijaabada?|Yaa xaqiijinaya in tallaabada la fuliyey?
R81 wuxuu dhacay 08:10. Dooro waqtiga Alert iyo hakinta. Dhammaan waqtiyadu waa EAT. Eeg halka dib u dhacu ku badan yahay.
08:12 ayaa la ogaaday, 08:15 ayaa la hakiyey. Imisa daqiiqo ayaa u dhexeysa?|3|5|2|0|08:15 marka laga jaro 08:12 waxaa soo baxaya saddex daqiiqo.
Post-Incident Review:Dib u eegis lagu ogaado casharrada dhacdada iyo tallaabooyinka la raacayo.|MTTD:Celceliska muddada u dhexeysa bilowga dhacdooyinka la tixgeliyey iyo ogaanshahooda.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=opsRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const opsOptions=[
['Reader|Student S17|Teacher','Outcome|Unknown|Denied|Result sent'],
['Fields|HTTP only|Decision','Extra|None|Grade|Session Token'],
['App ID|R81|R82','Delay|0 min|6 min|20 min'],
['Role|Student|Teacher','Record|Other|Own','Outcome|Sent|Denied|Missing'],
['Rule|Balanced|Strict|Broad'],
['Copy|Exact|Reformatted','Handoff|Recorded|Missing'],
['R83|Unknown|Denied|Sent'],
['Action|Mute alerts|Pause results|Pause portal'],
['Version|Original|Deny all|Fixed','Rollout|All|Partial'],
['A · Gateway|On|Off','B · Session|On|Off','C · Delivery|On|Off'],
['Audience|Students|Leadership|SOC','Phase|Paused|Restored'],
['Alert|08:12|08:14','Containment|08:15|08:20|08:25']
].map(group=>group.map(o=>o.split('|')))
let ops
function opsReset(){ops={v:[0,0,0]}}
opsReset()
function opsChoose(q,k){ops.v[q]=k;draw()}
function opsLab(j){
return '<p>'+opsCourse[j].tip+'</p>'+opsOptions[j].map(([label,...opts],q)=>{
return '<small>'+label+'</small><div class="switches">'+opts.map((v,k)=>btn('opsChoose('+q+','+k+')',v,'outline '+(ops.v[q]===k?'active':''))).join('')+'</div>'}).join('')+btn('opsReset();draw()','Reset')+'<p class="note">Simulation gudaha Browser-ka ah. Wax xog ah lama dirayo.</p>'
}
function opsModel(j){
const [a,b,c]=ops.v,p=q=>opsOptions[j][q][ops.v[q]+1]
switch(j){
case 0:return [[['Owner','S42'],['Reader',p(0)],['Decision',!b?'Review':b===1?'Denied':a?'Authorized':'Incident']],!b?'Hubi waxa dhab ahaan la celiyey.':b===1?'Codsigan waa la diiday. Qiimee sababta haddii loo baahdo.':a?'Macallinku fasax ayuu u haystaa fasalkan.':'Xogta S42 ayaa gaartay S17. U gudbi kooxda Incident Response.']
case 1:return [[['Gateway','R81 · 200'],['Application',a?'S17 → S42 · denied':'—'],['Extra',p(1)]],(a?'Go’aanka waa muuqdaa. ':'HTTP 200 ma caddeeyo go’aanka. ')+(b?'Ka saar '+p(1)+' oo aan baaritaankan loo baahnayn.':'Wax xasaasi ah oo dheeraad ah lama dooran.')]
case 2:return [[['Gateway','R81 · 05:10 UTC'],['App',p(0)+' · 05:10 UTC'],['Ingested',['05:10','05:16','05:30'][b]+' UTC']],a?'Waqtigu waa isku mid balse ID-yadu way kala duwan yihiin.':'ID-ga iyo waqtigu way is waafaqeen. Dib u dhaca helitaanku waa '+p(1)+'.']
case 3:return [[['Actor',p(0)],['Owner',p(1)],['Rule',c===2?'Data gap':a||b||c?'No match':'Alert']],c===2?'Hubi halka Outcome ka maqan yahay.':a?'Xeerkan waxaa loo dejiyey Student oo keliya.':b?'Diiwaanka waxaa leh ardayga.':c?'Waa la diiday.':'Ardayga ayaa loo diray diiwaan kale.']
case 4:{let [t,f]=[[8,8],[6,2],[10,30]][a],x=100*t/(t+f),y=10*t
return [[['True Positive',t],['False Positive',f],['False Negative',10-t]],'Precision waa '+t+' ka mid ah '+(t+f)+' Alert. Recall waa '+t+' ka mid ah 10 dhacdo.',['Detection Metrics · %',100,[['Precision',x],['Recall',y]]]]}
case 5:return [[['Copy',p(0)],['SHA-256',a?'Different':'Match'],['Handoff',p(1)]],(a?'Ku calaamadee inuu yahay nuqul la beddelay. ':'Bytes-ka nuqulku way waafaqeen asalka. ')+(b?'Wareejintii xog ayaa ka maqan.':'Wareejinta waa la diiwaangeliyey.')]
case 6:return [[['Confirmed sends',a===2?3:2],['Unique records',a===2?2:1],['Unresolved',a?0:1]],['S42 waa la xaqiijiyey. S51 wali waa la baarayaa.','R83 waa la diiday. S42 oo keliya ayaa la xaqiijiyey.','S42 iyo S51 ayaa la xaqiijiyey.'][a]]
case 7:return [[['Results',a?'Paused':'Exposed'],['Submissions',a===2?'Paused':'Open'],['Exposure',a?'Contained':'Active']],['Digniintu way aamustay balse xogtu wali way baxaysaa.','Hubi in gudbin cusub gaartay Database-ka.','Xogtii waa la xaddiday balse imtixaankiina wuu istaagay.'][a]]
case 8:return [[['Own · selected',a===1?'Deny':'Allow'],['Other · selected',a?'Deny':'Allow'],['Release',a===2&&!b?'Pass':'Hold']],b?'Instance duug ah ayaa wali jira.':['Xog qof kale ayaa wali la heli karaa.','Ardaygu ma heli karo natiijadiisa.','Labada tijaabo way gudbeen dhammaan Instances-ka.'][a]]
case 9:return [[['A · Gateway',a?'—':'R81 · 200'],['B · Session',b?'—':'R81 · S17 Student'],['C · Delivery',c?'—':'R81 · S42 sent']],b||c?(b?'Waxaa maqan cidda dalbatay. ':'')+(c?'Waxaa maqan waxa la celiyey.':''):'Xogta S42 ayaa loo celiyey Session-ka S17. Ujeeddada qofka lama xaqiijin.']
case 10:return [[['Audience',p(0)],['Status',p(1)],['Next update',b?'09:00 EAT':'08:45 EAT']],(b?'Results dib ayaa loo furay. ':'Results si ku meel gaar ah ayaa loo hakiyey. ')+['Gudbinta imtixaanku way shaqaynaysaa.','Ugu yaraan hal diiwaan ayaa la xaqiijiyey. Baaritaanka saameyntu wali wuu socdaa.','Dib u eeg R81 iyo muddada ka horreysay hakinta. Ilaali Logs-ka asalka ah.'][a]]
case 11:{let x=2+2*a,y=5+5*b-x;return [[['Event','08:10 EAT'],['Alert',p(0)],['Contained',p(1)]],'Ogaanshuhu wuxuu qaatay '+x+' daqiiqo. Hakintu waxay qaadatay '+y+' daqiiqo oo kale.',['Elapsed time · min',15,[['Detection',x],['Response',y],['Total',x+y]]]]}
}}
function opsPanel(j){
 const [rows,note,chart]=opsModel(j)
 let visual=chart?'<div class="ndSummary">'+chart[0]+'</div>'+chart[2].map(([t,v])=>'<label style="display:grid;grid-template-columns:7em 1fr 3em;align-items:center;font-size:12px;gap:8px">'+t+'<progress style="width:100%;margin:0" max="'+chart[1]+'" value="'+v+'"></progress>'+v+'</label>').join(''):''
 return '<div class="webConsole seal ndPanel" role="status"><h3>'+opsCourse[j].h[3]+' <span class="yes">Simulation</span></h3>'+visual+rows.map(([key,val])=>'<div class="secLine"><b>'+key+'</b><code>'+val+'</code></div>').join('')+'<div class="webOut">'+note+'</div></div>'
}
const opsLabels=['Event|Alert|Incident','Gateway|App Log|Redaction','05:10 UTC|SIEM|08:10 EAT','Student|Other owner|Result sent','Known cases|Alerts|Missed cases','Original|SHA-256|Handoff','R81|S42|R82','Results|Access gate|Submissions','Owner check|Tests|Release','Gateway|Session|Delivery','SOC|Case update|Students','08:10 Event|08:12 Alert|08:15 Pause']
const opsKinds=['pc shield stack','switch stack shield','server cloud server','pc cube stack','stack shield cube','cube shield pc','pc cube pc','server wall pc','shield pc server','switch pc server','server stack pc','pc shield wall']
function opsScene(j,k){
if(k===3)return opsPanel(j)
const title=opsCourse[j].h[k]||'Knowledge Check'
const labels=opsLabels[j].split('|'),types=opsKinds[j].split(' '),pts=[[125,255],[380,161],[635,255]]
let lines=cable(...pts[0],...pts[1])+cable(...pts[1],...pts[2])
return svg(cloud(70,95,.72)+cloud(597,98,.62)+lines+pts.map(([x,y],z)=>g(x,y,base(89,k===z)+g(0,-5,csDevice(types[z]),.87))+label(x,y+80,labels[z],k===z)).join('')+label(380,422,title,false))
}
const opsCase=[
['Timeline','Gateway · R81 · 05:10 UTC<br>App · R81 · 08:10 EAT<br>SIEM · received 08:16 EAT','Intee ayaa u dhexeysa dhacdada iyo helitaanka SIEM?','3 hours|6 minutes|0 minutes',1,'05:10 UTC waa 08:10 EAT. SIEM wuxuu helay lix daqiiqo ka dib. Alert-kii 08:12 wuxuu ka yimid Application-ka.'],
['Authorization','R81 · TLS verified · HTTP 200<br>Session S17 · Student · own records only<br>Delivery · S42 result sent','Maxaa la xaqiijiyey?','TLS failure|Stolen password|Unauthorized disclosure',2,'Response-ku wuxuu qaaday xog ka baxsan fasaxa Session-ka. Sababta qofku u dalbaday wali lama oga.'],
['Scope','R81 · S42 sent<br>R82 · S42 sent<br>R83 · S51 unknown<br>S3 Data Events · from 09:00','Immisa diiwaan oo kala duwan ayaa ugu yaraan la xaqiijiyey ka hor 08:15?','1|2|3',0,'S42 laba jeer ayaa la diray. R83 wali lama xaqiijin. Trail-ka dambe ma daboolayo waqtigaas.'],
['Evidence','App Log · original SHA-256 recorded<br>Working copy · time converted to EAT','Sidee loo ilaaliyaa awoodda dib loogu hubin karo Timeline-ka?','Replace original|Keep both and record changes|Keep screenshot only',1,'Ilaali asalka iyo Hash-kiisa. Qor wareejinta iyo sida waqtiga loo beddelay.'],
['Containment','08:15 · Results exposed<br>Submissions · independent and healthy','Maxaa koobaya dhibaatada iyadoo imtixaanku socdo?','Pause results and verify submissions|Mute alerts|Close submissions only',0,'Xaddid Results oo xaqiiji in gudbin cusub gaartay Database-ka.'],
['Recovery','Zone A · fixed · own allowed · other denied<br>Zone B · old version · other allowed','Labada Zone Traffic bay helayaan. Ma la furi karaa Results?','Open both|Ignore Zone B|Hold and retest all instances',2,'Zone B wali wuxuu bixin karaa xog khaldan. Sug hagaajinta oo tijaabi dhammaan Instances-ka.'],
['Assurance','08:40 · all instances updated<br>Routes tested · 2 / 5<br>Release policy · every route must pass','Maxaa looga baahan yahay kooxda ka hor furitaanka?','Accept sample|Test remaining routes|Wait one hour',1,'Saddex jid wali lama tijaabin. Waqtiga la sugay keligiis ma buuxiyo shuruudda.'],
['Executive Update','08:44 · all five routes passed · monitoring active<br>08:45 · owner approved reopening · R83 unresolved','Warkee ayay caddeyntu taageeraysaa?','Results waa la furay. Hal diiwaan ayaa la xaqiijiyey, baaritaankuna wuu socdaa.|Qofna wax xog ah ma helin.|S17 ayaa si ula kac ah xog u xaday.',0,'Kala saar soo celinta adeegga iyo dhammaadka baaritaanka. R83 wali wuxuu u baahan yahay caddeyn.']]
const opsFields=[
['Executive Summary','Maxaa ku dhacay R81, adeeggeese hadda shaqaynaya?'],
['Timeline & Scope','Isku hagaaji UTC iyo EAT. Maxaa laga og yahay S42 iyo S51?'],
['Containment & Recovery','Maxaad hakisay? Maxaa la hubiyey ka hor furitaanka 08:45?'],
['Owner & Follow-up','Magacow kooxda masuulka ah, waqtiga iyo tijaabada looga hortagayo in ciladdu soo noqoto.']]
function opsProject(s=state.opsStep||0){
state.opsStep=s;persist()
if(s===opsCase.length){
pop('Incident Report','<p>Ku qor erayadaada go’aannada kiiska R81. Adeegso xogta tababarka keliya. Browser-ka ayaa xafidaya qoraalkaaga. Qoraalka adiga ayaa dib u eegaya.</p><details><summary>Case Notes · 8 decisions</summary>'+opsCase.map(r=>'<div class="opsCard"><small>'+r[0]+'</small>'+r[1]+'<p>'+r[5]+'</p></div>').join('')+'</details>'+opsFields.map(([t,h],q)=>'<label>'+t+'<p>'+h+'</p><textarea id="opsField'+q+'" rows="3"></textarea></label>').join('')+'<div id="opsStatus" role="status">'+(state.opsPass?'✓ Final Capstone complete':'')+'</div>'+btn('opsFinish()','Finish & Download','primary')+btn('opsProject(0)','Retry'))
opsFields.forEach((_,q)=>{let t=el('opsField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}})
return}
let r=opsCase[s]
pop('Final Capstone · Case R81','<small>Decision '+(s+1)+' / 8 · '+r[0]+'</small><progress max="8" value="'+(s+1)+'"></progress><div class="opsCard"><small>CASE FILE · '+(s+1)+'</small>'+r[1]+'</div><h3>'+r[2]+'</h3>'+r[3].split('|').map((v,q)=>btn('opsJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="opsResult" role="status"></div>'+(s?btn('opsProject('+(s-1)+')','Back'):''))
}
function opsJudge(s,q){
let r=opsCase[s],ok=q===r[4]
el('opsResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[5]+'</p>'+(ok?btn('opsProject('+(s+1)+')',s===7?'Write Report':'Continue','primary'):'')
}
function opsFinish(){
let fields=opsFields.map((_,q)=>(state['opsField'+q]||'').trim()),missing=fields.findIndex(t=>!t)
if(missing>=0){el('opsStatus').textContent='Buuxi qaybta '+opsFields[missing][0]+'.';el('opsField'+missing).focus();return}
state.opsPass=true;persist();sidebar()
el('opsStatus').textContent='✓ Final Capstone complete · '+state.done.length+' / '+lessons.length+' Lessons'
let report=['Defense · Incident Report · R81\nTraining Simulation',...opsFields.map(([t],q)=>t+'\n'+fields[q]),'Decision Review',...opsCase.map(r=>r[0]+' — '+r[5])].join('\n\n')
let a=document.createElement('a');a.download='R81-Incident-Report.txt';a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
