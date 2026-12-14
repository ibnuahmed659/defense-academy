// Visual library, module overviews and chapter briefings.
// Photos are real, object-only Wikimedia Commons files (no people, no animals, no characters).
const photoLib={
padlock:{name:'Padlock',src:'photos/padlock.jpg',alt:'A metal padlock',cap:'Padlock waa qalab ilaaliya hantida. Amniga digital-kana wuxuu ku salaysan yahay xaddid cidda geli karta (Access Control).',credit:'Kid Keen 47 · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:A_Padlock.jpg'},
usbkey:{name:'USB flash drives',src:'photos/usbkey.jpg',alt:'Three USB flash drives',cap:'USB flash drives iyo tokens waa qalab la qaato oo xog ama Key lagu hayo. Talo: ha isticmaalin USB aan la aqoon.',credit:'Hundehalter · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:3usbsticks.jpg'},
cctv:{name:'IP camera',src:'photos/cctv.jpg',alt:'A PTZ security camera',cap:'IP/CCTV camera waa qalab monitoring ah oo ururiya caddayn. Ilaali Network-ka qalabkan si gooni ah.',credit:'Kkmurray · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:Axis_214_PTZ_Camera.jpg'},
keyboard:{name:'QWERTY keyboard',src:'photos/keyboard.jpg',alt:'A black computer keyboard',cap:'Keyboard waa meesha isticmaaluhu xog u geliyo Computer-ka. Input kasta waa in la hubiyaa (Input Validation).',credit:'MichaelMaggs · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:QWERTY_keyboard.jpg'},
circuit:{name:'Printed Circuit Board',src:'photos/circuit.jpg',alt:'A printed circuit board',cap:'Printed Circuit Board (PCB) waxay isku xirtaa qaybaha elettarooniga ah. Daciifnimo hardware ah waxay saameyn kartaa amniga.',credit:'tony_duell · CC BY 2.0',page:'https://commons.wikimedia.org/wiki/File:A1_CPU_PCB.jpg'},
cpu:{name:'Processors',src:'photos/cpu.jpg',alt:'Two microprocessor chips',cap:'Processors (CPU) waa qaybta fulisa tilmaamaha. Fahamka CPU-ga waxay kaa caawinaysaa sida xogta iyo Code-ku u shaqeeyaan.',credit:'Electrickery · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:Processors.jpg'},
ram:{name:'RAM modules',src:'photos/ram.jpg',alt:'Desktop RAM memory modules',cap:'RAM waa memory ku meel gaar ah (volatile). Marka korontadu go’do, xogta ku jirta RAM-ka way lumaysaa.',credit:'ITEagle Europe · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:Assorted_DDR3_desktop_memory_modules_(Crucial_Ballistix,_Crucial,_Lenovo_and_Ramaxel).jpg'},
ssd:{name:'Solid State Drive',src:'photos/ssd.jpg',alt:'An M.2 NVMe solid state drive',cap:'Solid State Drive (SSD) waa storage joogto ah oo xogta ku hayo xitaa koronto la’aan.',credit:'Jacek Halicki · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:2023_Dysk_SSD_Kingston_NV2_2TB.jpg'},
hdd:{name:'Hard Disk Drive electronics',src:'photos/hdd.jpg',alt:'The circuit board of a hard disk drive',cap:'Hard Disk Drive (HDD) board waa qaybta kontoroolka ee storage-ka. Xogta kaydsan waa in la keydiyaa oo la ilaaliyaa.',credit:'Hannes Grobe · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:8Platinen-harddisc_hg.jpg'},
switch:{name:'Network switch',src:'photos/switch.jpg',alt:'Ethernet cables connected to a network switch',cap:'Network switch wuxuu isku xira qalabka Network-ka gudaha oo u gudbiya frames-ka. Waa qayb muhiim ah oo Defense in Depth.',credit:'ShakataGaNai · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:Network_switches.jpg'},
router:{name:'Wi-Fi router',src:'photos/router.jpg',alt:'A Wi-Fi router with four antennas',cap:'Router wuxuu isku xira Network-yo kala duwan oo dooro jidka ugu habboon (routing). Waa albaabka Network-ka guriga ama xafiiska.',credit:'Abhi25t · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:TP-Link_AX1500_Wi-Fi_6_Router_Front.jpg'},
wifi:{name:'Wireless Access Point',src:'photos/wifi.jpg',alt:'A ceiling mounted wireless access point',cap:'Wireless Access Point (WAP) wuxuu siiyaa xiriir Wi-Fi. Wi-Fi-ga waa in la ilaaliyaa WPA2/WPA3 iyo Password adag.',credit:'Sabbo91 · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:Access_Point_UniFi.jpg'},
fiber:{name:'Fiber optic strands',src:'photos/fiber.jpg',alt:'Glowing fiber optic strands',cap:'Fiber optic cables waxay xogta u gudbiyaan iftiin (light), xawaare aad u sarreeya. Waa kaabayaasha Internet-ka ee casriga ah.',credit:'Daniel Photos · CC BY-SA 2.0',page:'https://commons.wikimedia.org/wiki/File:Colorful_fibers.jpg'},
cables:{name:'Cables and switch rack',src:'photos/cables.jpg',alt:'Colorful network cables connected to a switch',cap:'Ethernet cables iyo switch rack: qalabka isku xira ee data center-ka. Cables aan la maamulin waxay noqon karaan khatar qarsoon.',credit:'FBI · Public domain',page:'https://commons.wikimedia.org/wiki/File:EFTA00002523_-_Cluttered_server_rack_with_numerous_colorful_cables_connected_to_a_UniFi_switch_and_other_networking_equipment.jpg'},
rack:{name:'Servers in a rack',src:'photos/rack.jpg',alt:'Servers mounted in a rack',cap:'Server rack waa meesha Servers-ka lagu hayo. Gelitaanka rack-ka waa in la xaddidaa oo la monitoring-gareeyaa.',credit:'Abigor · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:Servers_in_a_Rack.jpg'},
serverroom:{name:'CERN Computer Center',src:'photos/serverroom.jpg',alt:'A data center aisle of server racks',cap:'Server room / data center wuxuu hayaa Servers badan. Wuxuu u baahan yahay Access Control, Monitoring iyo koronto kayd ah.',credit:'SimonWaldherr · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:CERN_Computer_Center_04.jpg'},
datacenter:{name:'Data center',src:'photos/datacenter.jpg',alt:'A data center with rows of racks',cap:'Data center waa xarunta adeegyada Cloud iyo Internet-ka. Amnigeeda waa lakab jireed iyo mid Network ah.',credit:'BalticServers.com · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg'},
oscilloscope:{name:'Digital oscilloscope',src:'photos/oscilloscope.jpg',alt:'A digital oscilloscope showing waveforms',cap:'Oscilloscope wuxuu cabbiraa signal-ka Voltage. Wuxuu muujinayaa sida xogtu u noqoto 0 iyo 1 (Bits).',credit:'Wilson Monse · CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:Modern_Digital_Oscilloscope.jpg'},
server:{name:'CERN Servers (2009)',src:'photos/server.jpg',alt:'CERN servers',cap:'Servers-ku waxay adeegaan Client-yo badan. Sawirkani wuxuu ka yimid CERN.',credit:'Florian Hirzinger · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:CERN_Server_03.jpg'},
network:{name:'Network switch (2014)',src:'photos/network.jpg',alt:'Network cables and switch',cap:'Network cables iyo switch: isku xirka qalabka. Fahamka Network-ka waa saldhig amniga.',credit:'ProjectManhattan · CC BY-SA 3.0',page:'https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg'}};

