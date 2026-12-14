chapters.push('Bits & Randomness','Hashes & Authentication','Symmetric Encryption','Public Key Cryptography','Trust & Key Management')
const secRef=refs.length
refs.push(['RFC 4648 · Base64','https://www.rfc-editor.org/rfc/rfc4648'],['MDN · Bitwise XOR','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR'],['OWASP · Cryptographic Storage','https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html'],['MDN · Web Crypto','https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto'],['RFC 2104 · HMAC','https://www.rfc-editor.org/rfc/rfc2104'],['OWASP · Password Storage','https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html'],['NIST · GCM','https://csrc.nist.gov/pubs/sp/800/38/d/final'],['RFC 8017 · RSA','https://www.rfc-editor.org/rfc/rfc8017'],['RFC 9525 · Service Identity','https://www.rfc-editor.org/rfc/rfc9525'],['RFC 8446 · TLS 1.3','https://www.rfc-editor.org/rfc/rfc8446'],['OWASP · Key Management','https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html'])
const secCourse=`Encoding & Encryption|A Receipt|Bytes|Base64|Encoding Studio|0
Sharax sababta qoraal aan la fahmi karin uu haddana qof walba u akhrin karo.
Module 05 waxaad ku aragtay kursigii ugu dambeeyey. Hadda jaamacaddu waxay soo saartay Receipt leh ID ah R7. Email-ka waxaad ka dhex aragtay Ujc=. Ma qarsoon yahay ID-gu?|Encoding wuxuu beddelaa qaabka xogta loo matalo. Qof kasta oo yaqaan xeerka Base64 ayaa soo celin kara Bytes-kii hore isaga oo aan haysan Key.
UTF-8 wuxuu R iyo 7 u matalaa laba Bytes oo kala ah 82 iyo 55. Binary ahaan waa 01010010 iyo 00110111. Isku xigsiintooda u kala jar kooxo lix Bits ah. Waxaad helaysaa 010100, 100011 iyo 0111.|Laba eber ayaa buuxiya kooxda ugu dambaysa. Qiimayaasha 20, 35 iyo 28 waxaa u dhigma U, j iyo c. Calaamadda = waa Padding oo dhammaystirta afarta calaamadood.
Encryption wuxuu u baahan yahay Key ku habboon si loo soo celiyo Plaintext. Mararka qaarkood Ciphertext ayaa la mariyaa Base64 si loogu dhex diro JSON. Labada hawlood mid walba shaqo gaar ah ayuu hayaa.|Markaad aragto qoraal dheer, qaabkiisa oo keliya kama garan kartid in xogta la ilaaliyey. Raadi hawsha la sameeyey ka hor Encoding.
Maxaa keenay in 16 Bits loo kala saaro saddex kooxood?|Saadaali inta Padding ee loo baahan yahay marka lagu daro xarafka A.
Dooro hal, laba ama saddex Bytes. Isbarbar dhig Binary, Base64 iyo natiijada Decode.
Maxaad u baahan tahay si aad Ujc= dib ugu akhrido?|Private Key|Base64 Decoder|Password|1|Xeerka Base64 ayaa ku filan in R7 dib loo helo.
Encoding:Hab xogta loogu matalo qaab kale.|Padding:Calaamado ama Bits lagu buuxiyo dherer loo baahan yahay.|Plaintext:Xogta ka hor Encryption.
~
XOR & Reversibility|One Bit|XOR|Recovery|Bit Mixer|1
Raac sida XOR laba jeer loogu soo celiyo qiimihii asalka ahaa.
Sidee hawl isku mid ahi xog u beddeli kartaa haddana ugu soo celin kartaa sidii hore? Ka bilow hal Bit. XOR wuxuu soo saaraa 1 marka labada Bits kala duwan yihiin, haddii ay isku mid yihiinna 0.|Marka Bit-ka labaad yahay 0 kii hore isma beddelo. Marka uu yahay 1 kii hore wuu rogmaa.
Qaado 0101 iyo Mask ah 0011. Labada Bits ee midig ayaa rogma, natiijaduna waa 0110. Haddii 0110 mar kale lagu daro isla Mask-ga iyadoo la adeegsanayo XOR, labadaas Bits ayaa mar kale rogma oo 0101 ayaa soo noqda.|Sidaas darteed A XOR B XOR B waxay la mid tahay A. Xeerkan waxaa lagu adeegsan karaa marka la hayo taxane Bits ah oo si sax ah loo soo saaray.
Mask-ga yar ee Lab-ka waxaa loo doortay in aad gacanta ku xisaabin karto. Ma bixiyo ilaalin dhab ah. Haddii Mask-gu yahay eber, natiijadu xitaa ma beddelayso xogta.|Stream Cipher wuxuu abuuraa Keystream iyadoo la adeegsanayo Key iyo Nonce. Sida loo maamulo labadan qiime ayaa muhiim u ah in aan taxanahaas lagu celin farriimo kala duwan.
Maxaa dhaca marka labada Bits ay yihiin 1?|Dooro Mask rogaya oo keliya Bit-ka ugu bidix.
Beddel Mask-ka. Marka hore adigu qor natiijada, dabadeed eeg labada saf ee XOR.
0101 XOR 0101 waa imisa?|1111|0101|0000|2|Labada saf meel walba way isku mid yihiin.
XOR:Hawl soo saarta 1 marka labada Bits kala duwan yihiin.|Mask:Bits lagu go’aamiyo meelaha la beddelayo.|Keystream:Taxane Bits ah oo lagu daro xogta.
~
Entropy & Randomness|Possible Keys|Doubling|Prediction|Keyspace Chart|2
Xisaabi inta qiime ee suurtagalka ah oo sharax waxa xisaabtaasi kaaga baahan tahay.
Haddii aad afar jeer kala doorato 0 iyo 1, immisa taxane ayaad samayn kartaa? Meel kasta laba doorasho ayaa jirta. Afar Bits waxay yeelan karaan 2 × 2 × 2 × 2 oo ah 16 qiime.|Keyspace waa dhammaan Keys-ka suurtagalka ah. Entropy waxay la xiriirtaa hubanti la’aanta jirta marka qiime la dooranayo.
Haddii Bits-ku kala madax bannaan yihiin oo 0 iyo 1 ay fursad isku mid ah leeyihiin, n Bits waxay bixiyaan 2ⁿ qiime oo isku fursad ah. Hal Bit oo dheeraad ahi laba ayuu ku dhuftaa tirada. Siddeed Bits waxay bixiyaan 256 qiime.|Haddii aad siddeed Bits samayso adigoo isla Bit-ka koowaad ku celinaya, laba natiijo oo keliya ayaa suuragal ah. Dhererkii siddeedda ahaa weli waa jiraa.
Marka Software uu u baahan yahay Key, adeegso Key Generation-ka Library lagu kalsoon yahay. CSPRNG wuxuu bixiyaa qiimayaal loogu talagalay in aan si fudud loo saadaalin karin. Math.random looguma talagelin shaqadan.|Lab-ku wuxuu soo bandhigayaa muunad yar. In indhahaagu arki waayaan qaab soo noqnoqda ma caddaynayso tayada Randomness-ka.
Maxay 8 Bits oo isku xiran u yeelan karaan laba natiijo?|Haddii hal Bit la sii og yahay, immisa natiijo ayay toddobada kale yeelan karaan?
Dooro dhererka. Isbarbar dhig tirada suurtagalka ah iyo muunad uu Browser-ku soo saaray.
Immisa natiijo ayay 6 Bits oo kala madax bannaan oo isku fursad ahi leeyihiin?|64|12|36|0|Laba waxaa la isku dhuftay lix jeer.
Entropy:Cabbir la xiriira hubanti la’aanta qiimaha.|Keyspace:Dhammaan Keys-ka la dooran karo.|CSPRNG:Hab loo qaabeeyey soo saaridda tirooyin ay adag tahay in la saadaaliyo.
~
SHA-256 & Integrity|Two Files|Digest|Trusted Copy|Hash Comparator|3
Hubi in laba taxane oo Bytes ahi is waafaqaan adigoo adeegsanaya SHA-256.
Laba File ayaa labaduba la yiraahdaa receipt.txt. Mid waxa ku qoran R7 kan kalena R7 oo uu daba socdo Space. Magaca iyo muuqaalka qoraalku isku mid bay u ekaan karaan. Sidee ayaad u ogaan kartaa farqiga?|Hash Function wuxuu xog dherer kala duwan leh ka soo saaraa Digest dherer go’an leh.
SHA-256 wuxuu bixiyaa 256 Bits. Hal calaamad oo Hexadecimal ah waxay matashaa afar Bits, sidaas awgeed waxaad aragtaa 64 calaamadood. Isla Bytes-ku mar walba waxay soo saaraan isla Digest-ka.|Haddii xitaa hal Bit is beddelo, inta badan meelo badan ayaa ka duwanaanaya natiijada. Lama saadaalin karo tirada saxda ah. Lab-ku wuxuu tirinayaa Bits-ka kala duwan.
Laba Digest oo kala duwan waxay caddaynayaan in Bytes-ku kala duwan yihiin marka isla Algorithm la adeegsaday. Laba Input oo kala duwan oo bixiya isla Digest waxaa la yiraahdaa Collision. Helitaankiisa SHA-256 aad buu u adag yahay.|Haddii File-ka iyo Digest-ka laga soo qaaday hal meel oo aan lagu kalsoonayn, isku ekaanshahoodu ma xaqiijinayo cidda daabacday. Raadi Digest laga helay meel hore loo xaqiijiyey.
Muxuu Space-ku ugu jiraa xisaabta?|Sidee baad u kala saari lahayd isbeddelka File iyo cidda samaysay?
Dooro Space ama xaraf cusub. Akhri labada Digest iyo inta Bits ee kala duwan.
Laba File oo kala weyn marka SHA-256 la mariyo maxaa dherer isku mid ah yeelanaya?|Files|Digests|Magacyada|1|SHA-256 mar walba wuxuu soo saaraa 256 Bits.
Digest:Natiijada Hash Function.|Collision:Laba Input oo kala duwan oo bixiya isla Digest.|SHA-256:Hash Function soo saara 256 Bits.
~
HMAC & Authenticity|Shared Secret|Message Tag|Replay|HMAC Verifier|4
Kala saar farriin sax ah iyo farriin cusub oo aan hore loo aqbalin.
Portal-ka iyo adeegga Receipt-ka ayaa wadaaga Secret Key. Portal-ku wuxuu dirayaa R7 iyo tirada 12 oo ah Sequence Number. Adeeggu wuxuu rabaa inuu hubiyo in xogtu sidoodii u timid oo uu diray qof Key-ga haya.|Hash caadi ah qof kasta ayaa xisaabin kara. HMAC wuxuu isku daraa Secret Key iyo farriinta isagoo adeegsanaya Hash Function qaab la qeexay.
Adeegga diraya wuxuu ku xisaabiyaa Tag dhammaan Bytes-ka R7/12. Kan helaya wuxuu isla Key-ga ku hubiyaa Tag-ga iyo Bytes-ka uu helay. Haddii 12 loo beddelo 13, Tag-gii hore ma ansaxayo.|Labada adeeg waa inay ku heshiiyaan sida xogta loo qoro. Hal Space oo dheeraad ah ayaa beddeli kara natiijada.
Farriintii saxda ahayd oo mar kale timid weli waxay leedahay Tag sax ah. Replay waxaa lagu garan karaa iyadoo la xasuusto Sequence Numbers hore loo aqbalay oo la hubiyey.|Labada dhinacba Key-ga ayay hayaan. Haddii midkood farriinta sameeyey, HMAC kaligiis ma kala caddeyn karo labadooda. Farriinta lafteeduna way muuqan kartaa.
Maxaa dhacaya haddii Sequence Number aan lagu darin HMAC?|Maxaad kaydin lahayd si aad u garato Replay?
Dooro farriin cusub, mid la beddelay ama mid soo noqotay. Kala eeg Tag iyo go’aanka adeegga.
Tag sax ah ayaa la helay markii labaad. Maxaa la hubiyaa?|Dhererka Email-ka|Midabka UI-ga|Sequence Number hore loo aqbalay|2|Tag sax ahi kaligiis ma xaqiijiyo in farriintu cusub tahay.
HMAC:Hab farriin loogu xaqiijiyo Hash Function iyo Secret Key.|Replay:Dib u gudbinta farriin hore.|Tag:Qiime lagu hubiyo saxnaanta xogta la daboolay.
~
Password Hashing & Salt|Two Accounts|Salt|Work Factor|Salt Comparison|5
Sharax sababta laba Account oo isla Password leh ay u yeelan karaan natiijooyin kala duwan.
Labada Account ee tusaalaha waxay doorteen Password isku mid ah. Haddii isla habkii iyo isla xogtii lagu xisaabiyo, natiijadu way is waafaqaysaa. Sidee ayaa Account walba loogu yeelaa xisaab u gaar ah?|Salt waa qiime gaar ah oo si Random ah loogu sameeyo Password kasta marka la kaydinayo.
Password Hashing Function waxay qaadataa Password, Salt iyo dejimaha shaqada. Natiijada, Salt-ka iyo dejimaha ayaa la kaydiyaa. Markii Login la sameeyo, isla Salt-kii ayaa loo adeegsadaa hubinta.|Salt-ku wuu muuqan karaa. Waxa uu kala soocaa xisaabaha, sidaas darteed lama adeegsan karo hal xisaab oo hore loo diyaariyey dhammaan Accounts-ka.
Work Factor wuxuu maamulaa kharashka xisaab walba. Argon2id wuxuu adeegsan karaa waqti iyo Memory labadaba. Waxaa muhiim ah in la cabbiro awoodda Server-ka iyo culayska Login-ka.|Lab-ku wuxuu tusayaa PBKDF2 oo Browser-ku taageero. Tirada wareegyada oo yar waxaa loogu talagalay casharkan oo keliya. Adeeg dhab ah u raac hagaha OWASP iyo Library-ga aad dooratay.
Maxaa Salt-ka loogu kaydiyaa natiijada agteeda?|Haddii Password la beddelo maxaa Salt cusub loogu baahan yahay?
Dooro Salt isku mid ah iyo laba kala duwan. Password-ka tijaabada ah iyo wareegyadu waa isku mid.
Maxaa loogu talagalay Salt?|In xisaab walba loo kala sooco|In Password-ka dib loo akhriyo|In la yareeyo dhererka Password-ka|0|Salt gaar ahi wuxuu kala saaraa natiijooyinka Password isku mid ah.
Salt:Qiime gaar ah oo lala xisaabiyo Password.|Work Factor:Dejin saameysa shaqada loo baahan yahay.|PBKDF2:Hab Key looga soo saaro Password iyadoo xisaab lagu celcelinayo.
~
AES-GCM|Private Record|Ciphertext|Validation|Sealed Receipt|6
Kala saar xogta qarsoon iyo hubinta in aan xogta la beddelin.
Receipt-ka waxaa ku qoran faahfaahin u gaar ah ardayga. Jaamacaddu waxay doonaysaa in qofkii hela File-ka uusan akhrin karin, isla markaana isbeddel aan la oggolayn la ogaan karo.|Symmetric Encryption waxaa lagu adeegsadaa hal Secret Key oo lagu sameeyo Encryption iyo Decryption. Cidda haysata Key-gaas waxay awood u leedahay labada hawlood.
AES waa Block Cipher ku shaqeeya qaybo 128 Bits ah. AES-256 wuxuu adeegsanayaa Key dhererkiisu yahay 256 Bits. Labada tiro waxay tilmaamayaan laba shay oo kala duwan.|GCM waa Mode u oggolaanaya AES inuu soo saaro Ciphertext iyo Authentication Tag. Waxaa kale oo loo baahan yahay IV gaar u ah hawshan marka isla Key la adeegsanayo.
Marka la furayo, Library-gu wuxuu u baahan yahay Key, IV, Ciphertext, Tag iyo xog kasta oo dheeraad ah oo lagu xiray. Haddii hubintu fashilanto waa in Application-ku joojiyaa isticmaalka natiijada.|Khaladkaas waxaa keeni kara File dhaawacmay ama Key aan sax ahayn. Kaligiis ma sheego sababta ama cidda wax beddeshay.
Maxay ku kala duwan yihiin 128 iyo 256 halkan?|Maxaad ardayga u soo bandhigi lahayd haddii hubintu fashilanto?
Isku day Key sax ah, Key kale iyo Ciphertext wax laga beddelay. Fiiri goorta Plaintext la soo celiyo.
Goorma ayaa la isticmaali karaa Plaintext-ka?|Marka File-ku furmo|Marka Tag la xaqiijiyo|Marka IV la akhriyo|1|AEAD waa in uu xaqiijiyaa xogta ka hor inta Application-ku adeegsan.
AES:Block Cipher adeegsada Secret Key.|Ciphertext:Xogta la mariyey Encryption.|AEAD:Hab qariya xogta isla markaana xaqiijiya saxnaanteeda iyo xog kale oo la raaciyey.
~
Nonce & IV|Same Receipt|Unique IV|Key Scope|Nonce Ledger|6
Go’aami goorta isku darka Key iyo IV loo oggol yahay AES-GCM.
Laba nuqul oo R7 ah ayaa maanta la kaydinayaa. Isla Key ayaa loo qoondeeyey. Maxaa la beddelaa marka nuqulka labaad la gelinayo Encryption?|Nonce waa qiime la rabo in hal mar loo isticmaalo ujeeddo cayiman. AES-GCM wuxuu u baahan yahay in IV aanu ku soo noqon isla Key marka Encryption cusub la samaynayo.
Haddii isla Key iyo IV lagu celiyo AES-GCM, isla Keystream ayaa soo noqon kara, waxaana dhaawacmi kara Confidentiality iyo awoodda lagu kalsoonaan karo Tag-ga. IV badanaa waxaa lagu kaydiyaa Ciphertext agtiisa.|Lab-ku wuxuu matalaa 96-bit IV isagoo muujinaya tirada ugu dambaysa oo keliya. Diiwaanka waxaa hore ugu jira K1 iyo 07. Raadi labadan qiime oo wada jira.
Laba Server oo isla Key wadaaga oo mid walba tirinta eber ka bilaabo waxay dooran karaan IV isku mid ah. Xalku wuxuu u baahan yahay qorshe kala soocaya qaybta Server kasta iyo ilaalinta tirinta marka dib loo bilaabo.|Dib u akhrinta File hore waxay u baahan tahay IV-giisii. Xeerku wuxuu khuseeyaa Encryption cusub. K2 halkan waa Key madax bannaan oo cusub.
Maxaa dhacaya haddii Counter uu ku noqdo eber?|Sidee u kala saari lahayd File la furay iyo mid mar labaad la qoray?
Isku day saddexda lammaane. Lab-ku wuu joojinayaa isku darka hore loo adeegsaday.
K1 iyo 07 hore ayaa loo adeegsaday. Maxaa la dooran karaa isla K1?|07 mar kale|07 oo magac cusub leh|08 oo aan hore loo adeegsan|2|IV waa inuu ku cusub yahay Key-gaas.
Nonce:Qiime hal mar loo isticmaalo xaalad la qeexay.|IV:Qiime bilow ah oo shuruudihiisu ku xiran yihiin Mode-ka.|Counter:Tiro nidaam go’an loo kordhiyo.
~
Authenticated Metadata|Visible Label|AAD|Context|Record Binding|6
Isticmaal AAD si aad Receipt ugu xirto Record-kii loogu talagalay.
Database-ku wuxuu leeyahay laba Records oo kala ah R7 iyo R8. Server-ku wuxuu u baahan yahay inuu arko ID-ga si uu u helo Record sax ah isaga oo aan weli furin faahfaahinta qarsoon.|Additional Authenticated Data ama AAD waa xog qayb ka ah hubinta Tag-ga oo aan lagu dhex qarin Ciphertext-ka.
Marka Receipt la qorayo, Application-ku wuxuu ID-ga R7 u gudbiyaa AES-GCM sida AAD. Marka la akhrinayo, ID-ga la filayo wuxuu ka yimaadaa Record-ka la dalbaday. Library-gu mar kale ayuu u adeegsadaa xaqiijinta.|Haddii Ciphertext iyo Tag laga soo qaado R7 balse lagu furo iyadoo la filayo R8, hubintu way fashilantaa xitaa haddii Key-gu sax yahay.
Haddii Application-ku aqbalo ID kasta oo File-ku sheegto, ma jiro xiriir madax bannaan oo uu ku hubiyo in File-ku ku jiro meeshiisii. Waa muhiim halka laga helayo qiimaha la filayo.|AAD wuu muuqan karaa. Xog ardayga u gaar ah sida natiijada imtixaanka waa inay ku jirtaa qaybta la qariyey.
Maxaa loo muujin karaa balse aan la oggolayn in la beddelo?|Maxaa dhacaya haddii ID-ga laga akhriyo File-ka oo keliya?
Ku fur isla File-ka adigoo filaya R7, R8 ama AAD madhan. Isbarbar dhig jawaabaha.
Maxaa ku habboon AAD marka ID-gu muuqan karo?|Record ID la filayo|Secret Key|Password|0|ID-ga muuqda waxaa lagu xiri karaa xogta qarsoon iyadoo Tag la hubinayo.
AAD:Xog muuqan karta oo qayb ka ah xaqiijinta AEAD.|Metadata:Xog qeexaysa xog kale.
~
RSA & Key Pairs|Two Keys|RSA-OAEP|Hybrid Encryption|Key Pair Lab|7
Kala saar Key-ga lagu soo diri karo xog qarsoon iyo kan lagu furo.
Waaxda diiwaangelintu waxay rabtaa in xarumo badan u soo diraan xog iyadoon xarun walba la siin awood ay ku akhrido farriimaha kuwa kale. Public Key Cryptography wuxuu adeegsadaa laba Keys oo xiriir xisaabeed leh.|Public Key waa la qaybin karaa. Private Key waxaa ilaaliya qaataha. Waa in marka hore la hubiyaa in Public Key dhab ahaan leeyahay qaataha loogu talagalay.
RSA wuxuu ku salaysan yahay xisaab leh Modulus. Tusaale ahaan 17 mod 5 waa 2, oo ah inta soo hartay ka dib qaybinta. RSA wuxuu ku shaqeeyaa tirooyin aad u waaweyn iyo awood u qaadis lagu xaddiday Modulus.|RSA-OAEP wuxuu ku daraa Encoding leh Randomness ka hor hawsha RSA. Sababtaas awgeed isla farriin laba jeer la diro waxay bixin kartaa laba Ciphertext oo kala duwan.
RSA-OAEP wuxuu leeyahay xad dherer. RSA 2048 iyo SHA-256 waxay qaadi karaan ugu badnaan 256 − 2 × 32 − 2 oo ah 190 Bytes. Habka Hybrid Encryption waxaa File-ka lagu qariyaa AES halka Key-ga yar si gaar ah loo ilaaliyo.|Qof kasta oo hela Public Key wuxuu u soo diri karaa xog. In xog la furi karo kaligeed ma caddaynayso cidda dirtay.
Maxaa keenaya in Public Key lagu kalsoonaado?|Kee loo adeegsan lahaa File dhan oo 5 MB ah?
Dooro Private Key-ga waaxda ama mid kale. Sug inta Browser-ku abuuro labada Key Pair.
Kee ayaa loo baahan yahay si loo furo RSA-OAEP?|Public Key kasta|Private Key u dhigma|File name|1|Private Key-ga qaataha ayaa la jaanqaadaya Public Key-gii la isticmaalay.
Public Key:Key la wadaagi karo oo lahaanshihiisa la xaqiijiyo.|Private Key:Key ay tahay in uu ilaaliyo milkiiluhu.|Hybrid Encryption:Hab isku dara Symmetric iyo Public Key Cryptography.
~
Diffie-Hellman & ECDH|A Shared Value|Remainders|Identity|Shared Secret Lab|3
Xisaabi tusaale Diffie-Hellman oo faham sababta aqoonsi loo baahan yahay.
Sidee laba dhinac u gaari karaan isla Secret iyagoo aan si toos ah isu dirin Secret-kaas? Tusaale yar ku bilow 23 iyo 5 oo ay labada dhinac isla og yihiin. Mid wuxuu si gaar ah u hayaa 6, kan kalena 15.|Qofka koowaad wuxuu diraa 5⁶ mod 23 oo ah 8. Kan labaad wuxuu diraa 5¹⁵ mod 23 oo ah 19. Tirooyinkan yaryar waxaa loo adeegsadaa fahamka xisaabta oo keliya.
Dhinaca koowaad wuxuu xisaabiyaa 19⁶ mod 23 oo ah 2. Dhinaca kale wuxuu helaa 8¹⁵ mod 23 oo isaguna ah 2. Labaduba waxay gaareen 5 oo loo qaaday 6 × 15 ka dibna laga qaaday inta ka hartay marka loo qaybiyo 23.|ECDH wuxuu adeegsadaa xisaab ku dhisan Elliptic Curves. Lab-ka labaad wuxuu adeegsanayaa P-256. Labada dhinacba waxay isku daraan Private Key-gooda iyo Public Key-ga dhinaca kale.
Isku ekaanshaha Secret-ku ma sheegayo cidda dhinaca kale joogta. Protocol sida TLS ayaa ku xira isdhaafsigan aqoonsi la xaqiijiyey.|Protocol-ku wuxuu adeegsadaa Key Derivation Function sida HKDF si uu uga soo saaro Keys kala ujeeddo ah. Lab-ku wuxuu isbarbar dhigayaa natiijada hore oo keliya.
Maxaa si furan loo diray xisaabta yar?|Haddii Public Key-ga qaataha aan la hubin, maxaa weli shaki ku jira?
Ka bilow xisaabta 23. U gudub ECDH oo eeg in labada dhinac ay isku natiijo heleen.
Maxay labada dhinac ka heleen xisaabtii yarayd?|8|19|2|2|19⁶ iyo 8¹⁵ labaduba marka 23 loo qaybiyo waxaa soo hara 2.
ECDH:Hab laba dhinac ku gaaraan Secret isku mid ah iyagoo adeegsanaya Elliptic Curves.|HKDF:Hab ku salaysan HMAC oo laga soo saaro Keys ujeeddooyin kala duwan leh.
~
Digital Signatures|Official Receipt|Signing|Verification|Signature Desk|3
Hubi Receipt adigoo kala saaraya saxnaanta farriinta iyo kalsoonida Key-ga.
Ardaygu wuxuu rabaa inuu Receipt tuso waax kale. Haddii waax kasta la siiyo HMAC Key isku mid ah, waax kasta waxay awoodi lahayd inay soo saarto Tag sax ah.|Digital Signature wuxuu kala saaraa awoodda lagu saxiixo iyo awoodda lagu hubiyo. Waaxda bixisa Receipt ayaa haysa Private Key. Waaxaha kale waxay heli karaan Public Key.
Lab-ku wuxuu ku saxiixayaa R7/paid isagoo adeegsanaya ECDSA iyo SHA-256. Verify wuxuu helayaa Public Key, Signature iyo Bytes-ka la hubinayo. Haddii hal xaraf is beddelo, Signature-kii hore ma waafaqayo xogta cusub.|Qofka akhriyaya farriinta uma baahna inuu furo wax qarsoon. Haddii loo baahan yahay Confidentiality waxaa loo qorsheeyaa Encryption gaar ah.
Haddii File iyo Public Key labadaba laga helo isla Email aan la hubin, Signature sax ahi wuxuu caddaynayaa xiriir xisaabeed oo keliya. Ka hel Key-ga waaxda diiwaan la xaqiijiyey.|Receipt hore oo sax ahaa waa la soo bandhigi karaa mar kale. Hubi waqtiga, ID-ga iyo xaaladda lacag bixinta hadda jirta.
Maxay waaxda hubinaysa u awoodi weyday inay saxiixdo?|Yaa kuu xaqiijiyey in Key-gu yahay kii jaamacadda?
Isbarbar dhig farriinta saxda ah, mid la beddelay iyo Public Key kale.
Maxaa ardaygu u baahan yahay si uu u hubiyo Signature?|Public Key la xaqiijiyey|Private Key-ga jaamacadda|AES Key cusub|0|Public Key lagu kalsoon yahay ayaa lagu hubiyaa Signature.
Digital Signature:Caddayn xisaabeed lagu hubiyo xog iyo Key saxiixay.|ECDSA:Algorithm loogu talagalay Digital Signatures oo adeegsanaya Elliptic Curves.
~
Certificates & PKI|Portal Identity|Trust Chain|Hostname|Certificate Review|8
Sharax saddex hubin oo kala duwan oo Browser-ku sameeyo marka uu la xiriirayo Portal.
Waxaad furtay portal.example. Server-ku wuxuu kuu soo bandhigay Public Key. Sidee Browser-ku u ogaanayaa in Key-gaasi ku xiran yahay magaca aad dalbatay?|Certificate waa xog la saxiixay oo isku xirta Public Key iyo aqoonsi sida DNS Name. Certificate Authority ama CA ayaa saxiixi karta Certificate-ka.
Browser-ku wuxuu raadiyaa jid xiriiriya Certificate-ka Server-ka, Intermediate CA iyo Trust Anchor uu hore ugu kalsoonaa. Wuxuu hubiyaa Signatures iyo xeerarka jidkaas. Root cusub laguma aamino oo keliya inuu Server-ku soo diray.|Waxaa kale oo la hubiyaa waqtiga ansaxnimada iyo in magaca la dalbaday uu waafaqo Subject Alternative Name. portal.example iyo files.example waa laba magac oo kala duwan.
Haddii Certificate waqtigiisu sax yahay balse magaca khaldan yahay, aqoonsigii aad dalbatay weli lama xaqiijin. Jooji gudbinta xogta oo dib u hubi URL-ka iyo dejinta Certificate-ka.|Lab-ku wuxuu soo koobayaa saddex hubin. TLS waxa kale oo uu u baahan yahay caddayn muujinaysa in Server-ku haysto Private Key ku habboon. Certificate sax ah kaligiis ma qiimeeyo tayada waxa ku qoran bogga.
Yaa go’aamiyey Trust Anchor-ka?|Maxaa qaldan haddii files.example uu bixiyo Certificate u gaar ah portal.example?
Dooro tusaale. Akhri SAN, waqtiga iyo jidka kalsoonida. Dhammaan magacyadu waa tusaalooyin.
Certificate-ku waa ansax laakiin SAN waxa ku jira oo keliya files.example. Ma u shaqaynayaa portal.example?|Haa, isku CA ayay leeyihiin|Haa, haddii waqtigu sax yahay|Maya, magaca ma waafaqo|2|Magaca la dalbaday ayaa loo baahan yahay inuu waafaqo aqoonsiga la xaqiijiyey.
Certificate:Xog la saxiixay oo Public Key ku xirta aqoonsi.|Trust Anchor:Meel laga bilaabo kalsooni hore loo dejiyey.|SAN:Qayb Certificate ka mid ah oo lagu qori karo DNS Names.
~
TLS 1.3 Handshake|ClientHello|Server Proof|Application Data|Handshake Timeline|9
Raac TLS 1.3 marka Browser-ku booqanayo Portal markii ugu horreysay.
Module 04 wuxuu sharxay sida Network-ku u gaarsiiyo xogta Server. Maxaa ilaaliya Request-ka GET /receipt? Tusaalahan waxaan raacaynaa TLS 1.3 oo wata Certificate iyo ECDHE, iyada oo aan dib loo adeegsan Session hore.|Browser-ku wuxuu diraa ClientHello oo wata fursadaha uu taageero iyo Key Share. Server-ku wuxuu ku jawaabaa ServerHello oo qeexaya xulashadiisa iyo Key Share-kiisa.
Labada dhinac waxay xisaabiyaan Shared Secret, ka dibna waxay ka soo saaraan Handshake Keys iyagoo adeegsanaya HKDF iyo raadkii farriimaha la is dhaafsaday. Farriimaha xiga ee Handshake-ka waa la qariyaa.|Server-ku wuxuu soo diraa EncryptedExtensions, Certificate, CertificateVerify iyo Finished. CertificateVerify wuxuu saxiix ku xiraa wixii la is dhaafsaday. Finished wuxuu hubiyaa raadkii wada hadalka iyadoo la adeegsanayo Key laga soo saaray Secret-ka.
Browser-ku wuxuu hubiyaa aqoonsiga iyo caddaymaha ka hor inta uusan dirin Finished iyo Request-ka. Application Data waxaa ilaaliya Traffic Keys u gaar ah jihada xogtu u socoto.|TLS wuxuu ilaalinayaa jidka labada daraf u dhexeeya. Marka Portal-ku akhriyo Request-ka oo uu ku qoro Log, maamulka Log-gaasi waa arrin kale oo u baahan xeerar u gaar ah.
Goormay suurtagal noqotay in la qariyo farriimaha Handshake-ka?|Haddii Receipt dhan lagu qoray Log, TLS ma qarinayaa halkaas?
Raac afarta marxaladood. Eeg waxa muuqda iyo goorta GET la diri karo.
Maxaa muujinaya in Server-ku hayo Signing Key ku habboon?|ClientHello|CertificateVerify|IP Address|1|CertificateVerify wuxuu saxiix ku xiraa wada hadalka iyo aqoonsiga Server-ka.
Key Share:Qiime la wadaago si loo sameeyo Shared Secret.|Transcript:Taxanaha farriimaha ay labada dhinac tixraacayaan.|Traffic Key:Key ilaaliya xogta loo diro jiho cayiman.
~
Key Rotation & Recovery|Two Versions|Migration|Retirement|Rotation Planner|10
Diyaari beddelka Key adigoon lumin awoodda lagu soo celinayo xogtii hore.
Jaamacaddu waxay R7 iyo R8 ku qarisay K1. Maanta waxay bilowday K2. Ma tirtiri kartaa K1 isla marka K2 shaqeeyo? Ka hor intaadan jawaabin, raadi Key ID-ga loo qoray File kasta iyo Backup kasta.|Key Rotation waa u guurid Key cusub. Xogtii hore si otomaatig ah uguma wareegto K2.
Tusaalahan K2 ayaa loo adeegsadaa qoraallada cusub. K1 waxaa loo oggol yahay oo keliya furitaanka xogtii hore iyadoo gelitaankiisa la xaddiday. File kasta waa la furaa, waxaa lagu qariyaa K2 iyo IV cusub, dabadeed waa la xaqiijiyaa.|Haddii xogtu badan tahay, Envelope Encryption wuxuu kala saari karaa Data Encryption Key iyo Key Encryption Key. Mararka qaarkood waxaa markaas la beddeli karaa ilaalinta Key-ga xogta iyada oo aan File-ka oo dhan dib loo qorin.
Soo celinta Backup hore ku tijaabi meel gaar ah. Diiwaangeli nuqullada weli ku tiirsan K1 iyo muddada loo baahan yahay. Ka hor tirtirid hubi inay dhammaadeen ku tiirsanaantii hore iyo shuruudihii haynta xogta.|Tusaalahan waa beddel qorshaysan. Haddii K1 la tuhmo inuu bannaanka u baxay, waxaa kale oo loo baahan yahay Incident Response iyo qiimaynta wixii hore u dhacay.
Sidee loo helayaa Key ku habboon File kasta?|Haddii dhammaan Files-ka hadda jira ay isticmaalaan K2, maxaa weli K1 ugu baahan kara?
U gudub marxalad kasta. Raadi goorta Backup lagu soo celin karo K2 oo keliya.
Maxaa muhiim ah ka hor inta aan K1 la tirtirin?|Hubinta dhammaan nuqullada iyo Restore|Magac cusub oo File-ka loo bixiyo|In K2 la abuuray oo keliya|0|Backup ku tiirsan K1 lama furi karo haddii K1 la waayo.
Key Rotation:U guurista Key cusub si qorshaysan.|Key ID:Aqoonsi tilmaama Key ama Version.|Envelope Encryption:Hab Key xogta ilaaliya lagu ilaaliyo Key kale.`.split('\n~\n').map(block=>{
 const [head,obj,intro,process,analysis,prompts,tip,quiz,terms]=block.split('\n')
 const [title,...h]=head.split('|'),ref=secRef+Number(h.pop()),[q,a,b,c,key,why]=quiz.split('|')
 const lesson=lessons.push([title,obj,intro,process,analysis,h[3],'','',q,[a,b,c].join('|'),Number(key),why,ref])-1
 reflections.push(prompts.split('|'))
 return {h,tip,terms:terms.split('|').map(t=>[...t.split(':'),lesson])}
})
const secChoices=['R|R7|R7A','0000|0011|1000|1111','4 bits|6 bits|8 bits','R7|R7 + Space|R8','Original|Changed|Repeated message','Same salt|New salt','Correct key|Other key|Changed data','K1 + 07|K1 + 08|K2 + 07','R7|R8|Empty','Registrar|Other office','Mod 23|ECDH','Original|Changed|Other key','Valid|Wrong name|Expired|Unknown CA','ClientHello|ServerHello|Server proof|Request','Switch|Migrate|Restore test']
let secPick=0,secRun=0,secCache={}
function secReset(){secPick=0;secCache={};secRun++}
function secSelect(k){secPick=k;draw()}
function secLab(j){return '<p>'+secCourse[j].tip+'</p><div class="switches">'+secChoices[j].split('|').map((v,k)=>btn('secSelect('+k+')',v,'outline '+(secPick===k?'active':''))).join('')+'</div>'+btn('secReset();draw()','Reset')+'<p class="note">Xogta tijaabadu waxay ku jirtaa Browser-kan oo keliya. Reset wuxuu kuu bilaabayaa tijaabo cusub.</p>'}
function secScene(j,k){
if(k===3)return '<div class="webConsole seal" id="seal" role="status" aria-live="polite">Sug inta xisaabtu dhammaanayso…</div>'
const h=secCourse[j].h,spots=[[136,260],[380,147],[624,260]],hue=[gold,'#7de6be','#acbfff'][j%3]
let art=cloud(60,108,.68)+cloud(578,87,.72)+cable(...spots[0],...spots[1])+cable(...spots[1],...spots[2])
const card=rect(-50,-101,100,108,cream,8)+rect(-36,-86,72,19,hue,4)+txt(0,-72,['R7','0101','2ⁿ','SHA-256','R7/12','Salt','R7','IV','R7','RSA','ECDH','R7','SAN','Hello','K1'][j],14)+rep(4,t=>rect(-34,t*13-56,[66,48,58,34][t],4,ink))
const lock=path('M-24 -50 V-80 A24 24 0 0 1 24 -80 V-50','none','stroke-width="12"')+rect(-45,-64,90,70,hue,10)+circ(0,-37,10,ink)+rect(-4,-37,8,23,ink)
const chipArt=rep(3,t=>box(0,-18-t*25,63,23,t===2?hue:cream,'#91abdf','#637bb1'))+txt(0,-62,['UTF-8','⊕','× 2','256','HMAC','KDF','AES','IV','AAD','OAEP','mod','Sign','CA','TLS','K2'][j],17)
const badge=path('M0 -110L48 -92V-53Q48 -14 0 7Q-48 -14 -48 -53V-92Z',hue)+path('M-22 -54L-5 -37L24 -71','none','stroke-width="9"')
return svg(art+spots.map(([x,y],z)=>g(x,y,base(88,k===z)+'<g class="float">'+[card,chipArt,[6,9,13].includes(j)?lock:badge][z]+'</g>')+label(x,y+86,h[z],k===z)).join('')+label(380,430,k===4?'Knowledge Check':escWeb(lessons[j+75][0]),false))
}
const secBytes=s=>new TextEncoder().encode(s),secHex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join(''),secRand=n=>crypto.getRandomValues(new Uint8Array(n))
async function secResult(j,k,cache){
const c=globalThis.crypto?.subtle, data=secBytes('R7'),opt=secChoices[j].split('|')[k],bin=(v,n)=>v.toString(2).padStart(n,'0'),hex=secHex
if([3,4,5,6,8,9,10,11].includes(j)&&!c&&!(j===10&&!k))return ['Secure Context',['Web Crypto','Unavailable'],'Ku fur HTTPS ama localhost si Browser-ku u oggolaado Web Crypto.']
if(j===0){let s=btoa(opt);return ['Base64',['UTF-8',Array.from(secBytes(opt),v=>bin(v,8)).join(' ')],['6-bit groups',Array.from(secBytes(opt),v=>bin(v,8)).join('').padEnd((k+2)*6,'0').match(/.{6}/g).join(' ')],['Encoded',s],['Decoded',atob(s)],'Decode wuxuu soo celiyey qoraalka iyadoo aan Key loo baahnayn.']}
if(j===1){let m=parseInt(opt,2);return ['XOR',['Input','0101'],['Mask',opt],['First XOR',bin(5^m,4)],['Second XOR',bin(5^m^m,4)],'Meel kasta oo Mask-ku ka yahay 1 laba jeer ayaa la rogay.']}
if(j===2){let l=4+2*k;return ['Keyspace',['4 bits','16',16],['6 bits','64',64],['8 bits','256',256],['Sample · '+opt,bin(secRand(1)[0]%(2**l),l)],'Dhererka Bar kasta wuxuu u dhigmaa tirada qiimayaasha suurtagalka ah. Labadii Bits ee lagu daro waxay tirada ku dhuftaan afar.']}
if(j===3){let [x,y]=await Promise.all(['R7',['R7','R7 ','R8'][k]].map(t=>c.digest('SHA-256',secBytes(t))));let d=new Uint8Array(x).reduce((v,a,l)=>v+bin(a^new Uint8Array(y)[l],8).replaceAll('0','').length,0);return ['SHA-256',['R7',hex(x)],[opt,hex(y)],['Changed bits',d+' / 256',d],d?'Bytes-ku way kala duwan yihiin. Farqiga Digest-ku ma sheego halka qoraalku iska beddelay.':'Labada Input waa isku mid.']}
if(j===4){let key=await(cache.mac??=c.generateKey({name:'HMAC',hash:'SHA-256'},false,['sign','verify'])),tag=await c.sign('HMAC',key,secBytes('R7/12')),msg=k===1?'R7/13':'R7/12',ok=await c.verify('HMAC',key,tag,secBytes(msg));return ['HMAC',['Received',msg],['Tag',hex(tag)],['Verification',ok?'Valid':'Invalid'],['Seen before',k===2?'Yes':'No'],!ok?'Jooji. Tag-gu ma waafaqo farriinta.':k===2?'Diid. Lambarka 12 hore ayaa loo aqbalay.':'Aqbal oo xasuuso lambarka 12.']}
if(j===5){let key=await c.importKey('raw',secBytes('class-example'),'PBKDF2',false,['deriveBits']),a=cache.salt??=secRand(16),b=k?(cache.other??=secRand(16)):a,derive=async salt=>hex(await c.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:1000,salt},key,256));return ['PBKDF2 · 1,000 rounds',['Salt A',hex(a)],['Result A',await derive(a)],['Salt B',hex(b)],['Result B',await derive(b)],'Tijaabo keliya. Wareegyadan yar ha u adeegsan Password dhab ah.']}
if(j===7)return ['IV register',['Used','K1 + 07'],['Candidate',opt],['Decision',k?'Available':'Blocked'],['Isku darkani hore ayuu u jiray.','08 waa ku cusub yahay K1.','K2 waa Key kale oo madax bannaan.'][k]]
if(j===6||j===8){
const gen=()=>c.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
const {key,params,blob}=await(cache.seal??=(async()=>{let key=await gen(),params={name:'AES-GCM',iv:secRand(12),additionalData:secBytes(j===8?'R7':'')};return {key,params,blob:await c.encrypt(params,key,secBytes('R7/paid'))}})())
let buf=new Uint8Array(blob.slice(0)),aad=j===8&&k!==2?opt:'',res
if(j===6&&k===2)buf[0]^=1
let openKey=j===6&&k===1?await gen():key
try{res=new TextDecoder().decode(await c.decrypt({...params,additionalData:secBytes(aad)},openKey,buf))}catch(e){if(e.name!=='OperationError')throw e}
return ['AES-256-GCM',['IV',hex(params.iv)],[j===6?'Key':'Expected AAD',j===6?(k===1?'K2':'K1'):aad||'∅'],['Ciphertext',hex(buf.slice(0,-16))],['Tag',hex(buf.slice(-16))],['Plaintext',res||'Rejected'],res?'Tag-gu waa sax. Hadda xogta waa la adeegsan karaa.':'Hubintu way fashilantay. Lama soo bandhigin Plaintext.']}
if(j===9){
const rsa={name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},pair=()=>c.generateKey(rsa,false,['encrypt','decrypt']),p=await(cache.rsa??=pair()),v=await(cache.rsaData??=c.encrypt('RSA-OAEP',p.publicKey,data)),q=k?await(cache.other??=pair()):p
let out
try{out=new TextDecoder().decode(await c.decrypt('RSA-OAEP',q.privateKey,v))}catch(e){if(e.name!=='OperationError')throw e}
return ['RSA-OAEP',['Public Key','Registrar'],['Ciphertext · first 16 bytes',hex(v).slice(0,32)+'…'],['Private Key',opt],['Result',out||'Rejected'],out?'Labada Keys waxay ka tirsan yihiin isla Key Pair.':'Private Key-ga kale ma furi karo Receipt-kan.']}
if(j===10){
if(!k)return ['Diffie-Hellman',['Public values','p = 23   g = 5'],['A → B','5⁶ mod 23 = '+5**6%23],['B → A','5¹⁵ mod 23 = '+5**15%23],['Shared value',Number(19n**6n%23n)+' = '+Number(8n**15n%23n)],'Tirooyinkani waa tusaale waxbarasho. Dooro ECDH si aad u tijaabiso P-256.']
let pair=()=>c.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']),[a,b]=await Promise.all([pair(),pair()]),derive=async (x,y)=>hex(await c.deriveBits({name:'ECDH',public:y.publicKey},x.privateKey,256)),x=await derive(a,b),y=await derive(b,a)
return ['ECDH · P-256',['A · first 8 bytes',x.slice(0,16)+'…'],['B · first 8 bytes',y.slice(0,16)+'…'],['Full comparison',x===y?'Match':'Mismatch'],'Waxaad aragtaa bilowga muunadda keliya. Dhammaan 32 Bytes ayaa la isbarbar dhigay. Ha soo bandhigin Secret dhab ah.']}
if(j===11){
const alg={name:'ECDSA',hash:'SHA-256'},pair=()=>c.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']),p=await(cache.sign??=pair()),sig=await(cache.sig??=c.sign(alg,p.privateKey,secBytes('R7/paid'))),q=k===2?await(cache.other??=pair()):p,msg=k===1?'R8/paid':'R7/paid',ok=await c.verify(alg,q.publicKey,sig,secBytes(msg))
return ['ECDSA · P-256',['Message',msg],['Signature',hex(sig)],['Public Key',k===2?'Other':'Registrar'],['Verification',ok?'Valid':'Invalid'],ok?'Xogtu waxay waafaqdaa Signature-ka iyo Public Key-ga.':'Hubi Bytes-ka la helay iyo Public Key-ga laga soo xigtay diiwaanka.']}
if(j===12)return ['Certificate · Simulation',['Requested','portal.example'],['SAN',k===1?'files.example':'portal.example'],['Time check',k===2?'Expired':'Valid'],['Chain',k===3?'Untrusted':'Trusted'],['Result',k?'Stop':'Pass'],['Saddexdan hubin way gudbeen.','Magaca SAN kuma jiro magaca la dalbaday.','Waqtiga ansaxnimadu wuu dhammaaday.','Jidku ma gaarayo Trust Anchor la aqoonsan yahay.'][k]]
if(j===13)return ['TLS 1.3 · Simulation',...[['Client → Server','ClientHello + Key Share'],['Server → Client','ServerHello + Key Share'],['Server → Client','EncryptedExtensions · Certificate · CertificateVerify · Finished'],['Client → Server','Finished → GET /receipt']].slice(0,k+1),['Key Share waa muuqdaa. GET weli lama dirin.','Hadda labada dhinac waxay samayn karaan Handshake Keys.','Farriimaha marxaladdan waa qarsoon yihiin. Browser-ku wuxuu hubiyaa Server-ka.','GET waxaa ilaaliya Application Traffic Key. Server-ku wuu akhrin karaa.'][k]]
return ['Key inventory · Simulation',['New files','K2'],['R7 + R8',k?'K2':'K1'],['Backup',k===2?'K2 · restored':'K1'],['K1 dependencies',[3,1,0][k]+' / 3',[256,256/3,0][k]],['Laba File iyo hal Backup ayaa weli u baahan K1.','File-yadii waa la wareejiyey. Backup-kii hore weli wuxuu u baahan yahay K1.','Backup cusub ayaa lagu tijaabiyey K2. Nuqulkii hore muddadiisii way dhammaatay. Hubi oggolaanshaha ka hor tirtiridda K1.'][k]]
}
async function secRender(){
const host=el('seal'),run=++secRun
try{let [title,...rows]=await secResult(i-75,secPick,secCache);if(run!==secRun)return
let note=rows.pop()
host.innerHTML='<h3>'+title+'</h3>'+rows.map(([name,v,w])=>'<div class="secLine"><b>'+name+'</b><code>'+escWeb(v)+'</code>'+(w===undefined?'':'<div><i style="width:'+w/2.56+'%"></i></div>')+'</div>').join('')+'<div class="webOut">'+note+'</div>'
}catch(e){if(run===secRun)host.textContent='Tijaabadu ma dhammaan. Hubi in Browser-ku taageero Web Crypto oo adeegso HTTPS. '+e.name}}
const secCase=[
['The archive','Jaamacaddu waxay heshay Receipt ku qoran Base64. Shaqaaluhu waxay rabaan inay ku kaydiyaan meel ay dad badani akhrin karaan. Sidee xogta gaarka ah loo ilaaliyaa?','Laba jeer mari Base64|Adeegso AES-GCM, Key si gaar ah loo ilaaliyo iyo IV cusub|Beddel magaca File-ka',1,'Base64 qof walba wuu furi karaa. Xogta u qoondee Encryption iyo Access Control.'],
['The issuer','Email-ku wuxuu wadaa R7, Signature iyo Public Key aan hore loo aqoon. Verify wuxuu sheegay Valid. Maxaad hubinaysaa?','Public Key ka xaqiiji diiwaanka rasmiga ah oo dib u hubi Signature|Aqbal Email-ka|Hubi dhererka R7 keliya',0,'Public Key laga soo qaaday isla Email-ka ma caddeeyo inuu yahay kii jaamacadda.'],
['The duplicate','Adeeggu wuxuu helay R7/12 oo HMAC sax ah leh. Log-gu wuxuu muujinayaa in 12 hore loo aqbalay isla Session-kan. Sidee uga hortagaysaa laba lacag bixin?','Cusboonaysii Tag-ga|Mar kale bixi lacagta|Diid Replay oo raadraac Transaction-kii hore',2,'Hubinta cusubnaanta farriinta iyo Tag-gu waa laba go’aan oo kala duwan.'],
['The mismatch','R7 ayaa la codsaday. Archive-ku wuxuu soo celiyey xog ku xiran R8. AES-GCM wuxuu diiday markii R7 loo adeegsaday AAD. Maxaad samaynaysaa?','Tijaabi ID kasta ilaa mid shaqeeyo|Jooji soo bandhigista oo hubi xiriirka Record iyo File|U qaado in Key la xaday',1,'Diidmada waa caddayn in hubintu fashilantay. Sababta gaarka ah weli lama xaqiijin.'],
['The backup','Dhammaan Files-ka hadda jira waxay adeegsadaan K2. Backup ay tahay in lix bilood la hayo ayaa ku xiran K1. Maxaad qorshaynaysaa?','Ilaali K1 oo xaddid adeegsigiisa ilaa nuqulka loo wareejiyo si la xaqiijiyey ama muddadu dhammaato|Tirtir K1 maanta|Ku beddel Key ID qoraal ahaan',0,'Hubi soo celinta Backup iyo shuruudaha haynta xogta ka hor inta aan K1 laga fariisin.']]
function secProject(stage=0){
if(stage===secCase.length){
state.secPass=true;persist();sidebar()
pop('Receipt Audit','<p>Qor halka aad ka xaqiijin lahayd Public Key, sababta R7 loo joojiyey iyo qorshaha aad ku soo celin lahayd Backup. Ha isticmaalin xog qof dhab ah.</p>'+['Identity Evidence','Integrity Checks','Recovery Plan'].map((name,z)=>'<label>'+name+'<textarea rows="3" id="secField'+z+'"></textarea></label>').join('')+btn('saveSecReport()','Download Report','primary')+btn('secProject()','Retry'))
for(let z=0;z<3;z++){let t=el('secField'+z);t.value=state['secField'+z]||'';t.oninput=()=>{state['secField'+z]=t.value;persist()}}return}
let r=secCase[stage]
pop('The Receipt Audit','<small>Decision '+(stage+1)+' / 5</small><progress max="5" value="'+(stage+1)+'"></progress><h3>'+r[0]+'</h3><p>'+r[1]+'</p>'+r[2].split('|').map((t,k)=>btn('secAnswer('+stage+','+k+')',t,'option outline')).join('')+'<div role="status" id="secFeedback"></div>')}
function secAnswer(stage,k){let r=secCase[stage],ok=r[3]===k;el('secFeedback').innerHTML='<p class="hint">'+(ok?'Waad saxday. ':'Ka fiirso mar kale. ')+r[4]+'</p>'+(ok?btn('secProject('+(stage+1)+')',stage===4?'Write Report':'Continue','primary'):'')}
function saveSecReport(){let a=document.createElement('a');a.download='Receipt-Audit.txt';a.href=URL.createObjectURL(new Blob(['Defense · The Receipt Audit\n\n'+['Identity Evidence','Integrity Checks','Recovery Plan'].map((t,k)=>t+'\n'+(state['secField'+k]||'')).join('\n\n')+'\n\nReview\n'+secCase.map(r=>r[4]).join('\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
