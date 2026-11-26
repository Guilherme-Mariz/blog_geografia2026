document.querySelectorAll('.quiz').forEach(function(quiz){
  quiz.querySelector('button').addEventListener('click',function(){
    var chosen=quiz.querySelector('input:checked');
    var result=quiz.querySelector('.result');
    if(!chosen){result.textContent='Selecione uma alternativa antes de conferir.';return;}
    var hit=chosen.value===quiz.dataset.answer;
    quiz.querySelectorAll('.choice').forEach(function(l){l.classList.remove('correct','wrong');});
    quiz.querySelectorAll('input').forEach(function(i){
      if(i.value===quiz.dataset.answer){i.closest('.choice').classList.add('correct');}
      else if(i.checked){i.closest('.choice').classList.add('wrong');}
    });
    quiz.dataset.status=hit?'hit':'miss';
    result.textContent=hit?'Você acertou! Leia a explicação no gabarito.':'Ainda não. Leia o gabarito comentado para revisar.';
    quiz.querySelector('details').open=true;
    var all=document.querySelectorAll('.quiz');var done=0,hits=0;
    all.forEach(function(q){if(q.dataset.status){done++;if(q.dataset.status==='hit'){hits++;}}});
    var placar=document.querySelector('.placar');
    if(placar){placar.textContent='Acertos nesta postagem: '+hits+' de '+all.length+' ('+done+' respondida'+(done===1?'':'s')+').';}
  });
});
