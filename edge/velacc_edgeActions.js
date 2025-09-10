
(function($,Edge,compId){var Composition=Edge.Composition,Symbol=Edge.Symbol;
//Edge symbol: 'stage'
(function(symbolName){Symbol.bindElementAction(compId,symbolName,"${_posvelposacc}","click",function(sym,e){sym.play(250);});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",1250,function(sym,e){sym.stop(1);sym.$("mini2").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelzeroacc}","click",function(sym,e){sym.play(1500);sym.$("mini3").show();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",2500,function(sym,e){sym.stop(1);sym.$("mini3").hide();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",0,function(sym,e){sym.stop();sym.$("posvelposaccover").hide();sym.$("posvelzeroaccover").hide();sym.$("posvelnegaccover").hide();sym.$("negvelposaccover").hide();sym.$("negvelzeroaccover").hide();sym.$("negvelnegaccover").hide();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",250,function(sym,e){sym.$("mini2").show();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",1500,function(sym,e){sym.$("mini3").show();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",4000,function(sym,e){sym.stop(1);sym.$("mini4").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelnegacc}","click",function(sym,e){sym.$("mini4").show();sym.play(2750);});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",6000,function(sym,e){sym.stop(1);sym.$("mini5").hide();sym.$("negvelposaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelposacc}","click",function(sym,e){sym.play(4500);sym.$("mini5").show();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",7750,function(sym,e){sym.stop(1);sym.$("mini6").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelzeroacc}","click",function(sym,e){sym.$("mini6").show();sym.play(6500);});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",9250,function(sym,e){sym.stop(1);sym.$("mini7").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelnegacc}","click",function(sym,e){sym.$("mini7").show();sym.play(8000);});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelposacc}","mouseover",function(sym,e){sym.$("negvelposaccover").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelposaccover}","mouseout",function(sym,e){sym.$("negvelposacc").show();sym.$("negvelposaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelposaccover}","click",function(sym,e){sym.play(4500);sym.$("mini5").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelzeroaccover}","click",function(sym,e){sym.play(6500);sym.$("mini6").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelnegaccover}","click",function(sym,e){sym.play(8000);sym.$("mini7").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelnegaccover}","click",function(sym,e){sym.play(2750);sym.$("mini4").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelzeroaccover}","click",function(sym,e){sym.play(1500);sym.$("mini3").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelposaccover}","click",function(sym,e){sym.play(250);sym.$("mini2").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelzeroaccover}","mouseout",function(sym,e){sym.$("negvelzeroacc").show();sym.$("negvelzeroaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelnegaccover}","mouseout",function(sym,e){sym.$("negvelnegacc").show();sym.$("negvelnegaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelnegaccover}","mouseout",function(sym,e){sym.$("posvelnegacc").show();sym.$("posvelnegaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelzeroaccover}","mouseout",function(sym,e){sym.$("posvelzeroacc").show();sym.$("posvelzeroaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelposaccover}","mouseout",function(sym,e){sym.$("posvelposacc").show();sym.$("posvelposaccover").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelzeroacc}","mouseover",function(sym,e){sym.$("negvelzeroaccover").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_negvelnegacc}","mouseover",function(sym,e){sym.$("negvelnegaccover").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelnegacc}","mouseover",function(sym,e){sym.$("posvelnegaccover").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelzeroacc}","mouseover",function(sym,e){sym.$("posvelzeroaccover").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_posvelposacc}","mouseover",function(sym,e){sym.$("posvelposaccover").show();});
//Edge binding end
})("stage");
//Edge symbol end:'stage'
})(jQuery,AdobeEdge,"EDGE-79948764");