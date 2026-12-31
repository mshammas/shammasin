// Tonight's set. `raag` decides the section; order inside a section is the order here.
// Lyrics pages: gm geetmanjusha, m3 m3db, ms msidb (backup), hl hindilyrics4u (yh: where its Hindi image starts). y3 / y: where the words start on m3db / msidb (px). m: title pattern used when importing a lyrics file.
window.SECTIONS = ["Yaman","Des","Pahadi","Darbari","Bilawal","Bhoop","Shivaranjani","Kirwani","Pilu / Kaapi","To confirm","Bhairavi"];
window.SONGS = [
 {id:"innale",m3:"9897",y3:671,t:"Innale Mayangumbol",n:"ഇന്നലെ മയങ്ങുമ്പോൾ",l:"ml",s:"1.5",raag:"Yaman",note:"Yaman Kalyan",film:"Anweshichu Kandethiyilla (1967)",ms:949,y:1182},
 {id:"kadale",m3:"kadale-neelakkadale",y3:619,t:"Kadale (Neelakkadale)",n:"കടലേ നീലക്കടലേ",l:"ml",s:"1.5",raag:"Yaman",note:"Yaman Kalyan",film:"Dweepu (1977)",ms:4142,y:1147,q:"Is this the right Kadale?"},
 {id:"cherupathil",m3:"67719",y3:667,t:"Cherupathil Nammal Randum",n:"ചെറുപ്പത്തിൽ നമ്മൾ രണ്ടും",l:"ml",s:"4.5",raag:"Des",film:"Kappiri Thuruthu (2016)"},
 {id:"ajirooth",gm:"716-aji-rooth-kar-ab-kahan-jaiyega-अजी-रूठकर-अब-कहाँ-जाईयेगा",t:"Aji Rooth Kar Ab",n:"अजी रूठ कर अब",l:"hi",s:"1.5",raag:"Des",film:"Arzoo (1965)",m:"^aa?j+i+ r(u|oo)th"},
 {id:"sausaal",gm:"459-sou-saal-pehle-mujhe-tumse-pyar-सौ-साल-पहले-मुझे-तुमसे-प्यार",t:"Sau Saal Pehle",n:"सौ साल पहले",l:"hi",s:"4.5",raag:"Pahadi",film:"Jab Pyar Kisi Se Hota Hai (1961)",m:"^s(au|ou) sa+l pa?e?hle"},
 {id:"chahoonga",gm:"571-chahunga-main-tujhe-चाहूँगा-मैं-तुझे-साँझ-सवेरे",t:"Chahoonga Main Tujhe",n:"चाहूँगा मैं तुझे",l:"hi",s:"4.5",raag:"Pahadi",film:"Dosti (1964)",m:"^cha+h(oo|u)n?ga ma?e?in tujhe"},
 {id:"aajki",gm:"1045-aaj-ki-raat-mere-dil-ki-आज-की-रात-मेरे-दिल-की-सलामी-ले-ल",t:"Aaj Ki Raat Mere",n:"आज की रात मेरे",l:"hi",s:"4.5",raag:"Pahadi",film:"Ram Aur Shyam (1967)",m:"^aa?j ki ra+t mere"},
 {id:"suruma",m3:"12197",y3:671,t:"Suruma Ezhutiya",n:"സുറുമയെഴുതിയ മിഴികളേ",l:"ml",s:"",raag:"Pahadi",film:"Khadeeja (1967)",ms:937,y:1148},
 {id:"aedil",gm:"18725-ae-dil-hai-mushkil-jeena-yahan-ऐ-दिल-है-मुश्किल-जीना-यहाँ",t:"Ae Dil Hai Mushkil Jeena Yahan",n:"ऐ दिल है मुश्किल जीना यहाँ",l:"hi",s:"4.5",raag:"Pahadi",film:"C.I.D. (1956)",m:"^a+y?e dil hai mushkil je+"},
 {id:"yehdil",gm:"483-ye-dil-tum-bin-kahi-lagta-nahi-ये-दिल-तुम-बिन-कही-लगता-नहीं",t:"Yeh Dil Tum Bin",n:"ये दिल तुम बिन",l:"hi",s:"4.5",raag:"Pahadi",film:"Izzat (1968)",m:"^yeh? dil tum bin"},
 {id:"chaudhvin",gm:"347-chaudavin-ka-chand-ho-चौदहवीं-का-चांद-हो-या-आफताब-हो",t:"Chaudhvin Ka Chand",n:"चौदहवीं का चाँद",l:"hi",s:"4.5",raag:"Pahadi",film:"Chaudhvin Ka Chand (1960)",m:"^chaudh?a?vin ka chand ho"},
 {id:"suhani",gm:"561-suhani-raat-dhal-chuki-सुहानी-रात-ढ़ल-चुकी-ना-जाने-तु",t:"Suhani Raat Dhal Chuki",n:"सुहानी रात ढल चुकी",l:"hi",s:"4.5",raag:"Pahadi",film:"Dulari (1949)",m:"^suha+ni ra+t dhal"},
 {id:"arabi",m3:"12138",y3:719,t:"Arabi Kadaloru Manavalan",n:"അറബിക്കടലൊരു മണവാളൻ",l:"ml",s:"",raag:"Bhoop",note:"Mohanam",film:"Bhargavi Nilayam (1964)",ms:377,y:1232},
 {id:"baharon",hl:"baharo_phool_barsaao_mera_mahboob_aaya_hai",yh:1706,t:"Baharon Phool Barsao",n:"बहारों फूल बरसाओ",l:"hi",s:"",raag:"Shivaranjani",film:"Suraj (1966)",m:"^bah?a+ro+n? ph(oo|u)l"},
 {id:"meradil",gm:"775-mera-dil-ye-pukare-aa-ja-मेरा-दिल-ये-पुकारे-आ-जा",t:"Mera Dil Yeh Pukare Aaja",n:"मेरा दिल ये पुकारे आजा",l:"hi",s:"1.5",raag:"Kirwani",film:"Nagin (1954)",m:"^mera dil yeh? pukare"},
 {id:"zohra",gm:"796-aai-meri-zohra-jabeen-ऐ-मेरी-जोहराजबीं-तुझे-मालूम-नह",t:"Ae Meri Zohra Jabeen",n:"ऐ मेरी ज़ोहरा जबीं",l:"hi",s:"4.5",raag:"Pilu / Kaapi",note:"Pilu",film:"Waqt (1965)",m:"^a+y?[ei] meri zoh?ra"},
 {id:"kayal",m3:"11829",y3:667,t:"Kayalarikath",n:"കായലരികത്ത്",l:"ml",s:"4.5",raag:"Pilu / Kaapi",note:"Kaapi",film:"Neelakkuyil (1954)",ms:1752,y:1099},
 {id:"ehsaan",gm:"1168-ehsan-mere-dil-pe-tumhara-hai-एहसान-मेरे-दिल-पे-तुम्हारा-है",t:"Ehsaan Mere Dil Pe",n:"एहसान मेरे दिल पे",l:"hi",s:"4.5",raag:"To confirm",film:"Gaban (1966)",m:"^e+hsa+n mere dil"},
 {id:"ellarum",m3:"11825",y3:619,t:"Ellarum Chollanu",n:"എല്ലാരും ചൊല്ലണ്",l:"ml",s:"",raag:"To confirm",film:"Neelakkuyil (1954)",ms:1750,y:1083},
 {id:"maanennum",m3:"7198",y3:619,t:"Maanennum Vilikkilla",n:"മാനെന്നും വിളിക്കില്ല",l:"ml",s:"4.5",raag:"To confirm",film:"Neelakkuyil (1954)",ms:1757,y:1066},
 {id:"orukotta",m3:"8316",y3:619,t:"Oru Kotta Ponnundallo",n:"ഒരു കൊട്ട പൊന്നുണ്ടല്ലോ",l:"ml",s:"4.5",raag:"To confirm",film:"Kuttikkuppayam (1964)",ms:8253,y:1083},
 {id:"velukkumbo",m3:"velukkumbol-kulikkuvaan",y3:619,t:"Velukkumbo Kulikkuvan",n:"വെളുക്കുമ്പോൾ കുളിക്കുവാൻ",l:"ml",s:"",raag:"To confirm",film:"Kuttikkuppayam (1964)",ms:8246,y:1040},
 {id:"kandam",m3:"13363",y3:619,t:"Kandam Vachoru Koott",n:"കണ്ടം ബെച്ചൊരു കോട്ട്",l:"ml",s:"4.5",raag:"To confirm",film:"Kandam Becha Kottu (1961)",ms:2023,y:1040},
 {id:"madura",m3:"12015",y3:619,t:"Madura Pathinezhu Kari",n:"മധുരപ്പതിനേഴുകാരി",l:"ml",s:"1.5",raag:"To confirm",film:"Ammaye Kaanaan (1963)",ms:268,y:1066},
 {id:"velli",m3:"12787",y3:667,t:"Velli Chilanga",n:"വെള്ളിച്ചിലങ്കയണിഞ്ഞും",l:"ml",s:"",raag:"To confirm",film:"Kaattuthulasi (1965)",ms:518,y:1066},
 {id:"aalorungi",m3:"7908",y3:667,t:"Aalorungi Arangorungi",n:"ആളൊരുങ്ങി അരങ്ങൊരുങ്ങി",l:"ml",s:"",raag:"To confirm",film:"Ente Mamattikkuttiyammakku (1983)",ms:1430,y:1166},
 {id:"manikya",m3:"maanikkya-malaraaya",y3:462,t:"Manikya Malaraya",n:"മാണിക്യ മലരായ",l:"ml",s:"4.5",raag:"To confirm"},
 {id:"illimulam",m3:"8757",y3:671,t:"Illimulam Kayalile",n:"ഇല്ലിമുളം കാടുകളിൽ",l:"ml",s:"1.5",raag:"Bilawal",note:"Shankarabharanam (Bilawal)",film:"Mudiyanaya Puthran (play)",q:"Is this the right Illimulam?"},
 {id:"chaakara",t:"Chaakara",n:"ചാകര",l:"ml",s:"",raag:"To confirm",q:"Which song? Puthan Valakkare (Chemmeen)?"},
 {id:"iruloka",t:"Iru Looga",n:"",l:"ml",s:"4.5",raag:"To confirm"},
 {id:"naaliya",m3:"33285",y3:667,t:"Naaliya Likkathitt",n:"ഞാലിയലിക്കത്തിട്ട്",l:"ml",s:"4.5",raag:"To confirm",film:"Daivanamathil"},
 {id:"viriyunna",t:"Viriyunna",n:"വിരിയുന്ന മുല്ലപ്പൂവിന്റെ",words:`വിരിയുന്ന മുല്ലപ്പൂവിന്റെ
പരിമളമെങ്ങും വീശിടുന്നല്ലോ (2)
ആ.... ആ.... ആ....

സൗന്ദര്യമേറുന്ന ബീനാന്റെ
മൊഞ്ചേറും മികവുള്ള ബീനാന്റെ (2)
പുതുമണവാളൻ വരുന്നുണ്ട്
സന്തോഷത്തിന്റെ വരവാണേ.... (2)
ആ.... ആ.... ആ....

കളകളമൊഴുകുന്ന അരുവികളും
ചിലചില ചിലയ്ക്കുന്ന കുരുവികളും (2)
കല്യാണഘോഷങ്ങൾ കേൾക്കുന്നേ
മംഗളാശംസകൾ നേരുന്നേ.. (2)
ആ.... ആ.... ആ....

ഒപ്പനപ്പാട്ടിന്റെ താളങ്ങൾ
മേളങ്ങളോടെ നടക്കുന്നേ (2)
നാണിച്ചുനിൽക്കുന്ന ബീനാനെ
നോക്കി രസിക്കുന്നു മണവാളൻ (2)
ആ.... ആ.... ആ....`,l:"ml",s:"1.5",raag:"Bhairavi",film:"Family song, tune of Ghar Aaya Mera Pardesi",fam:1},
 {id:"pranasakhi",m3:"11135",y3:719,t:"Pranasakhi",n:"പ്രാണസഖി",l:"ml",s:"1.5",raag:"Bhairavi",note:"Sindhu Bhairavi",film:"Pareeksha (1967)",ms:979,y:1351},
 {id:"tuganga",gm:"723-tu-ganga-ki-mouj-तू-गंगा-की-मौज-मैं-जमुना-का-धारा",t:"Tu Ganga Ki Mauj",n:"तू गंगा की मौज",l:"hi",s:"1.5",raag:"Bhairavi",film:"Baiju Bawra (1952)",m:"^tu ganga ki m[ao]uj"}
];
