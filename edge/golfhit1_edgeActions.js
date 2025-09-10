/***********************
* Adobe Edge Animate Composition Actions
*
* Edit this file with caution, being careful to preserve 
* function signatures and comments starting with 'Edge' to maintain the 
* ability to interact with these actions from within Adobe Edge Animate
*
***********************/
(function($, Edge, compId){
var Composition = Edge.Composition, Symbol = Edge.Symbol; // aliases for commonly used Edge classes

   //Edge symbol: 'stage'
   (function(symbolName) {
      
      
      Symbol.bindElementAction(compId, symbolName, "${stepforwardsblack}", "click", function(sym, e) {
         //for the forwards button:
         var pos = sym.getPosition()
         
         if (pos >= '1000'){
             sym.stop(0);
         }
         else 
         {
             sym.stop(pos+500);
         }

      });
      //Edge binding end

      Symbol.bindSymbolAction(compId, symbolName, "creationComplete", function(sym, e) {
         // insert code to be run when the symbol is created here
         
         // Go to a label or specific time and stop. For example:
         // sym.stop(500); or sym.stop("myLabel");
         sym.stop("Frame0");

      });
      //Edge binding end

      Symbol.bindElementAction(compId, symbolName, "${stepbackwardsblack}", "click", function(sym, e) {
         //for the back button:
         var pos = sym.getPosition() 
         
         if (pos <= '1'){
                   sym.stop(1000); 
         }
         
         else {
             sym.stop(pos-500);
         }

      });
      //Edge binding end

   })("stage");
   //Edge symbol end:'stage'

})(window.jQuery || AdobeEdge.$, AdobeEdge, "EDGE-1321709366");