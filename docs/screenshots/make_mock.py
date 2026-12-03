import os

HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'..','..','Index.html'),encoding='utf-8').read()
mock = r'''<script>
(function(){
  let names=[
    {name:'早番',isAllDay:false,startTime:'07:00',endTime:'16:00',eventColor:'BLUE'},
    {name:'遅番',isAllDay:false,startTime:'13:00',endTime:'22:00',eventColor:'ORANGE'},
    {name:'通院',isAllDay:true,startTime:'',endTime:'',eventColor:'GREEN'}
  ];
  function runner(){
    let ok=function(){},ng=function(){};
    const r={
      withSuccessHandler(f){ok=f;return r;},
      withFailureHandler(f){ng=f;return r;},
      getCurrentUserEmailAndEventNames(){setTimeout(()=>ok({userEmail:'you@example.com',eventNames:names}),50);},
      addEventNames(d){names=names.filter(n=>n.name!==d.name).concat([d]);setTimeout(()=>ok(names),300);},
      deleteEventNameFromList(n){names=names.filter(x=>x.name!==n);setTimeout(()=>ok(names),300);},
      addEventsToCalendarDirectly(c,m,days){setTimeout(()=>ok(days.length+'件のイベントをカレンダーに追加しました。'),900);}
    };
    return r;
  }
  window.google={script:{get run(){return runner();}}};
})();
</script>
'''
src=src.replace('<head>','<head>\n'+mock,1)
open(os.path.join(HERE,'mock.html'),'w',encoding='utf-8').write(src)
