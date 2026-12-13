const messages = document.getElementById("messages");
const choices = document.getElementById("choices");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const progressBar = document.getElementById("progressBar");
const stepLabel = document.getElementById("stepLabel");
const progressPercent = document.getElementById("progressPercent");

const questions = [
  {key:"interests", question:"Trước tiên, bạn thích nhóm hoạt động nào nhất? Có thể chọn một phương án gần với mình nhất.", options:["Công nghệ, máy tính, giải quyết vấn đề","Kinh doanh, quản lý, khởi nghiệp","Giao tiếp, ngôn ngữ, làm việc với mọi người","Sáng tạo, thiết kế, nghệ thuật","Khoa học, sức khỏe, chăm sóc con người","Kỹ thuật, máy móc, xây dựng"]},
  {key:"subjects", question:"Những môn học nào bạn cảm thấy yêu thích hoặc có thế mạnh? (Bạn có thể ghi nhiều môn.)", options:["Toán – Tin – Vật lí","Văn – Sử – Địa","Tiếng Anh – Ngoại ngữ","Sinh – Hóa","Mỹ thuật – Công nghệ","Các môn khá đồng đều"]},
  {key:"strengths", question:"Bạn thấy điểm mạnh nổi bật của mình là gì?", options:["Tư duy logic, phân tích","Giao tiếp, thuyết trình","Sáng tạo, có ý tưởng","Kiên nhẫn, cẩn thận","Tổ chức, lãnh đạo","Thực hành, làm việc kỹ thuật"]},
  {key:"workstyle", question:"Bạn mong muốn môi trường làm việc trong tương lai như thế nào?", options:["Làm việc với máy tính và dữ liệu","Gặp gỡ, hỗ trợ nhiều người","Năng động, có tính cạnh tranh","Sáng tạo và linh hoạt","Phòng thí nghiệm hoặc cơ sở chuyên môn","Nhà xưởng, công trình hoặc thực địa"]},
  {key:"priority", question:"Điều gì quan trọng nhất khi bạn chọn ngành học?", options:["Đúng sở thích và đam mê","Phù hợp năng lực học tập","Cơ hội việc làm rộng mở","Thu nhập và khả năng phát triển","Học phí, vị trí và điều kiện gia đình","Cân bằng nhiều yếu tố"]}
];
let answers = {};
let current = 0;
let finished = false;

