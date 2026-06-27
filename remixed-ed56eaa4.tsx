import { useState, useEffect, useRef } from "react";

// ── CONSTANTS ──────────────────────────────────────────────────────────────
const CATEGORIES_HI = ["विश्व","राजनीति","व्यापार","प्रौद्योगिकी","विज्ञान","खेल","स्वास्थ्य","मनोरंजन","ब्रेकिंग"];
const CATEGORIES_EN = ["World","Politics","Business","Technology","Science","Sports","Health","Entertainment","Breaking"];
const CAT_COLORS = ["#1a6bab","#b91c1c","#b45309","#6b21a8","#0e7490","#15803d","#0f766e","#9333ea","#D0021B"];
const EMOJIS = ["🌍","🤖","⚽","🔬","💹","🚀","🏛️","⚡","🏅","✍️","🎯","📰","🌐","🔥","💡","🎉","⚖️","🧬","🌊","🛡️"];
const STORAGE_KEY = "dp_v5";
const ADMIN_USER = "admin";
const ADMIN_PASS = "pulse@123";

// Unsplash category images (free, no auth needed)
const CAT_IMAGES = {
  "विश्व":   "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "राजनीति": "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
  "व्यापार": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  "प्रौद्योगिकी":"https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  "विज्ञान": "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80",
  "खेल":     "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
  "स्वास्थ्य":"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  "मनोरंजन": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
  "ब्रेकिंग": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
};

const T = {
  en: {
    siteName:"Daily Pulse", tagline:"Truth · Context · Every Story That Matters",
    home:"Home", search:"Search news…", admin:"Admin", login:"Login",
    breaking:"BREAKING", live:"LIVE", back:"← Back",
    readMore:"Read Full Story →", relatedNews:"Related News",
    byline:"Correspondent", justNow:"Just now",
    noArticles:"No articles in this section yet.", addFromAdmin:"Add articles from Admin Panel",
    contact:"Contact", contactDesc:"Have a tip or feedback? Reach out to us.",
    name:"Your Name", email:"Email Address", message:"Your Message",
    send:"Send Message", sending:"Sending…", sent:"Message sent! We'll get back to you soon.",
    sections:"Sections", more:"More", since:"Independent journalism since 1912.",
    allRights:"All rights reserved",
    summary:"Summary", tags:"Tags", share:"Share", copied:"Link copied!",
    comments:"Comments", addComment:"Add a comment…", postComment:"Post Comment",
    loginToComment:"Write your name to comment", commenterName:"Your name",
    adminPortal:"Admin Portal", welcome:"Welcome back, Admin!",
    username:"Username", password:"Password", loginBtn:"Login →",
    locked:"Account locked", wrongCreds:"Wrong username or password",
    attemptsLeft:"attempts left", lockedMsg:"Account locked for 30 seconds.",
    demoCredentials:"Demo Credentials",
    publishArticle:"Publish New Article", editArticle:"Edit Article",
    headline:"Headline", excerpt:"Summary", fullBody:"Full Article Body",
    category:"Category", author:"Author", icon:"Article Icon", featured:"Featured Story",
    featuredDesc:"Show in homepage hero banner",
    publish:"🚀 Publish", saveChanges:"✅ Save Changes", cancel:"Cancel",
    manageArticles:"Manage Articles", totalArticles:"Total Articles",
    featuredStory:"Featured", categories:"Categories", filterBy:"Filter:",
    yes:"Yes", no:"No", delete:"Delete", edit:"Edit",
    logout:"Logout", backToSite:"← Website",
    preview:"Preview", liveCount:"articles LIVE",
    contactAdmin:"Contact",
    required:"is required", fieldRequired:"This field is required",
  },
  hi: {
    siteName:"दैनिक पल्स", tagline:"सच्चाई · संदर्भ · हर खबर जो मायने रखती है",
    home:"होम", search:"खबर खोजें…", admin:"Admin", login:"लॉगिन",
    breaking:"ताज़ा", live:"LIVE", back:"← वापस",
    readMore:"पूरी खबर पढ़ें →", relatedNews:"संबंधित खबरें",
    byline:"संवाददाता", justNow:"अभी",
    noArticles:"इस श्रेणी में अभी कोई खबर नहीं है।", addFromAdmin:"Admin पैनल से खबर जोड़ें",
    contact:"संपर्क करें", contactDesc:"कोई सुझाव या खबर है? हमसे संपर्क करें।",
    name:"आपका नाम", email:"ईमेल पता", message:"आपका संदेश",
    send:"संदेश भेजें", sending:"भेज रहे हैं…", sent:"संदेश भेज दिया! हम जल्द संपर्क करेंगे।",
    sections:"विभाग", more:"और", since:"1912 से स्वतंत्र पत्रकारिता।",
    allRights:"सर्वाधिकार सुरक्षित",
    summary:"संक्षेप में", tags:"टैग", share:"शेयर करें", copied:"लिंक कॉपी हो गया!",
    comments:"टिप्पणियाँ", addComment:"टिप्पणी लिखें…", postComment:"टिप्पणी भेजें",
    loginToComment:"टिप्पणी करने के लिए नाम लिखें", commenterName:"आपका नाम",
    adminPortal:"Admin Portal", welcome:"Admin में आपका स्वागत है!",
    username:"यूज़रनेम", password:"पासवर्ड", loginBtn:"लॉगिन करें →",
    locked:"खाता बंद है", wrongCreds:"Username या Password गलत है",
    attemptsLeft:"प्रयास शेष", lockedMsg:"खाता 30 सेकंड के लिए बंद।",
    demoCredentials:"Demo Credentials",
    publishArticle:"नई खबर प्रकाशित करें", editArticle:"खबर संपादित करें",
    headline:"शीर्षक", excerpt:"सारांश", fullBody:"पूरी खबर",
    category:"श्रेणी", author:"लेखक", icon:"आइकन", featured:"मुख्य खबर",
    featuredDesc:"होमपेज के हीरो बैनर में दिखाएं",
    publish:"🚀 प्रकाशित करें", saveChanges:"✅ बदलाव सहेजें", cancel:"रद्द करें",
    manageArticles:"खबरें प्रबंधित करें", totalArticles:"कुल खबरें",
    featuredStory:"मुख्य", categories:"श्रेणियाँ", filterBy:"फ़िल्टर:",
    yes:"हाँ", no:"नहीं", delete:"हटाएं", edit:"संपादित करें",
    logout:"लॉगआउट", backToSite:"← वेबसाइट",
    preview:"Preview", liveCount:"खबरें LIVE",
    contactAdmin:"संपर्क",
    required:"आवश्यक है", fieldRequired:"यह फ़ील्ड आवश्यक है",
  }
};

