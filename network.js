chapters.push('Network Fundamentals','IP Addressing','Network Protocols','Internet Infrastructure','Connected Services')
const netStart=refs.length
refs.push(['Cisco · Network Switching','https://www.cisco.com/site/us/en/learn/topics/networking/what-is-network-switching.html'],['Cloudflare · Latency','https://www.cloudflare.com/learning/performance/glossary/what-is-latency/'],['Cloudflare · CDN','https://www.cloudflare.com/learning/cdn/what-is-a-cdn/'],['Cisco · Wi-Fi Security','https://www.cisco.com/site/us/en/learn/topics/networking/what-is-wi-fi-security.html'],...[1122,826,4632,2131,3022,8200,9293,768,1034,4271,8446,9114,1918,3021,1035,792,4251,5321,9051,5905,3411,1939,959,7766].map(r=>['IETF · RFC '+r,'https://www.rfc-editor.org/rfc/rfc'+r+'.html']))
const netCourse=`Building a Network|The Campus Map|Local Traffic|Failure Domains|Network Builder|0
Kala saar waxa gudaha LAN ku shaqayn kara iyo waxa u baahan jid dibadeed.
Arday ayaa ka furaya Laptop-kiisa jadwalka jaamacadda. Wuxuu kaloo rabaa inuu jadwalka ku daabaco Printer ag yaalla. Haddii Internet-ku go’o, labadan hawlood ma isla istaagayaan?|Network wuxuu bilaabmaa marka qalab awood u yeesho inuu xog is dhaafsado. LAN waa Network maxalli ah sida kan fasalka. WAN wuxuu isku xiri karaa xarumo kala fog. Internet-kuna wuxuu isu keenaa Network-yo ay maamulaan dhinacyo badan.
Laptop-ku wuxuu leeyahay Network Interface. Marka uu adeegsanayo Ethernet wuxuu xadhig ugu xirnaan karaa Switch. Access Point ayaa qalabka Wi-Fi ku xira LAN. Router ayaa isku gudbiya IP Packets marka ay ka tallaabayaan Network una socdaan mid kale.|Guri yar, hal sanduuq ayaa wada qaban kara saddexdan shaqo. Si aad cilad u fahamto, kala magacaab shaqooyinka uu hayo xitaa haddii dhammaantood isla qalab ku jiraan.
Star Topology dhexdeeda qalabku wuxuu ku kulmaa meel dhexe. Haddii hal xadhig oo Printer-ku leeyahay go’o, inta kale way sii wada xiriiri karaan. Haddii Switch-ka keliya istaago, dhowr jid ayaa isla mar lumin kara.|Lab-kan Printer-ku waa maxalli, waxaana loo adeegsanayaa IP Address hore loo yaqaan. Portal-ka jadwalku wuxuu yaallaa dibadda. Xariiqda Switch ilaa Portal waxay soo koobaysaa Router-ka iyo jidka ISP-ga. Haddii Printer-ku ku tiirsanaan lahaa Cloud, natiijadaadu way ka duwanaan lahayd.
Sheeg qalabka ay labada hawloodba u baahan yihiin.|Isbarbar dhig marka Switch-ku maqan yahay iyo marka uplink keliya go’an yahay.
Daar ama dami labada xiriir. Eeg ilaa halka ay xogtu gaari karto.
Maxaa shaqayn kara haddii uplink keliya go’o?|Portal-ka dibadda|Printer-ka maxalliga ah|Wax walba waa istaagayaan|1|Jidka Laptop, Switch iyo Printer uma baahna uplink-ka xaaladdan.
LAN:Network ka shaqeeya deegaan kooban.|WAN:Network isku xira goobo kala fog.|Switch:Qalab gudbiya Frames gudaha LAN.|Router:Qalab isku gudbiya IP Packets u dhexeeya Network-yo.
~
Ethernet, MAC & ARP|Two Addresses|Next Hop|Frame Boundaries|Frame Inspector|5
Kala garo Destination IP-ga ugu dambeeya iyo Destination MAC-ga tallaabada hadda.
Ardaygu wuxuu u dirayaa xog Server ku yaal meel ka baxsan LAN. Laptop-ku wuxuu yaqaan IP-ga Server-ka. Xadhigga Ethernet ee fasalka, qalabkee ayuu marka ugu horreysa u dirayaa Frame-ka?|Ethernet Frame wuxuu leeyahay Source MAC iyo Destination MAC. MAC Address waa aqoonsi la xiriira Network Interface oo loo isticmaalo gudbinta maxalliga ah. IP Packet-ka ku dhex jira wuxuu tilmaamayaa halka xogtu u socoto.
Laptop-ku wuxuu eegaa Routing Table. Haddii Printer-ku ku jiro isla Subnet-ka tooska u xiran, isaga ayaa loo baahan yahay. Haddii Server-ku dibadda joogo jidka la doortay wuxuu noqon karaa Default Gateway.|Marka cinwaanka loo baahan yahay uusan ku jirin ARP Cache, ARP wuxuu LAN dhexdiisa ka weydiiyaa cidda haysa IPv4 Address-ka Next Hop. Switch wuxuu bartaa Source MAC-yada iyo Ports-ka ay ka soo galeen.
Router-ku wuxuu ka saaraa Frame-kii soo galay, wuxuu go’aamiyaa jidka xiga, dabadeed wuxuu diyaariyaa Frame ku habboon xiriirka xiga. Tusaalahan labada xiriirba waa Ethernet, NAT-na ma jiro.|MAC-yada labada Frame way kala duwan yihiin. Destination IP-ga Server-ku sidiisii ayuu yahay. IPv4 TTL se hal ayuu ka yaraadaa marka Router-ku sii gudbiyo. IPv6 wuxuu halkii ARP ka adeegsadaa Neighbor Discovery.
Maxaa ARP loogu weydiinayaa Gateway-ga halkii Server-ka fog?|Fiiri labada Frame ee Server-ka u socda. Calaamadee labada MAC iyo TTL.
Dooro Printer ama mid ka mid ah labada xiriir ee loo maro Server-ka. Magacyada MAC waa la soo gaabiyey.
Server-ku dibadda ayuu joogaa. Router R1 ayaa ah Next Hop. Destination MAC-ga Frame-ka koowaad waa kee?|R1 dhinaca LAN|Server-ka fog|Laptop-ka laftiisa|0|Frame-kan wuxuu ku eg yahay Interface-ka R1 ee LAN. Packet-ku wuxuu sii socdaa.
MAC Address:Aqoonsi loo adeegsado gudbinta Frames gudaha xiriir maxalli ah.|ARP:Habka IPv4 Address loogu helo cinwaanka maxalliga ah ee qalabka xiga.|Next Hop:Qalabka xiga ee qaabila Packet.|Frame:Qaabka xogta loogu gudbiyo hal xiriir.
~
Bandwidth & Latency|Waiting for a File|Bits per Second|The Bottleneck|Transfer Calculator|1
Xisaabi waqtiga gudbinta File oo kala saar saamaynta Bandwidth iyo Latency.
Laba arday ayaa soo dejinaya jadwal. Mid wuxuu dareemayaa hakad dheer kahor inta aanu waxba soo gaarin. Midka kale xogtu degdeg bay ugu bilaabataa laakiin daqiiqado ayay ku dhammaataa. Cabir isku mid ah ma sharxi karaa labadaba?|Latency waa dib u dhaca gaarsiinta. Round Trip Time ama RTT waa waqtiga safarka tagista iyo soo laabashada. Bandwidth halkan waa awoodda xiriirka ee Bits halkii ilbiriqsi.
Xusuuso Module 02. Hal Byte waa siddeed Bits. Haddii aan qaadanno unugyada tobanlaha ah, 5 MB waa 40 Megabits. Gudbinta 40 Megabits iyadoo xawaaruhu yahay 20 Mbps waxay qaadanaysaa 2 ilbiriqsi.|Tusaalaheenna xiriirku hore ayuu u diyaarsan yahay. Waxaan ku daraynaa hal RTT oo sugitaan ah. Haddii RTT yahay 100 ms, wadartu waa 2.1 ilbiriqsi.
Throughput waa xawaaraha dhab ahaan la helay. Haddii jidku leeyahay laba xiriir oo kala ah 100 iyo 20 Mbps, kan gaabiska ahi wuxuu xaddidayaa socodka joogtada ah.|Chart-ku wuxuu iska dhaafayaa Headers, ciriiri, lumis iyo hawsha Server-ka. File yar waxaa si weyn u saameyn kara RTT. File weyn waxaa ku badan kara waqtiga gudbinta.
Maxaa ka dhexeeya MB iyo Mb?|Hal mar beddel RTT oo keliya, mar kalena xawaaraha. Kee saameyn badan ku yeeshay File weyn?
Dooro cabbirka File-ka, xawaaraha iyo RTT. Isbarbar dhig labada qaybood ee waqtiga.
10 MB oo lagu dirayo 40 Mbps, sugitaan la’aan, intee ayay qaadataa?|0.25 s|4 s|2 s|2|10 MB waa 80 Mb. 80 marka loo qaybiyo 40 waa 2 ilbiriqsi.
Bandwidth:Awoodda xiriirka ee xogta uu qaadi karo halkii ilbiriqsi.|Latency:Dib u dhaca gaarsiinta xogta.|RTT:Waqtiga tagista iyo soo laabashada.|Throughput:Xawaaraha gudbinta ee la helay.
~
IPv4 & IPv6|Address Formats|Address Scope|One Interface, Many Addresses|Address Lens|9
Garo qaabka IP Address iyo sababta cinwaan sax ahi uusan mar walba uga shaqayn meel kasta.
Laptop-ku wuxuu yeelan karaa dhowr IP Addresses isku mar. Qaar waxay ku xirmaan Ethernet, qaar Wi-Fi, qaarna waxay u gaar yihiin wada xiriirka isla Computer-ka.|IPv4 Address wuxuu ka kooban yahay 32 Bits oo loo qoro afar qaybood oo midkiiba yahay 0 ilaa 255. IPv6 Address wuxuu leeyahay 128 Bits oo loo qori karo siddeed kooxood oo Hexadecimal ah.
IPv6 dhexdiisa 0-yada bidixda koox kasta waa la gaabin karaa. Taxane kooxo eber ah waxaa cinwaanka mar keliya lagu soo koobi karaa laba calaamadood oo isku xiga sida 2001:db8::12. Lab-ku wuxuu tusayaa qaabka buuxa.|IPv4 Private ranges waa 10.0.0.0/8, 172.16.0.0/12 iyo 192.168.0.0/16. Laba dugsi way isticmaali karaan 192.168.1.10 iyagoo ku jira Network-yo kala gooni ah.
Loopback sida 127.0.0.1 ama ::1 wuxuu tilmaamayaa isla Host-ka. IPv6 Link-local sida fe80::12 wuxuu ku eg yahay Link-ga uu khuseeyo. Router caadi ahi uma sii gudbiyo Link kale.|Cinwaannada 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 iyo 2001:db8::/32 ee casharradan waxaa loo asteeyey tusaalooyin. Ha uga qaadan cinwaanno adeegyo dhab ah.
Immisa kooxood oo eber ah ayaa ku qarsoon 2001:db8::12?|Dooro Loopback. Haddii laba Laptop ay wada adeegsadaan ::1, mid walba xaggee ayuu ku xirmayaa?
Dooro Address si aad u barbar dhigto qaabka buuxa, dhererka iyo xadka uu ka shaqeeyo.
IPv6 Address imisa Bits ayuu leeyahay?|32|128|64|1|Siddeed kooxood oo min 16 Bits ah ayaa noqda 128.
IPv4:Nooca IP ee adeegsada cinwaanno 32 Bits ah.|IPv6:Nooca IP ee adeegsada cinwaanno 128 Bits ah.|Loopback:Cinwaan tilmaamaya isla Host-ka.|Link-local:Cinwaan ku kooban xiriirka maxalliga ah.
~
CIDR & Subnetting|Reading a Prefix|Finding the Range|Local or Remote|Subnet Calculator|6
Soo saar Network Address, Broadcast iyo inta cinwaan ee Hosts heli karaan.
Jaamacaddu waxay Laptop siisay 192.168.10.70/26. Liiska waxaa kale oo ku jira Printer cinwaankiisu yahay 192.168.10.130. Saddexda qaybood ee hore way siman yihiin. Ma isku Subnet baa?|CIDR Prefix-ka /26 wuxuu sheegayaa in 26-ka Bit ee hore ay matalayaan Network-ka. Inta soo hartay waa 32 laga jaray 26, oo noqota 6 Bits. Lix Bits waxay sameeyaan 64 isku-dar.
Subnet Mask waa 255.255.255.192. Qaybta ugu dambaysa waa 11000000. Marka lagu dabaqo AND cinwaanka .70 oo ah 01000110, waxaa soo baxaya 01000000 ama .64.|Xadka Subnet-kan waa .64 ilaa .127. .64 waa Network Address, .127 waa Broadcast. 62 cinwaan oo u dhexeeya .65 iyo .126 ayaa loo isticmaali karaa Hosts. Printer-ka .130 wuxuu ka baxsan yahay xadkan.
Routing Table fudud oo leh Local Route iyo Default Route, Laptop-ku wuxuu u sii marayaa Gateway si uu u gaaro .130. Haddii Prefix-ka loo beddelo /24 go’aanka xisaabeed wuu is beddelayaa. Isbeddelkaas keligiis ma beddelayo sida Network-ka dhabta ah loo dhisay.|Xeerka laba cinwaan ka jar wuxuu khuseeyaa Subnets-ka caadiga ah ee tusaalahan. /31 ee Point-to-Point iyo /32 oo tilmaama hal Address si gaar ah ayaa loo fahmaa.
Maxay .63 iyo .64 ugu kala dhacayaan laba Subnet marka Prefix-ku yahay /26?|Dooro .70 iyo /26. Geli .126 kadib .130. Maxaa iska beddelay jidka?
Beddel Prefix-ka iyo Octet-ka ugu dambeeya ee cinwaan kasta. Xisaabtu waxay ku kooban tahay 192.168.10.0/24.
192.168.10.70/26 waa maxay Network Address-kiisu?|192.168.10.64|192.168.10.70|192.168.10.128|0|Kooxaha 64-ka ah waxay ka bilaabmaan 0, 64, 128 iyo 192. 70 wuxuu ku jiraa kooxda labaad.
CIDR:Hab lagu muujiyo inta Bits ee Prefix-ku haysto.|Subnet:Qayb IP Network ah oo lagu qeexo Prefix.|Subnet Mask:Bits kala saaraya Network iyo Host.|Broadcast:Cinwaan loogu talagalay dhammaan Hosts-ka Subnet IPv4 ah.
~
DHCP, NAT & PAT|Joining the LAN|Leasing an Address|Sharing an Address|Lease and Translation|7
Kala saar helitaanka Configuration iyo beddelka cinwaanka marka Packet baxayo.
Laptop cusub ayaa ku xirmay Wi-Fi. Sidee ayuu ku ogaan karaa IP Address-ka uu qaadanayo, Default Gateway iyo DNS Resolver? DHCP ayaa si otomaatig ah u siin kara xogtan muddo loo yaqaan Lease.|Ku xirnaanta Wi-Fi waxay kuu samayn kartaa jid maxalli ah ka hor inta aan la dhammeystirin IPv4 Configuration. Labada hawlood way kala duwan yihiin.
Habka bilowga ah ee DHCPv4 waxaa badanaa lagu soo koobaa DORA. Discover wuxuu raadiyaa Server. Offer wuxuu soo jeediyaa cinwaan. Request wuxuu tilmaamaa doorashada Client-ka. ACK wuxuu xaqiijiyaa Lease-ka.|Marka Lease la cusboonaysiinayo, dhammaan afarta farriin mar kasta looma baahna. Helitaanka Lease sax ahi ma xaqiijinayo in adeegga dibaddu shaqaynayo.
Marka laba Laptop ay la xiriiraan isla Server, NAT wuxuu beddeli karaa Source IP. PAT oo sidoo kale loo yaqaan NAPT wuxuu adeegsan karaa Ports kala duwan si jawaabaha loogu celiyo Laptop-kii saxda ahaa.|Lab-ku wuxuu soo bandhigayaa laba TCP Connection oo leh isla Source Port gudaha. Qalabka xadka ayaa u sameeyey laba tarjumaad. NAT laftiisu ma aha beddelka Policy qeexaysa cidda la oggol yahay.
DHCP iyo NAT kee kuu sheega Gateway-ga?|Fiiri labada Port ee dibadda. Sidee ayuu Router-ku u kala garanayaa labada jawaab?
Raac DORA kadib eeg sida PAT u kala saaro laba Connection.
Maxaa loo adeegsaday kala saaridda labada Connection ee wadaaga IP-ga dibadda?|Midabka Laptop-ka|SSID isku mid ah|Ports dibadeed oo kala duwan|2|PAT wuxuu diiwaangeliyaa xiriirka u dhexeeya cinwaannada iyo Ports-ka labada dhinac.
DHCP:Hab lagu qaybiyo Network Configuration muddo cayiman.|Lease:Muddada DHCP cinwaan kuu qoondeeyo.|NAT:Hab wax ka beddela IP Addresses marka xogtu xad ka gudubto.|PAT:Nooc NAT ah oo adeegsan kara Ports si loo kala saaro xiriirro.
~
OSI & TCP/IP|Layer Models|Encapsulation|Decapsulation|Layer Explorer|4
Raac sida xogta App loogu daro Headers iyo waxa laga akhriyo heer kasta.
Markii Browser-ku dalbado jadwal, xogta uu diyaariyey waxaa lagu daraa macluumaad kale oo ka caawiya gaarsiinta. Maxaa Port loogu baahan yahay haddii IP Address hore loo hayo?|IP wuxuu tilmaamayaa halka Network-ka looga socdo. Port iyo Protocol ayaa qayb ka ah kala saaridda adeegyada iyo xiriirrada ka jira Host-kaas.
OSI Model wuxuu leeyahay toddoba Layers. Hoos ka bilow Physical, Data Link, Network, Transport, Session, Presentation iyo Application. TCP/IP Model-ka afar qaybood ah wuxuu adeegsadaa Link, Internet, Transport iyo Application.|Isku aadintoodu waa hab waxbarasho. Hawlaha Session iyo Presentation waxaa qaadi kara qaybo ka mid ah Application-ka. Protocol kasta si buuxda uguma koobna hal sanduuq.
Encapsulation dhexdiisa tusaalahan TCP wuxuu ku daraa Header, IP-na wuxuu ku daraa Header kale. Ethernet wuxuu sameeyaa Frame ku wareegsan IP Packet. Physical Layer ayaa gudbiya Signals.|Dhanka qaataha waxaa si tartiib ah looga saaraa qaybahaas. TCP wuxuu dib u habeeyaa Bytes-ka. Hal HTTP Request wuxuu ka gudbi karaa dhowr TCP Segment ama wuxuu la wadaagi karaa Segment xog kale.
Maxaa kala saara laba adeeg oo isku IP ah?|Ka bilow xogta App-ka, ku dar TCP, IP iyo Ethernet. Kadib dib uga noqo.
Dooro Layer si aad u aragto sida qaybaha xogtu isugu dhex jiraan. TLS waxaa laga reebay tusaalahan cabbirka fudud.
Header-kee ayaa halkan sita Source iyo Destination Ports?|Ethernet|TCP|IPv4|1|Ports-ku waxay ku jiraan TCP Header-ka tusaalahan. UDP sidoo kale wuxuu adeegsadaa Ports.
Encapsulation:Gelinta qayb xog ah gudaha qaab ay maamusho Layer kale.|Header:Xog sharaxaysa sida qaybta loo gudbinayo ama loo fasirayo.|Port:Lambar ka tirsan Protocol sida TCP ama UDP.|Packet:Qayb xog ah oo lagu gudbiyo Network.
~
TCP Connections|Starting a Connection|Sequence Numbers|Closing the Stream|TCP Sequence Lab|10
Xisaabi ACK-ga xiga marka la helo Bytes isku xiga.
Browser-ku wuxuu u baahan yahay inuu helo jadwalka oo dhamaystiran. TCP wuxuu labada dhinac siiyaa Byte Stream habaysan. Si ay ula socdaan waxa la helay, dhinac walba wuxuu leeyahay Sequence Numbers u gaar ah.|Tusaalaheenna Client-ku wuxuu ka bilaabaa 100, Server-kuna 500. Kuwani waa tirooyin loo doortay fududaynta xisaabta.
Client wuxuu diraa SYN oo wata 100. Server wuxuu ku jawaabaa SYN-ACK oo wata 500, ACK-guna waa 101. Client wuxuu diraa ACK 501. SYN walba wuxuu qaataa hal meel oo Sequence Space ah.|Marka Client-ku bilaabo 101 oo diro 40 Bytes, wuxuu diray 101 ilaa 140. Haddii dhammaan Bytes-ku isku xigaan, Server-ku wuxuu sugayaa 141. ACK caadi ah oo aan xog, SYN ama FIN wadan ma kordhiyo Sequence Number.
Haddii qayb dhexe maqnaato, ACK-ga isku geynta ahi wuxuu ku hakadaa meesha ugu horreysa ee wax ka maqan yihiin. TCP ayaa dib u diri kara xogta maqan. Helitaanka TCP ACK ma caddaynayo in App-ku kaydiyey jadwalka.|Marka diristu dhammaato, FIN wuxuu xirayaa jihadaas, wuxuuna qaataa hal meel oo Sequence Space ah. Jihada kale waxay sii diri kartaa ilaa iyaduna dhammaato.
Maxaa ACK-ga koowaad u yahay 101 halkii uu ka ahaan lahaa 100?|Dooro 40 Bytes kadib 100 Bytes. Saadaali ACK kahor intaadan eegin natiijada.
Raac saddexda farriimood. Dooro inta Bytes ee Client-ku diro marka xiriirku furmo.
Client-ku wuxuu ka bilaabay 101 oo diray 20 Bytes isku xiga. ACK-ga xiga waa imisa?|121|120|101|0|Waxaa la helay 101 ilaa 120. Tirada xigta ee la sugayo waa 121.
TCP:Protocol bixiya Byte Stream habaysan oo la isku hallayn karo.|SYN:Calaamad lagu bilaabo iswaafajinta Sequence Numbers.|ACK:Calaamad xaqiijinaysa halka xogta la sugayaa ka bilaabmayso.|FIN:Calaamad muujinaysa in hal dhinac dhammeeyey dirista.
~
UDP, ICMP & MTU|Datagram Delivery|Network Feedback|Packet Size|MTU Calculator|9
Kala saar fariinta UDP, jawaab celinta ICMP iyo xadka MTU.
Marka cod toos ah la maqlayo, qayb dib u dhacday waxaa laga yaabaa inaan mar dambe loo baahnayn. Marka jadwal la soo dejinayo, qayb maqan waxay kharribi kartaa File-ka. Baahida App-ka ayaa saameynaysa doorashada Protocol-ka.|UDP wuxuu gudbiyaa Datagrams kala gaar ah. Iskiis uma dammaanad qaado gaarsiin, kala horrayn ama dib u diris. App ama Protocol ka sarreeya sida QUIC ayaa ku dari kara hababkiisa.
ICMP wuxuu bixiya macluumaad la xiriira gudbinta IP. Tusaale ahaan ICMPv6 Packet Too Big wuxuu soo sheegi karaa in Packet-ku ka weyn yahay waxa xiriir xiga qaadi karo.|MTU waa cabbirka ugu weyn ee IP Packet uu xiriirku qaadi karo iyadoo aan la kala jarin. Jid ka kooban dhowr xiriir waxaa muhiim ah xadka ugu yar.
Tusaalahan UDP Header waa 8 Bytes. IPv4 Header aan Options lahayn waa 20 Bytes, IPv6 Base Header-na waa 40 Bytes. MTU 1500 wuxuu u reebayaa UDP Payload 1472 ama 1452 Bytes sida ay u kala horreeyaan.|IPv4 waxaa jiri kara Fragmentation haddii loo oggol yahay. IPv6 Routers ma kala jaraan Packets-ka sii gudbaya. Source-ka IPv6 ayaa wax ka qaban kara cabbirka. Lab-kan kuma jiraan Extension Headers ama Tunnels.
Maxay laba jid oo wada qaada Ethernet u yeelan karaan Path MTU kala duwan?|Isbarbar dhig 1460 Bytes oo UDP Payload ah marka IP-gu kala duwan yahay.
Dooro IP, MTU iyo Payload. Go’aami in Datagram-ku u gudbi karo hal IP Packet.
MTU 1500, IPv6 40 iyo UDP 8. Imisa ayaa u haray Payload?|1472|1500|1452|2|1500 laga jaray 40 iyo 8 waa 1452 Bytes.
UDP:Protocol qaada Datagrams iyadoo aan la ballanqaadin gaarsiin ama kala horrayn.|MTU:Xadka Packet lagu gudbin karo hal xiriir iyadoo aan la kala jarin.|ICMP:Protocol gudbiya fariimo xakamayn iyo warcelin oo IP la xiriira.|Payload:Xogta loo gudbinayo qaybta xigta marka laga reebo xogta lagu duubay.
~
DNS Resolution|Names and Addresses|Recursive Lookup|Cache Lifetime|DNS Timeline|12
Raac cidda ka jawaabta magaca iyo muddada jawaab hore la adeegsan karo.
Browser-ku wuxuu hayaa magaca portal.campus.example. Inta aan la bilaabin xiriirka Server-ka waxaa loo baahan karaa IP Address u dhigma. Tusaalahan .example wuxuu matalaa deegaan waxbarasho oo la sameeyey.|DNS wuxuu magacyada la xiriiriyaa Records. A wuxuu tilmaamaa IPv4, AAAA wuxuu tilmaamaa IPv6, CNAME wuxuu magac u tilmaamaa magac kale. MX wuxuu qeexaa meesha Email loogu gudbinayo Domain.
Haddii jawaab diyaar ahi maqan tahay, Stub Resolver-ka Laptop-ku wuxuu dalab u diraa Recursive Resolver. Resolver-kaas ayaa jawaabta u raadiya isagoo marka loo baahdo la xiriira Root, TLD iyo Authoritative Servers.|Root wuxuu tilmaamaa halka loo sii socdo, TLD-na wuxuu tilmaami karaa cidda masuulka ka ah Domain-ka. Authoritative Server ayaa haya Record-ka Zone-kiisa. NS waa Record tilmaama Name Server.
TTL ee DNS Record waa muddada nuqulka lagu hayn karo Cache caadi ah. Haddii la helay 09:00 oo TTL ahaa 300 ilbiriqsi, 09:02 waxaa haray 180 ilbiriqsi. Haddii xogtii is beddeshay 09:01, nuqulkii hore wali wuu shaqayn karaa.|Tani way ka duwan tahay IPv4 TTL oo xaddida gudbitaanka Packet. Haddii laba arday helaan laba IP oo kala duwan, marka hore isbarbar dhig Resolver-ka, waqtiga iyo TTL kahor go’aan.
Haddii Resolver-ku jawaab haysto, ma khasab baa inuu mar kasta Root weydiiyo?|U gudub 09:05 oo eeg goorta nuqulka la cusboonaysiiyey.
09:01 ayaa Authoritative Server laga beddelay .20 loona beddelay .30. Dooro waqtiga uu Client-ku mar kale dalbanayo.
TTL ahaa 300 s ayaa 120 s laga joogaa. Imisa ayaa haray?|300 s|180 s|120 s|1|Muddada ka soo wareegtay waxaa laga jarayaa TTL-kii asalka ahaa.
DNS:Hab qaybsan oo magacyada la xiriiriya Records.|Resolver:Adeeg raadiya jawaabaha DNS.|DNS TTL:Muddada caadiga ah ee Record lagu hayn karo Cache.|Authoritative Server:Server bixiya jawaabta rasmiga ah ee Zone uu maamulo.
~
Routing & BGP|Choosing a Route|Longest Prefix Match|Between Providers|Route Selector|13
Dooro Route-ka ugu gaar ah ee ku habboon Destination IP.
Ka soo qaad Router ay u qoran yihiin saddex tilmaamood. Mid ayaa khuseeya dhammaan cinwaannada, mid wuxuu khuseeyaa 203.0.113.0/24, midna wuxuu gaar u yahay 203.0.113.128/25. Haddii cinwaanku yahay .150, saddexduba way qabanayaan.|Routing Table wuxuu isu keenaa jidad la yaqaan. Forwarding waa go’aanka lagu sii gudbiyo Packet gaar ah iyadoo la adeegsanayo xogtaas.
Longest Prefix Match wuxuu ka dhex doortaa Prefix-yada ku habboon kan ugu dheer. .150 wuxuu u dhexeeyaa 128 iyo 255 sidaas darteed /25 ayaa ka gaar ah /24. Cinwaanka .20 kuma jiro qeybtaas, sidaas darteed /24 ayaa ku habboon.|Default Route oo ah 0.0.0.0/0 ayaa lagu noqon karaa haddii Route ka gaar ahi aanu jirin. Haddii midna la waayo, Router-ku si fudud uma abuuri karo jid aanu aqoon.
Internet-ka waxaa ka shaqeeya Autonomous Systems kala duwan oo ay maamulaan ISP-yo iyo ururro kale. BGP wuxuu ka dhex gudbiyaa macluumaad ku saabsan Prefix-yada la gaari karo iyo astaamaha jidadka.|Policy ayaa door ku leh Route-ka la doorbido ka hor inta aan la gelin Forwarding Table. BGP mar walba ma doorto jidka masaafad ahaan ugu gaaban ama waqtiga ugu yar qaata.
Waa maxay farqiga u dhexeeya doorashada jid loo hayo Prefix iyo raadinta Prefix ku habboon Packet?|Dooro .150, ka saar /25 kadibna ka saar /24. Raac go’aannada kala dambeeya.
Dooro Destination. Daar ama dami Routes-ka si aad u aragto jidka haraya.
Labada /24 iyo /25 ayaa qabanaya .150. Kee ayaa laga hormarinayaa marka labaduba diyaar yihiin?|/25|/24|/0|0|Prefix-ka dheer ayaa tilmaamaya qayb ka gaar ah inta kale.
Routing Table:Liis jidad la yaqaan iyo meelaha loo sii gudbin karo Packets.|BGP:Protocol gudbiya macluumaadka jidadka u dhexeeya Autonomous Systems.|ISP:Shirkad bixisa isku xirka Internet-ka.|Default Route:Jid la adeegsado marka aanu jirin mid ka gaar ah oo ku habboon.
~
CDN, Proxy & Load Balancer|The Edge|Origin Requests|Availability Limits|Delivery Simulator|2
Kala saar xaaladda Cache, caafimaadka Server-ka iyo halka Response ka yimid.
Laba arday oo isku bog furay ayaa kala helay natiijooyin kala duwan. Mid wuxuu arkay sawirka jaamacadda, midka kalena ma helin jadwalkiisa gaarka ah. Ma dhici kartaa in labaduba isla waqtigaas sax yihiin?|CDN waa shabakad xogta gaarsiin karta isticmaalaha iyadoo adeegsanaysa Edge Servers. Asset dadweyne sida Logo waxaa laga heli karaa Cache u dhow isticmaalaha.
Proxy wuxuu dhexdhexaadiyaa dalab. Forward Proxy wuxuu meteli karaa Client. Reverse Proxy wuxuu ka hor shaqayn karaa Servers. Load Balancer wuxuu dalabyada u qaybin karaa Servers dhowr ah oo diyaar ah.|Marka Cache Hit jiro oo xogtu wali sax tahay, Edge ayaa jawaabi kara. Cache Miss wuxuu u baahan karaa in la gaaro Origin. Jadwal gaar ah tusaalaheenna laguma kaydiyo Shared Cache.
Health Check wuxuu eegaa calaamad adeeg muujinaysa. Haddii mid ka mid ah laba Server uu istaago, dalabku wuxuu mari karaa midka kale. Haddii ay hal Database wadaagaan, laba Server keliya xal uma noqon karaan ciladdaas.|Anycast wuxuu meelo kala duwan ka soo bandhigi karaa isla IP. Jidka ay doortaan Network-yadu ayaa saameeya meesha laga gaaro. Goobtaas khasab ma aha meesha juqraafi ahaan ugu dhow.
Maxay Logo muuqata u xaqiijin weyday in jadwalka gaarka ahi shaqaynayo?|Dami labada Origin kadib kala dooro Logo iyo jadwal. Isbarbar dhig cidda jawaabtay.
Logo wuxuu leeyahay Cache ansax ah. Jadwalku wuxuu u baahan yahay Origin. Beddel xaaladda Server kasta.
Labada Origin way istaageen. Maxaa wali suurtagal ah tusaalahan?|Jadwal cusub ayaa laga helayaa Database|Load Balancer ayaa abuura jadwal|Edge ayaa soo celin kara Logo hore u jiray|2|Cache-ka Logo wali waa ansax. Jadwalku wuxuu u baahan yahay Origin.
CDN:Network qaybiya gaarsiinta xogta.|Reverse Proxy:Adeeg ka hor shaqeeya Servers oo qaabila codsiyada.|Load Balancer:Qaybiye codsiyada u kala dira adeegyo diyaarsan.|Origin:Meesha xogta asalka ah laga dalbado.
~
HTTP, TLS & QUIC|From URL to Request|The Secure Channel|Reading a Response|Connection Timeline|14
Kala saar isku xirka Transport, ilaalinta TLS iyo natiijada HTTP.
Browser-ku wuxuu furayaa https://portal.campus.example/exams. HTTPS wuxuu tilmaamayaa in HTTP lagu gudbinayo xiriir la ilaaliyey. Hostname-ku waa portal.campus.example, Path-kuna waa /exams.|Kadib helitaanka IP, Client-ku wuxuu dooran karaa HTTP/2 oo isticmaala TCP ama HTTP/3 oo isticmaala QUIC. Isbarbar dhig labada jid adigoon ku khaldin magaca bogga.
Tusaalaha HTTP/2, TCP ayaa marka hore la sameeyaa. TLS Handshake dhexdiisa waxaa lagu heshiiyaa hababka ilaalinta. Client-ku wuxuu hubiyaa Certificate-ka Server-ka, oo ay ku jiraan silsiladda kalsoonida, magaca iyo muddada ansaxnimada.|QUIC wuxuu adeegsadaa UDP wuxuuna ku dhex daraa TLS 1.3 samaynta xiriirka. Isagaa maamula Streams iyo dib u gudbinta loo baahan yahay. In UDP la adeegsaday macnaheedu ma aha in jadwalku ku imanayo qaybo aan la isku hallayn karin.
HTTP Status 200 wuxuu halkan ka dhigan yahay in codsiga jadwalka lagu guulaystay. 403 wuxuu muujinayaa in adeegga HTTP fahmay codsiga oo diiday fulintiisa. Hubi in Response-ku ka yimid Proxy ama App-ka laftiisa.|TLS sax ahi ma go’aamiyo in ardaygu xaq u leeyahay jadwalka. Haddii Certificate-ku qalad yahay, ha iska dhaafin digniinta. Kala saar ciladda magaca, waqtiga iyo silsiladda kalsoonida.
Maxaa ka dhexeeya HTTP/2 iyo HTTP/3 inkastoo ay kala isticmaalaan Transport kala duwan?|Dooro Certificate Error iyo HTTP 403. Goorma ayaa bogga loo diray Request?
Tusaaluhu wuxuu muujinayaa xiriir cusub oo aan adeegsanayn 0-RTT. Door Protocol iyo natiijo.
HTTP 403 oo laga helay xiriir HTTPS la xaqiijiyey muxuu muujinayaa?|DNS waligii ma shaqayn|Adeeg HTTP ah ayaa codsiga diiday|Wi-Fi waa go’an yahay|1|Response HTTP ah ayaa soo noqday. Sababta diidmada waxaa loo baahan yahay caddayn kale.
TLS:Protocol ilaaliya xogta labada daraf isu dirayaan.|QUIC:Transport ku dhisan UDP oo leh ilaalin iyo Streams.|Certificate:Dukumenti Digital ah oo magaca ku xiri kara Public Key.|HTTP:Protocol qeexa Requests iyo Responses.
~
Ports, Sockets & Services|One Host, Many Services|Service Roles|Reading a Connection|Service Directory|4
Aqoonso shaqada adeegga oo kala saar Port-ka Client iyo kan Server-ka.
Server keliya ayaa martigelin kara Web iyo Email. Marka jawaab soo noqoto, sidee ayaa loogu kala celiyaa App-kii saxda ahaa? Socket waa meel uu barnaamij uga qayb qaato xiriir Network.|TCP Connection waxaa lagu kala saari karaa Source IP, Source Port, Destination IP iyo Destination Port iyadoo TCP la cayimay. Laba Client oo isku Server ku xiran waxay yeelan karaan lammaanayaal kala duwan.
SMTP waxaa loo adeegsadaa dirista iyo gudbinta Email. IMAP wuxuu suurageliyaa wada socodka Mailbox-ka qalab badan. POP3 wuxuu diiradda saaraa soo qaadashada Email-ka. SSH wuxuu bixiyaa xiriir fog oo la ilaaliyey. SFTP wuxuu ku shaqeeyaa SSH, halka FTP uu yahay Protocol kale.|SMB waxaa lagu wadaagi karaa Files. NTP wuxuu caawiyaa iswaafajinta waqtiga. SNMP waxaa lagu maamuli karaa oo lagula socon karaa qalab. DNS wuxuu adeegsan karaa UDP iyo TCP labadaba.
Port caan ahi waa bilow faham. Lambar keliya ma caddaynayo barnaamijka ama in xiriirku ammaan yahay. Tusaale ahaan 443 waxaa adeegsan kara HTTPS ku socda TCP ama HTTP/3 ku socda QUIC iyo UDP.|Lab-ku wuxuu muujinayaa heshiisyo caadi ah iyo xiriirro mala-awaal ah. Ma samaynayo xiriir dibadeed. Marka la barbar dhigayo, eeg hawsha loogu talagalay, Protocol-ka iyo labada daraf.
Sidee ayay laba Browser Connection u wada isticmaali karaan 443?|Dooro SMTP iyo IMAP. Kee ayaa loo adeegsanayaa gudbinta Email u dhexaysa laba Mail Server?
Dooro adeeg. Eeg labada Port iyo nooca Transport. Qiimayaashu waa tusaalooyin caadi ah.
Maxaa loo adeegsadaa in waqtiyada qalabku is waafaqaan?|NTP|SMTP|SMB|0|NTP wuxuu nidaamyada ka caawiyaa iswaafajinta waqtiga.
Socket:Meel App uga qayb qaato xiriir Network.|SMTP:Protocol gudbiya Email.|IMAP:Protocol lagu maamulo Mailbox fog.|SSH:Protocol xiriir fog oo la ilaaliyey.|NTP:Protocol la xiriira iswaafajinta waqtiga.
~
Wi-Fi, Bluetooth & Cellular|The Wireless Link|Shared Airtime|Layered Protection|Wireless Path|3
Kala saar xiriirka Wireless-ka, helitaanka Internet iyo ilaalinta App-ka.
Laptop-ka wuxuu muujinayaa Wi-Fi xoog badan, haddana bogga jaamacaddu ma furmayo. Calaamaddu waxay inta badan wax ka sheegaysaa xiriirka Access Point. Ma cabbirayso dhammaan safarka ilaa Server-ka.|SSID waa magaca Network-ka Wi-Fi la soo bandhigo. Qalabku wuxuu ku xiri karaa Access Point, kadibna wuxuu u baahan yahay IP Configuration iyo jid adeegga lagu gaaro.
Wi-Fi wuxuu adeegsadaa Radio Channels. Qalab badan oo wadaaga Channel waxay ku tartami karaan Airtime. Signal xooggan iyo Throughput sare mar walba isla socdaan ma aha. Bluetooth waxaa inta badan loo adeegsadaa xiriirro u dhow sida Keyboard iyo Laptop.|Cellular Network wuxuu telefoonka ku xiraa xarun raadiye iyo kaabayaasha shirkadda. Haddii aad beddesho Wi-Fi oo aad u wareegto Mobile Data, waxaad beddeli kartaa Gateway, Resolver iyo jidka intaba.
WPA2 iyo WPA3 waxay ilaalin karaan xiriirka Wi-Fi. Ilaalintaasi waxay khusaysaa qaybta Wireless-ka. HTTPS wuxuu sii ilaaliyaa wada xiriirka Browser-ka iyo barta TLS ku dhammaato. Mid walba wuxuu leeyahay xad u gaar ah.|Haddii jadwalku ka furmo Mobile Data oo aanu ka furmin Wi-Fi, waxaad haysaa isbarbar dhig qiimo leh. Wali ma cadda in sababtu tahay DNS, Gateway ama wax kale oo jidkaas ka duwan.
Sidee ayuu Keyboard Bluetooth u shaqayn karaa iyadoo Internet-ku maqan yahay?|Isku day Wi-Fi leh signal xooggan oo uplink go’an. Kadib u wareeg Mobile Data.
Kala dooro jidka Campus Wi-Fi, Mobile Data iyo Bluetooth. Go’aami adeegga uu jidku gaarsiin karo.
Wi-Fi Signal xooggan keligiis muxuu caddayn karaa?|In Server-ku shaqaynayo|In DNS sax yahay|In Signal maxalli ahi xooggan yahay|2|Signal wuxuu khuseeyaa xiriirka Radio. Qaybaha kale si gooni ah ayaa loo xaqiijiyaa.
SSID:Magaca lagu aqoonsado Network Wi-Fi ah.|Access Point:Qalab u oggolaada qalabka Wireless inuu gaaro Network.|Airtime:Waqtiga lagu isticmaalo Channel Radio.|WPA3:Hab lagu ilaaliyo xiriirka Wi-Fi.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=netStart+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const services=[
['HTTPS','TCP',443,'Browser wuxuu dalbanayaa bog la ilaaliyey.'],['HTTP/3','UDP',443,'QUIC wuxuu qaadaa HTTP/3.'],['DNS','UDP',53,'Xallinta magac. TCP 53 sidoo kale waa la isticmaalaa.'],['SMTP','TCP',25,'Laba Mail Server ayaa isu gudbinaya Email.'],['IMAPS','TCP',993,'Client wuxuu la jaanqaadayaa Mailbox isagoo adeegsanaya TLS.'],['POP3S','TCP',995,'Client wuxuu soo qaadanayaa Email isagoo adeegsanaya TLS.'],['SSH','TCP',22,'Xiriir fog oo la ilaaliyey.'],['SFTP','TCP',22,'File ayaa dhex maraya SSH.'],['FTP','TCP',21,'Kani waa Control Connection. Xogtu xiriir kale ayay martaa.'],['SMB','TCP',445,'Client wuxuu adeegsanayaa File la wadaago.'],['NTP','UDP',123,'Waxaa la isbarbar dhigayaa waqtiga.'],['SNMP','UDP',161,'Adeeg maamul ayaa xog ka codsanaya Agent.']]
const netOptions=[
[['Switch',['Online','Offline']],['Uplink',['Online','Offline']]],
[['Link',['Printer','LAN → R1','R1 → R2']]],
[['File · MB',[5,1,50]],['Speed · Mbps',[20,10,100]],['RTT · ms',[100,20,500]]],
[['Address',['192.168.1.10','127.0.0.1','2001:db8::12','fe80::12','::1']]],
[['Prefix',['/26','/24','/25','/27','/28','/29','/30']]],
[['Stage',['Discover','Offer','Request','ACK','PAT · A','PAT · B']]],
[['Layer',['Application','TCP','IPv4','Ethernet']]],
[['Message',['SYN','SYN-ACK','ACK','Data']],['Bytes',[40,20,100]]],
[['Version',['IPv4','IPv6']],['MTU',[1500,1280]],['Payload',[1460,1200,1472]]],
[['Time',['09:00','09:01','09:02','09:04','09:05','09:06']]],
[['Destination',['203.0.113.150','203.0.113.20','192.0.2.7']],['/25',['Available','Removed']],['/24',['Available','Removed']]],
[['Resource',['Schedule','Logo']],['Server A',['Up','Down']],['Server B',['Up','Down']]],
[['Protocol',['HTTP/2','HTTP/3']],['Outcome',['200 OK','403 Forbidden','Certificate Error']]],
[['Service',services.map(a=>a[0])]],
[['Connection',['Campus Wi-Fi','No uplink','Mobile Data','Bluetooth']]]
]
let netVars=[0,0,0],hostIP=70,peerIP=130
function resetNet(){netVars=[0,0,0];hostIP=70;peerIP=130}
function netPick(z,k){netVars[z]=k;draw()}
function subnet(prefix,host,peer){
 const size=2**(32-prefix),lo=host-host%size,hi=lo+size-1
 const valid=t=>t%size!==0&&t%size!==size-1
 return {size,lo,hi,valid:valid(host)&&valid(peer),local:peer>=lo&&peer<=hi}
}
function netModel(j,v=netVars){
 let [a,b,c]=v,values=netOptions[j].map(([,o],z)=>o[v[z]]),[x,y,z]=values
 switch(j){
 case 0:return [a?'Switch offline':b?'LAN only':'Both reachable',['Switch|'+x,'Uplink|'+y,'Printer|'+(a?'Offline':'Reachable'),'Portal|'+(a||b?'Offline':'Reachable')],a?'Labada jidba waxay u baahan yihiin Switch-ka.':b?'Printer-ku waa maxalli. Portal-ku wuxuu u baahan yahay uplink.':'Labada jidba way shaqaynayaan. Dami uplink oo keliya si aad u kala saarto.']
 case 1:return [a?'Remote server':'Local printer',['Destination IP|'+(a?'203.0.113.20':'192.168.10.80'),'Source MAC|'+(a===2?'R1 · WAN':'Laptop'),'Destination MAC|'+['Printer','R1 · LAN','R2'][a],'IPv4 TTL|'+(a===2?63:64)],['Labada qalab waa isku Subnet. Printer-ka laftiisa ayaa Next Hop ah.','Packet-ka Server-ka ayuu u socdaa. Frame-ka koowaad R1 ayuu ku eg yahay.','R1 ayaa sameeyey Frame cusub. Destination IP isma beddelin, TTL-na wuxuu ka dhacay 64 ilaa 63.'][a]]
 case 2:{let transfer=x*8/y,delay=z/1000;return [(transfer+delay).toFixed(3)+' s',['Size|'+x*8+' Mb','Transfer|'+transfer+' s','RTT|'+delay+' s'],x+' MB × 8 ÷ '+y+' Mbps = '+transfer+' s. Ku dar '+z+' ms oo sugitaan ah.',transfer/(transfer+delay)]}
 case 3:{let ipv6=a>1;return [['Private','Loopback','Documentation','Link-local','Loopback'][a],['Address|'+x,'Version|'+(ipv6?'IPv6':'IPv4'),'Length|'+(ipv6?128:32)+' bits','Full|'+[x,x,'2001:0db8:0000:0000:0000:0000:0000:0012','fe80:0000:0000:0000:0000:0000:0000:0012','0000:0000:0000:0000:0000:0000:0000:0001'][a]],['Private IPv4 ayaa lagu isticmaali karaa dhowr LAN oo kala duwan.','Dalabku wuxuu ku ekaanayaa Host-kan.','Shan kooxood oo eber ah ayaa la soo gaabiyey. Waa cinwaan tusaale ah.','Cinwaankan waxaa loo adeegsanayaa isla Link-ga.','Cinwaanka Loopback ee IPv6 wuxuu tilmaamayaa isla Host-ka.'][a]]}
 case 4:{let t=subnet(+x.slice(1),hostIP,peerIP),addr='192.168.10.'
 return [!t.valid?'Reserved address':hostIP===peerIP?'Same address':t.local?'Direct delivery':'Via gateway',['Network|'+addr+t.lo+x,'Mask|255.255.255.'+(256-t.size),'Broadcast|'+addr+t.hi,'Host range|.'+(t.lo+1)+' – .'+(t.hi-1),'Usable hosts|'+(t.size-2)],!t.valid?'Mid ka mid ah cinwaannada waa Network ama Broadcast marka Prefix-kan loo qaato labada dhinac. Dooro Host kale.':hostIP===peerIP?'Laba qalab oo gaar ah ha siin isku IP.':'.'+peerIP+(t.local?' wuxuu ku jiraa ':' wuxuu ka baxsan yahay ')+'xadka .'+t.lo+' ilaa .'+t.hi+'. '+(t.local?'Si toos ah ayaa loo gudbin karaa.':'Waxaa loo baahan yahay Route kale.'),t]}
 case 5:return a<4?[x,['From|'+(a%2?'DHCP Server':'Laptop A'),'To|'+(a%2?'Laptop A':'DHCP Server'),'Message|'+x,'Lease|'+(a===3?'192.168.10.70':'Pending')],['Client-ku wuxuu raadinayaa DHCP Server.','Server ayaa soo jeediyey 192.168.10.70. Wali lama xaqiijin.','Laptop-ku wuxuu codsaday cinwaanka loo soo bandhigay.','Server-ku wuxuu xaqiijiyey Lease-ka. Gateway iyo DNS ayaa sidoo kale la soo gudbin karaa.'][a],a%2]:['TCP · PAT',['Inside|192.168.10.'+(a===4?70:71)+':51000','Outside|198.51.100.8:'+(a===4?40001:40002),'Server|203.0.113.20:443'],'Router-ku wuxuu jawaabta ku soo socota Port '+(a===4?40001:40002)+' u gudbinayaa Laptop '+(a===4?'A':'B')+'.']
 case 6:return [[100,120,140,158][a]+' bytes',['Application|100 B','TCP header|20 B','IPv4 header|20 B','Ethernet + FCS|18 B'].slice(0,a+1),'Xogta App-ka waa 100 Bytes. '+['Wali wax Header ah laguma darin.','TCP wuxuu ku daray 20 Bytes.','IPv4 wuxuu ku daray 20 Bytes oo kale.','Ethernet wuxuu ku daray 14 Bytes iyo 4 Bytes oo FCS ah. Kuma jiraan Preamble ama VLAN.'][a]+' Tusaaluhu Options ma laha.']
 case 7:return [a===3?'Next ACK · '+(101+y):x,['SYN · Seq 100','SYN-ACK · Seq 500 · Ack 101','ACK · Seq 101 · Ack 501','Data · Seq 101 · '+y+' B','ACK · Ack '+(101+y)].slice(0,a===3?5:a+1),['Client wuxuu bilaabayaa 100.','SYN wuxuu qaatay hal meel. Server-ku wuxuu sugayaa 101.','Client wuxuu xaqiijiyey 501. Hadda waxaa bilaaban kara xogta.','Bytes-ka la helay waa 101 ilaa '+(100+y)+'. Kan xiga waa '+(101+y)+'.'][a]] 
 case 8:{let head=a?40:20,cap=y-head-8;return [z<=cap?'Fits MTU':'Exceeds MTU',['MTU|'+y+' B',x+' + UDP|'+head+' + 8 B','Max payload|'+cap+' B','Packet|'+(z+head+8)+' B'],z<=cap?'Waxaa haray '+(cap-z)+' Bytes oo bannaan.':'Packet-ku wuxuu xadka dhaafay '+(z-cap)+' Bytes. '+(a?'IPv6 Router ma kala jabinayo.':'IPv4 Fragmentation waxay ku xiran tahay in loo oggol yahay.')]}
 case 9:{let minute=[0,1,2,4,5,6][a],ttl=300-(minute%5)*60;return [minute%5?'Cache hit':'Fresh lookup',['Time|'+x,'Authoritative|203.0.113.'+(a?30:20),'Resolver reply|203.0.113.'+(minute>=5?30:20),'TTL left|'+ttl+' s'],minute>=5?'Nuqulkii hore 09:05 ayuu dhacay. Resolver-ku wuxuu markaas helay .30.':a?'Record-ka asalka ah waa la beddelay. Resolver-ku wali wuxuu hayaa nuqul ansax ah oo tilmaamaya .20.':'Jawaabtii 09:00 ayaa la kaydiyey muddo 300 s ah.',ttl/300]}
 case 10:{let hit=!a&&!b?0:a<2&&!c?1:2;return [['R2 · /25','R3 · /24','R1 · /0'][hit],[x+'|Destination','203.0.113.128/25|'+(b?'Removed':'R2'),'203.0.113.0/24|'+(c?'Removed':'R3'),'0.0.0.0/0|R1'],'Waxaa la doortay '+['/25 oo ah Prefix-ka ugu dheer ee ku habboon.','/24 sababtoo ah /25 lama heli karo ama ma qabanayo cinwaankan.','Default Route. Ma jiro jid kale oo qabanaya cinwaankan.'][hit],hit+1]}
 case 11:{let result=a?'Edge cache':!b?'Server A':!c?'Server B':'Unavailable';return [result,['Resource|'+x,'Edge|'+(a?'Cache hit':'Private · bypass'),'Server A|'+y,'Server B|'+z],a?'Logo-ga waxa laga helay Edge. Labada Server midna lama weydiin.':b&&c?'Jadwalku wuxuu u baahan yahay Origin. Labadii Server midna ma shaqaynayo.':'Tusaalahan A ayaa ah doorashada koowaad. Jadwalku wuxuu ka yimid '+result+'.']}
 case 12:return [y,['DNS|203.0.113.20','Transport|'+(a?'QUIC / UDP':'TCP'),'TLS|'+(b===2?'Verification failed':'Verified'),'HTTP|'+(b===2?'Not sent':x+' · GET /exams')],['Jadwalkii ayaa soo noqday.','Xiriirka waa la xaqiijiyey, laakiin adeegga HTTP wuxuu diiday codsiga.','Hubinta TLS ma guulaysan. Browser-ku wuxuu joojiyey hawsha ka hor codsiga HTTP.'][b]]
 case 13:{let [service,protocol,port,reason]=services[a];return [service+' · '+protocol,['Client|192.168.10.70','Source Port|'+(51000+a),'Server|203.0.113.20','Destination Port|'+port],reason+' Port-ka Client-ka waxaa loo doortay tusaale ahaan.']}
 case 14:return [['Portal reachable','LAN only','Portal reachable','Local device'][a],['Link|'+['Wi-Fi','Wi-Fi','Cellular','Bluetooth'][a],'Signal|Strong','Next device|'+['Access Point','Access Point','Cell Tower','Keyboard'][a],'Internet|'+['Available','Unavailable','Available','Not required'][a]],['Wi-Fi iyo uplink labaduba way shaqaynayaan.','Signal-ku waa xooggan yahay. Jidka ka dambeeya Access Point ayaa go’an.','Telefoonku wuxuu isticmaalayaa jidka shirkadda Mobile-ka.','Keyboard-ka iyo Laptop-ka ayaa wada xiriiri kara iyada oo aan Internet loo baahnayn.'][a]]}}
function netLab(j){
let options=netOptions[j].map(([t,values],z)=>'<div class="netChoice"><small>'+t+'</small><div class="switches">'+values.map((v,k)=>btn('netPick('+z+','+k+')',v,'outline '+(netVars[z]===k?'active':''))).join('')+'</div></div>').join('')
if(j===4)options+=['Laptop','Printer'].map((t,k)=>'<label class="octet">'+t+' · 192.168.10.<input aria-label="'+t+' last octet" type="number" min="0" max="255" value="'+(k?peerIP:hostIP)+'" oninput="netIP('+k+',this)"></label>').join('')
return '<p>'+netCourse[j].tip+'</p>'+options+'<div id="netResult" class="hint" role="status">'+netHint(j)+'</div>'
}
function netHint(j){let a=netModel(j);return '<b>'+a[0]+'</b>'+a[2]}
function netIP(k,e){if(!e.value||!e.validity.valid){el('netResult').textContent='Geli tiro dhan oo u dhexaysa 0 iyo 255.';return}if(k)peerIP=+e.value;else hostIP=+e.value;el('netResult').innerHTML=netHint(4);el('scene').innerHTML=netScene(4,3)}
function netDevice(type){
const sky='#9bbaff',mint='#87ecc6'
if(type==='pc')return path('M-62 -104L46 -75V4L-62 -25Z',ink)+path('M-56 -96L40 -70V-4L-56 -30Z',sky)+path('M-62 -25L46 4L9 29L-101 -2Z','#b3c3ee')+path('M-101 -2L9 29L46 4V10L9 35L-101 4Z',ink)+path('M-53 -16L29 5L6 18L-76 -3Z',cream)+rep(3,k=>path('M'+(-52-5*k)+' '+(-12+3*k)+'l68 18'))+path('M-32 -72l14 14 -14 7M-10 -47l20 5','none','stroke-width="4" stroke="white"')
if(type==='switch'||type==='ap')return (type==='ap'?[-1,1].map(d=>g(d*40,-13,rect(-3,-65,6,65,ink)+path('M-15 -71Q0 -87 15 -71M-24 -79Q0 -104 24 -79','none','stroke="#4767ed" stroke-width="4"'))).join(''):'')+box(0,-25,72,25,'#adcaff','#415996','#22365b')+rep(5,k=>g(-60+12*k,-8+6*k,rect(-5,-5,8,8,mint)))+path('M-31 -25L0 -9L32 -25M-22 -30L0 -19L23 -30','none','stroke="white" stroke-width="3"')
if(type==='printer')return box(0,-36,62,44,cream,'#8ea5cb','#6e82a4')+path('M-31 -51v-58l65 24v57Z',cream)+rep(3,k=>path('M-20 '+(-90+k*9)+'l40 14'))+path('M-52 -12l43 19v10l-43 -20Z',ink)+path('M-50 -5l38 17 -36 25 -41 -19Z',cream)
if(type==='tower')return tower()
if(type==='cloud')return g(-46,0,cloud(0,0,1.6))
return rack()
}
function cable(x,y,X,Y,on=true){
 let d='M'+x+' '+y+'L'+X+' '+Y
 return path(d,'none','stroke="'+(on?'#98abe8':'#e08068')+'" stroke-width="8"')+path(d,'none','stroke="white" stroke-width="3" stroke-dasharray="7 7" '+(on?'class="flow"':''))+(on?'<g class="travel" style="--tx:'+((X-x)*.58)+'px;--ty:'+((Y-y)*.58)+'px">'+packet(x+(X-x)*.21,y+(Y-y)*.21)+'</g>':g((x+X)/2,(y+Y)/2,circ(0,0,14,'#ffb299')+txt(0,6,'×',20)))
}
const networkNodes=['Laptop|Switch|Portal','Laptop|R1|R2','Client|Uplink|Server','Interface|Network|Host','Laptop|Gateway|Printer','Laptop|Gateway|DHCP','App|Transport|Link','Client|Internet|Server','Source|Path MTU|Receiver','Browser|Resolver|DNS Server','Campus|ISP|Remote LAN','Browser|Edge|Origin','Browser|Internet|Portal','Client|Transport|Service','Laptop|Access Point|Portal']
function netScene(j,k){
let [a,b,c]=netVars,[result,rows,why,focus]=netModel(j),lab=k===3,mint='#a1eccf',sky='#dce6ff',salmon='#ffb59f'
if(!lab||j===0){
let nodes=networkNodes[j].split('|'),types=['pc',[2,7,8,12,13].includes(j)?'cloud':j===14?'ap':[9,11].includes(j)?'server':'switch',j===4?'printer':j===1?'switch':'server']
let active=!lab||!a,up=!lab||!a&&!b
let pos=[[128,249],[378,135],[628,249]]
let s=cloud(113,91,.74)+cloud(557,85,.72)+tree(202,360,.9)+tree(230,364,.62)+tree(551,337,.77)+tree(577,350,.57)+cable(128,249,378,135,active)+cable(378,135,628,249,up)
if(j===0){s+=cable(378,135,378,369,active);pos.push([378,369]);nodes.push('Printer');types.push('printer')}
s+=pos.map(([x,y],q)=>g(x,y,base(91,k===q||lab&&(q===0||(q===2?up:active)))+g(0,-5,netDevice(types[q]),.92))+label(x,y+78,nodes[q],q===k||lab&&(q===0||(q===2?up:active)))).join('')
if(j!==0)s+=label(380,406,netCourse[j].h[k]||'Knowledge Check',false)
if(lab)s+=label(595,409,result,up)
return svg(s)}
let s=rect(38,26,684,425,cream,20)+txt(380,72,netCourse[j].h[3],26)+path('M84 96H676','none','stroke="#d8dde9"')
const status=()=>rect(157,376,446,54,/Error|Exceeds|Reserved|Unavailable|403/.test(result)?salmon:mint,14)+txt(380,410,result,21)
if(j===7||j===5&&a<4){
let tcp=j===7
s+=txt(132,130,'Client',19)+txt(626,130,tcp?'Server':'DHCP Server',19)+path('M132 143v207M626 143v207','none','stroke="#7387b6" stroke-dasharray="5 5"')
let data=tcp?rows:['Discover','Offer','Request','ACK'].slice(0,a+1)
s+=data.map((t,z)=>{let right=tcp?[true,false,true,true,false][z]:z%2===0;return g(0,170+44*z,path(right?'M132 0H614':'M626 0H144','none','stroke="#4266ee" stroke-width="3" stroke-dasharray="7 7" class="flow"'+(right?'':' style="animation-direction:reverse"'))+path(right?'M625 0l-14 -7v14Z':'M133 0l14 -7v14Z',blue)+rect(218,-17,324,34,z===data.length-1?sky:cream,8)+txt(380,6,t,17))}).join('')
}else if(j===6){
s+=rows.slice().reverse().map((r,z)=>{let [t,num]=r.split('|');return rect(87+z*33,118+z*48,586-66*z,237-57*z,[sky,'#ffe6ac',mint,cream][z],12)+txt(380,148+48*z,t+' · '+num,19)}).join('')
}else if(j===4){
let {lo,hi,valid}=focus,w=570/256
s+=rect(95,141,570,32,sky,6)+rect(95+lo*w,141,(hi-lo+1)*w,32,mint,2)+txt(95,128,'.0')+txt(660,128,'.255')+path('M'+(95+hostIP*w)+' 180l-6 9h12Z',blue)+path('M'+(95+peerIP*w)+' 134l-6 -9h12Z',gold)
s+=rows.map((r,z)=>{let [t,value]=r.split('|');return txt(213,216+32*z,t,17)+txt(507,216+32*z,value,18,blue)}).join('')
}else{
let ratio=j===2||j===9?focus:null
let dy=(ratio!==null?188:241)/rows.length
s+=rows.map((r,z)=>{let [t,l]=r.split('|');return g(0,114+dy*(z+.5),rect(83,-dy*.43,594,dy*.86,j===10&&focus===z?gold:z%2?sky:'#eef2fc',8)+(l.length>23?txt(380,6,l,18):txt(216,6,t,17)+txt(511,6,l,l.length>18?16:18)))}).join('')
if(ratio!==null)s+=rect(93,315,574,18,j===2?gold:'#e8ecf3',4)+rect(93,315,574*ratio,18,blue,4)+txt(380,357,j===2?'Blue · Transfer      Yellow · RTT':'Blue · Remaining TTL',16)
}
return svg(s+status())}
const networkCase=[
['Campus LAN','Arday ayaa Printer-ka maxalliga ah ku daabacay File kaydsan. Portal-ka dibadda ma furmayo. Maxaa hadda la xaqiijiyey?','Uplink-ka oo dhan wuu shaqeeyaa|Jidkii loo maray Printer-ka wuu shaqeeyey|DNS jawaab cusub ayuu bixiyey',1,'Daabacaaddu waxay xaqiijisay jidka maxalliga ah ee hawshaas.'],
['Next Hop','Laptop-ku waa 192.168.10.70/26. Portal-ku waa 203.0.113.20. Default Gateway waa 192.168.10.65. Tusaalaha Ethernet-ka, yaa qaadanaya Frame-ka koowaad ee Portal-ka loo diray?','Gateway-ga .65|Portal-ka fog|Printer-ka',0,'Subnet-ku waa .64 ilaa .127. IP-ga Portal-ku dibadda ayuu joogaa.'],
['Resolver Cache','09:00 ayaa Resolver-ku helay .20 oo TTL yahay 300 s. 09:01 ayaa cinwaanka rasmiga ahi noqday .30. 09:02 ayuu ardaygu wali helayaa .20. Maxaa sharxi kara?','Ethernet ma qaado IPv4|Waxaa khasab ah in Laptop-ku xumaaday|Cache-kii hore wali wuu ansax yahay',2,'09:02 waxaa ka haray 180 s. Natiijadani keligeed ma caddaynayso sababta hakadka.'],
['Service Response','09:05 cinwaanku waa .30. Certificate-ka waa la xaqiijiyey. Codsiga jadwalku wuxuu helay HTTP 403. Maxaad sheegaysaa?','Wax adeeg ah lama gaarin|Adeeg HTTP ah ayaa diiday codsiga|Wi-Fi ayaa maqan',1,'HTTP Response waa la helay. Kala caddee in diidmadu ka timid Proxy ama App.'],
['Verification','Maamuluhu wuxuu xaqiijiyey in Group-ka fasalka loo qoondeeyey si khaldan. Kadib sixitaanka, maxaa lagu xaqiijinayaa natiijada?','Isticmaal laba Account tijaabo oo la oggol yahay, mid u qalma iyo mid aan u qalmin|Fiiri Logo keliya|Fiiri Signal-ka Wi-Fi oo keliya',0,'Hubi in jadwalka saxda ahi u furmo cidda loo fasaxay iyo in dadka kale weli laga xaddiday.']]
function netProject(step=0){
if(step===networkCase.length){
state.networkPass=true;persist();sidebar()
pop('Network Incident Report','<p>Kala saar caddaynta LAN, waqtiga DNS Cache iyo HTTP Response. Qor waxa la xaqiijiyey iyo waxa aan weli la hubin.</p>'+['Timeline','Evidence','Verification'].map((x,z)=>'<label>'+x+'<textarea rows="3" id="netReport'+z+'"></textarea></label>').join('')+btn('saveNetReport()','Download Report','primary')+btn('netProject()','Retry')+btn('go(60,0)','Start Module 05','primary'))
for(let z=0;z<3;z++){let t=el('netReport'+z);t.value=state['netReport'+z]||'';t.oninput=()=>{state['netReport'+z]=t.value;persist()}}
return}
let r=networkCase[step]
pop('The Missing Schedule','<small>Decision '+(step+1)+' / 5</small><progress value="'+step+'" max="5"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((t,z)=>btn('netAnswer('+step+','+z+')',t,'option outline')).join('')+'<div role="status" id="netFeedback"></div>')}
function netAnswer(step,z){let r=networkCase[step],ok=z===r[3];el('netFeedback').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Ka fiirso mar kale. ')+r[4]+'</p>'+(ok?btn('netProject('+(step+1)+')',step===4?'Write Report':'Continue','primary'):'')}
function saveNetReport(){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['Defense · Network Incident Report\n\n'+['Timeline','Evidence','Verification'].map((t,z)=>t+'\n'+(state['netReport'+z]||'')).join('\n\n')+'\n\nReview\n'+networkCase.map(r=>r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));link.download='Network-Incident-Report.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)}
