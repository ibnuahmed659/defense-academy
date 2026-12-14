chapters.push('OS Internals','Linux Foundations','Windows Foundations','Identity & Permissions','Enterprise Systems')
const ms='https://learn.microsoft.com/en-us/'
refs.push(
['Microsoft · CPU Modes',ms+'windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode'],
['Linux · Path Resolution','https://man7.org/linux/man-pages/man7/path_resolution.7.html'],
['GNU · Bash','https://www.gnu.org/software/bash/manual/bash.html#Environment'],
['systemd · Unit States','https://www.freedesktop.org/software/systemd/man/latest/systemd.html'],
['Microsoft · Registry',ms+'windows/win32/sysinfo/registry'],
['Microsoft · UAC',ms+'windows/security/identity-protection/user-account-control/how-user-account-control-works'],
['Microsoft · PowerShell',ms+'powershell/scripting/learn/ps101/04-pipelines'],
['Microsoft · Security Identifiers',ms+'windows/win32/secauthz/security-identifiers'],
['Microsoft · Access Checks',ms+'windows/win32/secauthz/how-dacls-control-access-to-an-object'],
['Microsoft · Active Directory',ms+'windows-server/identity/ad-ds/active-directory-domain-services'],
['Microsoft · Kerberos',ms+'windows-server/security/kerberos/kerberos-authentication-overview'],
['Microsoft · Group Policy',ms+'windows-server/identity/ad-ds/manage/group-policy/group-policy-overview'],
['Linux · File Permissions','https://man7.org/linux/man-pages/man7/inode.7.html'])
// Each block holds a lesson, investigation prompt, quiz and glossary.
const osData=`User Mode & Kernel Mode|A File Request|Privilege Boundary|Failure Isolation|Mode Tracker|16
Raac codsiga File oo sheeg goorta CPU-gu beddelayo Mode.
Jaamacaddu waxay kaydisay jadwalka imtixaanka oo la yiraahdo exams.csv. Waxaad laba jeer gujisey File-ka. App-ka furmay sidee ayuu ku helayaa xog ku jirta SSD?|Operating System waa software isku dubbarida isticmaalka CPU, Memory iyo qalabka kale. Wuxuu Apps-ka siiyaa hab ay u dalbadaan adeegyo iyadoo mid walba lagu ilaalinayo xuduuddiisa.
App-ku wuxuu ku bilaabmaa User Mode. Wuxuu diyaariyaa Path iyo nooca gelitaanka uu rabo. System Call ayaa hawsha u gudbiya Kernel, kaas oo hubiya codsiga, cidda soo dirtay iyo Permissions-ka File-ka.|Marka CPU-gu fulinayo Code-ka Kernel, wuxuu ku shaqeeyaa Kernel Mode. Kadib go’aanka, maamulka wuxuu ku noqdaa App-ka. Haddii File-ka la furay, App-ku wuxuu helaa tixraac uu akhrinta ku dalban karo.
Mode iyo oggolaanshaha isticmaaluhu waa laba arrimood. Xitaa App uu bilaabay Administrator inta badan wuxuu ku shaqeeyaa User Mode. Kernel ayaa qiimeeya awoodaha la socda codsiga.|Haddii App istaago, inta badan waad xiri kartaa adigoon Computer-ka dib u bilaabin. Cilad culus oo ku dhacda Kernel ama Driver ku dhex shaqeeya waxay saameyn kartaa System-ka oo dhan.
Maxay App-yadu u baahan yihiin jid la hubiyo marka ay File dalbanayaan?|U kala saar furitaanka jadwalka saddex marxaladood. Goorma ayaa Permission la hubiyaa?
Dooro marxalad. Isbarbar dhig Code-ka shaqaynaya iyo Mode-ka CPU-ga.
Yaa go’aanka ugu dambeeya ka gaaraya gelitaanka File-ka halkan?|App|Kernel|Keyboard|1|App-ku dalabka ayuu diyaariyaa. Kernel ayaa dhaqan geliya xeerarka.
User Mode:Heerka ay Apps-ku ku shaqeeyaan iyagoo leh awoodo xaddidan.|Kernel Mode:Heerka lagu fulin karo hawlaha gaarka u ah Kernel.|Operating System:Software maamula kheyraadka Computer-ka una adeega Apps-ka.
~
CPU Scheduling|One Core, Two Tasks|Time Slices|Response vs Completion|Scheduler Simulator|10
Xisaabi waqtiga ay hawl sugayso inta ay markii ugu horreysay CPU hesho.
Laba hawlood ayaa isku mar diyaar noqday. A waxay habaynaysaa jadwalka oo waxay u baahan tahay lix wareeg. B waxay soo bandhigaysaa ogeysiis oo waxay u baahan tahay laba. Hal CPU Core ayaa shaqaynaya.|Scheduler ayaa kala doorta Threads-ka diyaarka ah. Running waa kan hadda shaqaynaya. Ready waa kan awooda inuu shaqeeyo marka boos loo helo. Blocked wuxuu sugayaa dhacdo kale sida jawaab ka imanaysa Storage.
Haddii A marka hore dhammaato, B waxay sugaysaa lix wareeg. Round Robin wuxuu hawl kasta siiyaa muddo xaddidan oo la yiraahdo Time Slice. Marka muddadu dhammaato, hawl wali diyaar ah waxay ku noqotaa dhammaadka safka.|Si hawsha dib loogu bilaabo, System-ku wuxuu kaydiyaa xaaladdeeda oo soo celiyaa xaaladda tan xigta. Tani waa Context Switch. Simulator-kan wuxuu u qaadanayaa in beddelku uusan waqti qaadan.
Response Time wuxuu cabbiraa inta hawshu sugto bilowga ugu horreeya. Turnaround Time wuxuu socdaa ilaa dhammaadka. B waxay jawaab hore heli kartaa iyadoo waqtiga labada hawlood wada qaataan aanu is beddelin.|Dhab ahaan Context Switch wuxuu leeyahay kharash. Time Slice aad u yar wuxuu kordhin karaa inta jeer ee la kala beddelanayo hawlaha. Natiijada Lab-ku waxay ku kooban tahay labada hawlood ee la siiyey.
Haddii B sugayso Disk, ma ku filan tahay in CPU loo bannaynayo?|Isbarbar dhig waqtiga B bilowdo iyo waqtiga ay dhammaato marka Time Slice yahay 1 iyo 2.
Dooro siyaasadda. Tiradu waxay tilmaamaysaa dhererka Time Slice. Labada hawloodba waxay yimaadeen waqtiga 0, A ayaana horreysa.
Haddii A hesho laba wareeg ka hor B, goorma ayay B bilaabataa?|0|6|2|2|B waxay sugaysaa labada wareeg ee A, kadibna waxay bilaabataa waqtiga 2.
Scheduler:Qaybta go’aamisa Thread-ka CPU helaya.|Time Slice:Muddada CPU-gu hawl u qoondeeyo hal mar.|Context Switch:Kaydinta xaalad hawleed iyo soo celinta mid kale.
~
Interrupts & IPC|Waiting for Data|Device Completion|Separate Processes|Event Timeline|10
Kala saar Interrupt ka yimaada qalab iyo IPC ay laba Process isku dirayaan.
App-ka jadwalku wuxuu ka dalbaday adeeg gaar ah inuu diyaariyo PDF. Adeeggaas wuxuu sugayaa xog ka imanaysa Disk. Maxaa u oggolaanaya CPU inuu shaqo kale qabto inta la sugayo?|Marka Thread uu dalbado akhrin uu sugayo, Operating System-ku wuxuu geliyaa xaaladda Blocked haddii xogtu diyaar ahayn. Scheduler wuxuu markaas dooran karaa Thread kale.
Markii Disk-ku dhammaysto, Controller ayaa soo diri kara Interrupt. Tani waa calaamad u sheegaysa CPU in dhacdo u baahan tahay in laga hawlgalo. Driver-ka ku habboon ayaa ka qayb qaata dhamaystirka dalabka.|Thread-kii sugayey wuxuu ku noqon karaa Ready. Ready macnaheedu waa inuu shaqayn karo marka loo doorto. Ma caddaynayso inuu isla daqiiqaddaas CPU helay.
App-ka iyo adeegga PDF waa laba Process oo kala gaar ah. Waxay adeegsan karaan IPC, sida Pipe oo Bytes u kala gudbiya ama Shared Memory oo meel loo wada oggolaaday siinaysa.|Haddii ay wadaagaan Memory, waa inay ku heshiiyaan goorta qoraalku dhammaaday. Haddii ay adeegsanayaan Pipe, waa inay ku heshiiyaan halka farriin ku dhammaato. Jidka la sameeyey keligiis ma qeexayo macnaha xogta.
Maxaa Thread-ka Ready uga dhigi kara mid wali sugaya?|Sheeg dhacdada qalabku soo sheegay iyo farriinta uu adeegga PDF u diray App-ka.
Raac dhacdooyinka. Kala saar goorta Thread-ku diyaar noqdo iyo goorta uu shaqeeyo.
Qalabku wuu dhammeeyey, Thread-kuna wuxuu sugayaa CPU. Waa xaaladdee?|Ready|Running|Terminated|0|Waxa hadda ka maqan waa in Scheduler-ku doorto.
Interrupt:Calaamad qalab ama dhacdo kale uga baahan tahay CPU inuu ka hawlgalo.|IPC:Hababka Processes kala duwan ay xog ugu kala gudbiyaan.|Pipe:Jid lagu kala gudbiyo taxane Bytes ah.
~
Linux File System|One Directory Tree|Absolute & Relative Paths|Directory Permissions|Path Explorer|17
Ka soo saar Absolute Path adigoo adeegsanaya meesha aad joogto.
Linux waa Kernel. Distribution sida Kali ama Ubuntu waxay isku keentaa Kernel, Tools, Libraries iyo barnaamijyo kale. Files-ka iyo Directories-ku waxay ka soo farcamaan hal meel oo lagu magacaabo Root Directory, oo calaamaddiisu tahay /.|Directory-ga /home waxaa badanaa ku jira guryaha dadka, /etc waxaa yaalla Configuration badan oo System-ka ah, halka /var/log lagu hayo Logs qaarkood. Root Directory iyo Account-ka root waa laba fikradood oo kala duwan.
Waxaad joogtaa /home/ali. Haddii aad doorato school/exams.csv waxaad ka dhaqaaqaysaa meesha aad joogto. Taasi waa Relative Path. Haddii aad qorto /home/ali/school/exams.csv waxaad ka bilaabaysaa Root Directory.|Dhibicda keliya waxay matashaa Directory-ga hadda. Laba dhibcood waxay kuu tilmaamayaan waalidkiis. Tusaalaheenna ma jiraan Symbolic Links beddelaya jidka.
Marka Kernel uu marayo /home/ali/school, wuxuu u baahan yahay in qofku ku dhex gudbi karo Directory kasta oo jidka ah. Execute Permission ee Directory waa awoodda lagu dhex maro marka magaca la yaqaan.|Read Permission ee Directory wuxuu kuu oggolaan karaa inaad akhrido magacyada ku jira. Inaad taqaan magaca File ma caddeyneyso inaad akhrin karto waxa ku jira.
Haddii aad u guurto /home, isla Relative Path-kii ma kuu geynayaa File-ka?|Ka bilow /home/ali, gal school, kadibna ku noqo waalidka. Eeg sida Path-ku isu beddelo.
Dooro Directory ama File. Parent wuxuu kuu celinayaa hal heer. Waxaad ku jirtaa File System waxbarasho oo Browser-ka gudihiisa ah.
Midkee ka bilaabma Root Directory?|school/report|/home/ali|../ali|1|Calaamadda / ee bilowga Path ayaa tilmaamaysa in laga soo bilaabo Root Directory.
Directory:Meel ay ku urursan yihiin magacyada Files iyo Directories kale.|Absolute Path:Jid ka bilaabma Root Directory.|Relative Path:Jid ku xiran Directory-ga aad hadda joogto.
~
Shell & Environment|Terminal vs Shell|Exported Variables|Child Processes|Environment Lab|18
Saadaali waxa Child Process ka dhaxlayo Shell marka la bilaabo.
Terminal-ka aad ku qorto amar waa barnaamij soo bandhiga qoraalka oo qaata waxa aad geliso. Shell sida Bash ayaa fasirta amarka. Labadoodu door kala duwan ayay leeyihiin.|Ka soo qaad Shell haya Variable la yiraahdo COURSE oo qiimihiisu yahay OS. Haddii Shell-ku muujin karo qiimahaas, barnaamij uu bilaabay isaguna ma arki karaa?
Shell Variable caadi ah waxaa heli kara Shell-ka hadda. Marka lagu calaamadeeyo Export, wuxuu qayb ka noqon karaa Environment-ka uu helo barnaamij cusub oo Shell-ku bilaabo.|Tusaalaha, Parent wuxuu diyaariyey COURSE=OS. Child-ka la bilaabay marka Export jiro wuxuu helaa nuqul. Haddii Parent is beddelo kadib, nuqulkii hore si toos ah uma cusboonaado.
Ka fikir laba Terminal oo kala duwan. Haddii aad qiime ku beddesho hal Shell, midka kale khasab kuma aha inuu arko. Weydii goorta Process walba la bilaabay iyo meesha uu xogtiisa ka helay.|Ha ku darin xog sir ah Environment ka ballaaran inta loo baahan yahay. Child Processes ayaa dhaxli kara qiime xitaa haddii hawshoodu aanay u baahnayn.
Goorma ayuu Child-ku helayaa nuqulka?|Isbarbar dhig qiimaha Parent ka hor iyo ka dib bilowga Child-ka.
Dooro tijaabo. Child-ka waxa la bilaabay ka hor beddelka ugu dambeeya.
Parent wuxuu beddelay COURSE kadib markii Child bilaabmay. Nuqulkii Child maxaa ku dhacaya tusaalahan?|Wuu tirmayaa|Wuxuu helayaa qiimaha cusub|Wuxuu sii hayaa kii hore|2|Child-ku wuxuu helay nuqul markii la bilaabay.
Shell:Barnaamij fasira amarrada isticmaale.|Terminal:Barnaamij lagu geliyo laguna arko qoraal.|Environment:Urur magacyo iyo qiimayaal uu Process helo marka uu bilaabmayo.
~
Packages, Services & Logs|Installed vs Running|Service Lifecycle|Reading the Timeline|Service Inspector|19
Kala saar in Package rakiban yahay, Service hadda shaqaynayo iyo in la diyaariyey marka la shido Computer-ka.
Xafiisku wuxuu rakibay adeeg daabaca jadwalka. Package Manager wuxuu muujinayaa in Package-ku rakiban yahay, haddana codsiyada daabacaaddu ma shaqaynayaan. Maxaa wali maqan?|Package Manager wuxuu daryeelaa rakibidda Files iyo Dependencies. Service Manager sida systemd wuxuu maamulaa bilaabidda iyo xaaladda adeegyada.
Adeegga muddada dheer socda ee tusaalahan, Running wuxuu ka hadlayaa hadda. Enabled wuxuu ka hadlayaa xiriirka la diyaariyey si adeeggu ugu bilowdo xaalad sida Boot. Midna kaligiis ma xaqiijinayo kan kale.|Service waa la bilaabi karaa gacanta iyadoo aanu Enabled ahayn. Mid Enabled ah ayaa ku fashilmi kara bilowga. Xitaa Service socda waxaa dhici karta inuusan codsiyada sax uga jawaabayn.
Log-ka ku akhri waqtiga dhacdadu dhacday. Haddii ay ku xigaan “Starting”, “Configuration missing” iyo “Failed”, khadka labaad ayaa ka macluumaad badan kan ugu dambeeya.|Intaadan wax beddelin, xaqiiji in Log-ku yahay kii Service-ka saxda ah iyo isku daygii ugu dambeeyey. Ku soo gabagabee tijaabo shaqada adeegga xaqiijinaysa.
Maxaa kala duwan rakibidda Package iyo bilaabidda Service?|Dooro Service-ka fashilmay. Waa kee dhacdada kuu tilmaamaysa sababta?
Isbarbar dhig xaaladaha adeegga daabacaadda iyo dhacdooyinka la xiriira.
Kee ayaa xaqiijinaya inuu adeeggu qaban karo shaqadii loogu talagalay?|Tijaabo daabacaad oo guulaysata|Package rakiban|Enabled|0|Tijaabo shaqo ayaa si toos ah u qiimaynaysa natiijada ardaygu u baahan yahay.
Package:Software iyo macluumaadka lagu maamulo rakibidda.|Service:Barnaamij hawl u qabta System ama barnaamijyo kale.|systemd:Qalab maamula bilowga iyo adeegyada Linux Distributions badan.
~
Windows Architecture|Desktop & Services|Registry Structure|User vs Machine Scope|Registry Viewer|20
Kala saar Configuration ku xiran hal User iyo mid Computer-ka oo dhan khuseeya.
Laba shaqaale ayaa isku Windows PC u isticmaala jadwalka. Mid wuxuu doorbiday Dark Mode, kan kalena Light Mode. Sidee ayuu App-ku u xasuusan karaa labada doorasho?|Windows wuxuu kala saaraa kulamada isticmaalayaasha. App-ka Desktop-ka ka muuqda wuxuu la xiriiri karaa Windows Service ku shaqaynaya Account kale oo aan Desktop-kaas ka muuqan.
Registry waa meel Windows iyo Apps qaarkood u adeegsadaan Configuration. Key wuxuu yeelan karaa Subkeys iyo Values. Value wuxuu leeyahay magac, nooc iyo xog.|HKEY_CURRENT_USER oo loo soo gaabiyo HKCU wuxuu tilmaamayaa xogta User-ka hadda. HKEY_LOCAL_MACHINE ama HKLM wuxuu ka kooban yahay Configuration heer Computer ah. Dhammaan Apps ma wada isticmaalaan Registry.
App-ka tusaalahan wuxuu marka hore eegaa doorashada User-ka. Haddii aanay jirin ayuu adeegsadaa qiimaha guud ee Computer-ka. Kala horrayntan App-kan ayaa dejiyey.|Haddii ciladdu ku dhacdo hal User oo keliya, eeg waxa u gaarka ah ka hor intaadan soo jeedin isbeddel saameeya qof walba. Kala saar waxa aad aragtay iyo sababta aad tuhunsan tahay.
Hal Windows Service ma khasab baa inuu ku shaqeeyo Account-ka qofka galay?|Kala beddel saddexda Profile. Maxaa dhaca marka doorasho gaar ahi maqan tahay?
Dooro Profile. Akhri Theme-ka ku jira HKCU iyo qiimaha guud ee HKLM.
Xaggee tusaalahan laga akhriyaa doorashada gaarka ah ee User-ka?|HKLM|HKCU|CPU Cache|1|App-ku wuxuu marka hore eegayaa HKCU ee User-kaas.
Registry:Kayd habaysan oo Windows iyo Apps qaarkood u adeegsadaan Configuration.|Registry Key:Qayb ka mid ah Registry oo yeelan karta Values iyo Subkeys.
~
NTFS & UAC|A Protected Change|Elevation Prompts|File Access|Elevation Decisions|21
Kala saar codsiga awood dheeraad ah iyo go’aanka gelitaanka File.
Qof ayaa jadwalka ku kaydsan kara Documents, laakiin marka uu isku dayo inuu beddelo Configuration uu wadaago Computer-ku, Windows ayaa weydiin kara oggolaansho dheeraad ah.|NTFS waa File System awood u leh inuu File iyo Folder walba la xiriiriyo xeerar gelitaan. Cidda leh File-ka iyo Permission-ka hawl gaar ah waa in si gooni ah loo qiimeeyo.
User Account Control ama UAC wuxuu ka qayb qaataa maareynta marka App u baahdo inuu ku shaqeeyo awood kor loo qaaday. Administrator ku jira Admin Approval Mode wuxuu caadi ahaan ku bilaabaa awood xaddidan.|Policy-ga ayaa go’aamiya Prompt-ka. Administrator waxaa la weydiin karaa xaqiijin, Standard User-na waxaa laga dalban karaa aqoonsiga Administrator loo oggolaaday. Codsi la diiday ma helayo awoodda la codsaday.
Elevation ma aha oggolaansho aan xad lahayn. Windows weli wuxuu eegaa Access Token-ka hawsha iyo xeerarka Object-ka. Codsi aan la filayn markaad furayso jadwal waa sabab aad u hakato.|Kala saar laba su’aalood. Hawsha ma u baahan tahay awood dheeraad ah? Haddii ay u baahan tahay, barnaamijka codsanaya ma yahay kii aad filaysay?
Maxay furitaanka jadwalka iyo rakibidda software u yeelan karaan baahiyo kala duwan?|Dooro Prompt lama filaan ah. Sheeg waxa aad hubin lahayd ka hor tallaabo kale.
Dooro xaalad. Tusaaluhu wuxuu matalayaa Policy gaar ah oo Windows ah.
UAC Prompt aanad filayn ayaa yimid. Maxaa habboon?|Aqbal si joogto ah|Dami dhammaan hubinta|Jooji oo xaqiiji App-ka iyo hawsha|2|Xaqiiji sababta Prompt-ku u yimid iyo cidda soo saartay App-ka.
UAC:Hab Windows u maamulo codsiyada awood kor loo qaaday.|NTFS:File System taageera Permissions iyo macluumaad kale oo Files la xiriira.|Elevation:Ku bilaabidda hawl awood ka sarreysa tii hore.
~
Event Viewer & PowerShell|An Event Record|Object Pipeline|Evidence Quality|Event Filter|22
Ka dhex dooro diiwaanno dhacdooyin ku habboon su’aal gaar ah.
Arday ayaa 09:12 sheegay in jadwalku diiday inuu furmo. Event Viewer wuxuu kuu soo bandhigi karaa dhacdooyin ay qoreen Windows iyo Apps. Halkaad ka bilaabayso waxay ku xiran tahay waxa aad rabto inaad ogaato.|Event waxaa la socon kara waqti, Provider, Event ID, Level iyo farriin. Provider waa cidda qortay. Lambar Event ID oo keliya kuma filna marka Providers kala duwan la barbar dhigayo.
PowerShell wuxuu dhex mariyaa Pipeline-ka Objects leh Properties. Waxaad kala dooran kartaa dhacdooyin ku salaysan Level, kadibna soo bandhigi kartaa Time iyo Provider oo keliya.|Filter wuxuu yareeyaa inta diiwaan ee aad hadda eegayso. Diiwaankii asalka ahaa isma beddelayo. Haddii aad qariso dhammaan Information Events, waxaad seegi kartaa waqtigii adeeggu dib u shaqeeyey.
Isku dhowaan waqtigu wuxuu kaa caawiyaa helidda dhacdooyin mudan in la baaro. Caddayn dheeraad ah ayaa loo baahan yahay si loo ogaado in dhacdo gaar ahi sababtay dhibka.|Isbarbar dhig isla hawsha, isla qalabka iyo waqtiyo la isku hagaajiyey. Lab-kan wuxuu adeegsadaa diiwaanno mala-awaal ah oo aan ka iman Computer-kaaga.
Maxaa kaa lumi kara haddii aad eegto Errors oo keliya?|Marka hore dooro Errors, kadib Scheduler App. Dhacdadee ku tusaysa in adeeggu soo noqday?
Kala shaandhee afarta Event. Eeg waxa qarsoomaya mar kasta.
Maxaa laga yaabaa inaad ku weydo Filter muujinaya Errors oo keliya?|Farriinta soo kabashada ee Information|Error kasta|Waqtiga Event kasta oo muuqda|0|Soo kabashada waxaa laga yaabaa in loo qoray Information.
Event Viewer:Qalab Windows lagu akhriyo dhacdooyinka diiwaangashan.|PowerShell:Shell iyo luuqad maamusha Objects.|Pipeline:Hab natiijada hal hawl loogu gudbiyo hawsha xigta.
~
Users, Groups & Tokens|Names vs Identifiers|Login Context|Identity Changes|Identity Inspector|23
Sharax sababta Account magaca hore wata uusan u helin mar walba xuquuqdii Account-kii hore.
Xafiiska jaamacadda waxaa ka shaqeeya laba qof oo la yiraahdo Ali. Magac muuqaalkiisa keliya ma aqoonsan karo qofka saxda ah. Operating System wuxuu isticmaalaa aqoonsi gudaha ah oo ka soocan magaca muuqda.|Linux wuxuu isticmaalaa UID si uu u aqoonsado User, GID-na Group. Windows wuxuu adeegsadaa Security Identifier ama SID si uu u aqoonsado Security Principal sida User ama Group.
Marka Windows xaqiijiyo gelitaanka, Access Token wuxuu xambaarsan yahay macluumaad ay ka mid yihiin SID-ga User-ka, Groups iyo Privileges. Process wuxuu hawlaha u fulin karaa iyadoo loo eegayo xaaladdan.|Marka File la dalbado, Windows wuxuu barbar dhigaa aqoonsiyada ku jira Token-ka iyo xeerarka khuseeya File-ka. Haddii Group membership is beddesho, Token hore u jiray si toos ah mar kasta uguma muuqato.
Haddii magaca Account-ka Windows la beddelo, SID-giisu wuu sii jiri karaa. Haddii Account-ka la tirtiro oo isla magaca dib loo sameeyo, kan cusub wuxuu helayaa SID cusub.|Lab-ka waxaan tusaynaa oo keliya dhammaadka SID-ga gudaha hal Domain. Markaad baarayso laba Domain oo kala duwan waa inaad tixgelisaa SID oo dhan.
Haddii qofka magaciisu is beddelo laakiin aqoonsigiisu sidiisii ahaado, maxaa File-ku ku qiimeeyaa?|Dooro Rename kadib Recreate oo isbarbar dhig SID-yada.
Xeerka File-ka wuxuu oggol yahay SID-gii hore oo keliya.
Windows Account cusub oo wata magac hore muxuu helayaa?|Isla Token-kii hore|SID cusub|Dhammaan Permissions-kii hore|1|Magaca oo isku mid ah ma soo celiyo SID hore.
SID:Aqoonsiga gudaha ee Windows u adeegsado Security Principal.|UID:Lambar Linux ku aqoonsado User.|GID:Lambar Linux ku aqoonsado Group.|Access Token:Xogta Windows u adeegsado qiimaynta awoodaha hawsha.
~
Linux Permissions|Owner, Group, Other|Read, Write, Execute|Permission Selection|Permission Calculator|28
Ka xisaabi Mode-ka sagaalka Permission Bits oo go’aami qofka akhrin kara File.
exams.csv waxaa leh ali, Group-kiisuna waa staff. Waxaa ku qoran rw-r-----. U kala jar saddex qaybood oo min saddex calaamadood ah. Owner wuxuu leeyahay rw-, Group wuxuu leeyahay r--, Other-na --- ayuu leeyahay.|Marka uu yahay File caadi ah, r waa Read, w waa Write, x waa Execute. Calaamadda - waxay muujinaysaa in Bit-kaas aanu shidnayn. File xog ah sida CSV badanaa uma baahna Execute.
Qiimaha r waa 4, w waa 2, x waa 1. Isku dar qayb kasta goonideed. rw- waa 6, r-- waa 4, --- waa 0. Sidaas ayaa saddexda qaybood u noqonayaan 640.|Tusaalaheenna waxaa ka maqan ACL dheeraad ah iyo awoodaha gaarka ah. Waxaannu sidoo kale u qaadanaynaa in dhammaan Directories-ka jidka lagu dhex mari karo.
Haddii codsaduhu yahay Owner, qaybta Owner ayaa la adeegsadaa. Haddii kale waxaa la eegaa inuu ka tirsan yahay Group-ka File-ka. Haddii uusan ka tirsanayn, waxaa khuseeya Other.|Qaybaha lama isku daro. Tusaale ahaan, haddii Owner laga saaro Read iyadoo Group leeyahay Read, isla Owner-ku si toos ah uguma noqonayo qaybta Group. Ha u qaadan in tirada weyn mar walba ka habboon tahay shaqada.
Maxay 600 iyo 640 ugu kala duwan yihiin shaqaale kale oo staff ka tirsan?|Ku bilow 640. Ka saar Group Read oo eeg cidda hadda awoodda u leh akhrinta.
Taabo r, w ama x ee saf kasta. Dooro qofka akhrinaya File-ka oo la soco go’aanka.
Mode kee ayaa Owner siinaya Read iyo Write, Group-na Read keliya, Other-na waxba?|644|600|640|2|Owner wuxuu helay 4 + 2, Group wuxuu helay 4, Other wuxuu helay 0.
Owner:Qofka loo diiwaangeliyey lahaanshaha File.|Permission Bit:Calaamad shidan ama dansan oo qeexda awood.|Mode:Qiimaha ka tarjumaya nooca File iyo Permissions-kiisa.
~
ACLs & Least Privilege|One Object, Many Rules|Access Check|Service Accounts|Access Decision|24
Akhri DACL fudud oo kala saar gelitaan si cad loo diiday iyo mid aan loo helin oggolaansho.
Jaamacaddu waxay doonaysaa in staff akhriyo jadwalka, editors-na wax ka beddeli karaan. Sidee loo xaddidayaa Account-ka daabacaadda oo u baahan inuu akhriyo oo keliya?|Windows wuxuu Object-ka la xiriirin karaa DACL, oo ka kooban xeerar la yiraahdo ACEs. Xeer kastaa wuxuu tilmaami karaa cidda, hawsha iyo in la oggol yahay ama la diiday.
Tusaalahan waxaa la codsanayaa hal Permission markiiba. Waxaan marka hore dhignay Deny ku khuseeya kooxda ku meel gaarka ah ee doonaysa Write. Kadib waxaa imanaya Allow ee staff u oggolaanaya Read iyo mid editors u oggolaanaya Write.|Windows wuxuu eegaa xeerarka kala horreeya iyo xuquuqda wali u baahan oggolaansho. Haddii codsiga dhammaantiis la oggolaado, baaristu way dhammaan kartaa. Sidaas awgeed kala horraynta ACE-yadu waa muhiim.
Service Account waa aqoonsiga loogu talagalay barnaamij hawl qabanaya. Haddii adeegga daabacaaddu kaliya akhrinayo jadwal, siinta Write waxay kordhinaysaa waxyeellada khalad iman kara.|Least Privilege waxaa lagu hubiyaa laba tijaabo. Shaqada loo baahan yahay ma guulaysataa? Hawsha aan loo fasixin ma istaagtaa? Labada natiijo wada qor.
Haddii staff loo fasaxay Read oo keliya, maxaa dhacaya marka uu Write dalbado?|Dooro Temporary Editor. Isbarbar dhig sababta Write loogu diido iyo sababta Printer loogu diido.
Dooro aqoonsi iyo hawl. DACL-kan wuxuu leeyahay saddex ACE, wuxuuna codsadaa hal xuquuq mar kasta.
Waa maxay Permission-ka ugu yar ee adeegga akhriya jadwalka oo keliya?|Read|Write|Full Control|0|Read ayaa daboolaya baahida lagu sheegay. Tusaalahan adeeggu isma beddelayo File-ka.
DACL:Liis nidaamsan oo qeexa cidda geli karta Object.|ACE:Hal xeer oo ku jira ACL.|Service Account:Aqoonsi loo qoondeeyey adeeg.
~
Active Directory|Local vs Domain|Directory Objects|Central Management|Directory Explorer|25
Kala saar Account maxalli ah, Domain Account iyo kooxda loo adeegsado Permissions.
Haddii jaamacaddu leedahay boqol Computer, samaynta iyo cusboonaysiinta isla User mid kasta waxay abuuri kartaa kala duwanaansho badan. Workgroup dhexdiisa Computer kasta wuxuu yeelan karaa Accounts u gaar ah.|Active Directory Domain Services ama AD DS wuxuu bixiyaa meel dhexe oo lagu maamulo aqoonsiyo iyo macluumaad ku saabsan Users, Groups iyo Computers.
Domain waa qayb maamul oo leh aqoonsiyo iyo xog wadaag ah. Domain Controller waa Server bixiya adeegyo Domain oo haya nuqul Directory-ga ah. Domain Controllers badan waxay is dhaafsadaan isbeddellada hab la yiraahdo Replication.|Organizational Unit ama OU waa meel Directory-ga lagu kala habeeyo Objects looguna xilsaaro maamulka. Security Group waxaa loo adeegsan karaa si dhowr qof loogu wada xiro Permission.
Marka xubin cusub timaaddo, ka mid noqoshada OU iyo ka mid noqoshada Security Group waa kala duwan yihiin. Qof ku jira OU-da Exams si toos ah ugama dhalanayso inuu akhrin karo File laga fasaxay ExamsReaders.|Haddii isbeddel uusan isla markiiba muuqan, kala saar waqtiga Replication, aqoonsiga la adeegsaday iyo goortii Token la sameeyey. Magac isu eg kaligiis ma aha caddayn.
Labada Account ee PC07 iyo CAMPUS ee isku magaca ah ma isku aqoonsi baa?|Raac User-ka ilaa Group-ka bixiya Read. Maxaa dhacaya haddii OU keliya la doorto?
Dooro Object. Dhammaan magacyadu waxay ka tirsan yihiin jaamacad mala-awaal ah.
Maxaa tusaalahan loo isticmaalayaa in dhowr qof loo wada siiyo Read?|Magaca Computer-ka|Security Group|OU keliya|1|Xeerka File-ku wuxuu aqoonsan yahay Security Group-ka.
Domain:Qayb aqoonsiyo iyo maamulka Directory ay wadaagaan.|Domain Controller:Server bixiya adeegyada Domain-ka.|OU:Qayb lagu abaabulo Directory Objects.|Replication:Iswaafajinta xogta u dhexaysa nuqullo kala yaal.
~
LDAP, Kerberos & NTLM|Directory vs Sign-In|Tickets|Authentication vs Access|Identity Flow|26
Kala saar raadinta xogta, xaqiijinta aqoonsiga iyo go’aanka File-ka.
Shaqaale ayaa helay cinwaanka Email ee qof kale, galay Computer-ka, kadibna loo diiday Folder gaar ah. Saddexdan natiijo isma burinayaan. Mid kasta waxay ka jawaabaysaa su’aal gaar ah.|LDAP waa Protocol lagu la falgalo Directory, sida raadinta Attributes. Waxa kale oo uu leeyahay hab Bind ah oo lagu dejin karo aqoonsiga xiriirka. Raadinta Directory-ga keliya ma sheegeyso xuquuqda File gaar ah.
Kerberos wuxuu adeegsadaa Tickets. Qaabkan la fududeeyey, Client-ku marka hore wuxuu helaa Ticket Granting Ticket oo loo soo gaabiyo TGT. Kadib wuxuu adeegga KDC ka dalban karaa Service Ticket loogu talagalay adeeg gaar ah.|Marka Client-ku la xiriiro adeegga, wuxuu soo bandhigaa Service Ticket iyo caddayn la socota. Adeeggu wuxuu hubiyaa aqoonsiga kadibna qiimeeyaa waxa loo fasaxayo. TGT-ga looma bandhigo File Server-ka sidii Service Ticket.
NTLM waa hab kale oo Windows u adeegsado Authentication oo ku dhisan Challenge iyo Response. Waxaa laga yaabaa inuu ka jiro deegaanno hore. Habka la isticmaalo wuxuu ku xiran yahay Configuration iyo Policy.|Ha isku khaldin Login guulaystay iyo hawl la fasaxay. Haddii aqoonsigu sax yahay balse Permission-ku maqan yahay, diidmada File-ka waxay noqon kartaa xeerkii loogu talagalay.
Maxay ku kala duwan yihiin TGT iyo Service Ticket?|Raac aqoonsiga ilaa go’aanka ugu dambeeya. Halkee ayaa la diidi karaa Read kaddib Authentication sax ah?
Dooro hawsha si aad u aragto adeegga iyo natiijada. Waxaa la soo koobay isdhaafsiga Kerberos.
Helitaanka Service Ticket sax ah ma dammaanad qaadaa gelitaanka File kasta?|Haa, dhammaantood|Haa, inta lagu jiro Login|Maya, Authorization ayaa weli loo baahan yahay|2|Aqoonsiga la xaqiijiyey iyo xuquuqda Object-ka waa laba go’aan.
LDAP:Protocol adeegyada Directory lagula xiriiro.|Kerberos:Hab Authentication oo adeegsada Tickets.|TGT:Ticket lagu dalbado Tickets adeegyo gaar ah.|NTLM:Hab Authentication oo isticmaala Challenge iyo Response.
~
Group Policy|Central Settings|Policy Scope|Effective Policy|Policy Resolver|27
Saadaali Policy-ga shaqaynaya marka laba GPO ay qeexaan hal doorasho.
Jaamacaddu waxay rabtaa in Computer-yada fasalka ay is xiraan marka muddo aan la isticmaalin. Mid mid in loo dejiyo waxay adkaynaysaa in la ogaado meesha xeerku ka duwan yahay.|Group Policy Object ama GPO wuxuu ururiyaa Settings loogu talagalay Users ama Computers. Waxaa lagu xiri karaa Site, Domain ama OU. Xiriirku wuxuu qeexaa meel uu GPO saamayn ku yeelan karo.
Tusaalaheenna hal Computer Setting ayaa lagu qeexay laba meelood. Domain-ku wuxuu leeyahay 15 daqiiqo, OU-da Lab-kuna 5 daqiiqo. Waxaan u qaadanaynaa in labada xeerba khuseeyaan isla Computer-ka oo aanay jirin ka reebis.|Habka caadiga ah waxaa la maraa Local, Site, Domain iyo OU. Marka isla Setting ay labada GPO qeexaan, kii dambe ayaa tusaalahan mudnaan yeelanaya. Not Configured wax qiime cusub ah ma dejinayo.
Nidaam dhab ah waxaa saameyn kara Link Order, Security Filtering, Enforced iyo Block Inheritance. Waxaa kale oo jira farqi u dhexeeya markii xeer la beddelay iyo markii Computer-ku qaatay.|Markaad baarayso, qor meesha Computer-ku ku jiro, GPO-yada khuseeya iyo qiimaha dhab ahaan shaqaynaya. Kadib isbarbar dhig natiijada iyo waxa loo qorsheeyey.
Haddii OU aanu qeexin Setting-kan, qiimahee ayaa wali jira?|Dooro Lab OU iyo Office OU. Sheeg GPO-ga bixiyey qiimaha ugu dambeeya.
Dooro Computer. Tusaalahan hal Setting ayaa lagu xisaabinayaa xeerarka kor lagu sheegay.
Domain waa 15 daqiiqo. OU waa Not Configured. Waa imisa qiimaha haraya?|15 daqiiqo|0 daqiiqo|5 daqiiqo|0|OU ma beddelin qiimihii Domain-ka.
GPO:Urur Settings ah oo lagu dabaqi karo Users ama Computers.|Group Policy:Hab dhexe oo lagu maamulo Settings.|Security Filtering:Xaddididda Users ama Computers uu GPO khuseeyo.`.split('\n~\n').map(block=>{
 const [head,objective,intro,process,analysis,prompts,instructions,test,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=Number(h.pop()),[q,a,b,c,key,why]=test.split('|')
 const lesson=lessons.push([title,objective,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,instructions,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const osOptions=[
['Prepare','System Call','Return'],['FIFO','RR · 1','RR · 2','RR · 3'],['Wait','Interrupt','Ready','Run'],[],
['Local','Export','Change Parent'],['Installed','Running','Failed'],['Ali','Omar','Guest'],['Documents','Setup','Unexpected'],['All','Errors','Scheduler App'],
['Original','Rename','Recreate'],['Owner','Staff','Other'],['Printer','Editor','Temp Editor'],['Local User','OU','Security Group','Domain Controller'],['Directory','TGT','Service Ticket','File Check'],['Lab PC','Office PC','Standalone']]
let osMode=0o640,write=false,dir='/home/ali'
function resetOS(){osMode=0o640;write=false;dir='/home/ali'}
const treeOS={'/':['home','etc','var'],'/home':['ali'],'/home/ali':['school','notes.txt'],'/home/ali/school':['exams.csv','grades.csv'],'/etc':['hosts'],'/var':['log'],'/var/log':['print.log']}
function moveOS(t){dir=t;draw()}
function schedule(q){
 let left=[6,2],order=[]
 while(left[0]+left[1])for(let z=0;z<2;z++){let count=Math.min(q||8,left[z]);left[z]-=count;while(count-->0)order.push('AB'[z])}
 return order
}
function osModel(j,s){
const pick=a=>a[s],opt=osOptions[j][s]
switch(j){
case 0:return [pick(['User Mode','Kernel Mode','User Mode']),['App|Calendar','Path|exams.csv','Action|Read','Status|'+pick(['Preparing','Checking permissions','File opened'])],pick(['App-ku wuxuu diyaariyey Path iyo Read. Weli lama go’aamin oggolaanshaha.','CPU wuxuu fulinayaa Code-ka Kernel. Tusaalahan User-ku wuu haystaa Read.','App-ka waxaa loo soo celiyey tixraaca File. Akhrintu waa hawl xigta.'])]
case 1:{let order=schedule(s),start=order.indexOf('B'),end=order.lastIndexOf('B')+1;return ['B starts at '+start,order,'B waxay bilaabatay '+start+', waxayna dhammaatay '+end+'. Labada hawlood waxay wada qaateen 8 wareeg.']}
case 2:return [pick(['Blocked','I/O complete','Ready','Running']),['01 · App|PDF request','02 · Disk|Read','03 · CPU|Interrupt','04 · Scheduler|Resume','05 · IPC|PDF ready'],pick(['Thread-ka adeeggu wuxuu sugayaa Disk. CPU waa qaban karaa shaqo kale.','Controller ayaa sheegay in akhrintu dhammaatay. Driver ayaa la tacaalaya dhacdada.','Thread-ku wuxuu ku noqday safka, balse weli CPU ma helin.','Scheduler ayaa doortay Thread-ka. Adeeggu wuxuu diyaariyaa PDF kadibna App-ka ayuu ogeysiiyaa.']),[1,2,3,4][s]]
case 3:{let file=!treeOS[dir];return [file?'File':'Directory',[dir,...(file?['Type|'+dir.split('.').pop().toUpperCase(),'Mode|Read only']:treeOS[dir].map(t=>t+'|'+(treeOS[dir==='/'?'/'+t:dir+'/'+t]?'Directory':'File')))],file?'Waxaad gaartay File. Parent wuxuu kuu celinayaa Directory-ga uu ku jiro.':dir==='/'?'Waxaad joogtaa Root Directory.':'Halkan waxaad ka dooran kartaa magac aad Path-ka ku sii darto.']}
case 4:return [s?'Child · OS':'Child · Not set',['Shell · COURSE|OS','Export|'+(s?'Yes':'No'),'Parent now|'+(s===2?'Networks':'OS'),'Child|'+(s?'OS':'Not set')],pick(['Variable-kan looma dhoofin Environment-ka Child-ka.','Child-ku wuxuu dhaxlay COURSE markii la bilaabay.','Parent hadda waa Networks. Child-ku wali wuxuu haystaa OS.'])]
case 5:return [pick(['Inactive','Running','Failed']),['Package|Installed','Enabled|'+(s===1?'No':'Yes'),'09:01|'+pick(['Not started','Manual start','Starting']),'09:02|'+pick(['Inactive','Ready','Configuration missing']),'09:03|'+pick(['No requests','Print OK','Failed'])],pick(['Waxaa loo diyaariyey Boot laakiin weli lama bilaabin.','Hadda wuu shaqaynayaa. Boot-ka xiga si gaar ah u hubi.','Configuration ayaa la waayey ka hor Failed. Hubi File-ka uu adeeggu filayey.'])]
case 6:return [pick(['Dark','Light','Dark']),['Profile|'+opt,'HKCU · Theme|'+pick(['Dark','Light','Not set']),'HKLM · Theme|Dark','Effective|'+pick(['Dark','Light','Dark'])],s===2?'Guest ma laha doorasho gaar ah. App-ku wuxuu qaatay qiimaha Computer-ka.':'App-ka ayaa marka hore adeegsaday qiimaha u gaarka ah '+opt+'.']
case 7:return [pick(['Standard access','Consent required','Stop and verify']),['Location|'+pick(['Documents','Program Files','Unknown']),'Action|'+pick(['Save CSV','Install app','Unknown change']),'Prompt|'+pick(['None','Expected','Unexpected'])],pick(['User-ku wuxuu Write u haystaa Folder-kiisa.','Tusaalahan Administrator wuxuu bilaabay Setup la xaqiijiyey. UAC ayaa codsaday xaqiijin.','Ha ansixin. Hubi magaca App-ka iyo sababta codsigu u yimid.'])]
case 8:{let rows=['09:10 · Scheduler|Info · Started','09:11 · Printer|Error · Offline','09:12 · Scheduler|Error · File missing','09:14 · Scheduler|Info · Recovered'].filter(r=>!s||r.includes(s===1?'Error':'Scheduler'));return [rows.length+' / 4 events',rows,pick(['Laba Provider ayaa halkan wax ku qoray.','Waxaa qarsoomay soo kabashadii 09:14. Labada Error waxay ka yimaadeen laba adeeg.','Scheduler ayaa 09:12 waayey File. 09:14 ayuu soo sheegay soo kabasho.'])]}
case 9:return [s===2?'No match':'SID matched',['Account|'+(s===1?'ali.new':'ali'),'User SID|…-'+(s===2?'1178':'1104'),'File rule|…-1104','Read|'+(s===2?'Denied':'Allowed')],pick(['SID-ga User-ka iyo kan xeerka waa isku mid.','Magac cusub ayaa jira laakiin SID waa kii hore.','Account-kan cusub magacii hore ayuu wataa, SID-giisu wuu ka duwan yahay.'])]
case 10:{let perm=(osMode>>(6-s*3))&7,yes=!!(perm&4);return ['Mode '+osMode.toString(8).padStart(3,'0'),[],opt+' wuxuu helay '+perm+'. '+(yes?'Read waa shidan yahay. Akhrinta waa la oggol yahay.':'Read waa dansan yahay. Akhrinta lama oggola.'),yes]}
case 11:{let rule=write?[3,2,0][s]:1;return [rule===3||rule===0?'Denied':'Allowed',['Deny · Temp|Write','Allow · Staff|Read','Allow · Editors|Write','Default|No matching grant'],['Temp waxaa si cad looga diiday Write, xitaa haddii uu Editors ka tirsan yahay.','Saddexda aqoonsiba waxay ka tirsan yihiin Staff. Read waa la oggol yahay.','Editor wuxuu ka tirsan yahay Editors, mana aha Temp.','Printer wuxuu ka tirsan yahay Staff oo keliya. Xeer siiya Write ma jiro.'][rule],rule]}
case 12:return [pick(['Local identity','Organization','Read granted','Directory service']),['Domain|campus.example','Domain Controller|DC01','OU|Exams','Security Group|ExamsReaders','Local User|PC07 / ali'],pick(['Account-ka PC07 waa maxalli. Xeerka Folder-ku ma aqoonsana.','OU waxay habaysaa Objects. Xubinnimo Group gaar ah lama xaqiijin.','User-ka Domain-ka ee lagu daray ExamsReaders wuxuu helayaa Read marka Token-ku kooxdaas wato.','DC01 wuxuu hayaa Directory-ga. Isbeddelku wuxuu u baahan karaa inuu gaaro DC kale.']),[4,2,3,1][s]]
case 13:return [pick(['Attribute found','TGT issued','Ticket issued','Read denied']),['Client|'+pick(['Directory app','Domain user','TGT holder','Authenticated user']),'Service|'+pick(['LDAP','KDC','KDC','File server']),'Result|'+pick(['Email address','TGT','Service ticket','Missing permission'])],pick(['LDAP ayaa laga helay Email. Tani xuquuq File ma bixiso.','TGT waxaa loogu talagalay in lagu dalbado Tickets kale.','Ticket-kan waxaa loogu talagalay File Server-ka.','Aqoonsiga waa la xaqiijiyey, balse Group-ka loo oggolaaday Read kuma jiro Token-ka.'])]
case 14:return [pick(['5 min','15 min','30 min']),['Local|30 min','Site|Not configured','Domain|'+(s===2?'Not joined':'15 min'),'OU|'+pick(['5 min','Not configured','Not joined'])],pick(['Lab OU ayaa khusaysa Computer-kan, waxayna qeexaysaa 5 daqiiqo.','Office OU ma dejin waqtiga. Qiimihii Domain-ka ayaa haray.','Computer-kan kuma jiro Domain. Waxaa khuseeya Local oo keliya.']),[3,2,0][s]]
}}
function osLab(j){
let [status,rows,why]=osModel(j,b)
let buttons=osOptions[j].map((t,k)=>btn('b='+k+';draw()',t,'outline '+(k===b?'active':''))).join('')
if(j===3)buttons=btn("moveOS('/')",'Root')+btn("moveOS('"+(dir.slice(0,dir.lastIndexOf('/'))||'/')+"')",'Parent')+(treeOS[dir]||[]).map(t=>btn("moveOS('"+(dir==='/'?'':dir)+'/'+t+"')",t)).join('')
if(j===10)buttons+='<div class="bitsOS">'+rep(3,r=>'<b>'+['Owner','Group','Other'][r]+'</b>'+rep(3,z=>{let mask=256>>(r*3+z);return '<button aria-pressed="'+!!(osMode&mask)+'" aria-label="'+['Owner','Group','Other'][r]+' '+['Read','Write','Execute'][z]+'" onclick="osMode^='+mask+';draw()" class="outline '+(osMode&mask?'active':'')+'">'+'rwx'[z]+'</button>'} ))+'</div>'
if(j===11)buttons+='<br>'+['Read','Write'].map((t,z)=>btn('write='+!!z+';draw()',t,'outline '+(write===!!z?'active':''))).join('')
return '<p>'+osData[j].instructions+'</p><div class="switches">'+buttons+'</div><div class="hint" role="status"><b>'+status+'</b>'+why+'</div>'
}
const osFlow=['App|System Call|Kernel','Ready|CPU Core|Complete','Disk|Interrupt|Thread','/home|ali|school','Terminal|Bash|Child','Package|Service|Logs','Profile|Registry|Theme','App|UAC|Access','Provider|Event Log|Filter','Account|Token|Identity','Owner|Group|Other','Token|DACL|Decision','Domain|OU|Computer','Client|KDC|Service','Local|Domain|OU']
function osScene(j,n,s){
const [status,rows,why,mark]=osModel(j,s),mint='#90ebc2',lav='#dce5ff',salmon='#ffbfaa'
let title=osData[j].h[3],items=osFlow[j].split('|')
if(n!==3){
const monitor=rect(-76,-110,152,101,'#33415f',9)+rect(-68,-102,136,83,cream,6)+rect(-14,-8,28,20,'#adc1ec')+rect(-38,10,76,9,blue)+txt(0,-56,j===4?'$ COURSE':j===3?'/home':'_ OS',19,blue)
const folder=path('M-63 -62v-29h47l15 15h65v85H-63Z',gold)+rect(-52,-65,105,61,cream)+path('M-64 11l-10 -59H53L64 11Z','#ffdc7d')+path('M-51 -34h44M-51 -24h24')
const card=rect(-56,-99,112,113,cream,10)+rect(-45,-87,90,22,mint)+rep(3,k=>rect(-44,-52+k*19,78-k*13,6,'#91adff'))
let visuals=[monitor,chip(0,-28,true,'OS'),rack()]
if([3,6,10,14].includes(j))visuals=[folder,folder,card]
if([5,8,9,11,12,13].includes(j))visuals=[card,rack(),monitor]
if(j===2)visuals=[rack(),chip(0,-28,true,'IRQ'),card]
if(j===4)visuals=[monitor,monitor,monitor]
let s1=cloud(84,112,.65)+cloud(596,109,.73)+path('M128 261L380 183L632 261','none','stroke="'+blue+'" stroke-width="5" class="flow" stroke-dasharray="8 6"')
return svg(s1+items.map((t,k)=>{let x=127+253*k,y=k===1?186:268,lit=n===k||n===4;return g(x,y,base(102,lit)+visuals[k])+label(x,y+87,t,lit)}).join('')+txt(380,425,items.join('    →    '),18,'var(--ink)'))
}
let body=rect(40,28,680,411,cream,18)+path('M40 85V46Q40 28 58 28H702Q720 28 720 46V85Z',ink)+rep(3,k=>circ(70+k*22,57,6,[salmon,gold,mint][k]))+txt(380,65,title,22,cream)
if(j===1)body+=txt(380,152,'A · 6 cycles     /     B · 2 cycles',20)+rows.map((t,k)=>g(104+k*79,226,rect(-34,-35,68,70,t==='A'?lav:gold,9)+txt(0,7,t,23)+txt(-35,65,k,16))).join('')+txt(692,291,8,16)
else if(j===10)body+=rep(3,r=>g(0,151+r*70,txt(178,7,['Owner','Group','Other'][r],21)+rep(3,k=>g(322+91*k,0,rect(-39,-26,78,52,osMode&(256>>(r*3+k))?mint:'#edf0f4',8)+txt(0,7,osMode&(256>>(r*3+k))?'rwx'[k]:'–',23)))+txt(612,7,(osMode>>(6-3*r))&7,24,r===s?blue:ink)))+txt(380,343,osOptions[j][s]+' · '+(mark?'Read allowed':'Read denied'),19)
else body+=rows.map((row,k)=>{let [a,c]=row.split('|'),dy=235/rows.length;return g(0,111+dy*(k+.5),rect(79,-dy*.43,602,dy*.86,k===mark?gold:k%2?lav:'#f2f5fb',7)+txt(c?225:380,6,a,18)+(c?txt(525,6,c,18):''))}).join('')
if(j===1)body+='<g class="clockOS">'+path('M93 174h22l-11 12Z',ink)+'</g>'
return svg(body+rect(169,367,422,50,/Denied|Failed|Stop|denied/.test(status)?salmon:mint,12)+txt(380,399,status,21))}
const deskCase=[
['The Exam Office','09:10 · Jadwalka waa la akhrin karaa. PC07 wuxuu muujiyey “Print failed”. Maxaad ugu horreyn kala hubin lahayd?','In Package rakiban yahay oo keliya|Xaaladda Service-ka iyo Event-yada waqtigaas|In la beddelo dhammaan Accounts',1,'Hubi in Service-ku shaqaynayo iyo waxa dhacay markii dalabku yimid.'],
['Event Review','09:09 · Starting. 09:10 · Configuration missing. 09:10 · Failed. Maxaa hadda caddayn leh?','Adeeggu wuxuu soo sheegay Configuration maqan|Disk-ka oo dhan ayaa xumaaday|Qof ayaa si ula kac ah wax u tirtiray',0,'Diiwaanku wuxuu muujinayaa waxa Service-ku soo sheegay. Sababta asalka ah wali baaritaan ayay u baahan tahay.'],
['Linux Access','Kadib markii Configuration la soo celiyey, Linux Service-ku wuxuu u baahan yahay inuu akhriyo exams.csv. Mode waa 640. Account-ku wuxuu ka tirsan yahay Group-ka File-ka. Jidku waa furan yahay. Maxaa loo fasaxay?','Write keliya|Read iyo Write|Read keliya',2,'Group wuxuu helayaa 4. Taasi waa Read oo keliya.'],
['Windows Identity','PC07 waxaa dib looga sameeyey Account isla magaca wata. Maxaa loo barbar dhigaa xeerkii NTFS?','Midabka Desktop-ka|SID-ga cusub iyo SID-ga xeerka|Waqtiga Boot-ka',1,'Magaca Account-ka cusub ma soo celiyo SID-gii hore.'],
['Verification','Qaybaha la saxay kadib, maxaa si fiican u xaqiijinaya shaqada iyo Least Privilege?','Daabacaad tijaabo ah oo guulaysata iyo Write aan loo oggolayn oo la diido|In la bixiyo Full Control|In la arko oo keliya Running',0,'Hubi adeegga loo baahan yahay iyo xadka awoodda. U adeegso nuqul tijaabo ah.']]
function desk(k=0){
if(k===deskCase.length){
state.osPass=true;persist();sidebar()
pop('Incident Report','<p>Qor waxa aad xaqiijisay, waxa aan weli caddayn iyo habka aad u hubin lahayd in adeeggu soo noqday. Adeegso xogta tusaalaha oo keliya.</p>'+['Evidence','Open Questions','Verification'].map((x,z)=>'<label>'+x+'<textarea rows="3" id="case'+z+'"></textarea></label>').join('')+btn('downloadDesk()','Download Report','primary')+btn('desk()','Retry')+btn('go(45,0)','Start Module 04','primary'))
for(let z=0;z<3;z++){let e=el('case'+z);e.value=state['desk'+z]||'';e.oninput=()=>{state['desk'+z]=e.value;persist()}}return}
let a=deskCase[k];pop('Campus Print Service','<small>Decision '+(k+1)+' / 5</small><progress max="5" value="'+k+'"></progress><h3>'+a[0]+'</h3><p>'+a[1]+'</p>'+a[2].split('|').map((t,z)=>btn('deskAnswer('+k+','+z+')',t,'option outline')).join('')+'<div id="deskResult" role="status"></div>')}
function deskAnswer(k,z){let a=deskCase[k],ok=z===a[3];el('deskResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Ka fiirso mar kale. ')+a[4]+'</p>'+(ok?btn('desk('+(k+1)+')',k===4?'Write Report':'Continue','primary'):'')}
function downloadDesk(){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['Defense · Campus Print Service\n\n'+['Evidence','Open Questions','Verification'].map((x,z)=>x+'\n'+(state['desk'+z]||'')).join('\n\n')+'\n\nReview\n'+deskCase.map(a=>a[4]).join('\n')],{type:'text/plain;charset=utf-8'}));link.download='Campus-Print-Report.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)}