const modulePhotos=[
 ['padlock','cctv','usbkey'],
 ['cpu','ram','ssd','hdd','circuit','oscilloscope','keyboard'],
 ['circuit','keyboard','hdd','ssd'],
 ['switch','router','wifi','fiber','cables','network','server'],
 ['keyboard','circuit','ssd','network'],
 ['padlock','usbkey','oscilloscope','keyboard'],
 ['usbkey','padlock','keyboard','cctv'],
 ['cctv','router','cables','usbkey'],
 ['circuit','keyboard','switch','router'],
 ['switch','rack','router','cables','network'],
 ['serverroom','datacenter','rack','server'],
 ['cctv','oscilloscope','serverroom','rack','datacenter']
];
function lessonPhoto(i){const m=Math.floor(i/15),pool=modulePhotos[m]||['padlock'];return photoLib[pool[(i%15)%pool.length]]}

const moduleInfo=[
 {level:'Beginner',blurb:'Bilowga Cybersecurity. Waxaad baran doontaa sida xogtu u noolashahay, waxa la ilaalinayo (CIA Triad), sida khatarta loo qiimeeyo, iyo xeerarka anshaxa ee shaqada amniga.',goals:['Content, Metadata iyo Log','Confidentiality, Integrity, Availability','Asset, Threat, Vulnerability iyo Risk','Observation, Hypothesis iyo Evidence']},
 {level:'Beginner',blurb:'Sida Computer-ku xogta u kaydiyao una fuliyo. Waxaad ka bilaabaysaa Bit iyo Voltage, waxaadna gaarsiisanaysaa Process, Memory iyo Boot.',goals:['Bits, Logic Gates iyo Unicode','CPU, RAM, Cache iyo Storage','Compiler, Process iyo Thread','Virtual Memory, Stack iyo Heap']},
 {level:'Beginner',blurb:'Operating Systems oo ah maamulaha kheyraadka. Waxaad baran doontaa User iyo Kernel Mode, Linux, Windows, Permissions iyo nidaamyada shirkadaha.',goals:['User Mode iyo Kernel Mode','Processes, Scheduling iyo Interrupts','Linux iyo Windows Foundations','Permissions, ACL iyo Active Directory']},
 {level:'Beginner',blurb:'Internet-ku sidee ayuu u shaqeeyaa? Waxaad baran doontaa Network-ka, IP Addressing, Protocols, Routing iyo adeegyada ku xiran.',goals:['OSI/TCP-IP iyo qalabka Network-ka','IP, Subnet iyo CIDR','TCP, UDP, DNS iyo HTTP','Routing, BGP iyo kaabayaasha']},
 {level:'Beginner → Intermediate',blurb:'Software iyo Web-ka sida loo dhiso loona fahmo. Waxaad baran doontaa Code, DOM, HTTP, Database iyo APIs.',goals:['Variables, Functions iyo Loops','DOM, Events iyo JavaScript','HTTP Request, Response iyo Cookies','SQL, Tables iyo Queries','REST, JSON iyo API Authentication']},
 {level:'Intermediate',blurb:'Cryptography: sayniska qarinta iyo xaqiijinta xogta. Waxaad baran doontaa randomness, hashes, encryption iyo key management.',goals:['Entropy iyo Randomness','Hashing, Salt iyo HMAC','Symmetric Encryption iyo Modes','Public Key iyo Digital Signatures','PKI, Certificates iyo TLS']},
 {level:'Intermediate',blurb:'Aqoonsiga iyo xakamaynta gelitaanka. Waxaad baran doontaa Authentication, Sessions, Access Control iyo Federation.',goals:['Identification vs Authentication','MFA, Passkeys iyo FIDO','Cookies, Tokens iyo JWT','RBAC, ABAC iyo Least Privilege','SSO, SAML, OAuth iyo Audit']},
 {level:'Intermediate',blurb:'Khatartaha iyo kuwa ka dambeeya. Waxaad baran doontaa Threat Actors, Social Engineering, Malware, Detection iyo Incident Response.',goals:['Noocyada Threat Actors','Phishing iyo Pretexting','Virus, Worm, Trojan iyo Ransomware','Indicators iyo Triage','NIST Incident Response tallaabooyin']},
 {level:'Intermediate',blurb:'Web Application Security. Waxaad baran doontaa sida daciifnimada Web-ka loo helo loona xalliyo — Injection, XSS, Access Control iyo Business Logic.',goals:['Input Validation iyo Sanitization','SQL Injection iyo XSS','CORS, CSP iyo API Security','File Upload, SSRF iyo XXE','Business Logic iyo Secure Release']},
 {level:'Intermediate',blurb:'Network Security iyo Defense in Depth. Waxaad baran doontaa firewalls, segmentation, VPN, monitoring iyo difaac lakab ah.',goals:['Segmentation, DMZ iyo VLAN','Firewall Rules iyo Default Deny','VPN, ZTNA iyo Remote Access','IDS/IPS, SIEM iyo Logging','Defense in Depth']},
 {level:'Intermediate',blurb:'Cloud Security iyo Virtualization. Waxaad baran doontaa IaaS/PaaS/SaaS, Cloud IAM, naqshadda Cloud iyo Disaster Recovery.',goals:['Shared Responsibility Model','Hypervisor, VM iyo Containers','Cloud IAM iyo Roles','VPC, Load Balancer iyo Security Groups','Backup, RTO/RPO iyo Recovery']},
 {level:'Intermediate · Capstone',blurb:'Security Operations iyo mashruuca kama dambaysta ah. Waxaad isku dartaa dhammaan casharrada si aad u xalliso kiis dhab ah.',goals:['Hawlaha SOC iyo Playbooks','Detection Engineering iyo Tuning','Incident Commander iyo Forensics','Final Capstone: kiis dhab ah']}
];