function addMessage(text, who="bot", html=false){
  const wrap=document.createElement("div"); wrap.className=`message ${who}`;
  const bubble=document.createElement("div"); bubble.className="bubble";
  if(html) bubble.innerHTML=text; else bubble.textContent=text;
  const time=document.createElement("span"); time.className="time"; time.textContent=who==="bot"?"CareerBot":"Bạn";
  wrap.append(bubble,time); messages.append(wrap); messages.scrollTop=messages.scrollHeight;
}
function setProgress(){
  const pct=Math.round(((Math.min(current,5)+1)/6)*100);
  progressBar.style.width=(finished?100:Math.min(90,Math.round((current+1)/5*100)))+"%";
  stepLabel.textContent=finished?"Hoàn thành":"Bước "+(current+1)+" / 5";
  progressPercent.textContent=finished?"100%":Math.round((current+1)/5*100)+"%";
}
function showQuestion(){
  const q=questions[current]; addMessage(q.question);
  choices.innerHTML="";
  q.options.forEach(option=>{
    const b=document.createElement("button"); b.className="choice-btn"; b.textContent=option;
    b.onclick=()=>answer(option); choices.append(b);
  });
  setProgress();
}
function answer(value){
  if(finished)return;
  answers[questions[current].key]=value;
  addMessage(value,"user");
  choices.innerHTML="";
  current++;
  if(current<questions.length){showQuestion();}
  else{finished=true;setProgress(); showResult();}
}
function getRecommendations(){
  const all=Object.values(answers).join(" ").toLowerCase();
  let rec=[];
  const add=(name,why,subjects,explore)=>rec.push({name,why,subjects,explore});
  if(all.includes("công nghệ")||all.includes("máy tính")||all.includes("logic")||all.includes("toán – tin")){
    add("Công nghệ thông tin / Khoa học máy tính","Có liên hệ với sự quan tâm đến công nghệ, tư duy logic và giải quyết vấn đề.","Toán, Tin học, Tiếng Anh","Lập trình, phát triển phần mềm, dữ liệu, an toàn thông tin.");
  }
  if(all.includes("kinh doanh")||all.includes("quản lý")||all.includes("tổ chức")||all.includes("cạnh tranh")){
    add("Quản trị kinh doanh / Marketing","Có thể phù hợp nếu bạn thích tổ chức công việc, tìm hiểu thị trường và môi trường năng động.","Toán, Ngữ văn, Tiếng Anh","Marketing số, quản trị nhân lực, quản trị dự án, phân tích kinh doanh.");
  }
  if(all.includes("giao tiếp")||all.includes("ngôn ngữ")||all.includes("ngoại ngữ")||all.includes("thuyết trình")){
    add("Ngôn ngữ / Truyền thông / Quan hệ công chúng","Có liên hệ với sở thích giao tiếp, sử dụng ngôn ngữ và làm việc với mọi người.","Ngoại ngữ, Ngữ văn, Lịch sử","Biên – phiên dịch, truyền thông, nội dung số, quan hệ công chúng.");
  }
  if(all.includes("sáng tạo")||all.includes("thiết kế")||all.includes("nghệ thuật")||all.includes("mỹ thuật")){
    add("Thiết kế đồ họa / Thiết kế đa phương tiện","Có thể phù hợp với xu hướng sáng tạo, tư duy hình ảnh và mong muốn tạo ra sản phẩm trực quan.","Mỹ thuật, Tin học, Ngữ văn","Thiết kế đồ họa, UI/UX, hoạt hình, sản xuất nội dung.");
  }
  if(all.includes("khoa học")||all.includes("sức khỏe")||all.includes("sinh – hóa")||all.includes("phòng thí nghiệm")){
    add("Khoa học sức khỏe / Công nghệ sinh học","Có liên hệ với sự quan tâm đến khoa học tự nhiên, sức khỏe và hoạt động chuyên môn.","Sinh học, Hóa học, Toán","Công nghệ sinh học, xét nghiệm, y tế công cộng và các ngành sức khỏe (tùy điều kiện đào tạo).");
  }
  if(all.includes("kỹ thuật")||all.includes("máy móc")||all.includes("vật lí")||all.includes("nhà xưởng")){
    add("Các ngành kỹ thuật / Cơ điện tử","Có thể phù hợp nếu bạn thích máy móc, thực hành và tìm hiểu cách hệ thống vận hành.","Toán, Vật lí, Tin học","Cơ điện tử, điện – điện tử, tự động hóa, kỹ thuật cơ khí.");
  }
  if(rec.length===0){
    add("Nhóm ngành kinh tế – xã hội","Thông tin hiện tại chưa đủ để xác định một hướng nổi bật; nhóm ngành này là điểm khởi đầu để bạn tìm hiểu thêm.","Toán, Ngữ văn, Ngoại ngữ","Kinh tế, luật, giáo dục, xã hội học và quản trị.");
  }
  return rec.slice(0,4);
}
function showResult(){
  const rec=getRecommendations();
  let html=`<div class="result-title">🌟 Gợi ý hướng nghiệp ban đầu của bạn</div><p>Mình đã tổng hợp câu trả lời và tìm ra một số nhóm ngành đáng để bạn khám phá. Đây là gợi ý tham khảo, không phải kết luận chắc chắn về nghề nghiệp phù hợp.</p>`;
  rec.forEach((r,i)=>{html+=`<div class="result-card"><strong>${i+1}. ${r.name}</strong><p><b>Vì sao được gợi ý:</b> ${r.why}</p><p><b>Môn nên chú ý:</b> ${r.subjects}</p><p><b>Có thể tìm hiểu:</b> ${r.explore}</p></div>`;});
  html+=`<p><b>Ưu tiên bạn đã chọn:</b> ${answers.priority}</p><p class="small-note">Lưu ý: Kết quả được tạo từ quy tắc đơn giản dựa trên câu trả lời, chưa phải đánh giá tâm lý hay dự báo việc làm. Hãy kiểm tra chương trình đào tạo, tổ hợp xét tuyển, học phí và điểm chuẩn trên website chính thức của trường.</p>`;
  addMessage(html,"bot",true);
  addMessage("Bạn muốn hỏi thêm điều gì? Ví dụ: “Em nên tìm hiểu ngành Công nghệ thông tin ở những trường nào?” hoặc “Em cần chuẩn bị gì để học Marketing?”");
  choices.innerHTML="";
  ["Giải thích kỹ hơn về ngành được gợi ý","Tôi muốn xem lại câu trả lời","Bắt đầu tư vấn lại"].forEach((v,i)=>{
    const b=document.createElement("button");b.className="choice-btn";b.textContent=v;
    b.onclick=()=>{if(i===2)resetChat();else if(i===1){addMessage("Bạn có thể nhấn nút Làm mới để thực hiện lại phần khảo sát.","bot");}else{addMessage("Bạn hãy nhập tên ngành muốn tìm hiểu. Mình sẽ giải thích khái quát về công việc, kỹ năng cần có và những điều nên kiểm tra trước khi chọn ngành.");}};choices.append(b);
  });
}
form.addEventListener("submit",e=>{
  e.preventDefault();const value=input.value.trim();if(!value)return;
  addMessage(value,"user");input.value="";
  if(!finished){addMessage("Cảm ơn bạn! Bạn hãy chọn một phương án bên trên để hoàn thành phần khảo sát nhé.");}
  else{
    const lower=value.toLowerCase();
    let reply="Mình có thể giúp bạn tìm hiểu khái quát về ngành học, kỹ năng cần có và các yếu tố nên cân nhắc. Bạn nên đối chiếu thông tin tuyển sinh, học phí và chương trình đào tạo trên website chính thức của trường.";
    if(lower.includes("công nghệ thông tin")||lower.includes("it")) reply="Công nghệ thông tin gồm nhiều hướng như phát triển phần mềm, hệ thống máy tính, dữ liệu và an toàn thông tin. Bạn nên thử học lập trình cơ bản, rèn Toán và Tiếng Anh, đồng thời tìm hiểu chương trình đào tạo của từng trường.";
    else if(lower.includes("marketing")) reply="Marketing tìm hiểu nhu cầu khách hàng và cách đưa sản phẩm, dịch vụ đến đúng đối tượng. Ngành này thường cần giao tiếp, sáng tạo, phân tích dữ liệu và khả năng thích nghi với công nghệ số.";
    else if(lower.includes("ngôn ngữ")||lower.includes("tiếng anh")) reply="Các ngành ngôn ngữ có thể mở ra hướng biên – phiên dịch, giáo dục, du lịch, truyền thông hoặc công việc tại doanh nghiệp. Ngoài ngoại ngữ, bạn nên phát triển kỹ năng viết, giao tiếp và kiến thức chuyên ngành.";
    else if(lower.includes("điểm chuẩn")||lower.includes("trường nào")) reply="Điểm chuẩn và ngành tuyển sinh thay đổi theo từng năm, phương thức và trường. Bạn hãy kiểm tra đề án tuyển sinh mới nhất trên website chính thức của trường; đừng chỉ dựa vào một nguồn tổng hợp.";
    addMessage(reply);
  }
});
function resetChat(){messages.innerHTML="";choices.innerHTML="";answers={};current=0;finished=false;addMessage("Xin chào! Mình là CareerBot 👋 Mình sẽ hỏi bạn 5 câu để hiểu hơn về sở thích, môn học và định hướng của bạn. Bắt đầu nhé!");showQuestion();}
document.getElementById("resetBtn").addEventListener("click",resetChat);
showQuestion();
