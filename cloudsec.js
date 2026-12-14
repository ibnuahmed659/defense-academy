chapters.push('Cloud Foundations','Virtualization','Identity & Data','Cloud Architecture','Reliability & Recovery')
const csRef=refs.length
refs.push(...[["NIST · Cloud Computing","https://csrc.nist.gov/pubs/sp/800/145/final"],["AWS · Shared Responsibility","https://aws.amazon.com/compliance/shared-responsibility-model/"],["AWS · Auto Scaling","https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"],["NIST · Virtualization","https://csrc.nist.gov/pubs/sp/800/125/final"],["Docker · Containers","https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"],["Kubernetes · Deployments","https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"],["AWS · IAM","https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"],["AWS · S3","https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"],["AWS · Secrets Manager","https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html"],["AWS · VPC","https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html"],["AWS · Lambda","https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html"],["HashiCorp · Terraform Plan","https://developer.hashicorp.com/terraform/cli/commands/plan"],["AWS · CloudTrail","https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-events.html"],["AWS · Availability Zones","https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html"],["AWS · Disaster Recovery","https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html"]])
const csCourse=`Cloud Service Models|The Migration|Three Models|Control Boundaries|Service Selector|0
Kala saar IaaS, PaaS iyo SaaS adigoo eegaya waxa jaamacaddu maamusho.
Imtixaankii Module 10 ka dib, jaamacaddu waxay go’aansatay inay Portal-ka u rarto Cloud. Ma rabtaa inay sii maamusho OS-ka, inay kaliya geyso Code-keeda mise inay isticmaasho Application diyaar ah?|Cloud wuxuu kuu oggolaanayaa inaad marka aad u baahato Network ka dalbato awood ay wadaagaan macaamiil badan. Isticmaalka waa la cabbiraa, awooddana waa la kordhin karaa ama la dhimi karaa.
IaaS wuxuu ku siinayaa Virtual Machine aad ku rakibato Software. PaaS wuxuu diyaariyaa Runtime-ka aad ku fulinayso Code-kaaga. SaaS wuxuu ku siinayaa Application shaqaynaya oo aad dejintiisa wax ka beddeli karto.|Koox haysata Portal u baahan OS gaar ah waxay dooran kartaa IaaS. Haddii ay u baahan tahay Email diyaar ah, SaaS ayaa ka yarayn kara hawsha dayactirka.
Doorashadu waxay beddeshaa cidda wax hagaajin karta. PaaS kuuma oggolaan karo inaad beddesho Kernel-ka, xitaa haddii aad leedahay dhammaan Code-ka Portal-ka.|Ka hor heshiiska, qor waxa khasab kuu ah inaad maamusho iyo sida aad xogta ula soo bixi karto markaad adeegga ka guurayso.
Maxaa jaamacadda ku khasbi kara IaaS?|Yaa dooranaya dadka arki kara natiijada?
Dooro Service Model iyo hawsha aad rabto inaad adigu qabato. Eeg halka ay ku dhammaato awooddaadu.
Waxaad haysataa Code oo waxaad rabtaa Runtime la maamulo. Maxaad dooranaysaa?|IaaS|PaaS|SaaS|1|PaaS ayaa kuu diyaariya halka Code-ku ka shaqaynayo.
IaaS:Adeeg bixiya awood sida Virtual Machine iyo Storage.|PaaS:Deegaan la maamulo oo lagu fuliyo Code.|SaaS:Application diyaar u ah isticmaalka.
~
Shared Responsibility|The Patch Notice|Two Owners|Evidence of Work|Owner Map|1
U qoondee hawl kasta cid fulisa iyo caddeyn muujinaysa in la qabtay.
Aroortii waxaa soo baxay Patch cusub. Maamulaha ayaa ku yiri “AWS ayaa wax walba maamusha.” Si aad u ogaato cidda tallaabo qaadaysa, marka hore ogow qaybta uu Patch-ku khuseeyo.|Shared Responsibility waa qaybinta waajibaadka u dhexeeya Provider iyo Customer. Xadkaas wuu kala duwan yahay marka adeeggu is beddelo.
EC2 waa adeeg kuu oggolaanaya inaad isticmaasho Virtual Machine. AWS ayaa maamusha Hardware-ka. Jaamacadda ayaa caadi ahaan maamusha Guest OS-ka iyo Patch-kiisa.|S3 wuxuu kaydiyaa xog loo kala saaray Objects. AWS ayaa maamusha OS-ka hoose. Jaamacaddu waxay weli dejisaa cidda loo oggol yahay inay akhrido Objects-ka.
Haddii natiijooyin loo fasaxay koox khaldan, cusboonaysiinta OS-ku khaladkaas ma xallinayso. Dib u eeg Permissions-ka oo hubi in qof ka baxsan kooxda saxda ahi uusan akhrin karin xogta.|Hawl kasta u qor Owner, goorta la eegayo iyo waxa lagu aqbalayo. Patch Report ayaa caddeyn u noqon kara hawl, halka Access Review uu caddeyn u yahay hawl kale.
Maxaa is beddela marka EC2 loo beddelo S3 dhinaca Storage-ka?|Sidee lagu hubiyaa in hawl loo xilsaaray cid gaar ah la fuliyey?
Isbarbar dhig cidda masuulka ka ah isla hawsha marka adeeggu is beddelo.
Yaa dejinaya cidda jaamacadda uga baahan xogta S3?|AWS|Internet Provider|Jaamacadda|2|Jaamacadda ayaa garanaysa shaqooyinka u baahan xogta.
Shared Responsibility:Qaybsiga waajibaadka adeegga.|Guest OS:OS ku dhex shaqeeya Virtual Machine.|EC2:Adeeg AWS oo bixiya Virtual Machines.
~
Elasticity & Capacity|Exam Traffic|Scaling Limits|The Queue|Capacity Planner|2
Xisaabi inta Request ee sugaysa marka awooddu gaarto xadkeeda.
Saacadda siddeedda waxaa Portal-ka isku mar furay arday badan. Hal Instance ayaa tusaalaheenna dhammayn kara 40 Request ilbiriqsikii. Laba Instance ma dabooli karaan 100 Request ilbiriqsikii.|Elasticity waa awoodda lagu kordhiyo ama lagu dhimo Resources marka baahidu is beddesho. Auto Scaling wuxuu raacaa xeerar aad dejiso.
Haddii 100 loo qaybiyo 40 waxaa soo baxaysa 2.5. Waxaa loo baahan yahay saddex Instance oo diyaar ah. Haddii Maximum Capacity ay tahay laba, 20 Request ayaa ilbiriqsi kasta ku biiraya Queue haddii aan midna lumin.|Instance cusub wuxuu u baahan karaa waqti uu ku bilaabmo. Imtixaan goortiisa la yaqaan awgiis, waxaa habboon in awoodda hore loo sii diyaariyo.
Haddii Database-ku qaadi karo 90 Request oo keliya ilbiriqsikii, kordhinta App Instances keliya ma gaarsiin karto Portal-ka 100. Qaybta ugu xaddidan ayaa hakinaysa socodka.|Xisaabta Lab-ku waxay ku saabsan tahay hal ilbiriqsi oo Queue-gu bilowgii madhan yahay. Waqtiga bilowga iyo xadka Database-ka waa laga reebay.
Immisa Instance ayaa ku filan 140 Request?|Maxaad cabbiri lahayd ka hor intaadan kordhin Maximum Capacity?
Beddel Demand iyo Maximum. Isbarbar dhig inta la dhammeeyey iyo inta sugaysa.
Haddii la helo 140 Request oo saddex Instance diyaar yihiin, imisa ayaa sugaysa ilbiriqsiga koowaad ka dib?|20|40|60|0|Saddex jeer 40 waa 120. Waxaa haray 20.
Elasticity:Awood la jaanqaadda baahida.|Instance:Nuqul shaqaynaya oo ka mid ah adeegga.|Queue:Meel shaqo ku sugto inta laga qabanayo.
~
Virtual Machines|One Host|The Hypervisor|Memory Budget|Host Planner|3
Sharax sida Virtual Machines u wadaagaan Host iyo waxa ku dhaca marka uu istaago.
Portal iyo adeegga diiwaangelintu waxay u muuqdaan laba Computer oo kala madax bannaan. Hase yeeshee labaduba waxay ku shaqayn karaan isla Hardware-ka loo yaqaan Host.|Virtual Machine ama VM waxay leedahay Guest OS u gaar ah oo arka CPU, RAM iyo Disk loo soo bandhigay.
Hypervisor ayaa dhex dhexaadiya VM-yada iyo Hardware-ka. Wuxuu kala maamulaa isticmaalka Resources oo kala soocaa meelaha Memory-ga ee VM-yadu adeegsadaan.|Host leh 16 GiB RAM oo 4 GiB looga reebay maamulka waxaa u haraya 12 GiB. Laba VM oo midkiiba u baahan yahay 8 GiB kuma wada filna haddii mid kasta loo ballanqaaday RAM-kaas oo dhan.
Kala soocidda VM-yadu waxay yarayn kartaa in cilad ka dhex dhacday hal Guest OS ay gaarto kan kale. Haddii korontada Host-ku go’do, labaduba way istaagi karaan.|Markaad qorshaynayso adeeg sii shaqeeya xilliga ciladdu jirto, hubi halka nuqulladu ku shaqeeyaan. Tirintooda keliya laguma garan karo waxa ay wadaagaan.
Yaa qaybiya RAM-ka?|Laba VM oo isla Host saaran maxay wadaagaan?
Host-ku wuxuu leeyahay 16 GiB. U reeb 4 GiB maamulka oo ku tijaabi laba VM adigoon adeegsan Memory Overcommit.
Maxaa si wadajir ah u joojin kara labada VM?|Hal Browser oo xirmay|Host oo istaagay|Hal User oo baxay|1|Labada VM waxay ku tiirsan yihiin isla Host-ka.
Hypervisor:Software maamula Virtual Machines.|Host:Computer martigeliya VM ama adeeg.|GiB:Halbeeg u dhigma 2³⁰ Bytes.
~
Images & Containers|The Lost File|Writable Layer|Persistent Storage|Replace Container|4
Saadaali halka File ku harayo marka Container la beddelo.
Arday ayaa soo geliyey warqad. Codsigu wuu guulaystay, balse markii Portal cusub la geliyey warqaddii waa la waayey. Halkee ayuu Application-ku ku qoray File-ka?|Image waa xirmo ay ku jiraan Code iyo waxyaabaha uu u baahan yahay. Container waa deegaan gooni loo soocay oo laga abuuray Image. Linux Containers isku Host ah caadi ahaan waxay wadaagaan Kernel.
Marka Container la abuuro waxaa lagu daraa Writable Layer. File cusub oo lagu qoro halkaas wuu jirayaa marka isla Container-ka la joojiyo oo la kiciyo.|Marka Container la tirtiro, Writable Layer-kiisii wuu raacaa. Mid cusub oo laga abuuray isla Image ma hayo File-kii dambe lagu daray.
Named Volume wuxuu yeelan karaa cimri ka dheer Container-ka. Haddii isla Volume-ka lagu xiro meesha Application-ku wax ka akhriyo, File-ku wuu soo muuqan karaa mar kale.|Haddii File si qalad ah looga tirtiro Volume-ka, Container cusub dib uma soo celinayo. Backup gaar ah ayaa weli loo baahan yahay.
Maxay ku kala duwan yihiin Restart iyo Replace?|Maxay tahay sababta Volume keliya uusan Backup u ahayn?
Dooro halka lagu qoray report.pdf. Replace wuxuu tirtiraa Container-kii hore wuxuuna dib u adeegsadaa isla Named Volume.
Maxaa ka haraya Replace haddii File lagu qoray Writable Layer oo keliya?|File-ku wuxuu galay Image|File-ku wuxuu galay Volume|File-kii waa lumay|2|Image-kii asalka ahaa laguma darin wixii la qoray intii Container-ku shaqaynayey.
Container:Deegaan lagu kala sooco fulinta Processes.|Writable Layer:Qaybta Container lagu qoro isbeddellada.|Named Volume:Storage leh magac oo si gaar ah loo maamulo.
~
Kubernetes Deployments|The Missing Replica|Desired State|Readiness|Replica Monitor|5
Kala saar tirada Pods la doonayo, kuwa socda iyo kuwa diyaar u ah Traffic.
Waxaa jira saddex nuqul oo Portal-ka ah. Mid ayaa istaagay. Yaa ogaanaya inuu maqan yahay, yaase go’aaminaya goorta nuqul cusub loo diri karo Request?|Kubernetes wuxuu maamulaa Workloads. Pod waa qaybta ugu yar ee uu meeleeyo, waxaana ku jiri kara hal Container ama dhowr wada shaqeeya.
Deployment ayaa qeexa nooca Pod iyo tirada la rabo. ReplicaSet ayaa isku daya inuu ilaaliyo tiradaas. Haddii Pod la tirtiro waxaa la abuuri karaa mid beddela.|Pod cusub wuxuu gaari karaa Running iyadoo Application-ku weli diyaarinayo xogtii uu u baahnaa. Readiness Probe ayaa lagu hubin karaa inuu adeeg bixin karo.
Haddii saddex Pod ay socdaan oo laba keliya Ready yihiin, Service caadi ah ayaa Traffic u dira labada diyaarsan. Pod-ka saddexaad wuxuu heli karaa waqti uu ku diyaar garoobo.|Readiness oo fashilanta kaligeed ma amarto Restart. Haddii ciladdu tahay Database la wadaago, nuqullo kale oo isla dhibta qaba xal ma keenayaan.
Maxaa la barbar dhigaa Desired State?|Goorma ayaad arki kartaa Running oo ka badan Ready?
Isku day saddex Pod oo socda iyo mid aan diyaar ahayn. Dabadeed yaree tirada socota. Lab-ku wuxuu muujinayaa hal daqiiqad oo xaaladda ah.
Saddex Pod ayaa socda, mid ayaa Readiness ku dhacay. Imisa ayaa diyaar ah?|2|3|0|0|Labada kale ayaa gudbay hubinta.
Pod:Qayb ka kooban hal Container ama ka badan oo Kubernetes wada meeleeyo.|ReplicaSet:Qayb ilaalisa tirada Pods ee la doonayo.|Readiness Probe:Hubin lagu ogaado in Container diyaar u yahay adeeg.
~
IAM Roles & Policies|The Results Reader|Policy Evaluation|Explicit Deny|Access Decision|6
Go’aami in Role uu fulin karo Action ku saabsan Resource gaar ah.
Portal-ku wuxuu u baahan yahay inuu akhriyo natiijada S17. Ma jirto sabab loogu oggolaado inuu tirtiro natiijadaas. Sidee loo qeexaa farqigaas?|AWS IAM wuxuu maamulaa Identity iyo Access. Application-ku wuxuu qaadan karaa Role siinaya Credentials ku meel gaar ah si uu shaqadiisa u qabto.
Policy waa xeer isku xira Action sida GetObject iyo Resource sida File ku jira S3. Tusaalaheenna Reader Role waxaa loo oggolaaday GetObject oo keliya gudaha results/.|Haddii aan la helin Allow ku habboon, codsigu wuxuu ku dhacaa Implicit Deny. Haddii Explicit Deny khuseeyo, wuxuu ka horreeyaa Allow.
Tijaabi laba dhinac. Hubi in Reader uu akhriyi karo natiijo, dabadeed hubi in uusan tirtiri karin. Haddii labaduba fashilmaan, hawshii loo abuuray wali ma shaqaynayso.|Role-ka Portal wuxuu arki karaa natiijooyin badan. Application-ka ayaa weli hubinaya in ardayga hadda soo galay uu leeyahay diiwaanka uu dalbaday.
Maxaa kala saara Action iyo Resource?|Maxaa dhici kara haddii hubinta lahaanshaha laga saaro Portal-ka?
Beddel Action iyo Resource. Ku dar Explicit Deny dabadeed ku celi codsi hore u shaqaynayey. Xeerar kale kuma jiraan Lab-kan.
Allow iyo Explicit Deny labaduba way khuseeyaan. Maxaa soo baxaya?|Allow|Deny|Retry|1|Explicit Deny ayaa ka horreeya Allow.
IAM Role:Identity loo qaadan karo si ku meel gaar ah.|Explicit Deny:Xeer si cad u diidaya hawl.|Implicit Deny:Diidmo ka dhalata maqnaanshaha oggolaansho ku habboon.
~
S3 Access Boundaries|A Private Bucket|Public Policies|Internal Exposure|Bucket Review|7
Kala saar Public Access iyo Access la siiyey Identity gaar ah.
Bucket waa meel S3 lagu ururiyo Objects. Waxaa isku meel yaal jadwal loogu talagalay dadweynaha iyo natiijooyin gaar ah. Sidee loo yareeyaa khalad saameeya labada qaybood?|Kala saar xogta leh baahiyo kala duwan. Bucket gaar ah oo natiijooyinka loo sameeyo wuxuu sahlayaa in la qiimeeyo cidda loo oggol yahay.
S3 Block Public Access wuxuu leeyahay dejimo kala duwan oo xaddida Public Access. BlockPublicPolicy marka uu shaqaynayo wuxuu diidayaa in la geliyo Bucket Policy cusub oo S3 u aqoonsado Public.|Daminta dejintaas keligeed cidna wax uma oggola. Waxaa loo baahan yahay xeer siinaya Access. Lab-ku wuxuu eegayaa gelinta Policy cusub oo keliya.
Policy loo oggolaaday Role gaar ah oo isla Account-ka ah wuu gudbi karaa hubinta Public haddana wuxuu xog siin karaa koox aan u baahnayn.|Dib u eeg cidda Role qaadan karta iyo Objects-ka uu akhriyi karo. Xaqiiji in jadwalka la heli karo iyadoo natiijooyinku weli xaddidan yihiin.
Maxay tahay sababta loo kala saaro labada Bucket?|Waa maxay waxa aan laga ogaan karin BlockPublicPolicy keliya?
Isbarbar dhig Policy cusub oo Public ah iyo mid u gaar ah Role gudaha Account-ka. U qaado in gelinta Policy la oggol yahay oo aysan jirin xannibaado kale.
BlockPublicPolicy ayaa shaqaynaya. Kee ayuu diidayaa marka la gelinayo?|Public Policy cusub|Dhammaan Roles|Dhammaan Objects|0|Dejintani waxay eegtaa in Policy-ga cusub Public yahay.
S3 Bucket:Meel lagu ururiyo Objects ee S3.|BlockPublicPolicy:Dejin diidi karta gelinta Bucket Policy Public ah.
~
Secrets Rotation|A New Credential|The Handover|Old Connections|Rotation Window|8
Qorshee beddelka Secret adigoo ilaalinaya xiriirrada cusub ee Application-ka.
Password-ka Database-ka ayaa la beddelay. Portal-ku wali wuu shaqaynayaa ilaa uu furo xiriir cusub. Maxaa ka dhigay xiriirkii hore mid aan muujin dhibaatada?|Secret waa xog qarsoodi ah oo lagu caddeeyo awoodda gelitaanka. Ku qorista Code-ka waxay keeni kartaa inuu muddo dheer ku jiro nuqullada Code-ka.
Secrets Manager wuxuu kaydiyaa Secrets. Application-ku wuxuu isticmaali karaa Role si uu u helo Secret-ka uu u baahan yahay. Rotation waa beddel qorshaysan oo loo sameeyo Secret-ka.|Tusaalahan waxaa la adeegsadaa laba Account oo la kala beddelo. Diyaari B, hubi in xiriir cusub ku shaqaynayo B, u wareeji Application-ka, ka dibna ka jooji A gelitaanka cusub.
Connection Pool wuxuu dib u adeegsan karaa xiriir hore loo ansixiyey. Sidaas darteed guusha Request hore ma caddaynayso in Secret cusub la helay.|Diiwaangeli Version-ka la adeegsaday adigoon qorin Secret laftiisa. Haddii A wali ku jiro Cache, cusboonaysii Cache-ka ka hor intaadan xaqiijin guusha.
Maxay caddaynaysaa tijaabada xiriir cusub?|Maxaa khatar ku ah in labada Account mar walba shaqeeyaan?
Dooro Account-ka Portal-ku hayo iyo kuwa Database-ku aqbalayo. Tijaabi xiriir cusub marxalad kasta.
Maxaa si fiican u xaqiijinaya in B shaqaynayo?|Request hore|Cache hore|Xiriir cusub oo B ah|2|Xiriir cusub ayaa mar kale lagu hubinayaa Credential-ka.
Secret:Xog ay tahay in loo xaddido cidda adeegsan karta.|Rotation:Beddelka qorshaysan ee Secret.|Connection Pool:Xiriirro la hayo si dib loogu isticmaalo.
~
VPC & Subnets|The Public Edge|Route Table|Reachability|Internet Path|9
Kala saar Public Subnet iyo Instance Internet-ka si toos ah looga gaari karo.
Jaamacaddu waxay rabtaa in ardaydu gaaraan Portal-ka, halka Database-ka ay la xiriiraan oo keliya qaybaha loo oggolaaday. VPC waa Network si gaar ah loogu kala soocay Resources-ka Cloud.|Subnet waa qayb ka mid ah cinwaannada VPC. AWS gudaheeda Subnet kastaa wuxuu ku jiraa hal Availability Zone.
Route Table ayaa tilmaamaya halka Traffic loo sii dirayo. Subnet leh Route toos ah oo aada Internet Gateway waxaa loo yaqaan Public Subnet.|Tusaalahan IPv4, Instance wuxuu u baahan yahay Public IPv4 iyo jidka Internet Gateway si Internet-ku toos ugu soo gaari karo. Security Group waa inuu sidoo kale oggolaadaa HTTPS.
Public Subnet oo keliya ma caddeeyo in Website shaqaynayo. Xitaa haddii Network-ku oggolaado, Application-ku waa inuu dhegeysanayaa Port-ka saxda ah.|Lab-ku wuxuu u qaadanayaa in Internet Gateway ku xiran yahay VPC, Network ACL oggol yahay, Website-kuna diyaar yahay. Beddel hal shardi mar kasta.
Maxaa qeexaya Public Subnet?|Sidee Public Subnet u yeelan karaa Instance aan toos loo gaari karin?
Samee Public Subnet, ka dibna ka saar Public IPv4. U fiirso farqiga u dhexeeya labada go’aan.
Maxaa Subnet ka dhiga Public gudaha AWS?|Magaciisa|Route toos ah oo Internet Gateway ah|DNS Record|1|Route-ka ayaa go’aamiya nooca Subnet-kan.
VPC:Network si gaar ah loogu kala soocay Cloud Resources.|Internet Gateway:Qayb isku xirta VPC iyo Internet.|Route Table:Xeerar qeexa meesha Traffic loo sii dirayo.
~
Serverless Events|One Submission|Repeated Delivery|One Effect|Event Replay|10
Ka hortag in isla Event laba jeer loo fuliyo hawl hal mar loogu talagalay.
Marka ardaygu gudbiyo imtixaanka, Portal-ku wuxuu soo saaraa Event. AWS Lambda ayaa fulin karta Function diiwaangelisa gudbinta. Serverless wuxuu Provider-ka u wareejiyaa maamulka Server-ka hoose.|Adiga ayaa weli masuul ka ah Code-ka, Permissions-ka iyo waxa dhacaya haddii hawl qayb ahaan guulaysato.
Ka soo qaad in diiwaanka la qoray balse xaqiijintii gaarsiintu daahday. Hababka qaarkood waxay mar kale soo diri karaan isla Event. Laba jeer oo Function-ku shaqeeyo ma aha caddeyn laba imtixaan.|Idempotency waxay ka dhigan tahay in ku celinta hawl isku mid ahi yeelato isla saamayntii hal mar. Isticmaal Submission ID joogto ah iyo Unique Constraint markaad qorayso diiwaanka.
Haddii laba Function isku mar hubiyaan in diiwaan maqan yahay, labaduba way isku dayi karaan inay qoraan. Database-ka oo diida ID soo noqnoqda ayaa ilaalin kara diiwaanka.|ID-gu ha matalo gudbin gaar ah. Student ID keliya wuxuu si khalad ah u diidi karaa imtixaan labaad oo sax ah.
Maxaa sababi kara in Event soo noqdo?|Maxay tahay sababta Student ID uusan u filnayn?
U dir isla Event laba jeer ama ku dar gudbin cusub. Eeg inta diiwaan ee ku soo baxaysa labada hab.
Kee si sax ah u kala saaraya isku day soo noqday iyo gudbin cusub?|Student ID|Function Name|Submission ID|2|Gudbin kasta waxay leedahay ID joogto u ah dhammaan isku dayadeeda.
Serverless:Hab maamulka Server-ka hoose loo daayo Provider.|Idempotency:Sifo ka dhigaysa in ku celintu aysan kordhin saamaynta hawsha.|Unique Constraint:Xeer Database oo diida qiime soo noqnoqda oo loo asteeyey inuu gaar ahaado.
~
Infrastructure as Code|The Manual Change|Terraform Plan|Change Review|Drift Review|11
Akhri farqiga u dhexeeya Configuration iyo xaaladda hadda jirta ka hor Apply.
Qorshihii imtixaanka wuxuu qeexay saddex Instance. Qof ayaa si ku meel gaar ah afar uga dhigay. Maxaa dhici kara marka kooxda kale dib u fuliso qorshihii hore?|Infrastructure as Code wuxuu oggolaanayaa in Resources lagu qeexo Files dib loo eegi karo oo isbeddelladooda la raaci karo.
Terraform wuxuu adeegsadaa State si uu isugu xiro Configuration iyo Resources uu maamulo. Plan caadi ah wuxuu eegaa xaaladda hadda jirta wuxuuna soo jeediyaa sida loo gaari karo waxa Code-ku qeexay.|Haddii tirada hadda jirta tahay afar, Code-kuna dalbado saddex, Plan-ku wuxuu soo jeedin karaa dhimis. Plan laftiisu ma fuliyo dhimista.
Drift waa marka xaaladda dhabta ahi ka leexato tii la filayey. Marka hore baar sababta. Haddii afarta loo baahan yahay inta imtixaanku socdo, la heshii Owner-ka ka hor Apply.|Tusaalahani wuxuu qaadanayaa tiro go’an oo Terraform keligiis maamulo. Haddii Auto Scaling beddelo tirada, caddee cidda maamusha si aysan labada hab isu khilaafin.
Maxaa lagu ogaan karaa Plan?|Goorma ayay halis tahay in tirada si degdeg ah loo dhimo?
Isku beddel Live iyo Code. Isbarbar dhig Plan iyo natiijada Apply ee Simulation-ka.
Maxay Plan keliya ka beddeshaa tirada Instance?|Waxba|Waxay tirtirtaa mid|Waxay kordhisaa mid|0|Plan wuxuu tusaa isbeddelka la filayo. Apply ayaa fulin kara.
Infrastructure as Code:Maamulka Resources iyadoo Code lagu qeexayo.|Drift:Kala duwanaanshaha xaaladda la filayey iyo tan jirta.|Terraform Plan:Soo jeedin muujisa waxa Terraform beddeli lahaa.
~
CloudTrail Evidence|The Missing Event|Event Categories|Evidence Gaps|Audit Coverage|12
Ogow waxa laga soo gunaanadi karo marka Event laga waayo CloudTrail.
Kooxdu waxay heshay caddeyn muujinaysa in Bucket Policy la beddelay. Ma la akhriyey natiijooyinkii? Labada su’aalood waxay u baahan yihiin laba nooc oo caddeyn ah.|AWS CloudTrail wuxuu diiwaangelin karaa hawlaha AWS. Event wuxuu kaa caawin karaa inaad ogaato waqtiga, Identity-ga la isticmaalay iyo Action-ka la dalbaday.
PutBucketPolicy waa Management Event la xiriira maamulka Bucket. GetObject waa Data Event la xiriira Object gaar ah. CloudTrail Event History caadi ahaan wuxuu muujinayaa Management Events ee Region-ka aad eegayso muddo 90 maalmood ah.|Si aad u hesho S3 Object Data Events waxaad u baahan tahay inaad hore ugu darto xulashada duubista ee Trail ama Event Data Store ku habboon.
Haddii duubistu bilaabatay 09:00, maqnaanshaha GetObject ee 08:10 kuu sheegi maayo in cidina wax akhrin. Hubi waqtiga, Region-ka, Resource-ka iyo nooca Event ka hor gunaanad.|Xitaa haddii Event jiro, eeg inuu codsigu guulaystay. Identity-ga la arkayna keligiis ma caddeeyo qofka dhab ahaan isticmaalay.
Maxaa PutBucketPolicy kaaga sheegi karaa akhrinta File?|Goormay tahay in jawaabtaadu noqoto “wali lama oga”?
Labada hawloodba waxay dhaceen 08:10 isla Region-ka maanta. Eeg waxa ka muuqda Event History ama Trail duubaya Management iyo Data Events ee Bucket-kan.
Trail wuxuu bilowday 09:00. Maqnaanshaha GetObject 08:10 muxuu caddeynayaa?|Qofna ma akhrin|Xogtu kuma filna|Waa la tirtiray|1|Waqtiga la baarayo wuxuu ka horreeyaa bilowga Trail-ka.
CloudTrail:Adeeg diiwaangelin kara hawlaha AWS.|Management Event:Hawl lagu maamulo Resource.|Data Event:Hawl ku saabsan xogta Resource sida akhrinta Object.
~
Regions & Availability Zones|A Shared Failure|Separate Zones|Surviving Capacity|Zone Failure|13
Xisaabi awoodda sii jiraysa haddii hal Availability Zone shaqayn waayo.
Module 10 laba Gateway ayaa wadaagay hal Uplink. Isla khaladkaas ayaa dhici kara marka dhammaan Instances lagu ururiyo hal Availability Zone.|AWS Region waa deegaan juqraafi ah oo ka kooban dhowr Availability Zone. Zone kastaa wuxuu ka kooban yahay hal ama dhowr Data Center oo gooni u dhisan.
Load Balancer wuxuu Traffic u qaybin karaa Instances caafimaad qaba oo ku kala jira Zones. Haddii A istaago, B wuxuu u baahan yahay awood uu ku qaado Traffic-ka loo wareejiyey.|Afar Instance oo midkiiba qaado 40 Request ilbiriqsikii waxay wada qaadaan 160. Haddii laba ku jiraan B, marka A maqnaado waxaa haraya 80.
Haddii baahidu tahay 100, adeeggu wali wuu jawaabi karaa iyadoo 20 Request ilbiriqsi kasta ka badan yihiin awooddiisa. Kala qaybinta keliya ma dammaanad qaaddo awood ku filan.|Hubi Database-ka iyo adeegyada kale ee ay labada Zone wadaagaan. Lab-ku wuxuu u qaadanayaa in qaybahaasi shaqaynayaan oo Traffic si sax ah loo wareejiyey.
Maxay tahay sababta laba Zone uga duwan yihiin laba VM?|Immisa Instance ayaa looga baahan yahay Zone kasta si mid keliya u qaado 100?
Baahidu waa 100 Request ilbiriqsikii. Tijaabi maqnaanshaha A iyo B midba mar. Raadi qorshe labada xaaladoodba ku filan.
B waxaa jooga laba Instance oo midkiiba qaado 40. Imisa ayaa ka dhiman 100 marka A istaago?|0|40|20|2|Awoodda hartay waa 80.
Availability Zone:Hal ama dhowr Data Center oo loo kala soocay si loo xaddido saameynta cilad.|AWS Region:Deegaan ka kooban dhowr Availability Zone.
~
Disaster Recovery|The Last Good Copy|Two Clocks|Restore Validation|Recovery Drill|14
Si gooni ah u qiimee RPO iyo RTO adigoo isticmaalaya waqtiga xogta iyo waqtiga adeegga.
Portal-ku wuxuu istaagay 08:00. Nuqulkii ugu dambeeyey ee la xaqiijiyey wuxuu gaarayaa 07:50. Adeegga waxaa la xaqiijiyey inuu shaqaynayo 08:25. Arday gudbiyey 07:55 ma ku jiraa nuqulkaas?|Recovery Point Objective ama RPO wuxuu xaddidayaa inta xog ah ee la aqbali karo inay lunto marka waqti lagu cabbiro. Recovery Time Objective ama RTO wuxuu xaddidayaa muddada la doonayo in adeegga lagu soo celiyo.
Haddii aysan jirin diiwaanno kale oo dib loo adeegsan karo, farqiga xogtu waa 10 daqiiqo. Haddii RPO yahay 5 daqiiqo, yoolkaas waa la seegay.|Hakadka adeeggu waa 25 daqiiqo. Haddii RTO yahay 30 daqiiqo, yoolkaas waa la gaaray. Soo celin degdeg ah iyo xog dhammaystiran waa laba arrimood oo la kala cabbiro.
Restore ku samee deegaan gooni ah. Hubi diiwaankii ugu dambeeyey, tirada gudbinnada iyo in ardaygu arki karo oo keliya tiisa. Kadib tijaabi gudbin cusub.|Haddii xog lunto, qor muddada ay khusayso iyo sida loo raadinayo gudbinnada maqan. Backup guulaystay kaligiis ma caddeeyo in adeeggu soo noqon karo.
Maxaa ku dhacay gudbintii 07:55?|Goorma ayaad ku dhawaaqi kartaa in adeeggu soo laabtay?
Hakadka wuxuu bilaabmay 08:00. Dooro Recovery Point iyo waqtiga adeegga la xaqiijiyey. Yoolalku waa RPO 5 iyo RTO 30 daqiiqo.
Recovery Point waa 07:50, adeeggu wuxuu soo noqday 08:25. Yoolkee la gaaray?|RTO oo keliya|RPO oo keliya|Labadaba|0|Farqiga xogtu waa 10 daqiiqo halka hakadku yahay 25 daqiiqo.
RPO:Xadka lumista xogta oo waqti lagu cabbiro.|RTO:Muddada loo qorsheeyey soo celinta adeegga.|Recovery Point:Waqtiga ay gaarsiisan tahay xogta dib loo heli karo.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=csRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const csOptions=[
['Service|IaaS|PaaS|SaaS','Task|OS Patch|Deploy Code|Assign Users'],
['Service|EC2|S3','Layer|Hardware|Service OS|Data Access'],
['Demand / s|60|100|140','Maximum|2|3|4'],
['Portal RAM|4 GiB|8 GiB|12 GiB','Registry RAM|4 GiB|8 GiB'],
['Storage|Writable Layer|Named Volume','Action|Restart|Replace'],
['Running|3|2|1','Not Ready|0|1'],
['Action|GetObject|DeleteObject','Resource|results/17|payroll/17','Explicit Deny|Off|On'],
['BlockPublicPolicy|On|Off','New Policy|Public|Internal Role'],
['App Cache|A|B','Accepted|A|A + B|B'],
['Internet Route|Yes|No','Public IPv4|Yes|No','HTTPS Rule|Allow|Deny'],
['Events|E1|E1 + E1|E1 + E2','Write|Append|Unique ID'],
['Live|4|3|2','Code|3|4','Action|Plan|Apply'],
['Event|GetObject|PutBucketPolicy','Source|Event History|Trail 08:00|Trail 09:00'],
['A / B|4 / 0|2 / 2|3 / 3','Failure|None|Zone A|Zone B'],
['Recovery Point|07:50|07:55|07:59','Verified|08:25|08:30|08:45']
].map(group=>group.map(o=>o.split('|')))
let cs
function csReset(){cs={v:[0,0,0]}}
csReset()
function csChoose(q,k){cs.v[q]=k;draw()}
function csLab(j){
return '<p>'+csCourse[j].tip+'</p>'+csOptions[j].map(([label,...opts],q)=>{
return '<small>'+label+'</small><div class="switches">'+opts.map((v,k)=>btn('csChoose('+q+','+k+')',v,'outline '+(cs.v[q]===k?'active':''))).join('')+'</div>'}).join('')+btn('csReset();draw()','Reset')+'<p class="note">Simulation gudaha Browser-ka ah. Uma baahnid AWS Account.</p>'
}
function csModel(j){
 const [a,b,c]=cs.v,choice=q=>csOptions[j][q][cs.v[q]+1]
 switch(j){
 case 0:return [[['Model',choice(0)],['Task',choice(1)],['Owner',b>=a?'Customer':'Provider']],['Waxaad maamulaysaa Guest OS-ka iyo Code-ka.','Provider-ka ayaa diyaariya Runtime-ka. Adiga ayaa geynaya Code-ka.','Provider-ka ayaa haya Application-ka. Adiga ayaa xulaya Users-ka.'][a]]
 case 1:return [[['Service',choice(0)],['Layer',b===1?(a?'S3 OS':'Guest OS'):choice(1)],['Owner',b===2||b===1&&!a?'Customer':'AWS']],b===2?'Dib u eeg Permissions-ka.':b===1&&!a?'Hubi Patch Report-ka Guest OS.':'Hubi halka uu heshiiska adeeggu dhigayo masuuliyadda AWS.']
 case 2:{let d=60+a*40,n=Math.min(Math.ceil(d/40),2+b),s=Math.min(d,n*40)
 return [[['Instances',n],['Completed',s],['Waiting',d-s]],'Hal ilbiriqsi gudihiis '+s+' ayaa dhammaaday. Awoodda la diyaariyey waa '+(40*n)+' Request ilbiriqsikii.',['Request Volume',d,[['Demand',d],['Completed',s],['Waiting',d-s]]]]}
 case 3:{let used=8+4*(a+b);return [[['Available','12 GiB'],['Requested',used+' GiB'],['Balance',(12-used)+' GiB']],used>12?'RAM-ka la dalbaday wuu ka badan yahay inta la hayo.':'Labada VM way ku filan tahay RAM-ta loo qoondeeyey.',['Host RAM · GiB',Math.max(12,used),[['Available',12],['Requested',used]]]]}
 case 4:return [[['Container',b?'New':'Same'],['Storage',choice(0)],['report.pdf',b&&!a?'Missing':'Present']],a?'Isla Volume ayaa lagu xiray meesha File-ka laga akhriyo.':b?'Writable Layer-kii hore waa la tirtiray.':'Restart wuxuu hayaa isla Writable Layer-ka.']
 case 5:return [[['Desired',3],['Missing',a],['Ready',3-a-b]],'Waxaa adeegi kara '+(3-a-b)+' Pod. Kuwa maqan iyo kuwa aan weli diyaar ahayn si gaar ah u tiri.',['Pod Status',3,[['Desired',3],['Running',3-a],['Ready',3-a-b]]]]
 case 6:return [[['Reader Policy',a||b?'No match':'Allow'],['Deny Rule',c?'Match':'None'],['Decision',c?'Explicit Deny':a||b?'Implicit Deny':'Allow']],c?'Diidmada cad ayaa mudnaan leh.':a||b?'Waxa keliya ee la fasaxay waa GetObject gudaha results/.':'Action iyo Resource labaduba way waafaqeen Policy-ga.']
 case 7:return [[['Scope',choice(1)],['BlockPublicPolicy',choice(0)],['PutBucketPolicy',a||b?'Accepted':'Rejected']],b?'Hubi in Role-ka guduhu u baahan yahay xogtan.':a?'Policy-ga Public ah waa la aqbalay. Dib u eeg waxa uu fasaxayo.':'Policy-ga cusub waa la diiday. Waxba lagama ogaan karo Policy hore.']
 case 8:{let ok=b===1||b===2*a;return [[['Cached',choice(0)],['Database',choice(1)],['New Connection',ok?'Connected':'Rejected']],ok?b===1?'Labada Account way shaqaynayaan. Hubi B ka hor joojinta A.':'Account-ka la hayo waa la aqbalay.':'Account-ka Cache ku jira ma shaqaynayo. Hubi marxaladda Rotation.']}
 case 9:return [[['Subnet',a?'Private':'Public'],['Public IPv4',choice(1)],['Direct HTTPS',a||b||c?'Blocked':'Reachable']],a?'Ma jiro jid toos ah oo Internet Gateway ah.':b?'Instance-ku ma laha Public IPv4.':c?'Security Group ma oggola HTTPS.':'Saddexda shardi ee Lab-kan waa la buuxiyey.']
 case 10:return [[['Deliveries',a?2:1],['Distinct IDs',a===2?2:1],['Records',!a||a===1&&b?1:2]],a===1?b?'E1 mar labaad lama qorin.':'Hal gudbin ayaa laba jeer la qoray.':'Gudbin kasta waxay leedahay ID u gaar ah.']
 case 11:{let d=a+b-1;return [[['Before',4-a],['Proposed',(d>0?'+':'')+d],['After',c?3+b:4-a]],!d?'Tiradu mar hore ayay is waafaqday.':c?'Simulation-ku wuxuu dhaqan geliyey tirada Code-ku sheegay.':'Isbeddelka waa la soo jeediyey. Tirada wali lama beddelin.']}
 case 12:return [[['Event Time','08:10'],['Category',a?'Management':'Data'],['Record',b===1||!b&&a?'Visible':'Missing']],b===2?'Trail-ku wuxuu bilowday ka dib Event-ka.':!a&&!b?'Event History ma muujiyo S3 Data Events.':'Isha la doortay waxay daboolaysaa nooca iyo waqtiga Event-kan.']
 case 13:{let [x,y]=[[4,0],[2,2],[3,3]][a],s=40*((b===1?0:x)+(b===2?0:y));return [[['Capacity',s],['Shortfall',Math.max(0,100-s)],['Target',s>=100?'Met':'Missed']],'Awoodda hartay waa '+s+' Request ilbiriqsikii. Baahidu waa 100.',['Requests / s',Math.max(s,100),[['Demand',100],['Capacity',s]]]]}
 case 14:{let x=[10,5,1][a],y=[25,30,45][b];return [[['Outage','08:00'],['RPO · 5 min',x+' min · '+(x<=5?'Met':'Missed')],['RTO · 30 min',y+' min · '+(y<=30?'Met':'Missed')]],'Xogtu waxay ka horreysaa hakadka '+x+' daqiiqo. Adeegga waxaa la xaqiijiyey '+y+' daqiiqo ka dib.']}
 }}
function csPanel(j){
 const [rows,note,chart]=csModel(j)
 let visual=chart?'<div class="ndSummary">'+chart[0]+'</div>'+chart[2].map(([t,v])=>'<label style="display:grid;grid-template-columns:7em 1fr 3em;align-items:center;font-size:12px;gap:8px">'+t+'<progress style="width:100%;margin:0" max="'+chart[1]+'" value="'+v+'"></progress>'+v+'</label>').join(''):''
 return '<div class="webConsole seal ndPanel" role="status"><h3>'+csCourse[j].h[3]+' <span class="yes">Simulation</span></h3>'+visual+rows.map(([key,val])=>'<div class="secLine"><b>'+key+'</b><code>'+val+'</code></div>').join('')+'<div class="webOut">'+note+'</div></div>'
}
const csLabels=['IaaS|PaaS|SaaS','Hardware|Guest OS|Access Review','Demand|Auto Scaling|Queue','Host|Hypervisor|Guest VMs','Image|Container|Volume','Deployment|ReplicaSet|Ready Pods','Reader Role|Policy|Object','Bucket|Public Policy|Internal Role','App Cache|Rotation|Database','VPC|Route Table|Instance','Event|Function|Unique ID','Live|Plan|Review','API Call|Trail|Evidence','Zone A|Load Balancer|Zone B','Backup|Outage|Verified']
const csKinds=['server cloud pc','server pc shield','pc cloud stack','server switch stack','stack cube server','pc stack cube','pc shield cube','cube shield pc','pc shield server','cloud switch server','pc cloud cube','server pc shield','pc stack shield','server switch server','stack wall shield']
function csDevice(t){
 if(t==='stack'||t==='cube')return rep(t==='stack'?3:1,r=>box(0,-25-30*r,56,27,['#9bbaff','#a0eed8','#ffcf94'][r],'#6e99e8','#415996'))
 return ndDevice(t)
}
function csScene(j,k){
if(k===3)return csPanel(j)
const title=csCourse[j].h[k]||'Knowledge Check'
const labels=csLabels[j].split('|'),types=csKinds[j].split(' '),pts=[[125,255],[380,161],[635,255]]
let lines=cable(...pts[0],...pts[1])+cable(...pts[1],...pts[2])
return svg(cloud(70,95,.72)+cloud(597,98,.62)+lines+pts.map(([x,y],z)=>g(x,y,base(89,k===z)+g(0,-5,csDevice(types[z]),.87))+label(x,y+80,labels[z],k===z)).join('')+label(380,422,title,false))
}
const csCase=[
['Ownership','Portal-ku wuxuu ku shaqaynayaa EC2. Waxaa soo baxay Patch loogu talagalay Guest OS. Yaa shaqada qaadaya?','AWS Hardware Team|Campus OS Team|Students',1,'Campus OS Team ayaa rakibaysa Patch-ka oo hubinaysa natiijada.'],
['Data Access','Portal-ku wuxuu akhriyaa oo keliya results/. Kee ku filan Role-kiisa?','GetObject · results/*|DeleteObject · results/*|Full S3 Access',0,'Ku xaddid akhrinta results/. Portal-ku waa inuu weli hubiyaa lahaanshaha diiwaanka.'],
['Capacity','Baahidu waa 100 Request ilbiriqsikii. Instance kasta wuxuu qaadaa 40. Labada Zone kee baa qaadi kara culayska haddii midkood istaago?','4 + 0|2 + 2|3 + 3',2,'Saddexda soo haray waxay qaadi karaan 120. Hubi in Database-ku isaguna shaqayn karo.'],
['Audit','Trail-ka S3 Data Events wuxuu bilowday 09:00. Ma lagu xaqiijin karaa in qofna uusan File akhrin 08:10?','Yes|Unknown|File deleted',1,'Trail-ku ma daboolayo 08:10. Raadi caddeyn kale oo waqtigaas jirtay.'],
['Recovery','Hakadka 08:00, Recovery Point 07:50, adeeg la xaqiijiyey 08:25. RPO waa 5 daqiiqo, RTO waa 30. Maxaa la hagaajinayaa?','Recovery Point|Recovery Time only|Neither',0,'Farqiga 10 daqiiqo ayaa dhaafay RPO. Hagaaji habka xogta loo soo celiyo oo mar kale tijaabi.']]
const csFields=['Ownership & Access','Capacity & Audit Evidence','Recovery & Go / No-Go']
function csProject(s=0){
if(s===5){
state.csPass=true;persist();sidebar()
pop('Cloud Readiness Report','<p>Qor cidda masuulka ah, awoodda hartay iyo waxa aan la xaqiijin. Go’aami in Portal-ka la furi karo iyo tijaabada loo baahan yahay ka hor imtixaanka. Adeegso xogta tusaalahan oo keliya. Qoraalka waxaa lagu kaydiyaa Browser-kaaga.</p><details><summary>Case Notes</summary>'+csCase.map(r=>'<p>'+r[1]+'</p>').join('')+'</details>'+csFields.map((t,q)=>'<label>'+t+'<textarea id="csField'+q+'" rows="3"></textarea></label>').join('')+btn('csDownload()','Download Report','primary')+btn('csProject()','Retry'))
csFields.forEach((_,q)=>{let t=el('csField'+q);t.value=state[t.id]||'';t.oninput=()=>{state[t.id]=t.value;persist()}});return}
const r=csCase[s]
pop('The Campus Migration','<small>Decision '+(s+1)+' / 5</small><progress max="5" value="'+(s+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((v,q)=>btn('csJudge('+s+','+q+')',v,'option outline')).join('')+'<div id="csResult" role="status"></div>')
}
function csJudge(s,q){let r=csCase[s],ok=q===r[3];el('csResult').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Isku day mar kale. ')+r[4]+'</p>'+(ok?btn('csProject('+(s+1)+')',s===4?'Write Report':'Continue','primary'):'')}
function csDownload(){let a=document.createElement('a');a.download='Cloud-Readiness-Report.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Campus Migration\n\n'+csFields.map((t,q)=>t+'\n'+(state['csField'+q]||'')).join('\n\n')+'\n\nDecision Review\n'+csCase.map(r=>r[0]+' — '+r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
