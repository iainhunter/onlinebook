
(function($,Edge,compId){var Composition=Edge.Composition,Symbol=Edge.Symbol;
//Edge symbol: 'stage'
(function(symbolName){Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",0,function(sym,e){sym.stop();sym.$("play").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_play}","click",function(sym,e){sym.play();sym.$("play").hide();});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline",6066,function(sym,e){sym.stop(0);sym.$("play").show();});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_pause}","click",function(sym,e){sym.stop();sym.$("play").show();});
//Edge binding end
})("stage");
//Edge symbol end:'stage'
})(jQuery,AdobeEdge,"EDGE-409662847");