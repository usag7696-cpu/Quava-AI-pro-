const chatBox=document.getElementById("chat-box");
const input=document.getElementById("user-input");
const sendBtn=document.getElementById("send-btn");

sendBtn.onclick=sendMessage;
input.addEventListener("keypress",e=>{if(e.key==="Enter")sendMessage();});

function sendMessage(){
let text=input.value.trim();
if(!text) return;
addMessage(text,"user");
input.value="";
setTimeout(()=>{
addMessage(generateResponse(text.toLowerCase()),"ai");
},400);
}

function addMessage(text,type){
let msg=document.createElement("div");
msg.className="message "+type;
msg.innerHTML=text;
chatBox.appendChild(msg);
chatBox.scrollTop=chatBox.scrollHeight;
}

function generateResponse(text){

// رياضيات
if(text.match(/^[0-9+\-*/(). ]+$/)){
try{return "🧮 الناتج هو: "+eval(text);}
catch{return "عملية حسابية غير صحيحة.";}
}

// برمجة
if(text.includes("برمجة")||text.includes("programming"))
return "البرمجة هي حل المشاكل باستخدام كود. ابدأ بـ HTML ثم CSS ثم JavaScript.";

// ذكاء اصطناعي
if(text.includes("ذكاء")||text.includes("ai"))
return "الذكاء الاصطناعي بيخلي الكمبيوتر يتعلم من البيانات ويتخذ قرارات.";

// فلوس
if(text.includes("فلوس")||text.includes("ربح")||text.includes("شغل"))
return "ممكن تكسب فلوس من البرمجة، التصميم، التجارة الإلكترونية، أو العمل الحر.";

// تخسيس
if(text.includes("تخس")||text.includes("رجيم")||text.includes("وزن"))
return "أفضل طريقة للتخسيس: أكل صحي + رياضة + نوم منتظم.";

// مذاكرة
if(text.includes("اذاكر")||text.includes("مذاكرة"))
return "ذاكر 45 دقيقة بتركيز وخد راحة 10 دقائق. وراجع باستمرار.";

// موبايلات
if(text.includes("موبايل")||text.includes("تليفون"))
return "اختار موبايل حسب ميزانيتك. الفئة العالية: سامسونج و آيفون.";

// حب
if(text.includes("حب"))
return "الحب الحقيقي قائم على الاحترام والثقة والتفاهم.";

// اكتئاب
if(text.includes("حزين")||text.includes("مكتئب"))
return "لو حاسس بحزن، حاول تتكلم مع حد قريب منك وماتكتمش جواك.";

// ديني
if(text.includes("دعاء"))
return "اللهم اجعلني من عبادك الصالحين ووفقني لما تحب وترضى.";

// رياضة
if(text.includes("تمرين")||text.includes("رياضة"))
return "أفضل تمارين: الجري، تمارين المقاومة، وتمارين الجسم الكامل.";

// عام
if(text.includes("مين انت"))
return "أنا Quava AI - Developer Mohamed_Uncle 🤖🔥";

// افتراضي ذكي
return "سؤالك جميل 👍 حاول تكتب كلمات أوضح عشان أقدر أساعدك بشكل أفضل.";
}