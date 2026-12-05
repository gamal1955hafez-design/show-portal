var SB_URL='https://qsaygcxbxpznyylhmdou.supabase.co',SB_KEY='sb_publishable_6VuUvs-uAh1dORIwG9-5zg_hvZiLcgw';
var COURSE_URL='https://gamal1955hafez-design.github.io/show-organization/';
function rpc(fn,args){
  return fetch(SB_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(args||{})})
   .then(function(r){return r.text().then(function(t){var j;try{j=JSON.parse(t)}catch(e){j=null}
     if(!r.ok){var m=(j&&j.message)||'error';var e=new Error(m);throw e}return j;});});
}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function arn(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]});}
