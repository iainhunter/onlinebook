
(function(compId){var _=null,y=true,n=false,x2='5.0.0',x4='rgba(0,0,0,0)',x1='5.0.1',e12='${golfhit3}',g='image',x10='rgba(255,255,255,1)',e13='${golfhit1}',e11='${golfhit2}',x3='5.0.1.386',o='opacity',i='none';var g6='golfhit2.jpg',g8='stepforwardsblack.jpg',g5='golfhit3.jpg',g9='stepbackwardsblack.jpg',g7='golfhit1.jpg';var im='images/',aud='media/',vid='media/',js='js/',fonts={},opts={'gAudioPreloadPreference':'auto','gVideoPreloadPreference':'auto'},resources=[],scripts=[],symbols={"stage":{v:x1,mv:x2,b:x3,stf:i,cg:i,rI:n,cn:{dom:[{id:'golfhit3',t:g,r:['0','0','400px','225px','auto','auto'],o:'1',f:[x4,im+g5,'0px','0px']},{id:'golfhit2',t:g,r:['0','0','400px','225px','auto','auto'],o:'1',f:[x4,im+g6,'0px','0px']},{id:'golfhit1',t:g,r:['0','0','400px','225px','auto','auto'],o:'1',f:[x4,im+g7,'0px','0px']},{id:'stepforwardsblack',t:g,r:['46px','12px','25px','25px','auto','auto'],f:[x4,im+g8,'0px','0px']},{id:'stepbackwardsblack',t:g,r:['12px','12px','25px','25px','auto','auto'],f:[x4,im+g9,'0px','0px']}],style:{'${Stage}':{isStage:true,r:['null','null','400px','225px','auto','auto'],overflow:'hidden',f:[x10]}}},tt:{d:1000,a:y,l:{"Frame0":0,"Frame1":505,"Frame2":1000},data:[["eid13",o,0,0,"linear",e11,'1','1'],["eid12",o,500,500,"linear",e11,'1','0'],["eid4",o,0,0,"linear",e12,'1','1'],["eid10",o,0,500,"linear",e13,'1','0']]}}};AdobeEdge.registerCompositionDefn(compId,symbols,fonts,scripts,resources,opts);})("EDGE-1321709366");
(function($,Edge,compId){var Composition=Edge.Composition,Symbol=Edge.Symbol;Edge.registerEventBinding(compId,function($){
//Edge symbol: 'stage'
(function(symbolName){Symbol.bindElementAction(compId,symbolName,"${stepforwardsblack}","click",function(sym,e){var pos=sym.getPosition()
if(pos>='1000'){sym.stop(0);}
else
{sym.stop(pos+500);}});
//Edge binding end
Symbol.bindSymbolAction(compId,symbolName,"creationComplete",function(sym,e){sym.stop("Frame0");});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${stepbackwardsblack}","click",function(sym,e){var pos=sym.getPosition()
if(pos<='1'){sym.stop(1000);}
else{sym.stop(pos-500);}});
//Edge binding end
})("stage");
//Edge symbol end:'stage'
})})(AdobeEdge.$,AdobeEdge,"EDGE-1321709366");