const chapterNotes=[
 'Maalin kasta waxaad abuurtaa xog: fariimo, sawiro iyo diiwaanno. Casharradani waxay ku barayaan inaad kala saarto Content (waxa la arko), Metadata (xog tilmaamaysa Content-ka) iyo Log (diiwaanka dhacdooyinka), sababtoo ah amniga waxaa lagu qorsheeyaa iyadoo la fahmayo xogta oo dhan.',
 'Amnigu kuma koobna quful. Waa ilaalinta saddex ujeeddo: Confidentiality (sirta), Integrity (saxnaanta) iyo Availability (helitaanka). Si aad u dooratid difaac, marka hore qiimee Asset-ka, Threat-ka, Vulnerability-ga iyo Risk-ga.',
 'Xogtu waxay ka gudubtaa xadad badan: Browser, Network, Server iyo Database. Trust Boundary waa meesha kalsoonidu is beddesho, halkaasna waa la hubiyaa xogta. Xogta Client-ku soo diro waa caddayn aan la isku hallayn karin ilaa Server-ku xaqiijiyo.',
 'Fakarista amnigu waxay ku bilaabataa su’aalo iyo caddayn, ma aha mala-awaal. Baro inaad kala saarto Observation iyo Hypothesis, inaad fahamto Idempotency, iyo inaad raacdo Scope iyo Authorization — xadka shaqada la oggolaaday.',
 'Taariikhda Internet-ka waxay ina baraysaa sababta naqshaddu u beddelanto. Laga bilaabo ARPANET (1969) ilaa Morris Worm (1988) iyo abuurista Web-ka (1989–1993), qaybtani waxay muujinaysaa sida hal daciifnimo ay u noqon karto masiibo.',
 'Computer-ku wuxuu ka shaqeeyaa Voltage iyo Bits. Logic Gates waxay isku daraan Bits si ay u sameeyaan go’aanno, halka Binary, Hexadecimal iyo Unicode ay yihiin luuqadaha lagu matalo xogta (qoraal, tiro, sawir). Fahamkan waa aasaaska dhammaan casharrada.',
 'Xogtu waxay ka soo gudubtaa SSD (storage joogto) ilaa RAM, Cache, Registers iyo CPU. Qayb kastaa way ka dhakhso badan tahay tan kale, laakiin way ka yar tahay. Casharradani waxay ku barayaan sida CPU-gu u maarayo xogta iyo sababta xawaaruhu u muhiim yahay.',
 'Source Code ee aad qorto ma aha waxa CPU-gu fahmo. Compiler ayaa u beddela Machine Code, Linker wuxuu isku xira qaybaha, Loader-na wuxuu diyaariyaa Process-ka. Process-ku wuxuu noqdaa deegaan shaqo, Thread-na waa taxanaha hawsha gudihiisa.',
 'Process kastaa wuxuu u malaynayaa inuu iska leeyahay Memory oo dhan, laakiin Virtual Memory iyo Page Table ayaa ku qarinaya halka dhabta ah. Stack, Heap iyo Pointer waxay maamulaan cimriga xogta; Bounds Check, DEP iyo ASLR waxay ka hortagaan isticmaal khaldan.',
 'Marka Computer-ku bilaabmo, Firmware, Bootloader iyo Kernel ayaa isku xiga taxane kalsooni (Chain of Trust) ah. Secure Boot wuxuu hubiyaa Signature-ka qaybaha bilowga. Virtualization iyo Containers waxay kala saaraan deegaan shaqo, laakiin khatartu way kala duwan tahay.',
 'Operating System-ku waa maamulaha kheyraadka: CPU, Memory iyo qalabka. Apps-ku waxay ku shaqeeyaan User Mode oo xaddidan, halka Kernel-ku ku shaqeeyo Kernel Mode oo xogta qalabka si toos ah u gaari kara. Scheduling iyo Interrupts ayaa ka dhigaya in hawlo badan ay isku mar shaqeeyaan.',
 'Linux wuxuu ku salaysan yahay fikrad ah "wax walba waa File". Paths, Users, Groups iyo Permissions ayaa go’aamiya cidda akhrin, qori ama fulin karta. Shell-ku waa meesha aad ku baranayso maamulka nidaamka.',
 'Windows wuxuu adeegsadaa Registry, Services, User Account Control (UAC) iyo PowerShell. Fahamka qaybahan waxay kaa caawinaysaa inaad aqoonsato meesha amniga lagu xaddido iyo meesha daciifnimadu ka abuurmi karto.',
 'Permissions waxay go’aamiyaan cidda wax qaban karta iyo waxa ay qaban karta. Access Control Lists (ACL), Security Identifiers (SID) iyo Access Checks ayaa hubiya go’aanka. Least Privilege waxay ka dhigtaa in qofku helo awoodda ugu yar ee shaqadiisu u baahan tahay.',
 'Ururyada waaweyn waxay isticmaalaan Active Directory, Kerberos iyo Group Policy si ay u maamulaan aqoonsiga iyo awoodaha. Casharradani waxay ku barayaan sida nidaamka baaxadda leh loo qaabeeyo loona ilaaliyo.',
 'Network-ku wuxuu isku xiraa qalab uu isku fahmo. Qaabka OSI/TCP-IP wuxuu u qaybiyaa wada xiriirka lakabyo, taasoo kaa caawinaysa inaad ogaato halka ciladu ama khatartu ka dhacayso.',
 'Cinwaannada IP waxay qeexaan halka qalabku ku xiran yahay Network-ka. Subnet iyo CIDR waxay qaybiyaan Network-ka, NAT-na wuxuu u oggolaanayaa qalab badan inay wadaagaan hal cinwaan dibadeed.',
 'Protocols waa xeerarka wada xiriirka. TCP wuxuu dammaanad qaadaa gaarsiinta, UDP-na wuu ka dhaqso badan yahay laakiin lama dammaanad qaado. DNS wuxuu magacyada u beddelaa IP, HTTP-na wuxuu qaadaa codsiga Web-ka.',
 'Internet-ku maaha hal shay — waa Network-yo isku xiran oo adduunka oo dhan ah. Routing iyo BGP ayaa go’aamiya jidka xogtu marayso, DNS-na waa "phonebook"-a Internet-ka.',
 'Adeegyada casriga ahi waxay ku tiirsan yihiin Servers, APIs iyo Cloud. Client-ku wuxuu codsadaa adeeg, Server-ku wuu fuliyaa, API-na wuxuu qeexaa xiriirka. Fahamka qaabkani waa muhiim si aad u ogaato halka khatartu ka soo gasho.',
 'Code waa tilmaamo qoran oo Computer-ku fuliyo. Variables, Functions, Conditions iyo Loops waa dhismayaasha aasaasiga ah. Khaladaadka caadiga ah (sida input aan la hubin) waxay noqdaan daciifnimo amniga.',
 'Browser-ku wuxuu u beddelaa HTML, CSS iyo JavaScript bog muorta. DOM waa qaab dhismeedka bogga oo JavaScript-ku beddeli karo. Fahamka DOM waa muhiim si aad u fahamto khataraha sida XSS.',
 'HTTP waa luuqadda Web-ka: Request iyo Response. Status Codes, Headers, Cookies iyo Caching waxay qeexaan sida xogtu u socoto. Qaybaha qaldan ee HTTP-ga ayaa sababi kara daciifnimooyin amniga.',
 'Xogta badankeedu waxay ku jirtaa Database oo lagu maamulo SQL. Tables, Queries iyo Permissions ayaa qeexa xogta. Haddii Query-ga si khaldan loo dhiso, waxaa dhasha SQL Injection oo khatar weyn ah.',
 'API waa heshiiska u dhexeeya barnaamijyada. REST iyo JSON waa hababka caadiga ah ee xogta lagu gudbiyo. API-yada waa in la hubiyaa cidda wacaysa (Authentication) iyo waxa ay codsanayso (Authorization).',
 'Cryptography waxay ku tiirsan tahay randomness tayo leh. Entropy iyo Random Number Generator ayaa abuura Keys iyo Nonces. Haddii randomness-ku daciif yahay, dhammaan amniga ayaa daciif noqda.',
 'Hash Function wuxuu xogta u beddelaa qiime gaaban oo aan laga soo celin karin (one-way). Wuxuu kaa caawiyaa hubinta Integrity-ga iyo kaydinta Password-yada (Salt iyo slow hashing). HMAC-na wuxuu ku darraa Key si loo xaqiijiyo asalka.',
 'Symmetric Encryption waxay isticmaashaa hal Key oo xogta qarina oo soo celisa. Block Cipher iyo Stream Cipher ayaa hababka ugu muhiimsan, halka Modes iyo IV ay ka hortagaan isku-celinta (replay) iyo khataraha kale.',
 'Asymmetric Encryption waxay isticmaashaa laba Key: mid Public ah iyo mid Private ah. Tani waxay xallinaysaa dhibaatada Key Exchange, waxayna awood siinaysaa Digital Signatures iyo Diffie-Hellman.',
 'Key-ga ayaa ah qalabka ugu qiimaha badan ee Cryptography. Certificates iyo PKI waxay xaqiijiyaan in Public Key uu leeyahay qofka la sheegay. TLS wuxuu isku daraa dhammaan qaybahan si xogtii Web-ku si ammaan ah u socoto.',
 'Aqoonsigu waa sheegasho (claim) oo ku saabsan qof, qalab ama adeeg. Identification waa sheegashada, Authentication waa hubinta, Authorization-na waa go’aanka. Kala saaridda saddexdan ayaa ka hortagta khaladaadka amniga.',
 'Authentication waxay hubisaa cidda aad tahay. Waxay ku salaysan kartaa waxa aad taqaan (Password), waxa aad haysato (Security Key) ama waxa aad tahay (Biometrics). MFA waxay isku dartaa ugu yaraan laba nooc, taasoo kordhisa amniga si weyn.',
 'Ka dib Login, Session-ku wuxuu xasuustaa aqoonsigaaga. Cookies, Tokens iyo JWT ayaa hayaa xaaladdaas, laakiin haddii la xado (Session Hijacking) qof kale ayaa ku noqon kara adiga. HTTPS, HttpOnly iyo SameSite ayaa muhiim ah.',
 'Authorization waxay go’aamisa waxa qofka la aqoonsaday uu qaban karo. RBAC wuxuu awoodaha ku xiraa Role, ABAC-na wuxuu ku xiraa sifooyin iyo xaalad. Least Privilege iyo Separation of Duties waxay yareeyaan khatarta.',
 'Federation waxay u oggolaanaysaa ururyo badan inay isku hallaystaan aqoonsiga (SSO). SAML, OAuth iyo OIDC waa protocols-ka la isticmaalo. Audit Logs waxay diiwaangeliyaan cidda sameysay wax iyo goorma.',
 'Threat Actor waa qof, koox ama dawlad sababi karta waxyeello. Waxaa ka mid ah Script Kiddies, Hacktivists, Cybercriminals iyo Nation-State actors. Ujeeddada iyo awoodda mid kastaa waxay beddeshaa difaaca loo baahan yahay.',
 'Qofka ayaa inta badan la khiyaaneeyo, ma aha Computer-ka. Phishing, Pretexting iyo Baiting waxay ka faa’iidaysanayaan kalsoonida iyo degdegga dadka. Tababarka iyo hababka hubinta (verification) ayaa ah difaaca ugu fiican.',
 'Malware waa barnaamij waxyeello leh: Virus, Worm, Trojan, Ransomware iyo Spyware. Mid walba wuxuu leeyahay hab faafin iyo hadaf u gaar ah. Fahamka habkani waxay kaa caawinaysaa inaad ogaato calaamadaha iyo difaaca.',
 'Waxaad ilaalin kartid waxaad ogaato. Indicators of Compromise (IoC), Logs iyo Alerts ayaa tilmaamaya dhacdo. Triage waxaa lagu kala saaraa dhacdooyinka degdegga ah iyo kuwa aan degdegga ahayn.',
 'Jawaabta degdegga ah waxay yaraynaysaa khasaaraha. NIST SP 800-61 wuxuu qeexaa lix tallaabo: Preparation, Identification, Containment, Eradication, Recovery iyo Lessons Learned. Qorshe hore ayaa ka fiican jawaab degdeg ah.',
 'Input-ka isticmaaluhu waa khatarta ugu weyn ee Web-ka. Haddii aan la hubin (Validation) ama la nadiifin (Sanitization), wuxuu sababi karaa SQL Injection, XSS ama Command Injection. Xeerka: ha isku hallayn waxa Client-ku soo diro.',
 'Xogta iyo Code-ku waxay leeyihiin khataro gaar ah marka la farsameeyo. Insecure Deserialization, Path Traversal iyo Command Injection waxay ka dhashaan isticmaal khaldan oo xog ama jid. Waa in la xaddidaa waxa la aqbalo iyo halka la gaari karo.',
 'Browser-ku wuxuu fuliyaa Code ka yimid meelo kala duwan, taasoo abuuraysa khatar. Same-Origin Policy, CORS, CSP iyo habboon API Authentication ayaa ilaaliya. API-yada waa in la hubiyaa jawaab kasta, ma aha Browser-ka oo keliya.',
 'Files iyo adeegyadu waxay furaan albaabbo aan la filayn. File Upload, SSRF iyo XXE waxay ka faa’iidaysanayaan adeegyo aan si fiican loo xaddidin. Xaddid nooca File-ka, xadid Network access, oo ha isticmaalin adeegyo aan loo baahnayn.',
 'Qaar ka mid ah khataruhu maaha bug farsamo, waa naqshad khaldan. Business Logic flaws iyo Race Conditions waxay u oggolaanayaan in la dhaafo xeerarka ganacsi. Secure Release wuxuu hubiyaa in Code-ka la tijaabiyey oo la eegay ka hor inta aan la daabicin.',
 'Naqshad wanaagsan waxay yaraynaysaa khatarta. Segmentation, DMZ iyo VLAN ayaa kala xaddida Network-ka si khatartu uusan u faafin. Ka fikir Network-ka sida dhisme leh qolal xaddidan iyo albaabbo la xakameeyo.',
 'Firewall-ku wuxuu go’aamiyaa Traffic-ka la oggol yahay. Rules-ka waxaa loo akhriyaa nidaamka First Match, sidaas darteed nidaamku aad ayuu muhiim u yahay. Default Deny iyo Stateful Inspection ayaa ka dhigaya difaaca aasaasiga ah.',
 'Gelitaanka dibadda (Remote Access) waa in la ilaaliyo. VPN, ZTNA iyo MFA waxay xaqiijiyaan in qofka iyo qalabku ay yihiin kuwa loo oggolaaday. Zero Trust wuxuu yiraahdaa: ha kalsoonayn joogitaanka Network-ka.',
 'Ma ilaalin kartid waxaadan arkin. IDS/IPS, SIEM iyo Logging waxay bixiyaan caddayn iyo digniin. Monitoring wuxuu kaa caawinayaa inaad ogaato dhacdooyinka ka hor inta aysan noqon masiibo.',
 'Defense in Depth waxay isku dartaa difaacyo kala duwan: qof, naqshad, qalab iyo habab. Haddii hal lakab fashilmo, lakabka kale wuu ilaaliyaa. Tani waxay ka fiican tahay in hal difaac keliya la isku halleeyo.',
 'Cloud-ku wuxuu beddelaa sida adeegyada loo iibsado loona maamulo. IaaS, PaaS iyo SaaS waxay qeexaan cidda maamusha waxa. Shared Responsibility Model wuxuu caddeeyaa mas’uuliyadda Provider-ka iyo Customer-ka.',
 'Virtualization waxay kala saartaa kheyraadka jireed. Hypervisor-ku wuxuu abuuraa Virtual Machines (VM), halka Containers ay wadaagaan Kernel-ka Host-ka. Doorashada waxay ku xiran tahay Isolation, kharash iyo baahida.',
 'Cloud IAM waxay go’aamisa cidda geli karta adeeg kasta. Policies, Roles iyo Least Privilege ayaa ka hortagaya gelitaan aan loo baahnayn. Encryption-ka xogta (at rest iyo in transit) waa qayb muhiim ah.',
 'Naqshad Cloud ah waxay isku dartaa VPC, Load Balancer, Storage iyo Security Groups. Qayb kastaa waxay leedahay xadkeeda amniga. Naqshad wanaagsan waxay yaraynaysaa meelaha khatartu ka gasho.',
 'Adeeggu waa inuu sii shaqeeyaa xitaa cilad. Backup, Replication iyo Multi-region ayaa ilaaliya xogta. RTO iyo RPO waxay qeexaan inta waqti iyo xog ee la lumin karo — oo waa in la tijaabiyaa.',
 'SOC (Security Operations Center) wuxuu ilaaliyaa 24/7. Hawlihiisa waxaa ka mid ah monitoring, triage iyo jawaabta dhacdooyinka. Playbooks iyo runbooks waxay ka dhigaan jawaabta mid degdeg ah oo joogto ah.',
 'Detection-ku wuxuu u baahan yahay qorshe iyo tijaabo. Signatures waxay qabtaan khataraha la yaqaan, Behaviour Analytics-na waxay raadiso kuwa aan la aqoon. Tuning wuxuu yareeyaa false positives.',
 'Dhacdooyinka waaweyn waxay u baahan yihiin hoggaamin cad. Incident Commander, Communication iyo Forensics ayaa muhiim ah. Caddaynta waa in la ilaaliyo (Chain of Custody) haddii kiiska la keenayo.',
 'Capstone wuxuu isku daraa dhammaan casharrada. Waxaad xallin doontaa kiis dhab ah oo aad ku dabaqayso go’aannada amniga: identify, protect, detect, respond iyo recover.'
];