const DEFAULT_NEWS = [
  {id:1,title:"140 देशों ने जिनेवा में ऐतिहासिक जलवायु समझौते पर हस्ताक्षर किए",excerpt:"विश्व नेताओं ने 2040 से पहले कार्बन उत्सर्जन को 60% तक कम करने पर सहमति जताई। यह इतिहास में सबसे महत्वाकांक्षी अंतर्राष्ट्रीय जलवायु प्रतिबद्धता है।",body:"जिनेवा में आयोजित अंतर्राष्ट्रीय जलवायु सम्मेलन में 140 देशों के प्रमुखों ने एक ऐतिहासिक समझौते पर हस्ताक्षर किए। इस समझौते के तहत सभी देश 2040 तक अपने कार्बन उत्सर्जन को 60% तक कम करने के लिए प्रतिबद्ध हुए हैं।\n\nयह समझौता 2015 के पेरिस समझौते से भी अधिक महत्वाकांक्षी है। इसमें पहली बार बाध्यकारी प्रवर्तन तंत्र शामिल किए गए हैं, जिससे किसी भी देश द्वारा लक्ष्य न पूरा करने पर आर्थिक प्रतिबंध लगाए जा सकेंगे।\n\nभारत ने भी इस समझौते में सक्रिय भूमिका निभाई और 2035 तक नवीकरणीय ऊर्जा को 70% तक बढ़ाने का वादा किया। प्रधानमंत्री ने कहा कि यह समझौता आने वाली पीढ़ियों के लिए एक सुरक्षित भविष्य सुनिश्चित करेगा।",category:"विश्व",author:"सारा ओकोंकवो",time:"2 घंटे पहले",emoji:"🌍",featured:true,image:"",comments:[{id:1,name:"राहुल",text:"बहुत अच्छी खबर है!",time:"1 घंटे पहले"}]},
  {id:2,title:"अमेरिकी सीनेट में AI नियमन बिल 72-28 मतों से पारित",excerpt:"बिल में बड़े AI सिस्टम के लिए पारदर्शिता और सुरक्षा ऑडिट अनिवार्य किए गए हैं, जो दर्जनों प्रौद्योगिकी कंपनियों को प्रभावित करेगा।",body:"अमेरिकी सीनेट ने ऐतिहासिक 72-28 मतदान से आर्टिफिशियल इंटेलिजेंस नियमन बिल पारित कर दिया।\n\nबिल के मुख्य प्रावधानों में AI कंपनियों को अपने सिस्टम की पारदर्शिता रिपोर्ट प्रकाशित करना अनिवार्य है। साथ ही हर छह महीने में स्वतंत्र सुरक्षा ऑडिट कराना होगा।\n\nटेक कंपनियों ने इस बिल पर मिली-जुली प्रतिक्रिया दी है। कुछ कंपनियों का कहना है कि इससे नवाचार पर असर पड़ेगा, जबकि अन्य ने इसे जिम्मेदार AI विकास की दिशा में सकारात्मक कदम बताया।",category:"प्रौद्योगिकी",author:"प्रिया नायर",time:"3 घंटे पहले",emoji:"🤖",featured:false,image:"",comments:[]},
  {id:3,title:"ब्राजील ने विश्व कप क्वालीफायर में अर्जेंटीना को 2-1 से हराया",excerpt:"विनिसियस जूनियर के देर से किए गए हेडर ने ब्राजील को जीत दिलाई। यह हाल के वर्षों में सबसे रोमांचक दक्षिण अमेरिकी डर्बी में से एक था।",body:"ब्यूनस आयर्स के ला बॉम्बोनेरा स्टेडियम में ब्राजील ने अर्जेंटीना को 2-1 से हराकर बड़ी जीत दर्ज की।\n\nपहले हाफ में अर्जेंटीना ने मेस्सी के शानदार पास से गोल करके बढ़त बनाई। लेकिन दूसरे हाफ में ब्राजील ने शानदार वापसी करते हुए दो गोल दागे।\n\nमैच का निर्णायक पल 87वें मिनट में आया जब विनिसियस जूनियर ने शानदार हेडर से गोल करके ब्राजील को जीत दिलाई।",category:"खेल",author:"कार्लोस मेंडेज",time:"5 घंटे पहले",emoji:"⚽",featured:false,image:"",comments:[{id:1,name:"अमित",text:"क्या मैच था! जय हो ब्राजील",time:"4 घंटे पहले"}]},
  {id:4,title:"वैज्ञानिकों ने अल्जाइमर को रोकने वाले प्रोटीन की पहचान की",excerpt:"जॉन्स हॉपकिन्स के शोधकर्ताओं ने पाया कि TREM2 प्रोटीन को अवरुद्ध करने से प्रारंभिक चरण में संज्ञानात्मक गिरावट 40% तक धीमी हो जाती है।",body:"जॉन्स हॉपकिन्स विश्वविद्यालय के वैज्ञानिकों ने अल्जाइमर रोग के उपचार में एक महत्वपूर्ण खोज की है।\n\nशोध में पाया गया कि TREM2 से संबंधित प्रोटीन को अवरुद्ध करने से प्रारंभिक चरण के मरीजों में संज्ञानात्मक गिरावट 40% तक कम हो जाती है।\n\nभारत में भी अल्जाइमर के मरीजों की संख्या तेजी से बढ़ रही है। वर्तमान में देश में लगभग 40 लाख लोग इस बीमारी से पीड़ित हैं। इस खोज से उनके लिए नई उम्मीद जगी है।",category:"स्वास्थ्य",author:"डॉ. किम ली",time:"1 घंटे पहले",emoji:"🔬",featured:false,image:"",comments:[]},
  {id:5,title:"फेडरल रिजर्व ने इस साल तीन बार ब्याज दर कटौती के संकेत दिए",excerpt:"अध्यक्ष मोइरा चेन ने कांग्रेस को बताया कि बेहतर होती मुद्रास्फीति के आंकड़े दर में कटौती का रास्ता खोलते हैं।",body:"अमेरिकी फेडरल रिजर्व की अध्यक्ष मोइरा चेन ने कांग्रेस में दिए अपने बयान में कहा कि इस साल तीन बार ब्याज दर में कटौती संभव है।\n\nभारतीय बाजार में भी इस खबर का सकारात्मक असर देखने को मिला। सेंसेक्स 800 अंक से ज्यादा चढ़ा और निफ्टी ने भी नई ऊंचाई छुई।\n\nरिजर्व बैंक ऑफ इंडिया भी अपनी अगली मौद्रिक नीति बैठक में ब्याज दर में कटौती पर विचार कर सकता है।",category:"व्यापार",author:"मार्कस एलेरी",time:"6 घंटे पहले",emoji:"💹",featured:false,image:"",comments:[]},
  {id:6,title:"NASA ने चंद्रमा पर स्थायी अड्डे की योजना की पुष्टि की",excerpt:"एजेंसी ने पांचवें चालक दल वाले मून लैंडिंग के लिए लक्ष्य विंडो की घोषणा की।",body:"NASA ने आर्टेमिस-V मिशन की तारीखों की घोषणा करते हुए चंद्रमा पर स्थायी मानव बस्ती बसाने की महत्वाकांक्षी योजना की पुष्टि की है।\n\nइस मिशन में पहली बार चंद्रमा के दक्षिणी ध्रुव पर एक स्थायी आवास मॉड्यूल स्थापित किया जाएगा।\n\nभारत की ISRO भी इस अंतर्राष्ट्रीय चंद्र अन्वेषण कार्यक्रम में भाग लेने पर विचार कर रही है।",category:"विज्ञान",author:"जेम्स व्हिटफील्ड",time:"4 घंटे पहले",emoji:"🚀",featured:false,image:"",comments:[]},
  {id:7,title:"नई स्वास्थ्य नीति में 12 करोड़ और लोगों को बीमा कवरेज मिलेगा",excerpt:"प्रस्तावित विधेयक विस्तारित पात्रता नियमों के माध्यम से अतिरिक्त 12 करोड़ नागरिकों को कवरेज प्रदान करेगा।",body:"सरकार ने एक नई स्वास्थ्य नीति की घोषणा की है जिसके तहत देश के 12 करोड़ और नागरिकों को सरकारी स्वास्थ्य बीमा का लाभ मिलेगा।\n\nआयुष्मान भारत योजना के विस्तार के रूप में इस नई नीति में गरीब और मध्यम वर्ग के परिवारों को शामिल किया जाएगा।\n\nस्वास्थ्य मंत्री ने बताया कि इस योजना के लिए सरकार ने अगले पांच वर्षों में 2 लाख करोड़ रुपये का बजट आवंटित किया है।",category:"राजनीति",author:"लिंडा त्रान",time:"7 घंटे पहले",emoji:"🏛️",featured:false,image:"",comments:[]},
  {id:8,title:"नई सॉलिड-स्टेट बैटरी से इलेक्ट्रिक गाड़ी 1200 किमी तक चलेगी",excerpt:"Toyota और Panasonic समर्थित स्टार्टअप का कहना है कि उनकी बैटरी मौजूदा लिथियम-आयन से तीन गुना अधिक ऊर्जा देती है।",body:"एक नई तकनीक ने इलेक्ट्रिक वाहनों की दुनिया में क्रांति लाने का वादा किया है। Toyota और Panasonic समर्थित एक जापानी स्टार्टअप ने सॉलिड-स्टेट बैटरी विकसित की है।\n\nयह मौजूदा लिथियम-आयन बैटरी से तीन गुना अधिक ऊर्जा घनत्व प्रदान करती है और महज 15 मिनट में 80% चार्ज हो जाती है।\n\nTata Motors और Mahindra पहले से ही इस तकनीक में रुचि दिखा चुके हैं।",category:"प्रौद्योगिकी",author:"केंजी मोरी",time:"9 घंटे पहले",emoji:"⚡",featured:false,image:"",comments:[]},
  {id:9,title:"बॉलीवुड: तीन बड़ी फिल्मों ने पहले दिन 100 करोड़ पार किए",excerpt:"इस हफ्ते रिलीज हुई तीन बड़ी बॉलीवुड फिल्मों ने अपने पहले दिन की कमाई में नए रिकॉर्ड स्थापित किए।",body:"बॉलीवुड के इतिहास में पहली बार एक ही हफ्ते में तीन फिल्मों ने पहले दिन 100 करोड़ रुपये से अधिक की कमाई की।\n\nइन तीनों फिल्मों में शीर्ष बॉलीवुड सितारे हैं और इन्हें OTT और थिएटर दोनों पर एक साथ रिलीज किया गया।\n\nफिल्म उद्योग के जानकारों का कहना है कि कोविड के बाद भारतीय दर्शक बड़े पर्दे पर वापस आ रहे हैं।",category:"मनोरंजन",author:"अनीता शर्मा",time:"10 घंटे पहले",emoji:"🎉",featured:false,image:"",comments:[]},
];

function getCatColor(cat) {
  const idx = CATEGORIES_HI.indexOf(cat);
  return idx>=0 ? CAT_COLORS[idx] : "#D0021B";
}

