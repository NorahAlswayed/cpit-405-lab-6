const setCookie=(n,v,d=30)=>{const t=new Date();t.setTime(t.getTime()+d*86400000);document.cookie=`${n}=${encodeURIComponent(v)};expires=${t.toUTCString()};path=/;SameSite=Lax`};
const getCookie=n=>{const c=document.cookie.split("; ").find(r=>r.startsWith(n+"="));return c?decodeURIComponent(c.split("=")[1]):""};
const delCookie=n=>setCookie(n,"",-1);
const readInt=(n,f=0)=>Number.parseInt(getCookie(n),10)||f;

let comments=[];
const btnLike=document.getElementById("btnLike");
const btnDislike=document.getElementById("btnDislike");
const likeCountEl=document.getElementById("likeCount");
const dislikeCountEl=document.getElementById("dislikeCount");
const voteWarn=document.getElementById("voteWarn");
const textarea=document.getElementById("commentInput");
const btnSubmit=document.getElementById("btnSubmit");
const btnClear=document.getElementById("btnClear");
const btnReset=document.getElementById("btnReset");
const commentNotice=document.getElementById("commentNotice");
const commentsList=document.getElementById("commentsList");

function init(){
  likeCountEl.textContent=readInt("likeCount");
  dislikeCountEl.textContent=readInt("dislikeCount");
  const submitted=getCookie("submitted")==="true";
  const saved=getCookie("userComment");
  btnLike.disabled=submitted;
  btnDislike.disabled=submitted;
  voteWarn.textContent="";
  commentsList.innerHTML="";
  if(submitted&&saved){
    comments=[saved];
    const li=document.createElement("li");
    li.textContent=saved;
    commentsList.appendChild(li);
    textarea.value="";
    textarea.disabled=false; 
    btnSubmit.disabled=true;
    commentNotice.textContent="Submitted.";
  }else{
    comments=[];
    textarea.disabled=false;
    btnSubmit.disabled=false;
    commentNotice.textContent="";
  }
}

btnLike.onclick=()=>{
  if(getCookie("submitted")==="true")return;
  const choice=getCookie("userChoice");
  if(choice==="dislike"){
    setCookie("dislikeCount",readInt("dislikeCount")-1);
    dislikeCountEl.textContent=readInt("dislikeCount");
  }
  if(choice!=="like"){
    setCookie("likeCount",readInt("likeCount")+1);
    likeCountEl.textContent=readInt("likeCount");
    setCookie("userChoice","like");
  }
};

btnDislike.onclick=()=>{
  if(getCookie("submitted")==="true")return;
  const choice=getCookie("userChoice");
  if(choice==="like"){
    setCookie("likeCount",readInt("likeCount")-1);
    likeCountEl.textContent=readInt("likeCount");
  }
  if(choice!=="dislike"){
    setCookie("dislikeCount",readInt("dislikeCount")+1);
    dislikeCountEl.textContent=readInt("dislikeCount");
    setCookie("userChoice","dislike");
  }
};

btnSubmit.onclick=()=>{
  if(getCookie("submitted")==="true"){commentNotice.textContent="You already submitted";return;}
  const text=textarea.value.trim();
  if(!text){commentNotice.textContent="Comment cannot be empty.";return;}
  comments.push(text);
  setCookie("userComment",text);
  setCookie("submitted","true");
  const li=document.createElement("li");
  li.textContent=text;
  commentsList.appendChild(li);
  textarea.value="";
  textarea.disabled=false;  
  btnSubmit.disabled=true;  
  btnLike.disabled=true;
  btnDislike.disabled=true;
  commentNotice.textContent="Submitted.";
};

btnClear.onclick=()=>{textarea.value="";};
btnReset.onclick=()=>{
  ["userChoice","userComment","likeCount","dislikeCount","submitted"].forEach(delCookie);
  comments=[];
  commentNotice.textContent="";
  voteWarn.textContent="";
  init();
};

document.addEventListener("DOMContentLoaded",init);
