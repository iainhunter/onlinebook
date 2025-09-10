
(function($,Edge,compId){var Composition=Edge.Composition,Symbol=Edge.Symbol;
//Edge symbol: 'stage'
(function(symbolName){Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",1000,function(sym,e){sym.play(1);});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_play}","click",function(sym,e){sym.play();sym.$("play").hide();sym.$("pause").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_pause}","click",function(sym,e){sym.stop();sym.$("play").show();sym.$("pause").hide();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"document","compositionReady",function(sym,e){sym.stop();sym.$("play").show();sym.$("pause").hide();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",0,function(sym,e){sym.stop();});
//Edge binding end
})("stage");
//Edge symbol end:'stage'
})(jQuery,AdobeEdge,"EDGE-680805874");