// ── MAIN APP ───────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("hi");
  const t = T[lang];
  const CATS = lang==="hi" ? CATEGORIES_HI : CATEGORIES_EN;

  const [page, setPage] = useState("website"); // website | admin | contact
  const [activeSection, setActiveSection] = useState("home");
  const [articles, setArticles] = useState(DEFAULT_NEWS);
  const [openArticle, setOpenArticle] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [clock, setClock] = useState("");
  const [toast, setToast] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Comment state
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  // Contact form
  const [contactForm, setContactForm] = useState({name:"",email:"",message:""});
  const [contactStatus, setContactStatus] = useState("idle"); // idle | sending | sent

  // Auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({username:"",password:""});
  const [loginError, setLoginError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(null);

  // Admin
  const [adminTab, setAdminTab] = useState("add");
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filterCat, setFilterCat] = useState("all");
  const emptyForm = {title:"",excerpt:"",body:"",category:"विश्व",author:"",emoji:"📰",featured:false,image:""};
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const imgInputRef = useRef();

  // Load
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(STORAGE_KEY);
        if (r?.value) {
          const s = JSON.parse(r.value);
          if (s.articles) setArticles(s.articles);
          if (s.loginAttempts) setLoginAttempts(s.loginAttempts);
          if (s.lockUntil) setLockUntil(s.lockUntil);
          if (s.lang) setLang(s.lang);
        }
      } catch {}
      setLoaded(true);
    })();
  }, []);

  // Clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const dH = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
      const dHi = ["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"];
      const mH = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const mHi = ["जन","फर","मार","अप्र","मई","जून","जुल","अग","सित","अक्ट","नव","दिस"];
      const d = lang==="hi" ? dHi[now.getDay()] : dH[now.getDay()];
      const m = lang==="hi" ? mHi[now.getMonth()] : mH[now.getMonth()];
      setClock(`${d}, ${now.getDate()} ${m} ${now.getFullYear()}`);
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [lang]);

  async function persist(override={}) {
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify({
        articles: override.articles ?? articles,
        loginAttempts: override.loginAttempts ?? loginAttempts,
        lockUntil: override.lockUntil ?? lockUntil,
        lang: override.lang ?? lang,
      }));
    } catch {}
  }

  function showToast(msg, type="ok") {
    setToast({msg,type}); setTimeout(()=>setToast(null),3000);
  }

  function switchLang(l) {
    setLang(l);
    persist({lang:l});
  }

  // Auth
  function handleLogin() {
    const now = Date.now();
    if (lockUntil && now<lockUntil) { setLoginError(`🔒 ${t.lockedMsg}`); return; }
    if (loginForm.username===ADMIN_USER && loginForm.password===ADMIN_PASS) {
      setIsLoggedIn(true); setLoginError(""); setLoginAttempts(0); setLockUntil(null);
      persist({loginAttempts:0,lockUntil:null}); showToast(t.welcome);
    } else {
      const na = loginAttempts+1; let nl = null;
      if (na>=3) { nl = Date.now()+30000; setLockUntil(nl); setLoginError(`🔒 ${t.lockedMsg}`); }
      else { setLoginError(`❌ ${t.wrongCreds} (${3-na} ${t.attemptsLeft})`); }
      setLoginAttempts(na); persist({loginAttempts:na,lockUntil:nl});
    }
  }

  function handleLogout() { setIsLoggedIn(false); setLoginForm({username:"",password:""}); setPage("website"); showToast("👋 Logged out!"); }

  async function saveArticles(arr) { setArticles(arr); await persist({articles:arr}); }

  // Image upload → base64
  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setForm(f=>({...f,image:ev.target.result}));
    reader.readAsDataURL(file);
  }

  function validate() {
    const e={};
    if (!form.title.trim()) e.title=t.fieldRequired;
    if (!form.excerpt.trim()) e.excerpt=t.fieldRequired;
    if (!form.body.trim()) e.body=t.fieldRequired;
    if (!form.author.trim()) e.author=t.fieldRequired;
    setErrors(e); return Object.keys(e).length===0;
  }

  function handleSubmit() {
    if (!validate()) return;
    if (editingId!==null) {
      saveArticles(articles.map(a=>a.id===editingId?{...a,...form,time:t.justNow}:a));
      showToast("✅ Article updated!"); setEditingId(null);
    } else {
      saveArticles([{...form,id:Date.now(),time:t.justNow,comments:[]}, ...articles]);
      showToast("🚀 Article published!");
    }
    setForm(emptyForm); setErrors({}); setAdminTab("manage");
  }

  function handleEdit(a) {
    setForm({title:a.title,excerpt:a.excerpt,body:a.body||"",category:a.category,author:a.author,emoji:a.emoji,featured:a.featured,image:a.image||""});
    setEditingId(a.id); setAdminTab("add");
  }

  function handleDelete(id) {
    saveArticles(articles.filter(a=>a.id!==id));
    if (openArticle?.id===id) setOpenArticle(null);
    setDeleteConfirm(null); showToast("🗑️ Deleted!","err");
  }

  function toggleFeatured(id) {
    const updated = articles.map(a=>a.id===id?{...a,featured:!a.featured}:a);
    saveArticles(updated);
    if (openArticle?.id===id) setOpenArticle(updated.find(a=>a.id===id));
    showToast("⭐ Featured updated!");
  }

  function handleShare(a) {
    const text = `${a.title} — दैनिक पल्स`;
    if (navigator.share) { navigator.share({title:a.title,text:a.excerpt}).catch(()=>{}); }
    else { navigator.clipboard.writeText(text).then(()=>{ setCopiedId(a.id); setTimeout(()=>setCopiedId(null),2000); }).catch(()=>{}); }
  }

  function handleComment() {
    if (!commentName.trim()||!commentText.trim()) return;
    const newComment = {id:Date.now(),name:commentName,text:commentText,time:t.justNow};
    const updated = articles.map(a=>a.id===openArticle.id?{...a,comments:[...(a.comments||[]),newComment]}:a);
    saveArticles(updated);
    const updatedArticle = updated.find(a=>a.id===openArticle.id);
    setOpenArticle(updatedArticle);
    setCommentText(""); showToast("💬 Comment posted!");
  }

  function handleContactSubmit() {
    if (!contactForm.name||!contactForm.email||!contactForm.message) return;
    setContactStatus("sending");
    setTimeout(()=>{ setContactStatus("sent"); setContactForm({name:"",email:"",message:""}); },1500);
  }

  const featured = articles.find(a=>a.featured)||articles[0];
  const rest = articles.filter(a=>a.id!==featured?.id);
  const NAV = ["home",...CATEGORIES_HI];
  const NAV_LABEL = (s) => s==="home" ? t.home : (lang==="hi" ? s : (CATEGORIES_EN[CATEGORIES_HI.indexOf(s)]||s));
  const sectionArts = activeSection==="home" ? rest : articles.filter(a=>a.category===activeSection);
  const filteredAdmin = filterCat==="all" ? articles : articles.filter(a=>a.category===filterCat);
  const searchResults = searchQ.length>1 ? articles.filter(a=>a.title.includes(searchQ)||a.excerpt.includes(searchQ)) : [];

  const iStyle = (err)=>({width:"100%",padding:"10px 12px",border:err?"2px solid #D0021B":"1.5px solid #D1D5DB",borderRadius:6,fontSize:"0.88rem",outline:"none",boxSizing:"border-box",fontFamily:"sans-serif"});

  if (!loaded) return <div style={{background:"#0A0F1E",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:"1.1rem"}}>{t.siteName} Loading…</div>;

  // ══════════════════════════════════════════════════════════════
  // ARTICLE PAGE
  // ══════════════════════════════════════════════════════════════
  if (openArticle) {
    const a = openArticle;
    const related = articles.filter(x=>x.category===a.category&&x.id!==a.id).slice(0,3);
    const catColor = getCatColor(a.category);
    const imgSrc = a.image || CAT_IMAGES[a.category] || CAT_IMAGES["विश्व"];
    return (
      <div style={{fontFamily:"sans-serif",minHeight:"100vh",background:"#F5F0E8"}}>
        {toast&&<Toast t={toast}/>}
        {/* Top bar */}
        <div style={{background:"#0A0F1E",padding:"10px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <button onClick={()=>setOpenArticle(null)} style={{background:"none",border:"none",color:"#C8972A",cursor:"pointer",fontSize:"0.85rem",fontWeight:700}}>{t.back}</button>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>दैनिक <span style={{color:"#D0021B"}}>पल्स</span></div>
          <div style={{display:"flex",gap:8}}>
            {["hi","en"].map(l=>(
              <button key={l} onClick={()=>switchLang(l)} style={{background:lang===l?"#D0021B":"rgba(255,255,255,.1)",color:"#fff",border:"none",borderRadius:4,padding:"4px 10px",fontSize:"0.72rem",fontWeight:700,cursor:"pointer"}}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div style={{maxWidth:820,margin:"0 auto",padding:"32px 20px 60px"}}>
          {/* Category + share */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:10}}>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{background:catColor,color:"#fff",fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",padding:"3px 10px",borderRadius:2,display:"inline-block"}}>{lang==="en"?(CATEGORIES_EN[CATEGORIES_HI.indexOf(a.category)]||a.category):a.category}</span>
              <span style={{fontSize:"0.72rem",color:"#888"}}>{a.time}</span>
            </div>
            <button onClick={()=>handleShare(a)} style={{background:"#F3F4F6",border:"none",borderRadius:20,padding:"6px 14px",fontSize:"0.75rem",fontWeight:600,cursor:"pointer",color:"#374151",display:"flex",alignItems:"center",gap:5}}>
              {copiedId===a.id?"✅ "+t.copied:"📤 "+t.share}
            </button>
          </div>
          {/* Headline */}
          <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(1.4rem,4vw,2.1rem)",fontWeight:800,lineHeight:1.3,color:"#0A0F1E",marginBottom:16}}>{a.title}</h1>
          {/* Byline */}
          <div style={{display:"flex",alignItems:"center",gap:12,paddingBottom:18,borderBottom:"2px solid #D0021B",marginBottom:22}}>
            <div style={{width:40,height:40,borderRadius:"50%",background:catColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",color:"#fff",fontWeight:700,flexShrink:0}}>{a.author[0]}</div>
            <div>
              <div style={{fontWeight:700,fontSize:"0.85rem",color:"#0A0F1E"}}>{a.author}</div>
              <div style={{fontSize:"0.7rem",color:"#888"}}>{a.time} · {lang==="en"?(CATEGORIES_EN[CATEGORIES_HI.indexOf(a.category)]||a.category):a.category} {t.byline}</div>
            </div>
          </div>
          {/* Hero image */}
          <div style={{borderRadius:4,overflow:"hidden",marginBottom:24,height:240,position:"relative"}}>
            <img src={imgSrc} alt={a.title} onError={e=>{e.target.style.display="none";e.target.nextSibling.style.display="flex";}} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
            <div style={{display:"none",background:"linear-gradient(135deg,#1a2540,#2d3a5a)",height:"100%",alignItems:"center",justifyContent:"center",fontSize:"4rem",position:"absolute",inset:0}}>{a.emoji}</div>
          </div>
          {/* Summary box */}
          <div style={{background:"#FEF9E7",border:"1px solid #C8972A",borderLeft:"5px solid #C8972A",borderRadius:4,padding:"14px 18px",marginBottom:26}}>
            <div style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.1em",color:"#C8972A",marginBottom:6,textTransform:"uppercase"}}>{t.summary}</div>
            <p style={{fontFamily:"Georgia,serif",fontSize:"0.98rem",lineHeight:1.7,color:"#333",margin:0}}>{a.excerpt}</p>
          </div>
          {/* Body */}
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.05rem",lineHeight:1.95,color:"#1a1a1a"}}>
            {(a.body||a.excerpt).split("\n\n").map((p,i)=>(
              <p key={i} style={{marginBottom:22,textIndent:"1.5em"}}>{p}</p>
            ))}
          </div>
          {/* Tags + Share */}
          <div style={{borderTop:"1px solid #ddd",paddingTop:18,marginTop:18,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",justifyContent:"space-between"}}>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:"0.7rem",color:"#888",fontWeight:600}}>{t.tags}:</span>
              {[lang==="en"?(CATEGORIES_EN[CATEGORIES_HI.indexOf(a.category)]||a.category):a.category,"भारत","ताज़ा खबर"].map(tg=>(
                <span key={tg} style={{background:"#F3F4F6",color:"#374151",fontSize:"0.7rem",padding:"3px 10px",borderRadius:12,fontWeight:500}}>{tg}</span>
              ))}
            </div>
            <button onClick={()=>handleShare(a)} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:20,padding:"7px 16px",fontSize:"0.75rem",fontWeight:700,cursor:"pointer"}}>
              {copiedId===a.id?"✅ "+t.copied:"📤 "+t.share}
            </button>
          </div>
          {/* COMMENTS */}
          <div style={{marginTop:36}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
              <div style={{width:4,height:22,background:"#D0021B",borderRadius:2}}></div>
              <h3 style={{fontFamily:"Georgia,serif",fontSize:"1.1rem",fontWeight:700}}>{t.comments} ({(a.comments||[]).length})</h3>
            </div>
            {/* Comment list */}
            {(a.comments||[]).length===0&&<div style={{color:"#9AA0AD",fontSize:"0.85rem",padding:"16px 0"}}>कोई टिप्पणी नहीं। पहले टिप्पणी करें!</div>}
            {(a.comments||[]).map(c=>(
              <div key={c.id} style={{background:"#fff",borderRadius:6,padding:"12px 16px",marginBottom:10,boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:5}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"#0A0F1E",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:"0.85rem",flexShrink:0}}>{c.name[0]}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:"0.82rem",color:"#0A0F1E"}}>{c.name}</div>
                    <div style={{fontSize:"0.65rem",color:"#9AA0AD"}}>{c.time}</div>
                  </div>
                </div>
                <p style={{fontSize:"0.85rem",color:"#374151",lineHeight:1.6,margin:0,paddingLeft:42}}>{c.text}</p>
              </div>
            ))}
            {/* Add comment */}
            <div style={{background:"#fff",borderRadius:6,padding:"16px",marginTop:14,boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
              <div style={{fontSize:"0.78rem",fontWeight:600,color:"#374151",marginBottom:10}}>{t.loginToComment}</div>
              <input value={commentName} onChange={e=>setCommentName(e.target.value)} placeholder={t.commenterName}
                style={{...iStyle(false),marginBottom:8}}/>
              <textarea value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder={t.addComment} rows={3}
                style={{...iStyle(false),resize:"vertical",marginBottom:10}}/>
              <button onClick={handleComment} disabled={!commentName.trim()||!commentText.trim()}
                style={{background:(!commentName.trim()||!commentText.trim())?"#ccc":"#D0021B",color:"#fff",border:"none",borderRadius:6,padding:"9px 20px",fontSize:"0.82rem",fontWeight:700,cursor:(!commentName.trim()||!commentText.trim())?"not-allowed":"pointer"}}>
                💬 {t.postComment}
              </button>
            </div>
          </div>
          {/* Related */}
          {related.length>0&&(
            <div style={{marginTop:36}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
                <div style={{width:4,height:22,background:"#D0021B",borderRadius:2}}></div>
                <h3 style={{fontFamily:"Georgia,serif",fontSize:"1.1rem",fontWeight:700}}>{t.relatedNews}</h3>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
                {related.map(r=>(
                  <div key={r.id} onClick={()=>setOpenArticle(r)} style={{background:"#fff",borderRadius:6,overflow:"hidden",cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,.07)",transition:"transform .15s"}}
                    onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
                    onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                    <div style={{height:80,overflow:"hidden",position:"relative"}}>
                      <img src={r.image||CAT_IMAGES[r.category]||CAT_IMAGES["विश्व"]} alt="" onError={e=>{e.target.style.display="none";}} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    </div>
                    <div style={{padding:"10px 12px"}}>
                      <span style={{background:getCatColor(r.category),color:"#fff",fontSize:"0.58rem",fontWeight:700,padding:"2px 6px",borderRadius:2,display:"inline-block",marginBottom:6}}>{lang==="en"?(CATEGORIES_EN[CATEGORIES_HI.indexOf(r.category)]||r.category):r.category}</span>
                      <div style={{fontFamily:"Georgia,serif",fontSize:"0.83rem",fontWeight:700,lineHeight:1.3,color:"#111"}}>{r.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <style>{CSS}</style>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // LOGIN
  // ══════════════════════════════════════════════════════════════
  if (page==="admin" && !isLoggedIn) {
    const locked = lockUntil && Date.now()<lockUntil;
    return (
      <div style={{minHeight:"100vh",background:"#0A0F1E",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
        {toast&&<Toast t={toast}/>}
        <div style={{background:"#fff",borderRadius:12,padding:"40px 32px",width:"100%",maxWidth:400,boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <div style={{fontFamily:"Georgia,serif",fontSize:"1.9rem",fontWeight:900,color:"#0A0F1E"}}>दैनिक <span style={{color:"#D0021B"}}>पल्स</span></div>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:20,padding:"4px 14px",marginTop:10}}>
              <span>🔐</span><span style={{fontSize:"0.72rem",fontWeight:700,color:"#B91C1C",textTransform:"uppercase",letterSpacing:"0.08em"}}>{t.adminPortal}</span>
            </div>
          </div>
          {loginError&&<div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:6,padding:"10px 14px",marginBottom:16,fontSize:"0.82rem",color:"#B91C1C"}}>{loginError}</div>}
          <div style={{marginBottom:14}}>
            <label style={{fontSize:"0.78rem",fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{t.username}</label>
            <input value={loginForm.username} onChange={e=>setLoginForm(f=>({...f,username:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&handleLogin()} disabled={locked} placeholder="admin" style={iStyle(false)}/>
          </div>
          <div style={{marginBottom:22}}>
            <label style={{fontSize:"0.78rem",fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{t.password}</label>
            <div style={{position:"relative"}}>
              <input value={loginForm.password} onChange={e=>setLoginForm(f=>({...f,password:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&handleLogin()} type={showPass?"text":"password"} disabled={locked} placeholder="••••••••"
                style={{...iStyle(false),paddingRight:44}}/>
              <button onClick={()=>setShowPass(s=>!s)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:"1rem"}}>{showPass?"🙈":"👁️"}</button>
            </div>
          </div>
          <button onClick={handleLogin} disabled={locked} style={{width:"100%",padding:"13px",background:locked?"#9CA3AF":"#D0021B",color:"#fff",border:"none",borderRadius:6,fontSize:"0.9rem",fontWeight:700,cursor:locked?"not-allowed":"pointer"}}>
            {locked?"🔒 "+t.locked:t.loginBtn}
          </button>
          <div style={{marginTop:18,background:"#F0FDF4",border:"1px solid #BBF7D0",borderRadius:6,padding:"10px 14px"}}>
            <div style={{fontSize:"0.7rem",color:"#166534",fontWeight:600,marginBottom:3}}>{t.demoCredentials}:</div>
            <div style={{fontSize:"0.72rem",color:"#166534"}}>Username: <b>admin</b> &nbsp;|&nbsp; Password: <b>pulse@123</b></div>
          </div>
          <div style={{textAlign:"center",marginTop:14}}>
            <button onClick={()=>setPage("website")} style={{background:"none",border:"none",color:"#6B7280",fontSize:"0.75rem",cursor:"pointer",textDecoration:"underline"}}>{t.back}</button>
          </div>
        </div>
        <style>{CSS}</style>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ADMIN DASHBOARD
  // ══════════════════════════════════════════════════════════════
  if (page==="admin" && isLoggedIn) return (
    <div style={{minHeight:"100vh",background:"#F3F4F6",fontFamily:"sans-serif"}}>
      {toast&&<Toast t={toast}/>}
      <div style={{background:"#0A0F1E",padding:"13px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:"1.15rem",fontWeight:900,color:"#fff"}}>दैनिक <span style={{color:"#D0021B"}}>पल्स</span></div>
          <div style={{width:1,height:18,background:"rgba(255,255,255,.2)"}}></div>
          <div style={{fontSize:"0.68rem",color:"#9AA0AD",letterSpacing:"0.06em",textTransform:"uppercase"}}>Admin</div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <div style={{background:"#15803d",color:"#fff",fontSize:"0.65rem",fontWeight:700,padding:"3px 10px",borderRadius:20}}>● {articles.length} {t.liveCount}</div>
          <button onClick={()=>setPage("website")} style={{background:"rgba(255,255,255,.1)",color:"#F0EDE6",border:"none",borderRadius:4,padding:"6px 13px",fontSize:"0.72rem",cursor:"pointer",fontWeight:600}}>🌐 {t.backToSite}</button>
          <button onClick={handleLogout} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:4,padding:"6px 13px",fontSize:"0.72rem",cursor:"pointer",fontWeight:600}}>{t.logout}</button>
        </div>
      </div>
      <div style={{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"0 24px",display:"flex"}}>
        {[{k:"add",l:editingId?"✏️ "+t.editArticle:"➕ "+t.publishArticle},{k:"manage",l:`📋 ${t.manageArticles} (${articles.length})`}].map(tab=>(
          <button key={tab.k} onClick={()=>{setAdminTab(tab.k);if(tab.k==="add"&&adminTab==="add"){setEditingId(null);setForm(emptyForm);setErrors({});}}}
            style={{background:"none",border:"none",borderBottom:adminTab===tab.k?"3px solid #D0021B":"3px solid transparent",color:adminTab===tab.k?"#D0021B":"#6B7280",fontWeight:600,fontSize:"0.8rem",padding:"14px 16px",cursor:"pointer",marginBottom:-1,fontFamily:"sans-serif"}}>
            {tab.l}
          </button>
        ))}
      </div>
      <div style={{maxWidth:860,margin:"0 auto",padding:"24px 18px"}}>
        {adminTab==="add"&&(
          <div style={{background:"#fff",borderRadius:8,boxShadow:"0 1px 6px rgba(0,0,0,.08)",padding:26}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
              <div>
                <h2 style={{fontSize:"1.05rem",fontWeight:700,color:"#111"}}>{editingId?t.editArticle:t.publishArticle}</h2>
                <p style={{fontSize:"0.72rem",color:"#6B7280",marginTop:3}}>Website par seedha dikhega</p>
              </div>
              {editingId&&<button onClick={()=>{setEditingId(null);setForm(emptyForm);setErrors({});}} style={{background:"#F3F4F6",border:"none",borderRadius:4,padding:"6px 13px",fontSize:"0.75rem",cursor:"pointer",fontWeight:600}}>{t.cancel}</button>}
            </div>
            <div style={{display:"grid",gap:16}}>
              <AdminField label={t.headline+" *"} error={errors.title}>
                <input value={form.title} onChange={e=>{setForm(f=>({...f,title:e.target.value}));setErrors(er=>({...er,title:""}));}} placeholder="खबर का मुख्य शीर्षक…" style={{...iStyle(errors.title),fontFamily:"Georgia,serif",fontWeight:600}}/>
              </AdminField>
              <AdminField label={t.excerpt+" *"} error={errors.excerpt}>
                <textarea value={form.excerpt} onChange={e=>{setForm(f=>({...f,excerpt:e.target.value}));setErrors(er=>({...er,excerpt:""}));}} placeholder="2-3 वाक्यों में सारांश…" rows={2} style={{...iStyle(errors.excerpt),resize:"vertical"}}/>
              </AdminField>
              <AdminField label={t.fullBody+" *"} error={errors.body}>
                <textarea value={form.body} onChange={e=>{setForm(f=>({...f,body:e.target.value}));setErrors(er=>({...er,body:""}));}} placeholder={"पूरी खबर यहाँ लिखें।\n\nनए अनुच्छेद के लिए दो बार Enter दबाएं।"} rows={8} style={{...iStyle(errors.body),resize:"vertical",lineHeight:1.7}}/>
              </AdminField>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <AdminField label={t.category+" *"}>
                  <select value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))} style={iStyle(false)}>
                    {CATEGORIES_HI.map(c=><option key={c}>{c}</option>)}
                  </select>
                </AdminField>
                <AdminField label={t.author+" *"} error={errors.author}>
                  <input value={form.author} onChange={e=>{setForm(f=>({...f,author:e.target.value}));setErrors(er=>({...er,author:""}));}} placeholder="जैसे: राहुल शर्मा" style={iStyle(errors.author)}/>
                </AdminField>
              </div>
              {/* Photo upload */}
              <AdminField label="📸 Photo Upload">
                <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                  <input ref={imgInputRef} type="file" accept="image/*" onChange={handleImageUpload} style={{display:"none"}}/>
                  <button onClick={()=>imgInputRef.current.click()} style={{background:"#F3F4F6",border:"1.5px dashed #D1D5DB",borderRadius:6,padding:"9px 16px",fontSize:"0.82rem",cursor:"pointer",fontWeight:600,color:"#374151"}}>📁 Choose Photo</button>
                  {form.image&&<img src={form.image} alt="preview" style={{height:56,borderRadius:4,objectFit:"cover",border:"2px solid #D0021B"}}/>}
                  {form.image&&<button onClick={()=>setForm(f=>({...f,image:""}))} style={{background:"#FEF2F2",color:"#D0021B",border:"none",borderRadius:4,padding:"6px 10px",fontSize:"0.72rem",cursor:"pointer"}}>✕ Remove</button>}
                  {!form.image&&<span style={{fontSize:"0.72rem",color:"#9AA0AD"}}>Category image will be used if no photo</span>}
                </div>
              </AdminField>
              {/* Icon */}
              <AdminField label={t.icon}>
                <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                  {EMOJIS.map(em=>(
                    <button key={em} onClick={()=>setForm(f=>({...f,emoji:em}))} style={{width:36,height:36,fontSize:"1.1rem",border:form.emoji===em?"2px solid #D0021B":"1.5px solid #D1D5DB",borderRadius:6,background:form.emoji===em?"#FEF2F2":"#fff",cursor:"pointer"}}>{em}</button>
                  ))}
                </div>
              </AdminField>
              {/* Featured toggle */}
              <div style={{display:"flex",alignItems:"center",gap:12,background:"#F9FAFB",padding:"13px 15px",borderRadius:6}}>
                <div onClick={()=>setForm(f=>({...f,featured:!f.featured}))} style={{width:42,height:22,background:form.featured?"#D0021B":"#D1D5DB",borderRadius:11,cursor:"pointer",position:"relative",transition:"background .2s",flexShrink:0}}>
                  <div style={{width:16,height:16,background:"#fff",borderRadius:"50%",position:"absolute",top:3,left:form.featured?23:3,transition:"left .2s",boxShadow:"0 1px 3px rgba(0,0,0,.2)"}}></div>
                </div>
                <div>
                  <div style={{fontSize:"0.8rem",fontWeight:600,color:"#374151"}}>{t.featured}</div>
                  <div style={{fontSize:"0.7rem",color:"#6B7280"}}>{t.featuredDesc}</div>
                </div>
              </div>
              {form.title&&(
                <div style={{border:"1px dashed #D0021B",borderRadius:6,padding:14,background:"#FEF2F2"}}>
                  <div style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#D0021B",marginBottom:7}}>{t.preview}</div>
                  <span style={{background:getCatColor(form.category),color:"#fff",fontSize:"0.6rem",fontWeight:700,padding:"2px 8px",borderRadius:1,display:"inline-block",marginBottom:7}}>{form.category}</span>
                  <div style={{fontFamily:"Georgia,serif",fontSize:"0.95rem",fontWeight:700,color:"#111",marginBottom:4}}>{form.emoji} {form.title}</div>
                  {form.excerpt&&<div style={{fontSize:"0.78rem",color:"#4A5568",lineHeight:1.5}}>{form.excerpt}</div>}
                  {form.author&&<div style={{fontSize:"0.65rem",color:"#9AA0AD",marginTop:5}}>By {form.author}</div>}
                </div>
              )}
              <button onClick={handleSubmit} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:6,padding:"13px",fontSize:"0.9rem",fontWeight:700,cursor:"pointer",width:"100%",letterSpacing:"0.03em"}}>
                {editingId?t.saveChanges:t.publish}
              </button>
            </div>
          </div>
        )}
        {adminTab==="manage"&&(
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
              {[{label:t.totalArticles,v:articles.length,icon:"📰",c:"#0A0F1E"},{label:t.featuredStory,v:articles.filter(a=>a.featured).length?"Set ✓":"None",icon:"⭐",c:"#C8972A"},{label:t.categories,v:[...new Set(articles.map(a=>a.category))].length,icon:"🏷️",c:"#1a6bab"}].map(s=>(
                <div key={s.label} style={{background:"#fff",borderRadius:8,padding:"16px 18px",boxShadow:"0 1px 4px rgba(0,0,0,.06)",borderLeft:`4px solid ${s.c}`}}>
                  <div style={{fontSize:"1.4rem",marginBottom:3}}>{s.icon}</div>
                  <div style={{fontSize:"1.3rem",fontWeight:700,color:"#111"}}>{s.v}</div>
                  <div style={{fontSize:"0.7rem",color:"#6B7280",marginTop:2}}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:7,marginBottom:16,flexWrap:"wrap"}}>
              {["all",...CATEGORIES_HI].map(c=>(
                <button key={c} onClick={()=>setFilterCat(c)} style={{background:filterCat===c?"#D0021B":"#fff",color:filterCat===c?"#fff":"#374151",border:"1.5px solid",borderColor:filterCat===c?"#D0021B":"#D1D5DB",borderRadius:20,padding:"4px 13px",fontSize:"0.7rem",fontWeight:600,cursor:"pointer"}}>
                  {c==="all"?"All":c}
                </button>
              ))}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {filteredAdmin.length===0&&<div style={{background:"#fff",borderRadius:8,padding:"36px 20px",textAlign:"center",color:"#6B7280"}}>No articles.<br/><button onClick={()=>setAdminTab("add")} style={{marginTop:12,background:"#D0021B",color:"#fff",border:"none",borderRadius:4,padding:"8px 18px",fontSize:"0.8rem",fontWeight:700,cursor:"pointer"}}>+ Add</button></div>}
              {filteredAdmin.map(a=>(
                <div key={a.id} style={{background:"#fff",borderRadius:8,padding:"13px 16px",boxShadow:"0 1px 4px rgba(0,0,0,.05)",display:"flex",alignItems:"center",gap:12,borderLeft:`4px solid ${getCatColor(a.category)}`}}>
                  {(a.image)?<img src={a.image} alt="" style={{width:48,height:36,objectFit:"cover",borderRadius:3,flexShrink:0}}/>:<div style={{fontSize:"1.5rem",flexShrink:0}}>{a.emoji}</div>}
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:3,flexWrap:"wrap"}}>
                      <span style={{background:getCatColor(a.category),color:"#fff",fontSize:"0.58rem",fontWeight:700,padding:"2px 7px",borderRadius:2}}>{a.category}</span>
                      {a.featured&&<span style={{background:"#FEF9C3",color:"#92400E",fontSize:"0.58rem",fontWeight:700,padding:"2px 7px",borderRadius:2}}>⭐</span>}
                      <span style={{fontSize:"0.6rem",color:"#9AA0AD"}}>💬 {(a.comments||[]).length}</span>
                    </div>
                    <div style={{fontFamily:"Georgia,serif",fontSize:"0.88rem",fontWeight:700,color:"#111",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{a.title}</div>
                    <div style={{fontSize:"0.65rem",color:"#9AA0AD",marginTop:2}}>By {a.author} · {a.time}</div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    <button onClick={()=>toggleFeatured(a.id)} style={{background:a.featured?"#FEF9C3":"#F3F4F6",border:"none",borderRadius:4,padding:"6px 8px",cursor:"pointer"}}>{a.featured?"⭐":"☆"}</button>
                    <button onClick={()=>{handleEdit(a);setAdminTab("add");}} style={{background:"#EFF6FF",color:"#1D4ED8",border:"none",borderRadius:4,padding:"6px 10px",cursor:"pointer",fontSize:"0.72rem",fontWeight:600}}>✏️</button>
                    {deleteConfirm===a.id?(
                      <div style={{display:"flex",gap:5}}>
                        <button onClick={()=>handleDelete(a.id)} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:4,padding:"6px 9px",cursor:"pointer",fontSize:"0.7rem",fontWeight:700}}>{t.yes}</button>
                        <button onClick={()=>setDeleteConfirm(null)} style={{background:"#F3F4F6",border:"none",borderRadius:4,padding:"6px 9px",cursor:"pointer",fontSize:"0.7rem"}}>{t.no}</button>
                      </div>
                    ):(
                      <button onClick={()=>setDeleteConfirm(a.id)} style={{background:"#FEF2F2",color:"#D0021B",border:"none",borderRadius:4,padding:"6px 10px",cursor:"pointer",fontSize:"0.72rem",fontWeight:600}}>🗑️</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{CSS}</style>
    </div>
  );

  // ══════════════════════════════════════════════════════════════
  // CONTACT PAGE
  // ══════════════════════════════════════════════════════════════
  if (page==="contact") return (
    <div style={{fontFamily:"sans-serif",minHeight:"100vh",background:"#F5F0E8"}}>
      {toast&&<Toast t={toast}/>}
      <SiteHeader lang={lang} switchLang={switchLang} t={t} setPage={setPage} activeSection={activeSection} setActiveSection={setActiveSection} setOpenArticle={setOpenArticle} showSearch={showSearch} setShowSearch={setShowSearch} searchQ={searchQ} setSearchQ={setSearchQ} searchResults={searchResults} setOpenArticleExt={(a)=>{ setOpenArticle(a); setPage("website"); }} NAV={NAV} NAV_LABEL={NAV_LABEL}/>
      <div style={{maxWidth:680,margin:"0 auto",padding:"40px 20px 60px"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,borderBottom:"3px solid #D0021B",paddingBottom:16,marginBottom:32}}>
          <div style={{width:4,height:28,background:"#D0021B",borderRadius:2}}></div>
          <h1 style={{fontFamily:"Georgia,serif",fontSize:"1.6rem",fontWeight:900,color:"#0A0F1E"}}>{t.contact}</h1>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28,marginBottom:36}}>
          {[{icon:"📧",title:"Email",val:"contact@dailypulse.in"},{icon:"📞",title:"Phone",val:"+91 98765 43210"},{icon:"📍",title:"Address",val:"12, Press Colony, New Delhi – 110001"},{icon:"🕐",title:"Working Hours",val:"Mon–Sat: 9 AM – 6 PM"}].map(i=>(
            <div key={i.title} style={{background:"#fff",borderRadius:8,padding:"18px 20px",boxShadow:"0 2px 8px rgba(0,0,0,.06)",display:"flex",gap:14,alignItems:"flex-start"}}>
              <div style={{fontSize:"1.6rem"}}>{i.icon}</div>
              <div>
                <div style={{fontSize:"0.75rem",fontWeight:700,color:"#9AA0AD",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4}}>{i.title}</div>
                <div style={{fontSize:"0.88rem",fontWeight:600,color:"#0A0F1E"}}>{i.val}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#fff",borderRadius:8,boxShadow:"0 2px 12px rgba(0,0,0,.08)",padding:28}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:"1.1rem",fontWeight:700,marginBottom:6,color:"#0A0F1E"}}>{t.contactDesc}</h2>
          <p style={{fontSize:"0.8rem",color:"#6B7280",marginBottom:22}}>Fill in the form below and our team will get back to you within 24 hours.</p>
          {contactStatus==="sent"?(
            <div style={{background:"#F0FDF4",border:"2px solid #86EFAC",borderRadius:8,padding:"24px",textAlign:"center"}}>
              <div style={{fontSize:"2.5rem",marginBottom:10}}>✅</div>
              <div style={{fontWeight:700,color:"#166534",fontSize:"1rem"}}>{t.sent}</div>
            </div>
          ):(
            <div style={{display:"grid",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <AdminField label={t.name+" *"}>
                  <input value={contactForm.name} onChange={e=>setContactForm(f=>({...f,name:e.target.value}))} placeholder="आपका नाम" style={iStyle(!contactForm.name&&contactStatus==="sending")}/>
                </AdminField>
                <AdminField label={t.email+" *"}>
                  <input value={contactForm.email} onChange={e=>setContactForm(f=>({...f,email:e.target.value}))} placeholder="email@example.com" type="email" style={iStyle(false)}/>
                </AdminField>
              </div>
              <AdminField label={t.message+" *"}>
                <textarea value={contactForm.message} onChange={e=>setContactForm(f=>({...f,message:e.target.value}))} placeholder="अपना संदेश यहाँ लिखें…" rows={5} style={{...iStyle(false),resize:"vertical"}}/>
              </AdminField>
              <button onClick={handleContactSubmit} disabled={contactStatus==="sending"}
                style={{background:contactStatus==="sending"?"#9CA3AF":"#D0021B",color:"#fff",border:"none",borderRadius:6,padding:"12px",fontSize:"0.9rem",fontWeight:700,cursor:contactStatus==="sending"?"not-allowed":"pointer",width:"100%"}}>
                {contactStatus==="sending"?"⏳ "+t.sending:"📤 "+t.send}
              </button>
            </div>
          )}
        </div>
      </div>
      <SiteFooter t={t} lang={lang} articles={articles} CATEGORIES_HI={CATEGORIES_HI} CATEGORIES_EN={CATEGORIES_EN} setActiveSection={setActiveSection} setPage={setPage}/>
      <style>{CSS}</style>
    </div>
  );

  // ══════════════════════════════════════════════════════════════
  // MAIN WEBSITE
  // ══════════════════════════════════════════════════════════════
  return (
    <div style={{fontFamily:"sans-serif",minHeight:"100vh",background:"#F5F0E8"}}>
      {toast&&<Toast t={toast}/>}
      <SiteHeader lang={lang} switchLang={switchLang} t={t} setPage={setPage} activeSection={activeSection} setActiveSection={setActiveSection} setOpenArticle={setOpenArticle} showSearch={showSearch} setShowSearch={setShowSearch} searchQ={searchQ} setSearchQ={setSearchQ} searchResults={searchResults} setOpenArticleExt={setOpenArticle} NAV={NAV} NAV_LABEL={NAV_LABEL}/>
      <main style={{maxWidth:1160,margin:"0 auto",padding:"28px 20px 56px"}}>
        {activeSection==="home"?(
          <>
            {featured&&(
              <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) 300px",gap:24,marginBottom:32}}>
                {/* Hero */}
                <div onClick={()=>setOpenArticle(featured)} style={{borderRadius:4,overflow:"hidden",position:"relative",minHeight:300,display:"flex",alignItems:"flex-end",cursor:"pointer",background:"#1a2540"}}>
                  <img src={featured.image||CAT_IMAGES[featured.category]||CAT_IMAGES["विश्व"]} alt={featured.title} onError={e=>{e.target.style.display="none";}} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,.1) 0%,rgba(10,15,30,.92) 100%)"}}></div>
                  <div style={{position:"relative",zIndex:1,padding:22}}>
                    <span style={{background:getCatColor(featured.category),color:"#fff",fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",padding:"3px 9px",borderRadius:2,display:"inline-block",marginBottom:9}}>{NAV_LABEL(featured.category)}</span>
                    <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(1.2rem,3vw,1.8rem)",fontWeight:800,lineHeight:1.25,color:"#fff",marginBottom:9}}>{featured.title}</h1>
                    <p style={{fontSize:"0.83rem",color:"rgba(255,255,255,.75)",lineHeight:1.5,marginBottom:10}}>{featured.excerpt}</p>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
                      <div style={{fontSize:"0.67rem",color:"#C8972A",fontWeight:600}}>By {featured.author} · {featured.time}</div>
                      <span style={{background:"rgba(255,255,255,.15)",color:"#fff",fontSize:"0.7rem",padding:"4px 12px",borderRadius:12,fontWeight:600}}>{t.readMore}</span>
                    </div>
                  </div>
                </div>
                {/* Side stack */}
                <div style={{display:"flex",flexDirection:"column"}}>
                  {rest.slice(0,4).map((a,i)=>(
                    <div key={a.id} onClick={()=>setOpenArticle(a)} style={{display:"flex",gap:10,padding:"12px 0",borderBottom:i<3?"1px solid #DDD9D0":"none",cursor:"pointer",borderRadius:4}}
                      onMouseEnter={e=>e.currentTarget.style.background="#FAF7F0"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <div style={{width:64,height:52,borderRadius:3,overflow:"hidden",flexShrink:0,background:"#1a2540"}}>
                        <img src={a.image||CAT_IMAGES[a.category]||CAT_IMAGES["विश्व"]} alt="" onError={e=>{e.target.style.display="none";}} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <span style={{background:getCatColor(a.category),color:"#fff",fontSize:"0.55rem",fontWeight:700,letterSpacing:"0.08em",padding:"2px 6px",borderRadius:2,display:"inline-block",marginBottom:4}}>{NAV_LABEL(a.category)}</span>
                        <div style={{fontFamily:"Georgia,serif",fontSize:"0.85rem",fontWeight:700,lineHeight:1.3,color:"#0A0F1E",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{a.title}</div>
                        <div style={{fontSize:"0.63rem",color:"#9AA0AD",marginTop:3}}>{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18,borderTop:"2px solid #0A0F1E",paddingTop:18}}>
              <div style={{width:22,height:3,background:"#D0021B"}}></div>
              <h2 style={{fontFamily:"Georgia,serif",fontSize:"0.88rem",fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",color:"#0A0F1E"}}>और खबरें</h2>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:18}}>
              {rest.slice(4).map(a=>(
                <ArticleCard key={a.id} a={a} onClick={()=>setOpenArticle(a)} catLabel={NAV_LABEL(a.category)} readMore={t.readMore}/>
              ))}
            </div>
          </>
        ):(
          <div>
            <div style={{display:"flex",alignItems:"center",gap:12,borderBottom:"3px solid #D0021B",paddingBottom:14,marginBottom:24}}>
              <div style={{width:4,height:26,background:getCatColor(activeSection)||"#D0021B",borderRadius:2}}></div>
              <h1 style={{fontFamily:"Georgia,serif",fontSize:"1.4rem",fontWeight:900,color:"#0A0F1E"}}>{NAV_LABEL(activeSection)}</h1>
              <span style={{fontSize:"0.7rem",color:"#9AA0AD"}}>{sectionArts.length} खबरें</span>
            </div>
            {sectionArts.length===0?(
              <div style={{textAlign:"center",padding:"56px 20px",color:"#9AA0AD"}}>
                <div style={{fontSize:"3rem",marginBottom:10}}>📭</div>
                <div style={{fontSize:"1rem",fontWeight:700,color:"#374151",marginBottom:6}}>{t.noArticles}</div>
                <button onClick={()=>setPage("admin")} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:4,padding:"9px 20px",fontSize:"0.8rem",fontWeight:700,cursor:"pointer"}}>⚙️ Admin</button>
              </div>
            ):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:18}}>
                {sectionArts.map(a=><ArticleCard key={a.id} a={a} onClick={()=>setOpenArticle(a)} catLabel={NAV_LABEL(a.category)} readMore={t.readMore}/>)}
              </div>
            )}
          </div>
        )}
      </main>
      <SiteFooter t={t} lang={lang} articles={articles} CATEGORIES_HI={CATEGORIES_HI} CATEGORIES_EN={CATEGORIES_EN} setActiveSection={setActiveSection} setPage={setPage}/>
      <style>{CSS}</style>
    </div>
  );
}

// ── SUB-COMPONENTS ─────────────────────────────────────────────────────────

function SiteHeader({lang,switchLang,t,setPage,activeSection,setActiveSection,setOpenArticle,showSearch,setShowSearch,searchQ,setSearchQ,searchResults,setOpenArticleExt,NAV,NAV_LABEL}) {
  return (
    <>
      {/* Ticker */}
      <div style={{background:"#D0021B",color:"#fff",fontSize:"0.7rem",fontWeight:700,display:"flex",alignItems:"center",height:30,overflow:"hidden"}}>
        <div style={{background:"#0A0F1E",padding:"0 14px",height:"100%",display:"flex",alignItems:"center",gap:6,flexShrink:0,whiteSpace:"nowrap"}}>
          <span style={{width:6,height:6,background:"#ff6b6b",borderRadius:"50%",display:"inline-block",animation:"blink 1s infinite"}}></span>
          {t.breaking}
        </div>
        <div style={{overflow:"hidden",flex:1}}>
          <div id="tickerTrack" style={{display:"flex",gap:48,whiteSpace:"nowrap",animation:"ticker 38s linear infinite"}}>
            {[...NAV.slice(1),...NAV.slice(1)].map((c,i)=><span key={i}>◆ &nbsp;{NAV_LABEL(c)} ताज़ा खबर</span>)}
          </div>
        </div>
      </div>
      {/* Masthead */}
      <header style={{background:"#0A0F1E",padding:"14px 20px"}}>
        <div style={{maxWidth:1160,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:"clamp(1.5rem,4vw,2.5rem)",fontWeight:900,letterSpacing:"-0.01em",lineHeight:1,color:"#fff",cursor:"pointer"}} onClick={()=>{setActiveSection("home");setOpenArticle(null);setPage("website");}}>
            दैनिक <span style={{color:"#D0021B"}}>पल्स</span>
          </div>
          <div style={{textAlign:"center",flex:1,display:"none"}}>
            <div style={{fontSize:"0.58rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"#9AA0AD"}}>{t.tagline}</div>
          </div>
          <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
            {/* Language switcher */}
            <div style={{display:"flex",background:"rgba(255,255,255,.08)",borderRadius:4,overflow:"hidden"}}>
              {["hi","en"].map(l=>(
                <button key={l} onClick={()=>switchLang(l)} style={{background:lang===l?"#D0021B":"transparent",color:"#fff",border:"none",padding:"6px 12px",fontSize:"0.72rem",fontWeight:700,cursor:"pointer",transition:"background .2s"}}>
                  {l==="hi"?"हि":"EN"}
                </button>
              ))}
            </div>
            {/* Search */}
            <div style={{position:"relative"}}>
              <button onClick={()=>setShowSearch(s=>!s)} style={{background:"rgba(255,255,255,.1)",color:"#fff",border:"none",borderRadius:4,padding:"7px 11px",fontSize:"0.85rem",cursor:"pointer"}}>🔍</button>
              {showSearch&&(
                <div style={{position:"absolute",right:0,top:"110%",zIndex:200,background:"#fff",borderRadius:8,boxShadow:"0 8px 30px rgba(0,0,0,.2)",padding:14,width:290}}>
                  <input autoFocus value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder={t.search}
                    style={{width:"100%",padding:"9px 12px",border:"1.5px solid #D1D5DB",borderRadius:6,fontSize:"0.85rem",outline:"none",boxSizing:"border-box"}}/>
                  {searchResults.length>0&&(
                    <div style={{marginTop:10,maxHeight:220,overflowY:"auto"}}>
                      {searchResults.map(r=>(
                        <div key={r.id} onClick={()=>{setOpenArticleExt(r);setShowSearch(false);setSearchQ("");}}
                          style={{padding:"9px 10px",borderRadius:4,cursor:"pointer",fontSize:"0.8rem",fontWeight:600,color:"#111",borderBottom:"1px solid #f0f0f0",display:"flex",alignItems:"center",gap:8}}
                          onMouseEnter={e=>e.currentTarget.style.background="#FEF2F2"}
                          onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                          <span>{r.emoji}</span>{r.title}
                        </div>
                      ))}
                    </div>
                  )}
                  {searchQ.length>1&&searchResults.length===0&&<div style={{fontSize:"0.8rem",color:"#9AA0AD",padding:"8px 10px"}}>कोई खबर नहीं मिली</div>}
                </div>
              )}
            </div>
            <button onClick={()=>setPage("admin")} style={{background:"#D0021B",color:"#fff",border:"none",borderRadius:4,padding:"7px 13px",fontSize:"0.72rem",fontWeight:700,cursor:"pointer"}}>⚙️ {t.admin}</button>
          </div>
        </div>
      </header>
      {/* Nav */}
      <nav style={{background:"#0A0F1E",borderBottom:"3px solid #D0021B",padding:"0 20px",overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
        <div style={{maxWidth:1160,margin:"0 auto",display:"flex"}}>
          {NAV.map(n=>(
            <button key={n} onClick={()=>{setActiveSection(n);setOpenArticle(null);setPage("website");}}
              style={{background:"none",border:"none",borderBottom:activeSection===n?"3px solid #C8972A":"3px solid transparent",color:activeSection===n?"#C8972A":"#ccc",fontWeight:600,fontSize:"0.7rem",letterSpacing:"0.06em",padding:"11px 13px",cursor:"pointer",whiteSpace:"nowrap",marginBottom:-3,fontFamily:"sans-serif"}}>
              {NAV_LABEL(n)}
            </button>
          ))}
          <button onClick={()=>{setPage("contact");setActiveSection("none");}}
            style={{background:"none",border:"none",borderBottom:"3px solid transparent",color:"#ccc",fontWeight:600,fontSize:"0.7rem",letterSpacing:"0.06em",padding:"11px 13px",cursor:"pointer",whiteSpace:"nowrap",marginBottom:-3,marginLeft:"auto",fontFamily:"sans-serif"}}>
            📩 {t.contact}
          </button>
        </div>
      </nav>
    </>
  );
}

function SiteFooter({t,lang,articles,CATEGORIES_HI,CATEGORIES_EN,setActiveSection,setPage}) {
  const NAV_LABEL = (s) => lang==="hi" ? s : (CATEGORIES_EN[CATEGORIES_HI.indexOf(s)]||s);
  return (
    <footer style={{background:"#0A0F1E",color:"#9AA0AD",padding:"32px 20px 18px"}}>
      <div style={{maxWidth:1160,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"auto 1fr 1fr 1fr",gap:24,marginBottom:24,flexWrap:"wrap"}}>
          <div>
            <div style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",fontWeight:900,color:"#fff",marginBottom:8}}>दैनिक <span style={{color:"#D0021B"}}>पल्स</span></div>
            <div style={{fontSize:"0.75rem",lineHeight:1.7,maxWidth:200,marginBottom:14}}>{t.since}</div>
            <div style={{display:"flex",gap:8}}>
              {["🐦","📘","📸","▶️"].map((icon,i)=>(
                <div key={i} style={{width:32,height:32,background:"rgba(255,255,255,.08)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.85rem",cursor:"pointer"}}>{icon}</div>
              ))}
            </div>
          </div>
          <div>
            <div style={{fontSize:"0.68rem",fontWeight:700,color:"#F0EDE6",marginBottom:10,letterSpacing:"0.08em",textTransform:"uppercase"}}>{t.sections}</div>
            {CATEGORIES_HI.slice(0,5).map(n=>(
              <button key={n} onClick={()=>{setActiveSection(n);setPage("website");}} style={{background:"none",border:"none",color:"#9AA0AD",fontSize:"0.75rem",cursor:"pointer",padding:"3px 0",display:"block",fontFamily:"sans-serif",textAlign:"left"}}>{NAV_LABEL(n)}</button>
            ))}
          </div>
          <div>
            <div style={{fontSize:"0.68rem",fontWeight:700,color:"#F0EDE6",marginBottom:10,letterSpacing:"0.08em",textTransform:"uppercase"}}>{t.more}</div>
            {CATEGORIES_HI.slice(5).map(n=>(
              <button key={n} onClick={()=>{setActiveSection(n);setPage("website");}} style={{background:"none",border:"none",color:"#9AA0AD",fontSize:"0.75rem",cursor:"pointer",padding:"3px 0",display:"block",fontFamily:"sans-serif",textAlign:"left"}}>{NAV_LABEL(n)}</button>
            ))}
          </div>
          <div>
            <div style={{fontSize:"0.68rem",fontWeight:700,color:"#F0EDE6",marginBottom:10,letterSpacing:"0.08em",textTransform:"uppercase"}}>Company</div>
            {["About Us","Careers","Advertise","Privacy Policy"].map(n=>(
              <div key={n} style={{color:"#9AA0AD",fontSize:"0.75rem",padding:"3px 0",cursor:"pointer"}}>{n}</div>
            ))}
            <button onClick={()=>setPage("contact")} style={{background:"none",border:"none",color:"#C8972A",fontSize:"0.75rem",cursor:"pointer",padding:"3px 0",display:"block",fontFamily:"sans-serif",fontWeight:600}}>📩 {t.contact}</button>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:14,display:"flex",justifyContent:"space-between",fontSize:"0.67rem",flexWrap:"wrap",gap:8}}>
          <span>© 2026 दैनिक पल्स · {articles.length} खबरें · {t.allRights}</span>
          <span>सत्य के साथ, हमेशा।</span>
        </div>
      </div>
    </footer>
  );
}

function ArticleCard({a,onClick,catLabel,readMore}) {
  const [hov,setHov]=useState(false);
  const imgSrc = a.image||CAT_IMAGES[a.category]||CAT_IMAGES["विश्व"];
  return (
    <div onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:"#fff",borderRadius:4,overflow:"hidden",cursor:"pointer",boxShadow:hov?"0 6px 20px rgba(0,0,0,.13)":"0 2px 8px rgba(0,0,0,.06)",transition:"all .2s",transform:hov?"translateY(-3px)":"translateY(0)",borderTop:`3px solid ${hov?getCatColor(a.category):"#E8E5DF"}`}}>
      <div style={{height:110,overflow:"hidden",position:"relative",background:"#1a2540"}}>
        <img src={imgSrc} alt={a.title} onError={e=>{e.target.style.display="none";}} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .3s",transform:hov?"scale(1.05)":"scale(1)"}}/>
        <div style={{position:"absolute",bottom:6,left:8}}>
          <span style={{background:getCatColor(a.category),color:"#fff",fontSize:"0.55rem",fontWeight:700,letterSpacing:"0.08em",padding:"2px 6px",borderRadius:2}}>{catLabel}</span>
        </div>
      </div>
      <div style={{padding:"12px 14px 14px"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:"0.9rem",fontWeight:700,lineHeight:1.35,color:"#0A0F1E",marginBottom:6,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{a.title}</div>
        <div style={{fontSize:"0.74rem",color:"#4A5568",lineHeight:1.55,marginBottom:8,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{a.excerpt}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:"0.63rem",color:"#9AA0AD"}}>By {a.author} · {a.time}</div>
          <div style={{display:"flex",alignItems:"center",gap:4,fontSize:"0.63rem",color:"#9AA0AD"}}>
            <span>💬 {(a.comments||[]).length}</span>
          </div>
        </div>
        <div style={{marginTop:9,color:"#D0021B",fontSize:"0.72rem",fontWeight:700}}>{readMore}</div>
      </div>
    </div>
  );
}

function AdminField({label,error,children}) {
  return (
    <div>
      <label style={{fontSize:"0.77rem",fontWeight:600,color:"#374151",display:"block",marginBottom:5}}>{label}</label>
      {children}
      {error&&<span style={{fontSize:"0.7rem",color:"#D0021B",marginTop:3,display:"block"}}>⚠ {error}</span>}
    </div>
  );
}

function Toast({t}) {
  return <div style={{position:"fixed",top:20,right:20,zIndex:9999,background:t.type==="err"?"#D0021B":"#15803d",color:"#fff",padding:"12px 20px",borderRadius:4,fontSize:"0.85rem",fontWeight:600,boxShadow:"0 4px 20px rgba(0,0,0,.3)",animation:"fadein .2s",maxWidth:280}}>{t.msg}</div>;
}

const CSS = `
  @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
  @keyframes fadein{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
  *{box-sizing:border-box}
  ::-webkit-scrollbar{height:3px;width:3px}
  ::-webkit-scrollbar-thumb{background:#D0021B}
  button:focus-visible{outline:2px solid #D0021B;outline-offset:2px}
  select,input,textarea{font-family:sans-serif}
`;
