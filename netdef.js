chapters.push('Network Architecture','Firewall Decisions','Secure Access','Visibility & Monitoring','Layered Defense')
const ndRef=refs.length
refs.push(...[["NIST · Firewall Policy","https://csrc.nist.gov/pubs/sp/800/41/r1/final"],["NIST · Zero Trust Architecture","https://csrc.nist.gov/pubs/sp/800/207/final"],["NIST · WLAN Security","https://csrc.nist.gov/pubs/sp/800/153/final"],["NIST · Remote Access","https://csrc.nist.gov/pubs/sp/800/46/r2/final"],["NIST · Intrusion Detection and Prevention","https://csrc.nist.gov/pubs/sp/800/94/final"],["NIST · Log Management","https://csrc.nist.gov/pubs/sp/800/92/final"],["NIST · Contingency Planning","https://csrc.nist.gov/pubs/sp/800/34/r1/final"],["NIST · Security Configuration Management","https://csrc.nist.gov/pubs/sp/800/128/final"],["OWASP · TLS","https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html"],["AWS · Network ACLs","https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"],["AWS · Security Groups","https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"],["NIST · Network Security","https://csrc.nist.gov/pubs/sp/800/215/final"]])
const ndCourse=`Network Security Policy|A Working Portal|Required Flows|Least Privilege|Flow Planner|0
Ka soo saar hawsha ardayga xiriirrada Network ee loo baahan yahay iyo cidda bilaabaysa mid kasta.
Module 09 waxaad shahaado u dalabtay S17. Ardaygu wuxuu u baahan yahay in jawaabtu ka soo gaarto Portal-ka. Ma u baahan yahay in Laptop-kiisu si toos ah ula xiriiro Database-ka haya natiijooyinka?|Network Security Policy waa xeer qeexaya qaybaha wada xiriiri kara, adeegga ay u baahan yihiin iyo sababta xiriirka loo oggolaaday. Ka bilow hawsha la qabanayo ka hor intaadan dooran qalabka fulinaya xeerka.
Ardaygu wuxuu HTTPS kula xiriirayaa qaybta dadweynaha ee Portal-ka. Qaybtaas oo ah Gateway ayaa codsiga gaarsiinaysa Application-ka. Application-ka ayaa xiriir gaar ah la samaynaya Database-ka. Mid kasta waxaa bilaabaya qaybta u baahan adeegga xiga.|Flow wuxuu tilmaamayaa socod xog oo leh Source, Destination iyo Protocol. Marka la adeegsanayo TCP, Source Port iyo Destination Port ayaa sidoo kale lagu kala gartaa xiriirrada.
Shaqada ardayga waxaa lagu fulin karaa saddex xiriir oo xaddidan. In si toos ah Database loogu furo ardayga waxay siin lahayd jid aanu hawshiisu u baahnayn. Xeerka Least Privilege ee Module 07 ayaa halkan lagu dabaqayaa xiriirrada.|Qor cidda masuulka ka ah Flow kasta. Haddii adeeg dambe laga saaro Portal-ka, waxaa fududaanaysa in la garto xiriirkii loo furay ee hadda aan loo baahnayn.
Yaa dhab ahaan bilaaba xiriirka Database-ka?|Sidee loo sharxi karaa baahida Gateway ugu xirmayo Application-ka?
Dooro Source iyo Destination. Xeerku wuxuu oggol yahay oo keliya Student → Gateway, Gateway → App iyo App → Database.
Yaa u baahan xiriirka Database-ka ee tusaalahan?|Student|App|Guest|1|Application-ka ayaa akhriya diiwaanka si uu u diyaariyo jawaabta.
Network Security Policy:Xeer xaddida xiriirrada Network iyadoo lagu salaynayo baahida adeegga.|Flow:Socod xog oo xiriir gaar ah lagu kala garto.|Gateway:Qayb gudbisa xiriir u dhexeeya laba dhinac.
~
Segmentation & VLANs|Shared Switch|Broadcast Domain|Inter-VLAN Policy|Zone Map|11
Kala saar goynta Broadcast Domain, helitaanka Route iyo oggolaanshaha xiriirka.
Laba Laptop ayaa ku xiran isla Switch. Mid waxaa isticmaala arday, kan labaadna shaqaalaha Finance. Ma khasab baa in labaduba helaan isla Broadcast-ka?|Segmentation waa kala qaybinta Network si loo xaddido xiriirrada iyo baaxadda saameynta cilad. Qayb loo dejiyey xeerar gaar ah waxaa halkan lagu magacaabaa Zone.
VLAN wuxuu Switch-ka u kala saaraa Broadcast Domains. Tusaalahan Student waa VLAN 10, Finance waa VLAN 20. Mid walba wuxuu leeyahay IP Subnet u gaar ah. Broadcast-ka caadiga ah ee VLAN 10 gudaha ayuu ku ekaadaa.|Si xog IP ahi uga gudubto labada Subnets waxaa loo baahan yahay Routing. Haddii Route jiro, waxaa weli jiri kara Policy diidaya xiriirka. Labada go’aan waxay ka jawaabayaan halka loo maro iyo in loo oggol yahay.
Laba qalab oo isla VLAN ku jira ayaa xaalado badan si toos ah u wada xiriira. Haddii Firewall uu joogo oo keliya jidka labada VLAN u dhexeeya, xiriirka gudaha hal VLAN waxaa laga yaabaa inuusan marin Firewall-kaas.|Hubi meesha xeerku ka dhaqan gelayo. Haddii qalabka gudaha hal Zone u baahan yahay kala xaddidid, waxaad ku dari kartaa Host Firewall ama hab kale oo qalabka kala sooca.
Maxay wadaagaan qalab isla Switch ku xiran balse VLAN kala duwan leh?|Xaggee lagu fulin karaa xeer haddii xogtu aysan marin Router-ka?
Source waa VLAN 10. Dooro meesha loo socdo, Route iyo Policy. Tusaalahan qalabka isla VLAN wuu wada xiriiri karaa.
Maxaa gudbiya IP Traffic u dhexeeya laba Subnets?|Routing|Magaca VLAN|Broadcast keliya|0|Routing ayaa gudbiya xogta u dhexeysa Subnets. Policy ayaa xaddidi karta gudbinta.
Segmentation:Kala qaybinta Network si qayb kasta loogu dejiyo xeer ku habboon.|VLAN:Kala saarid macquul ah oo lagu sameeyo Layer 2 Network.|Broadcast Domain:Qaybta Network ee Broadcast-ku gaari karo.
~
DMZ & Service Tiers|Public Entry|Private App|Data Tier|Campus Architecture|0
U meelee adeeg kasta Zone ku habboon oo sharax saameynta marka xiriir ka dhexeeya laba qaybood la waayo.
Portal-ka waa in laga soo gaari karaa Internet-ka. Diiwaanka lacagta iyo xogta imtixaanka waa inay ku sii jiraan qaybaha gudaha. Sidee labadan baahi loo wada buuxin karaa?|DMZ waa Zone loo qoondeeyo adeegyada xiriirka dibadda qaabila. Tusaalahan waxaa ku jira Reverse Proxy oo qaabila codsiga ardayga, kadibna la xiriira App gudaha ah.
Web Tier waa meesha codsiga lagu qaabilo. App Tier wuxuu hubiyaa Session iyo Ownership. Data Tier wuxuu hayaa diiwaanka. Xiriir kasta wuxuu leeyahay xeer iyo sabab u gaar ah. Jid toos ah oo Internet-ka uga yimaada Data Tier laguma darin naqshaddan.|Haddii Web Tier uu shaqaynayo balse xiriirkii App Tier maqan yahay, Browser-ku wuxuu heli karaa bogga bilowga oo keliya. Haddii App-ku shaqaynayo balse Data Tier maqan yahay, codsi u baahan diiwaan ayaa fashilmi kara.
Marka aad cilad baarayso, kala saar qayb shaqaynaysa iyo hawl dhan oo dhammaatay. Jawaab ka timid Reverse Proxy ma caddaynayso in Database-ku helay codsiga.|DMZ wuxuu yareyn karaa xiriirrada gaara gudaha. App-ka waxaa weli saaran masuuliyadda ah in qofka loo celiyo xogtiisa oo keliya.
Maxaa Portal-ku u muujin karaa bogga bilowga iyadoo shahaado la dalban karin?|Sheeg labada meelood ee laga rabo Evidence si loo xaqiijiyo in App-ku helay codsiga.
Daar ama jooji xiriir kasta. Raadi halka ugu horreysa ee codsiga u baahan Database uu ku istaagayo.
Maxaa laga og yahay marka bogga dadweynuhu furmo?|Database oo dhan ayaa shaqaynaya|Dhammaan Permissions waa sax|Qaybtii soo celisay bogga ayaa jawaabtay|2|Jawaabta hal adeeg ma xaqiijinayso qaybaha uusan codsigaasi u baahnayn.
DMZ:Zone kala dhex gala adeegyada dibadda laga helo iyo qaybaha gudaha.|Reverse Proxy:Adeeg qaabila codsiga Client-ka oo u sii gudbiya Server kale.|Tier:Qayb naqshadeed leh shaqo gaar ah.
~
Packet Filtering & ACLs|Packet Header|Match Criteria|Default Deny|Packet Judge|0
Qiimee Packet adigoo kala saaraya Protocol, Destination Port iyo meesha uu u socdo.
Portal-ka jaamacadda wuxuu tusaalahan HTTPS ku bixiyaa TCP Port 443. Xeerku wuxuu oggol yahay Student inuu gaaro Gateway isagoo adeegsanaya xiriirkaas. Haddii Packet-ku sido tirada 443, ma ku filan tahay in la oggolaado?|Packet Filter wuxuu eegi karaa qaybo ka mid ah Header-ka si uu u go’aamiyo in Packet la gudbiyo. ACL ama Access Control List waxay ururisaa xeerarka oggolaanshaha iyo diidmada.
Laptop-ku wuxuu xiriirkan u doortay Source Port 51020. Destination Port waa 443. Marka jawaabtu soo noqoto, labada Port way kala door wareegayaan. 51020 waa tiro tusaale ah oo Client-ku u isticmaalayo xiriirkan.|Xeerka Lab-ka wuxuu hubiyaa Destination, Protocol iyo Destination Port. Saddexduba waa inay sax yihiin. UDP 443 wuxuu yeelan karaa adeeg sax ah sida HTTP/3, laakiin jaamacaddan waxay tusaalahan adeegsanaysaa TCP oo keliya.
Default Deny wuxuu diidayaa Traffic aan lahayn oggolaansho cad. Ujeeddadu waa in xiriir cusub aan si aan ula kac ahayn loogu darin wixii hore loo oggolaaday.|TCP 443 oo gudbay ma xaqiijinayo waxa ku jira Application-ka, saxnaanta Certificate-ka ama milkiilaha shahaadada. Mid kasta waxaa qiimeeya qayb kale.
Maxay u kala duwan yihiin TCP 443 iyo UDP 443?|Marka jawaabtu soo noqoto Port kee ayaa noqonaya Destination Port?
Source waa Student. Dooro Target, Protocol iyo Destination Port. Eeg shuruud kasta gooni ahaan.
Haddii Client-ka uu ka soo diray 51020 kuna socday 443, jawaabtu Port kee ayay ku socotaa?|443|51020|Lama beddelo labada Port|1|Jawaabtu waxay u socotaa Port-kii Client-ku u qoondeeyey xiriirka.
ACL:List ka kooban xeerar lagu oggolaado ama lagu diido Traffic.|Packet Filter:Qayb go’aan ku salaysa sifooyinka Packet-ka.|Destination Port:Port-ka loo dirayo xogta.
~
Rule Order & Shadowing|Two Rules|First Match|Shadowed Rule|Rule Reorder|9
Saadaali Rule-ka go’aanka gaaraya marka dhowr Rule ay wada waafaqaan isla Packet.
Waxaad haysaa laba xeer oo ku saabsan adeegga TCP 443. Mid wuxuu oggol yahay Student inuu gaaro Gateway. Midka kale wuxuu diidayaa dhammaan xiriirrada Student ee adeeggan. Labaduba waxay khuseeyaan codsiga ardayga. Kee ayaa go’aaminaya?|Waxay ku xiran tahay sida qalabka u qiimeeyo Rules-ka. Casharkan wuxuu adeegsadaa First Match. Habkan marka ugu horreysa ee Rule uu waafaqo Packet ayaa go’aankiisa la qaataa.
Haddii oggolaanshaha gaarka ahi ka horreeyo diidmada guud, codsiga Gateway waa la gudbinayaa. Codsiga Data Tier wuxuu dhaafayaa Rule-ka koowaad, kadibna wuxuu la kulmayaa diidmada guud.|Haddii diidmada guud la hor mariyo, codsi kasta oo gaari lahaa oggolaanshaha gaarka ah ayaa hore loo diiday. Rule-kaasi wuxuu noqday Shadowed Rule. Weli wuxuu ku qoran yahay List-ka, laakiin saamayn kuma laha go’aanka.
AWS Network ACLs ayaa tusaale u ah Rules loo qiimeeyo sida ay lambarrohoodu u kala horreeyaan. AWS Security Groups waxay leeyihiin hab kale oo isku dara oggolaanshaha. Had iyo jeer hubi habka qalabka aad maamulayso.|Marka aad qiimaynayso isbeddel, qor tusaale ay tahay inuu gudbo iyo mid ay tahay inuu istaago. Natiijada ku dar lambarka Rule-ka go’aanka gaaray.
Sidee Rule ugu jiri karaa List balse aanu waligiis shaqayn?|Saadaali waxa ku dhacaya codsi Data Tier ah marka la kala beddelo labada Rule.
Labadan Rule waxay khuseeyaan Student iyo TCP 443. Kala beddel boosaskooda, kadib dooro Destination. Fiiri Rule-ka la gaaray.
Habka First Match, maxaa dhacaya marka Rule hore uu go’aan gaaro?|Qiimaynta ayaa halkaas ku dhammaata|Rule-ka ugu dambeeya ayaa go’aamiya|Mar walba Allow ayaa guuleysta|0|Rule-ka ugu horreeya ee waafaqa ayaa go’aamiya tusaalahan.
First Match:Go’aanka Rule-ka ugu horreeya ee waafaqa Packet.|Shadowed Rule:Rule aan saamayn lahayn maadaama kii ka horreeyey daboolay dhammaan xaaladihiisa.
~
Stateful & Stateless Firewalls|Outbound Request|Return Traffic|State Timeout|Return Path|10
Kala saar oggolaanshaha xiriir cusub iyo oggolaanshaha jawaab la xiriirta codsi hore.
Ardaygu wuxuu dalbaday shahaado. Xeerku wuxuu oggolaaday codsigii ka baxay Laptop-ka. Jawaabtii Gateway ayaa hadda ku soo socota. Sidee Firewall-ku u go’aaminayaa in jawaabtan la gudbin karo?|Stateless Filter wuxuu Packet walba ku qiimeeyaa xeerarka ku habboon jihadiisa. Xeer oggolaaday codsigii baxay keligiis ma go’aamiyo waxa ku dhacaya jawaabta.
Stateful Firewall wuxuu hayn karaa State Table uu ku raaco xiriirrada uu arkay. Jawaab la jaanqaadaysa xiriir la oggolaaday oo wali firfircoon waxaa lagu aqbali karaa iyada oo aan loo baahnayn Rule u gaar ah oo xiriir cusub soo gelinaya.|State-ku wuxuu leeyahay waqti uu dhacayo. Marka xogta xiriirkii hore dhammaato, qalabku ma haysto isla caddayntii uu ku xiriirin lahaa Packet-ka soo noqday iyo codsigii hore.
Lab-kan Stateful wuxuu aqbalayaa oo keliya jawaab waafaqsan State firfircoon. Ma jiro Rule kale oo oggolaanaya Traffic soo galaya. Habka Stateless waxaa go’aanka gaaraya Return ACL. Qalabka dhabta ahi wuxuu yeelan karaa xeerar kale.|Haddii codsiga iyo jawaabtu maraan laba Firewall oo aan State wadaagin, kan labaad waxaa ka maqnaan karta xogta xiriirka. Ka fiirso labada jiho marka la qiimaynayo jidka.
Maxaa is beddelaya marka State-ku dhaco?|Xeerkee ayaad dib u eegi lahayd haddii Stateless Filter uu oggolaado codsiga oo uu diido jawaabta?
Dooro habka Firewall-ka. Stateful wuxuu eegayaa State, halka Stateless uu eegayo Return ACL. Beddel xogta khusaysa habkaas.
Maxaa Stateful Firewall ka caawinaya inuu aqoonsado jawaab hore loo filayey?|Magaca bogga|Midabka Browser-ka|State Table|2|State Table wuxuu xiraa xogta labada jiho ee xiriirka la oggolaaday.
Stateful Firewall:Firewall tixgeliya xaaladda xiriirka.|Stateless Filter:Filter Packet kasta si gaar ah u qiimeeya.|State Table:Diiwaan ku meelgaar ah oo laga hayo xiriirrada.
~
Wireless Security|Shared Air|Guest Access|Client Isolation|Wireless Zones|2
Kala saar waxa ilaalinaya xiriirka Wireless iyo waxa xaddidaya adeegyada la gaari karo.
Marti ayaa ku xiran Wi-Fi-ga jaamacadda. Waxay rabtaa inay akhrido jadwalka dadweynaha. Laptop kale oo marti ah iyo Printer-ka Finance ayaa isla dhismaha ku jira. Saddexda meelood ma wada jirtaa sabab loo gaari karo?|SSID waa magaca lagu garto Wireless Network. Magaca la arko keligiis ma xaqiijinayo cidda maamusha Network-ka. Ku xiriir adeeg ay hay’addu kuu xaqiijisay oo raac dejinta ay bixisay.
WPA2 iyo WPA3 waa qoysas habab lagu ilaaliyo xiriirka Wireless. Nooca la adeegsado iyo dejintiisu waxay saameeyaan sida qalabku isu xaqiijiyo iyo ilaalinta xogta u dhexeysa qalabka iyo Access Point. HTTPS wuxuu xogta u ilaaliyaa inta u dhexeysa Client-ka iyo darafka TLS.|Jaamacaddu waxay Guest Wi-Fi ku xirtay Zone u gaar ah. Xeerka Gateway ayaa oggolaanaya adeegga dadweynaha kana hor istaagaya xiriir toos ah oo loo diro Finance. Samaynta magac SSID kale oo keliya ma fulinayso xeerkan.
Client Isolation waa dejin xaddidi karta xiriirka tooska ah ee qalabka Wireless ee isla adeegga ku wada jira. Xadka ay gaarto wuxuu ku xiran yahay qalabka iyo naqshadda. Tusaalahan waxaa la eegayaa laba Guest oo isla Access Point ku xiran.|Hubinta kala saaridda Guest iyo Finance iyo hubinta kala saaridda labadii Guest waa laba tijaabo oo kala duwan. Qor xeerka masuulka ka ah mid kasta.
Maxay kala qabtaan WPA iyo HTTPS?|Yaa go’aaminaya xiriirka martida iyo Printer-ka Finance?
Dooro meesha Guest u socdo. Daar ama dami Client Isolation ee labada Guest. Xeerka Finance ma beddelmayo.
Maxaa tusaalaha ka joojinaya Guest inuu si toos ah u gaaro Finance?|Zone Policy|Magaca SSID|HTTPS-ka jadwalka|0|Xeerka u dhexeeya Zones ayaa diiday xiriirka Finance.
SSID:Magaca Wireless Network lagu aqoonsado.|Client Isolation:Dejin xaddidaysa xiriirka qalab Wireless oo wada jira.|Access Point:Qalab isku xira Wireless Clients iyo Network.
~
VPN & Remote Access|Off Campus|Encrypted Tunnel|Access Scope|Tunnel Map|3
Sharax qaybta jidka uu VPN ilaaliyo iyo sababta Permission loogu baahan yahay adeegga laftiisa.
Shaqaale Finance ah ayaa guriga jooga. Wuxuu u baahan yahay Report gudaha ah iyo bogga wararka jaamacadda. VPN-ku markuu shaqeeyo, labadan xiriir ma wada marayaan isla jidka?|VPN wuxuu abuuraa Tunnel u dhexeeya qalabka shaqaalaha iyo VPN Gateway-ga hay’adda. Xogta loo xushay Tunnel-ka waxaa la ilaaliyaa inta ay u dhexeyso labadan daraf.
Full Tunnel-ka tusaalaha wuxuu labada xiriirba sii mariyaa Gateway-ga. Split Tunnel wuxuu Gateway-ga sii mariyaa oo keliya xiriirka Finance. Bogga wararka waxaa loo maraa jidka Internet-ka ee guriga. Routing Policy ayaa qeexda kala doorashada.|Kadib marka Tunnel-ku ku dhammaado Gateway-ga, xiriirka gudaha waxaa loo qorsheeyaa ilaalintiisa. HTTPS oo ku dhammaanaya adeegga saxda ah ayaa ilaalin kara xogta Application-ka inta jidkaas lagu jiro.
In shaqaaluhu ku xirmay VPN waxay xaqiijin kartaa shuruud ka mid ah Remote Access. Adeegga Finance wuxuu weli hubiyaa Role iyo Session sax ah. Xeerka tusaalahan wuxuu u baahan yahay labadaba Tunnel iyo Finance Role.|Doorashada Full ama Split waxay ku xiran tahay baahida hay’adda, awoodda Gateway-ga iyo sida qalabka loo maamulo. Lab-ku wuxuu muujinayaa laba jid, mana beddelo Network-ka qalabkaaga.
Xaggee ku dhammaanayaa ilaalinta Tunnel-kan?|Haddii Role-ka laga saaro shaqaalaha, maxaa ku dhacaya Report-ka?
Dooro Full ama Split, kadibna kala eeg News iyo Finance. Labada xaaladoodba xiriirka VPN-ku wuu shaqaynayaa.
Split Tunnel-kan muxuu u maraa bogga wararka?|Database|Internet-ka guriga|Finance Gateway mar kasta|1|Routing Policy-gu wuxuu Tunnel-ka u xushay adeegga Finance oo keliya.
VPN:Xiriir gaar ah oo ka dul shaqeeya Network kale.|Split Tunnel:Hab qayb keliya oo Traffic ah loogu mariyo VPN.|Full Tunnel:Hab Traffic-ka loo qorsheeyey oo dhan loogu sii mariyo VPN Gateway.
~
Zero Trust Architecture|One Resource|Policy Decision|Enforcement|Access Decision|1
Sharax sida Identity, xaaladda Device iyo Resource-ku uga qayb qaataan hal go’aan.
Laptop-ka Finance wuxuu ku xiran yahay gudaha dhismaha. Ma ku filan tahay meesha uu ku xiran yahay in la siiyo dhammaan Reports-ka? Dib u xasuuso Module 07 oo aad ku kala saartay Authentication iyo Authorization.|Zero Trust waa hab naqshadeed aan kalsooni si otomaatig ah u siin Account ama qalab iyadoo lagu salaynayo meesha uu Network-ka kaga jiro. Tixgelinta ugu weyn waa Resource-ka la doonayo iyo shuruudaha lagu gaari karo.
Policy Engine wuxuu qiimeeyaa Evidence sida Identity la xaqiijiyey, Role iyo xaaladda qalabka. Policy Enforcement Point wuxuu fulinayaa natiijada oo u oggolaanaya ama ka hor istaagaya xiriirka. Qaybahan waxaa loo fulin karaa habab kala duwan.|Device Posture wuxuu tilmaami karaa xaaladda Updates ama in qalabka si rasmi ah loo maamulo. Xaalad aan xog laga hayn iyo xaalad si cad u fashilantay waxay yeelan karaan sabab kala duwan inkastoo labadaba la hakiyo.
Xeerka jaamacaddan wuxuu Report-kan u baahan yahay MFA cusub, qalab buuxiyey shuruudaha iyo Role-ka Finance. Xeerkaasi waa doorasho u gaar ah adeeggan. Bogga wararka dadweynaha shuruudahaas looma baahna.|Haddii Role is beddelo ama qalabku waayo xaaladdii lagu oggolaaday, dib ayaa loo qiimayn karaa gelitaanka. Diiwaangeli waxa sababay go’aanka si qofka masuulka ahi u ogaado tallaabada xigta.
Maxaa Report gaar ah iyo News dadweyne u kala shuruud duwan yihiin?|Marka xaaladda qalabku Unknown tahay, xogtee kaa maqan?
Beddel MFA, Device iyo Role. Eeg shuruudaha ay tahay in la buuxiyo ka hor gelitaanka Finance.
Qalabku gudaha jaamacadda ayuu yaal. Maxaa kale oo loo baahan yahay?|IP Address oo keliya|Magaca dhismaha|Qiimaynta shuruudaha Resource-ka|2|Go’aanka waxaa lagu saleeyaa xogta la xaqiijiyey ee la xiriirta adeegga.
Zero Trust:Hab oggolaanshaha ku saleeya shuruudaha Resource-ka halkii meesha oo keliya laga eegi lahaa.|Policy Engine:Qayb qiimaysa shuruudaha gelitaanka.|Device Posture:Xaaladda qalabka marka loo eego shuruudaha hay’adda.
~
TLS Termination|Browser to Proxy|Second Connection|Certificate Check|TLS Journey|8
Kala saar laba xiriir oo madax bannaan marka Reverse Proxy uu soo afjaro TLS.
S17 wuxuu Browser-ka ka arkay HTTPS markii uu shahaadada dalbanayey. Reverse Proxy ayaa aqbalay xiriirkaas. Sidee ayay xogtu uga sii gudubtaa Proxy-ga ilaa App-ka?|TLS Termination waa meesha xiriirka TLS ku dhammaado ee xogta lagu heli karo qaabkii ay ahayd. Tusaalahan Browser-ku wuxuu la hadlayaa Proxy-ga, Proxy-guna wuxuu bilaabayaa xiriir labaad.
Haddii xiriirka labaad adeegsado HTTP caadi ah, qaybtaas ma hesho ilaalinta TLS ee xiriirka hore. Haddii Proxy-gu sameeyo TLS cusub, waa inuu xaqiijiyaa Certificate-ka App-ka iyo magaca adeegga la filayo.|Labada xiriir waxay leeyihiin Keys iyo go’aanno aqoonsi oo kala gaar ah. Certificate-ka saxda ah ee Portal-ka dadweynaha keligiis kama jawaabo waxa ka jira xiriirka gudaha.
Xeerka jaamacaddan wuxuu dalbanayaa TLS la xaqiijiyey labada qayboodba. Haddii hubinta Certificate-ka App-ku fashilanto, Proxy-gu waa inuu joojiyaa gudbinta xogta gaarka ah oo kooxda masuulka ah gaarsiiyaa ciladda.|Xitaa marka labada qayboodba la ilaaliyo, Proxy-gu wuxuu maamulaa xogta dhexda ku jirta. Xaddid xogta ku dhacaysa Logs-kiisa iyo cidda maamuli karta.
Yaa ah Client-ka xiriirka labaad?|Kee ka mid ah labada Certificate ayay tahay in Browser-ku hubiyo?
Dooro xaaladda labada xiriir. Xeerkan wuxuu aqbalayaa oo keliya laba xiriir oo TLS-kooda la xaqiijiyey.
Yaa hubinaya Certificate-ka App-ka ee xiriirka labaad?|Reverse Proxy|Ardayga si toos ah|Printer-ka|0|Proxy-ga ayaa bilaabay xiriirka labaad waana Client-kiisa.
TLS Termination:Meesha xiriir TLS ku dhammaado.|Upstream:Adeegga uu Proxy-gu u sii diro codsiga.|Certificate Validation:Hubinta ansaxnimada Certificate iyo aqoonsiga la filayo.
~
IDS & IPS|Observed Traffic|Alert|Inline Action|Sensor Placement|4
Kala saar waxa Sensor arkay, digniinta uu diray iyo tallaabada runtii la qaaday.
Module 08 waxaad aragtay in Alert u baahan yahay baaritaan. Hadda kooxda ayaa ku weydiinaysa in Traffic-kii digniinta keenay uu gaaray Portal-ka. Xaggee Sensor-ku yaallay, muxuuse samayn karay?|IDS waa System loogu talagalay inuu aqoonsado dhacdooyin shaki leh oo soo saaro digniin. IPS wuxuu sidoo kale awood u yeelan karaa inuu joojiyo Traffic iyadoo lagu salaynayo Policy.
Passive Sensor-ka tusaalahan wuxuu helaa nuqul xogta ah. Wuxuu soo saari karaa Alert, halka go’aanka gudbinta uu gacanta ugu jiro qalabka jidka ku jira. Inline Sensor wuxuu ku jiraa jidka xogtu marayso.|Xitaa marka Sensor uu yahay Inline, waxaa laga yaabaa in Policy-gu yahay Alert Only. Haddii xeerku yahay Block oo xaaladdii la qeexay dhacdo, tusaalahan wuxuu diiwaangelinayaa Drop.
Lab-ku wuxuu adeegsadaa dhacdooyin waxbarasho oo hore loo calaamadeeyey. Haddii Alert jirto balse aan la hayn Drop, eeg diiwaanka gudbinta iyo kan Application-ka ka hor intaadan go’aamin waxa gaaray adeegga.|Ka hor inta aan Policy cusub lagu dabaqin hawl muhiim ah, qiimee False Positives iyo saameynta ay ku yeelan lahaayeen ardayda. Samee qorshe dib loogu celin karo xeerkii hore.
Maxay ku kala duwan yihiin Alert iyo Drop?|Maxaa la hubinayaa marka Alert la helay laakiin natiijada gudbintu maqan tahay?
Dooro qaabka Sensor-ka iyo in dhacdada tusaaluhu waafaqday Rule-ka. Eeg Alert iyo Action mid kasta gooni ahaan.
Passive Sensor-kan ayaa soo saaray Alert. Maxaa la xaqiijiyey?|Traffic waa la joojiyey|Sensor-ku wuxuu diiwaangeliyey calaamad|App-ku wuu fuliyey dalabka|1|Meesha Sensor-ku yaal iyo tallaabada uu qoray ayaa xaddidaya waxa laga soo saari karo.
IDS:System aqoonsada oo soo sheega dhacdooyin laga shakiyo.|IPS:System awood u leh inuu xaddido Traffic marka shuruud la qeexay dhacdo.|Inline:Qaab qalabku si toos ah ugu jiro jidka xogta.
~
Network Logs & Correlation|Firewall Log|Proxy Log|Application Log|Evidence Trail|5
Raac hal codsi adigoo kala saaraya go’aanka Firewall-ka, jawaabta Proxy-ga iyo go’aanka App-ka.
Firewall Log wuxuu leeyahay Allow. Ardayguse wuxuu helay 403. Sidee labadan natiijo u wada noqon karaan kuwo sax ah?|Firewall-ku wuxuu qiimeeyey xiriirka. Application-ku wuxuu qiimeeyey codsi gaar ah oo ku dhex jiray xiriirkaas. Mid kasta wuxuu leeyahay macne u gaar ah.
Firewall-ku wuxuu qori karaa waqtiga, Source, Destination, Ports iyo Action. Proxy-gu wuxuu qori karaa aqoonsiga xiriirka iyo Request ID. App-ku wuxuu isla Request ID ku xiriirin karaa go’aanka Ownership. Goobta ay ku kulmaan ayaa kuu sahlaysa inaad isku xirto dhacdooyinka.|Hal xiriir wuxuu qaadi karaa dhowr HTTP Requests. Request ID ma aha wax Firewall kasta si toos ah u arko. Tusaalahan Proxy-ga ayaa diiwaangeliyey xiriirka u dhexeeya Flow F21 iyo Requests Q1 iyo Q2.
Haddii Q1 uu gaaray App oo helay 403, lama oran karo Network-ku wuu jabay. Haddii Q2 uu helay 200, taasina kama jawaabto cidda xaqa u lahayd Q1. Mid kasta kala soco aqoonsigiisa.|Marka xog laga waayo App-ka, hubi in Logs-ku dhammaystiran yihiin iyo in saacadaha la iswaafajiyey. Qor waxa aan la hubin. Ka fogow in Session Tokens ama xogta shahaadada lagu kaydiyo Logs.
Maxaa dhici kara haddii aad isku xirto dhacdooyin waqtiga oo keliya wadaaga?|Sidee hal Flow u yeelan karaa laba HTTP Status oo kala duwan?
Dooro Request. Q1 iyo Q2 waxay wadaagaan Flow. Q3 waxa ka maqan App Log. Raadi natiijada ugu dambaysa ee la hubo.
Firewall Allow iyo App 403 maxay tusaalahan tilmaamayaan?|Labada diiwaan waa khalad|Diiwaanka ardayga ayaa la tirtiray|Xiriirku wuu gudbay balse App-ka ayaa hawsha diiday|2|Labada go’aan waxay khuseeyaan laba heer oo kala duwan.
Log Correlation:Isku xiridda diiwaanno leh xiriir la xaqiijin karo.|Request ID:Aqoonsi loo qoondeeyey codsi gaar ah.|Flow Log:Diiwaanka astaamaha iyo go’aanka xiriir Network.
~
Defense in Depth|Network Gate|Host Gate|App Gate|Layer Explorer|11
Kala saar shaqada Network Firewall, Host Firewall iyo Application Authorization marka ay hal codsi qiimaynayaan.
Ardaygu wuxuu ku soo xirnaa Wi-Fi-ga jaamacadda. Portal-ku wuxuu u shaqaynayaa ardayda oo dhan. Si kastaba, codsiga C42 waxaa akhrin kara oo keliya S42. Sidee baad u ilaalin kartaa adeegga dadweynaha iyo xogta gaarka ah isku mar?|Defense in Depth waa adeegsiga dhowr hab oo ilaalin ah oo is dhammaystira. Hab kasta wuxuu xaddidayaa khatar gaar ah. Si fiican u qeex waxa heer walba ogaan karo.
Network Firewall wuxuu qiimeeyaa xiriirka u dhexeeya Zones. Host Firewall wuxuu ku shaqeeyaa qalabka uu adeeggu saaran yahay. Tusaalahan Host-ka App wuxuu ka aqbalaa xiriirka loogu talagalay oo keliya Proxy-ga la ansixiyey.|Application-ku wuxuu hubiyaa aqoonsiga iyo lahaanshaha codsiga. Network Firewall ma hayo diiwaanka sheegaya cidda leh C42. Haddii labada Firewall oggolaadaan xiriirka, App-ku weli wuu diidi karaa akhriska.
Xeerar isku mid ah oo meel keliya laga soo guuriyey waxay wada qaadan karaan khalad isku mid ah. Qiimaha lakabyadu wuxuu kordhaa marka ay ku salaysan yihiin caddeymo kala duwan oo si madax bannaan loo tijaabiyey.|Marka xiriirka lagu joojiyo heerka koowaad, heerka labaad wali wax go’aan ah ma gaarin. Report-ka ku qor Not reached si aad uga soocdo Deny. Labaduba jawaab kama siinayaan in xeerka dambe sax yahay.
Xagee laga helaa xaqiiqada ku saabsan milkiilaha C42?|Haddii Host Firewall uu diido xiriirka, App-ku ma helay codsiga?
C42 waxaa leh S42. Dooro labada xeer iyo Account-ka. U fiirso heerarka aan codsigu gaarin.
Network iyo Host labaduba way oggolaadeen. S17 wuxuu rabaa C42. Yaa go’aaminaya lahaanshaha?|Application-ka|Switch-ka|Wi-Fi-ga|0|Application-ka ayaa heli kara xiriirka Account iyo Record.
Defense in Depth:Habab ilaalin oo is dhammaystira laguna fuliyo heerar kala duwan.|Host Firewall:Firewall ku shaqeeya qalabka uu ilaalinayo.|Not reached:Heer uusan codsigu gaarin.
~
Availability & Failover|Two Gateways|Shared Dependency|Service Recovery|Failover Drill|6
Ogow halka hal cilad ay laba jid wada joojin karto oo qiimee in adeeggu fulin karo hawshiisa.
Xafiisku wuxuu iibsaday laba Gateway si ardaydu u sii dalban karaan shahaado marka mid ciladoobo. Labaduba waxay ku xiran yihiin hal Uplink. Ma dhammaatay khatartii adeeggu hal mar wada istaagi lahaa?|Redundancy waa helitaanka qaybo kale oo qaban kara hawsha marka qayb maqan tahay. Single Point of Failure waa qayb marka ay shaqayn weydo keenta in adeeggu wada istaago.
Tusaalahan Gateway A ayaa marka hore la adeegsadaa. Haddii A maqan yahay, Gateway B oo shaqaynaya ayaa la doortaa. Labaduba waxay u baahan yihiin isla Uplink. Markuu Uplink-ku go’o, labaduba way shidnaan karaan iyada oo aan codsi soo gaarin.|Failover waa u wareegidda qaybta beddelka ah. Hab dhab ah wuxuu u baahan karaa waqti lagu ogaado ciladda, lagu beddelo jidka iyo dib loogu soo celiyo Sessions. Lab-ku wuxuu muujinayaa natiijada ka dib marka doorashada jidku dhammaato.
Health Check waxtar leh wuxuu qiimeeyaa hawsha loo baahan yahay. In Gateway uu jawaabo ma muujinayso in App-ku heli karo diiwaanka. Marka adeeg la soo celiyo, tijaabi codsi la oggol yahay iyo mid la rabo in weli la diido.|Haddii jidka beddelka ahi leeyahay xeerar ka duwan kuwii asalka ahaa, helitaanka adeeggu wuu soo noqon karaa iyadoo ilaalintu is beddeshay. Ku dar hubinta Policy qorshaha Failover-ka.
Maxay laba Gateway ugu tiirsanaan karaan isla cilad?|Sidee u hubin lahayd in jidka labaad uu ilaaliyo xogta ardayga?
Beddel Gateway A, Gateway B iyo Uplink. Eeg tirada jidadka la adeegsan karo iyo midka la doortay. App-ka iyo Database-ka waxaa loo qaatay inay shaqaynayaan.
Labada Gateway way shaqaynayaan balse Uplink-ka ay wadaagaan ayaa go’ay. Immisa jid ayaa diyaar ah?|Laba|Eber|Hal|1|Labada jidba waxay u baahan yihiin isla Uplink.
Redundancy:Qaybo dheeraad ah oo qaadi kara hawsha marka qayb ciladoobayso.|Failover:U wareegidda qayb shaqaynaysa marka tii hore la waayo.|Single Point of Failure:Qayb keliya oo maqnaanshaheedu joojin karo adeeg dhan.
~
Firewall Change Review|Proposed Change|Acceptance Tests|Rollback|Change Simulator|7
Qor shuruudaha lagu aqbalayo isbeddel iyo waxa sababi kara in lagu noqdo Policy hore.
Maalin ka hor imtixaanka, kooxda IT waxay soo jeedisay Policy cusub. Sidee loo ogaadaa in ardaydu wali gaari karaan Portal-ka, Guest-na uusan si toos ah u gaari karin Finance?|Change Review wuxuu qeexaa sababta isbeddelka, waxa laga filayo, cidda ansixinaysa iyo sida loogu noqon karo xaalad shaqaynaysay. Baseline-ku waa xaaladda la yaqaan ee tijaabooyinka loogu celcelin karo.
Samee Positive Test xaqiijinaya in xiriir loo baahan yahay shaqeeyo. Samee Negative Test xaqiijinaya in xiriir aan la oggolayn wali xanniban yahay. Tusaalahan labada tijaabo ee hore waxaa lagu daraa laba kale oo hubiya App → Database iyo Student → Database.|Diiwaangeli Expected iyo Observed. Deny loogu talagalay waa Pass marka Deny la arkay. Allow loogu talagalay oo la diiday waa Fail xitaa haddii ujeeddada isbeddelku ahayd xoojinta ilaalinta.
Rollback waa ku noqoshada Version hore loo xaqiijiyey. Haddii isbeddel la tijaabiyey uu ku fashilmo shuruud muhiim ah, hakinta ama Rollback waxaa lagu saleeyaa qorshaha la ansixiyey. Kadib mar kale orodsi Tests si aad u ogaato xaaladda dhabta ah.|Test Suite kooban wuxuu daboolayaa xiriirrada la doortay. Qor waxa aan weli lagu darin, sida Failover ama xiriir cusub oo berri loo baahan doono. Go’aanka sii cidda masuulka ka ah adeegga.
Maxay Deny mararka qaarkood uga dhigan tahay Pass?|Maxaa la hubinayaa ka dib marka lagu noqdo Version-kii hore?
Dooro Version oo riix Run tests. Isbarbar dhig Expected iyo Observed. Haddii isbeddelku fashilmo, dooro Rollback oo mar kale tijaabi.
Kadib Rollback maxaa xiga?|Tirtir natiijooyinkii hore|U qaado in wax walba sax yihiin|Ku celi tijaabooyinka oo qor natiijada|2|Soo celinta Version hore iyo xaqiijinta inuu shaqaynayo waa laba hawlood oo kala duwan.
Rollback:Ku noqoshada xaalad hore loo diyaariyey.|Positive Test:Tijaabo xaqiijisa hawl la doonayo inay shaqayso.|Negative Test:Tijaabo xaqiijisa in hawl aan la oggolayn la diido.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=ndRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const ndOptions=[
['Source|Student|Gateway|App','Destination|Gateway|App|Database'],
['Target|VLAN 10|VLAN 20','Route|Present|Missing','Policy|Allow|Deny'],
['Client → Proxy|Up|Down','Proxy → App|Up|Down','App → Data|Up|Down'],
['Target|Gateway|Database','Protocol|TCP|UDP','Destination port|443|80'],
['Order|Allow first|Deny first','Target|Gateway|Data Tier'],
['Mode|Stateful|Stateless','State|Active|Expired|Missing','Return ACL|Deny|Allow'],
['Target|Public site|Guest B|Finance','Client Isolation|On|Off'],
['VPN|Full|Split','Target|News|Finance','Finance role|Present|Missing'],
['MFA|Fresh|Expired','Device|Compliant|Unknown|Outdated','Role|Finance|Student'],
['Browser → Proxy|Verified|Invalid','Proxy → App|Verified|Invalid|HTTP'],
['Sensor|Passive IDS|Inline alert|Inline block','Rule|Match|No match'],
['Request|Q1|Q2|Q3'],
['Network|Allow|Deny','Host|Allow|Deny','Account|S17|S42'],
['Gateway A|Up|Down','Gateway B|Up|Down','Shared uplink|Up|Down'],
['Version|Baseline|Change A|Change B|Revised','Review|Run tests|Rollback']
].map(group=>group.map(o=>o.split('|')))
let nd
function ndReset(){nd={v:[0,0,0],tested:false,rolled:false}}
ndReset()
function ndUpdate(j,q,k){
nd.v[q]=k
if(j===14){
nd.tested=q===1&&k===0
if(q===0)nd.rolled=false
if(q===1&&k===1){nd.v[0]=0;nd.rolled=true}
}}
function ndChoose(q,k){ndUpdate(i-135,q,k);draw()}
function ndLab(j){
return '<p>'+ndCourse[j].tip+'</p>'+ndOptions[j].map(([label,...opts],q)=>{
if(j===5&&(q===1&&nd.v[0]||q===2&&!nd.v[0]))return ''
return '<small>'+label+'</small><div class="switches">'+opts.map((v,k)=>btn('ndChoose('+q+','+k+')',v,j===14&&q?'outline':'outline '+(nd.v[q]===k?'active':''))).join('')+'</div>'}).join('')+btn('ndReset();draw()','Reset')+'<p class="note">Simulation gudaha Browser-ka ah. Waxba kama beddelayso Network-kaaga.</p>'
}
const ndAllow=v=>v?'Allow':'Deny',ndSkip='Not reached'
const ndTests=[['Student → Gateway',true],['Guest → Finance',false],['App → Database',true],['Student → Database',false]]
function ndEvaluate(j,v=nd.v){
const [a,b,c]=v,[x,y,z]=ndOptions[j].map((o,q)=>o[v[q]+1]),yes=ndAllow,skip=ndSkip
switch(j){
case 0:return [a===b,[['Source',x],['Destination',y],['Required',a===b?'Yes':'No']],['Student wuxuu la xiriiraa Gateway.','Gateway wuxuu codsiga u gudbiyaa App.','App ayaa helaya diiwaanka Database-ka.'][a]+(a===b?' Xiriirkan waa la oggolaaday.':' Jidkan kuma jiro xiriirrada loo baahan yahay.')]
case 1:return [!a||!b&&!c,[['VLAN 10 →',x],['Route',a?y:'Local'],['Inter-VLAN policy',!a||b?skip:z]],!a?'Xogtu waxay ku jirtaa isla VLAN. Xeerka labada VLAN u dhexeeya ma qabanayo.':b?'Ma jiro Route u dhexeeya labada qaybood.':c?'Route waa jiraa balse Policy ayaa diiday.':'Route waa jiraa waana la oggolaaday.']
case 2:return [!a&&!b&&!c,[['Client → Proxy',x],['Proxy → App',a?skip:y],['App → Data',a||b?skip:z]],a?'Client-ku ma gaarin Proxy-ga.':b?'Proxy-ga waa la gaaray. Codsigu ma gaarin App-ka.':c?'App-ku ma heli karo diiwaanka.':'Saddexda xiriir waa diyaar. Tani waxay xaqiijinaysaa jidka keliya.']
case 3:return [!a&&!b&&!c,[['Target',x+' · '+(a?'Fail':'Pass')],['Protocol',y+' · '+(b?'Fail':'Pass')],['Port',z+' · '+(c?'Fail':'Pass')]],'Rule-ku wuxuu oggol yahay Gateway iyo TCP iyo 443 oo wada jira. Wixii kale waxay ku dhacaan Default Deny.']
case 4:{
const rules=[['Allow Gateway',!b,true],['Deny all',true,false]]
if(a)rules.reverse()
let match=rules.findIndex(r=>r[1])
return [rules[match][2],rules.map(([t],q)=>[(q+1)+' · '+t,q===match?'Match':q>match?skip:'No match']),a?'Deny all ayaa ka horreeya oggolaanshaha gaarka ah. Rule-ka labaad wuxuu noqday Shadowed.':b?'Gateway lama dooran. Rule-ka labaad ayaa diiday.':'Rule-ka koowaad ayaa oggolaaday. Qiimayntu halkaas ayay ku dhammaatay.']}
case 5:return [a?!!c:!b,[['Reply','443 → 51020'],['Mode',x],[a?'Return ACL':'State',a?z:y]],a?'Stateless wuxuu raacayaa Return ACL oo keliya.':b?'Ma jiro State firfircoon ama Rule kale oo aqbala jawaabtan.':'Jawaabtu waxay la jaanqaadday xiriir firfircoon.']
case 6:return [!a||a===1&&!!b,[['Source','Guest A'],['Target',x],['Decision point',['Gateway','Access Point','Zone Policy'][a]]],a===2?'Guest iyo Finance waxaa kala xaddidaya Zone Policy.':!a?'Adeegga dadweynuhu waa la oggol yahay.':b?'Tusaalahan labada Guest way wada xiriiri karaan.':'Client Isolation ayaa kala soocay labada Guest.']
case 7:return [!b||!c,[['Mode',x],['Path',a&&!b?'Home Internet':'VPN Gateway'],['Target',y],['Role check',b?z:'Public']],!b?'Bogga News waa dadweyne. Labada hab jidka ayey ku kala duwan yihiin.':c?'Tunnel-ku wuu shaqaynayaa. Finance Role ayaa maqan.':'Xiriirku wuxuu maray VPN, Role-kiina waa la xaqiijiyey.']
case 8:return [!a&&!b&&!c,[['MFA',x],['Device',y],['Role',z]],([a?'Cusboonaysii MFA.':'',b===1?'Hel xogta Device-ka.':b?'Qalabku ma buuxin shuruudaha.':'',c?'Finance Role waa maqan yahay.':''].filter(Boolean).join(' ')||'Policy Engine wuxuu oggolaaday Report-kan.')]
case 9:return [!a&&!b,[['Browser → Proxy',x],['Proxy → App',a?skip:y]],a?'Browser-ku ma xaqiijin Proxy-ga.':b===2?'HTTP ma buuxinayo shuruudda TLS ee gudaha.':b?'Proxy-gu ma xaqiijin Certificate-ka App-ka.':'Labada xiriir si gaar ah ayaa loo xaqiijiyey.']
case 10:return [!(a===2&&!b),[['Sensor',x],['Alert',b?'No':'Yes'],['Action',a===2&&!b?'Drop':a?'Forward':'Observe']],b?'Rule-kan wax calaamad ah ma helin. Tani ma xaqiijinayso in xogtu ammaan tahay.':a===2?'Inline Policy-gu wuxuu diiwaangeliyey Drop.':a?'Inline wuxuu gudbiyey Traffic-ka oo qoray Alert.':'Passive IDS wuxuu arkay nuqul. Xaqiiji natiijada gudbinta adigoo eegaya diiwaan kale.']
case 11:return [a===2?null:a===1,[['Firewall',a===2?'F22 · Allow':'F21 · Allow'],['Proxy',(a===2?'F22':'F21')+' → '+x],['App',x+' · '+['403','200','No log'][a]]],['Q1 waxaa diiday App-ka. Firewall-ku wuxuu oggolaaday Flow F21.','Q2 wuxuu helay 200. Wuxuu wadaagaa F21 codsiga Q1.','Waxaa la hayaa diiwaanka Proxy-ga. Natiijada App-ka wali lama xaqiijin.'][a]]
case 12:return [!a&&!b&&c===1,[['Network',x],['Host',a?skip:y],['App · C42',a||b?skip:yes(c===1)]],a?'Network-ka ayaa joojiyey xiriirka.':b?'Host-ka ayaa diiday. App-ku go’aan ma gaarin.':c?'S42 ayaa leh C42. Saddexda heerba way gudbeen.':'S17 ma laha C42. App-ka ayaa diiday.']
case 13:{
let paths=c?0:2-a-b
return [paths>0,[['Gateway A / B',x+' / '+y],['Shared uplink',z],['Usable paths',paths+' / 2'],['Active',!paths?'None':a?'B':'A']],c?'Uplink-ka ay wadaagaan ayaa go’ay. Labada jidba lama adeegsan karo.':!paths?'Labada Gateway ayaa maqan.':a?'Gateway B ayaa xilkii la wareegay.':b?'A wuu shaqaynayaa. Jid labaad ma diyaarsana.':'Gateway A ayaa shaqaynaya. B waa diyaar.']}
case 14:{
const results=ndTests.map(([name,want],k)=>{let got=a===1&&k===0?false:a===2&&k===1?true:want;return [name,yes(want)+' / '+(nd.tested?yes(got)+' · '+(got===want?'Pass':'Fail'):'—')]})
return [nd.tested?a===0||a===3:null,results,!nd.tested?(nd.rolled?'Baseline ayaa la soo celiyey. Ku celi Tests.':'Dooro Run tests. Xogta waa Expected / Observed.'):['Baseline wuxuu buuxiyey afarta shuruudood.','Student ma gaarayo Gateway. Ku noqo Baseline oo tijaabi.','Guest ayaa heli kara Finance. Ku noqo Baseline oo tijaabi.','Revised wuxuu buuxiyey afarta shuruudood. Diiwaangeli natiijada.'][a]]}
}}
const ndLabels=['Student|Gateway|App','VLAN 10|Router|VLAN 20','Proxy|App|Database','Client|ACL|Gateway','Student|First match|Gateway','Client|State table|Reply','Guest|Access Point|Finance','Remote PC|VPN Gateway|Finance','Device|Policy Engine|Report','Browser|Proxy|App','Traffic|Sensor|Portal','Firewall|Proxy|App','Network|Host|App','Uplink|Gateways|Portal','Test Plan|Rules|Review']
const ndKinds=['pc wall server','pc switch pc','wall server server','pc wall server','pc wall server','pc wall server','pc ap printer','pc wall server','pc shield server','pc wall server','cloud shield server','wall switch server','wall pc server','cloud switch server','pc wall shield']
function ndDevice(type){
if(type==='shield')return path('M0 -111L52 -93V-55Q51 -17 0 9Q-51 -17 -52 -55V-93Z','#8ce5bd')+path('M-27 -51L-7 -32L26 -71','none','stroke-width="8"')
if(type==='wall')return g(0,-12,rep(4,r=>g(0,-22*r,box(0,0,59,21,r===3?'#ffcf94':'#ff9c76','#fe9875','#d96758')+path(r%2?'M-39 20v21M-12 33v21M25 26v21':'M-24 27v21M14 32v21M42 18v21'))))
return netDevice(type)
}
function ndBranches(lab){
let [a,b,c]=lab?nd.v:[0,0,0],pos=[[100,110],[366,48],[366,175],[660,110]]
let lines=[[0,1,!a&&!c],[0,2,!b&&!c],[1,3,!a],[2,3,!b]].map(([u,v,up])=>cable(...pos[u],...pos[v],up)).join('')
return lines+pos.map(([x,y],t)=>{let ok=![c,a,b,0][t];return g(x,y,base(67,false)+g(0,0,netDevice(['cloud','switch','switch','server'][t]),.67)+circ(49,17,10,ok?'#70e4ad':'#ff8374'))+label(x,y+59,['Uplink','Gateway A','Gateway B','Portal'][t],false)}).join('')
}
function ndPanel(j){
let [ok,rows,note]=ndEvaluate(j),[a,b,c]=nd.v
let status=ok===null?'Unknown':ndAllow(ok)
if(j===2)status=ok?'Reachable':'Stopped'
if(j===9)status=ok?'Verified':'Stop'
if(j===10)status=a===0?'Observe':ok?'Forward':'Drop'
if(j===11)status=ok===null?'Unknown':ok?'HTTP 200':'HTTP 403'
if(j===13)status=ok?'Online':'Offline'
if(j===14)status=ok===null?'Not tested':ok?'Pass':'Fail'
let visual=''
if(j===13)visual='<svg role="img" aria-label="Shared uplink and two gateways" viewBox="0 -30 760 300" width="100%" stroke="'+ink+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+ndBranches(true)+'</svg>'
if(j===14)visual='<div class="ndSummary">'+ndOptions[14][0][a+1]+' · Expected / Observed</div>'
if(j===12||j===2||j===9)visual='<div class="ndLine">'+rows.map(([key,val])=>'<div class="'+(val===ndSkip?'skip':['Allow','Verified','Up'].includes(val)?'yes':'no')+'">'+escWeb(key)+'</div>').join('')+'</div>'
return '<div class="webConsole seal ndPanel" role="status"><h3>'+ndCourse[j].h[3]+' <span class="'+(ok===null||j===10&&!a?'skip':ok?'yes':'no')+'">'+status+'</span></h3>'+visual+rows.map(([key,val])=>'<div class="secLine"><b>'+escWeb(key)+'</b><code>'+escWeb(val)+'</code></div>').join('')+'<div class="webOut">'+note+'</div></div>'
}
function ndScene(j,k){
if(k===3)return ndPanel(j)
const title=ndCourse[j].h[k]||'Knowledge Check'
if(j===13)return svg(g(0,94,ndBranches(false))+label(380,424,title,false))
const labels=ndLabels[j].split('|'),types=ndKinds[j].split(' '),pts=[[125,255],[380,161],[635,255]]
let lines=cable(...pts[0],...pts[1])+cable(...pts[1],...pts[2])
if(j===10){lines=cable(...pts[0],...pts[2])+path('M380 255V161','none','stroke-dasharray="5 5"')+label(380,305,'Traffic copy',false)}
return svg(cloud(70,95,.72)+cloud(597,98,.62)+lines+pts.map(([x,y],z)=>g(x,y,base(89,k===z)+g(0,-5,ndDevice(types[z]),.87))+label(x,y+80,labels[z],k===z)).join('')+label(380,422,title,false))
}
const ndCase=[
['Exam morning','08:00 · Isbeddel cusub ka dib, ardaydu ma gaari karaan Portal-ka. Rule 1 wuxuu diidayaa dhammaan Student Traffic. Rule 2 wuxuu oggol yahay Student → Gateway TCP 443. Qalabku waa First Match. Maxaa hakiyey xiriirka?','Database ayaa ciladoobay|Rule 1 ayaa ka horreeyey oggolaanshaha|Shahaado ayaa la tirtiray',1,'Deny-ga guud ayaa hor istaagay in la gaaro Rule 2. Qor Rule-ka iyo Flow-ga uu saameeyey.'],
['Restore access','08:03 · Kooxdu waxay xaqiijisay in Policy-gii hore la tijaabiyey. Qorshuhu wuxuu oggol yahay Rollback marka adeegga imtixaanku istaago. Kee ku habboon?','U noqo Baseline oo hubi xiriirrada la oggol yahay iyo kuwa la diiday|Fur xiriir kasta|Ka saar ilaalinta App-ka',0,'Isticmaal isbeddelka dib loogu noqon karo ee la ansixiyey. Tijaabi Student → Gateway iyo Guest → Finance labadaba.'],
['A second report','08:08 · Q1 iyo Q2 waxay mareen F21 oo Firewall-ku oggolaaday. Q1 wuxuu helay 403. Q2 wuxuu helay 200. Halkee laga bilaabayaa fahamka go’aanka Q1?','Beddel dhammaan Routes|Ka saar Role kasta|Raac Q1 gudaha Proxy iyo App Logs',2,'Hubi cidda lahayd Record-ka iyo sababta App-ku u diiday. 403 wuxuu noqon karaa go’aan sax ah.'],
['Backup path','08:15 · Labada Gateway waa shidan yihiin. Labaduba waxay ku tiirsan yihiin hal Uplink. Maxaa ugu muhiimsan qorshaha adkaysiga adeegga?','Beddel magaca Gateway B|Qorshee Uplink madax bannaan oo tijaabi labada jid|Ku dar Gateway saddexaad isla Uplink-ka',1,'Kala saar ku tiirsanaanta wadajirka ah. Tijaabi in jidka labaad ilaaliyo Policy-ga.'],
['Release evidence','08:30 · Xiriirkii ardaydu wuu soo noqday. Tijaabada Guest → Finance wali lama samayn. Maxaad ku qori lahayd Report-ka?','Adeeggu wuu soo noqday. Xaqiijinta kala saaridda wali way maqan tahay|Dhammaan tijaabooyinku waa Pass|Dhammaan xiriirradu waa Deny',0,'Soo noqoshada adeegga iyo xaqiijinta xadka Network-ku waa laba natiijo oo kala duwan.']]
const ndFields=['Timeline & Evidence','Policy Decision','Verification & Failover']
function ndProject(s=0){
if(s===5){
state.ndPass=true;persist();sidebar()
pop('Network Change Report','<p>Kala saar wixii dhacay 08:00 iyo 08:08. Sharax go’aanka Rollback, waxa wali aan la hubin iyo sida loo qiimaynayo jidka labaad. Adeegso xogta tusaalahan oo keliya. Qoraalka waxaa lagu kaydiyaa Browser-kaaga.</p><details><summary>Case Notes</summary>'+ndCase.map(r=>'<p>'+r[1]+'</p>').join('')+'</details>'+ndFields.map((t,q)=>'<label>'+t+'<textarea id="ndField'+q+'" rows="3"></textarea></label>').join('')+btn('ndDownload()','Download Report','primary')+btn('ndProject()','Retry'))
ndFields.forEach((_,q)=>{let t=el('ndField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}});return}
const r=ndCase[s]
pop('The Exam Outage','<small>Decision '+(s+1)+' / 5</small><progress max="5" value="'+(s+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((v,q)=>btn('ndJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="ndResult" role="status"></div>')
}
function ndJudge(s,q){let r=ndCase[s],ok=q===r[3];el('ndResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[4]+'</p>'+(ok?btn('ndProject('+(s+1)+')',s===4?'Write Report':'Continue','primary'):'')}
function ndDownload(){let a=document.createElement('a');a.download='Network-Change-Report.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Exam Outage\n\n'+ndFields.map((t,q)=>t+'\n'+(state['ndField'+q]||'')).join('\n\n')+'\n\nDecision Review\n'+ndCase.map(r=>r[0]+' — '+r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
