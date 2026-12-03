const $ = (id) => document.getElementById(id);
const state = { phone: "", name: "", email: "", loans: [], selectedBand: null };
const screens = ["loginScreen","otpScreen","accountScreen","dashboardScreen","loansScreen","applicationScreen","confirmationScreen","historyScreen","profileScreen"];
const money = n => "ZWG " + Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function show(id){
  screens.forEach(s => $(s).classList.toggle("active",s===id));
  $("logoutBtn").classList.toggle("hidden",!["dashboardScreen","loansScreen","applicationScreen","confirmationScreen","historyScreen","profileScreen"].includes(id));
  if(id==="dashboardScreen") updateDashboard();
  if(id==="profileScreen") updateProfile();
  if(id==="historyScreen") renderHistory();
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>show(btn.dataset.go)));
$("brandHome").addEventListener("click",e=>{e.preventDefault();show(state.name?"dashboardScreen":"loginScreen")});
function validZambiaNumber(raw){
  const n=raw.replace(/\D/g,"");
  // Zambian mobile numbers use 9 digits after +260 and begin with 7,  app-specific accepted ranges.
  return /^7\d{8}$/.test(n);
}
$("loginForm").addEventListener("submit",e=>{
  e.preventDefault(); const raw=$("phone").value.trim();
  if(!validZambiaNumber(raw)){ $("phoneError").textContent="Enter a valid 9-digit Zambia mobile number beginning with 7."; return; }
  $("phoneError").textContent=""; state.phone="+260"+raw.replace(/\D/g,""); $("otpPhonePreview").textContent=state.phone;
  show("otpScreen");
});
$("otp").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,6)});
$("otpForm").addEventListener("submit",e=>{
  e.preventDefault(); const code=$("otp").value.trim();
  if(!/^\d{6}$/.test(code)){ $("otpError").textContent="Enter any six numeric digits."; return; }
  $("otpError").textContent=""; show(state.name?"dashboardScreen":"accountScreen");
});
$("accountForm").addEventListener("submit",e=>{
  e.preventDefault();
  const pin=$("accountPin").value;
  if(!/^\d{4}$/.test(pin)){ $("accountError").textContent="Create a four-digit fictional demo PIN.";return; }
  state.name=$("fullName").value.trim(); state.email=$("email").value.trim();
  if(!state.name){$("accountError").textContent="Enter your name.";return;}
  $("accountError").textContent=""; show("dashboardScreen");
});
function updateDashboard(){
  $("customerName").textContent=state.name.split(" ")[0]||"Customer";
  $("avatar").textContent=(state.name[0]||"C").toUpperCase();
}
function updateProfile(){
  $("profileName").textContent=state.name; $("profilePhone").textContent=state.phone;
  $("profileAvatar").textContent=(state.name[0]||"C").toUpperCase();
}
const bands=[
  {min:100,max:1000,label:"ZWG 100 – 1,000",periods:["1 month"]},
  {min:5000,max:10000,label:"ZWG 5,000 – 10,000",periods:["1 month"]},
  {min:15000,max:35000,label:"ZWG 15,000 – 35,000",periods:["3 months"]},
  {min:40000,max:60000,label:"ZWG 40,000 – 60,000",periods:["6 months","12 months"]},
  {min:80001,max:1000000,label:"Above ZWG 80,000",periods:["2 years"]}
];
document.querySelectorAll(".loan-option").forEach((btn,i)=>btn.addEventListener("click",()=>{
  state.selectedBand=bands[i]; $("loanAmount").min=bands[i].min; $("loanAmount").max=bands[i].max;
  $("loanAmount").value=bands[i].min; populatePeriods(); calculate(); show("applicationScreen");
}));
function populatePeriods(){
  $("period").innerHTML=state.selectedBand.periods.map(p=>`<option value="${p}">${p}</option>`).join("");
}
function calculate(){
  const principal=Number($("loanAmount").value)||0, interest=principal*.05;
  $("calcPrincipal").textContent=money(principal); $("calcInterest").textContent=money(interest); $("calcTotal").textContent=money(principal+interest);
}
$("loanAmount").addEventListener("input",calculate); $("period").addEventListener("change",calculate);
$("loanForm").addEventListener("submit",e=>{
  e.preventDefault(); const amount=Number($("loanAmount").value), band=state.selectedBand;
  if(!band || amount<band.min || amount>band.max){$("loanError").textContent="Enter an amount within the selected loan category.";return;}
  if(!$("agree").checked){$("loanError").textContent="Please confirm that you understand this is a demo.";return;}
  const interest=amount*.05, record={id:"DEMO-"+String(Date.now()).slice(-7),amount,interest,total:amount+interest,period:$("period").value,date:new Date().toLocaleString(),status:"Pending"};
  state.loans.unshift(record); $("loanError").textContent="";
  $("receipt").innerHTML=[
    ["Reference",record.id],["Requested amount",money(record.amount)],["One-time interest (5%)",money(record.interest)],["Total repayment",money(record.total)],["Repayment period",record.period],["Application status","Pending (simulated)"]
  ].map(([k,v])=>`<div class="receipt-row"><span>${k}</span><strong>${v}</strong></div>`).join("");
  show("confirmationScreen");
});
function renderHistory(){
  const host=$("historyList");
  if(!state.loans.length){host.innerHTML='<div class="empty">No demo loan applications yet.<br>Choose “Apply for a loan” to create one.</div>';return;}
  host.innerHTML=state.loans.map(r=>`<article class="history-item"><div class="history-head"><span>${money(r.amount)}</span><span class="pill">${r.status} · Demo</span></div><p>Ref: ${r.id}</p><p>Interest: ${money(r.interest)} · Total: ${money(r.total)}</p><p>Period: ${r.period} · ${r.date}</p></article>`).join("");
}
function logout(){
  state.phone="";state.name="";state.email="";state.loans=[];state.selectedBand=null;
  $("loginForm").reset();$("otpForm").reset();$("accountForm").reset();$("loanForm").reset();
  show("loginScreen");
}
$("logoutBtn").addEventListener("click",logout);$("profileLogout").addEventListener("click",logout);