function figureHTML(p){
 if(!p)return '';
 return '<figure class="lessonFig"><img loading="lazy" src="'+p.src+'" alt="'+p.alt+'"><figcaption><b>'+p.cap+'</b><small>Photo: '+p.credit+' · Wikimedia Commons</small></figcaption></figure>';
}
function moduleIntroHTML(m){
 const a=moduleInfo[m];if(!a)return '';
 let path=m===0?'<div class="path"><b>Learning Path</b><ol><li>Foundations · Module 01–04 — Beginner</li><li>Software &amp; Web · Module 05</li><li>Defense Core · Module 06–10 — Intermediate</li><li>Cloud, Operations &amp; Capstone · Module 11–12</li></ol><small>Sida loo barto: akhri Big Picture, eeg sawirka, samee Lab, kadib jawaab Quiz-ka. </small></div>':'';
 return '<section class="modIntro"><span class="tag">Module '+pad(m+1)+' · '+a.level+'</span><h3>Big Picture</h3><p>'+a.blurb+'</p><ul>'+a.goals.map(g=>'<li>'+g+'</li>').join('')+'</ul>'+path+'</section>';
}
function chapterBriefHTML(c){
 if(!chapterNotes[c])return '';
 return '<section class="brief"><span class="ey blue">Chapter Briefing · '+chapters[c]+'</span><p>'+chapterNotes[c]+'</p></section>';
}
function showTerm(name){
 const t=dict.find(x=>x[0]===name);if(!t)return;
 pop(name,'<p>'+t[1]+'</p>'+(typeof t[2]==='number'?btn('go('+t[2]+',0)','Open lesson','primary'):'')+btn('el(\'pop\').close()','Close'));
}
function termChipsHTML(i){
 const ts=dict.filter(t=>t[2]===i);if(!ts.length)return '';
 return '<section class="termBox"><b>Key Terms</b><div class="chips">'+ts.map(t=>'<button class="chip" onclick="showTerm(\''+t[0].replace(/\\/g,'\\\\').replace(/'/g,"\\'")+'\')">'+t[0]+'</button>').join('')+'</div></section>';
}
function firstSentence(s){
 const seg=String(s||'').split('|')[0].trim();
 const m=seg.match(/^.*?[.!?](?=\s|$)/);
 return (m?m[0]:seg).trim();
}
function recapHTML(i){
 const a=lessons[i];const pts=[a[2],a[3],a[4]].map(firstSentence).filter(Boolean);
 if(!pts.length)return '';
 return '<section class="recap"><b>What to remember</b><ul>'+pts.map(p=>'<li>'+p+'</li>').join('')+'</ul></section>';
}
function deepDiveHTML(c,open){
 const s=deepDive[c];if(!s)return '';
 const ps=s.split('|').filter(Boolean).map(p=>'<p>'+p+'</p>').join('');
 return '<details class="deepdive"'+(open?' open':'')+'><summary><span class="ey blue">Deep Dive</span> '+chapters[c]+' — Casharka Oo Dhamaystiran</summary><div class="ddBody">'+ps+'<p class="ddNote">Maqaalkan wuxuu kaabaya casharka. Akhri si aad u fahamto sababta iyo sida, kadibna ku celi Lab iyo Quiz.</p></div></details>';
}
function lessonExtras(i,n){
 let h='';
 if(n===0){
  if(i%15===0)h+=moduleIntroHTML(Math.floor(i/15));
  if(i%3===0)h+=chapterBriefHTML(Math.floor(i/3));
  h+=figureHTML(lessonPhoto(i));
 }else if(n===1){
  h+=termChipsHTML(i);
 }else if(n===2){
  h+=recapHTML(i)+deepDiveHTML(Math.floor(i/3),i%3===0);
 }
 return h;
}
