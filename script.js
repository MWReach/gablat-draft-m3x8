(function(){
  var form=document.getElementById('enquiry');
  if(!form||!window.fetch)return;
  var status=document.getElementById('form-status');
  form.addEventListener('submit',function(e){
    var key=form.querySelector('[name=access_key]').value;
    e.preventDefault();
    if(key==='YOUR_WEB3FORMS_ACCESS_KEY'){
      status.className='status err';
      status.textContent='This is a draft mock-up. The form is not switched on yet, so please call or WhatsApp 07495 075218.';
      return;
    }
    var btn=form.querySelector('button');
    btn.disabled=true;status.className='status';status.textContent='Sending...';
    fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)})
      .then(function(r){return r.json().then(function(j){return{ok:r.ok&&j.success,msg:j.message}})})
      .then(function(res){
        if(res.ok){form.reset();status.className='status ok';status.textContent='Thank you. We have your enquiry and will get back to you.';}
        else{throw new Error(res.msg||'fail');}
      })
      .catch(function(){status.className='status err';status.textContent='Sorry, that did not send. Please call or WhatsApp 07495 075218.';})
      .then(function(){btn.disabled=false;});
  });
})();
(function(){
  var msg=document.getElementById('f-msg');
  if(!msg)return;
  document.querySelectorAll('[data-type]').forEach(function(a){
    a.addEventListener('click',function(){
      if(!msg.value){msg.value='Hello, I would like to talk to you about a '+a.getAttribute('data-type').toLowerCase()+' project.';}
    });
  });
})();
