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
      
      
      Symbol.bindElementAction(compId, symbolName, "${_btnInner}", "click", function(sym, e) {
         

      });
      //Edge binding end

      

      Symbol.bindSymbolAction(compId, symbolName, "creationComplete", function(sym, e) {
           
           
           //sym.play();

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 0, function(sym, e) {
         // Hide an Element.
         //  (sym.$("name") resolves an Edge Animate element name to a DOM
         //  element that can be used with jQuery)
         sym.$("Ball").hide();
         sym.stop();

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 8, function(sym, e) {
// Hide an Element.
//  (sym.$("name") resolves an Edge Animate element name to a DOM
//  element that can be used with jQuery)
sym.$("Ball").hide();
sym.stop();

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 22, function(sym, e) {
         sym.$("Ball").show();
         var resVel = $('#txtVel').val() //sym.$("txtVel").text();
         var Angle = sym.$("#txtAngle").val();
         gravity = sym.$("#txtGravity").val();
         
         if (gravity>0) {
         gravity=-gravity;
         }
         projHeight = sym.$("#txtHeight").val();
         xVel=parseFloat(resVel)*Math.cos(parseFloat(Angle)/57.3);
         yVel=parseFloat(resVel)*Math.sin(parseFloat(Angle)/57.3);
         var maxHeight = -yVel*yVel/2/gravity+parseFloat(projHeight);
         
         sym.$("lblMH").html((Math.round(100*maxHeight)/100).toFixed(2));
         flightTime = (-yVel-Math.sqrt(yVel*yVel-2*gravity*projHeight))/gravity;
         horzDisp = flightTime*xVel;
         xScale=470/30;
         yScale=300/15;
         var endDist = flightTime * xVel;
         
         if (endDist>50) {
         alert(e.type + “ event was triggered on #” + e.target.id + " at " + e.pageX + ", " + e.pageY);
         sym.play(1);
         }
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         
         

      });
      //Edge binding end

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      Symbol.bindTimelineAction(compId, symbolName, "Default Timeline", "complete", function(sym, e) {
         // insert code to be run at timeline end here
         
      });
      //Edge binding end

      Symbol.bindElementAction(compId, symbolName, "document", "compositionReady", function(sym, e) {
         $("<input type='text' style='font-size:14pt;text-align:center' name='txtVel' id='txtVel' size='2' value='14.5'>").appendTo("#Stage");
         sym.$("#txtVel").css({"position":"absolute","top":"431px", "left":"215px"});
         
         $("<input type='text' style='font-size:14pt;text-align:center' name='txtAngle' id='txtAngle' size='2' value='37'>").appendTo("#Stage");
         sym.$("#txtAngle").css({"position":"absolute","top":"466px", "left":"215px"});
         
         $("<input type='text' style='font-size:14pt;text-align:center' name='txtHeight' id='txtHeight' size='2' value='2.11'>").appendTo("#Stage");
         sym.$("#txtHeight").css({"position":"absolute","top":"500px", "left":"215px"});
         
         $("<input type='text' style='font-size:14pt;text-align:center' name='txtGravity' id='txtGravity' size='2' value='-9.8'>").appendTo("#Stage");
         sym.$("#txtGravity").css({"position":"absolute","top":"533px", "left":"215px"});

      });
      //Edge binding end

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      

      Symbol.bindElementAction(compId, symbolName, "${_btnLaunch}", "mouseenter", function(sym, e) {
         sym.$("btnInner").css({"box-shadow":"1px 1px 1px 1px #222222"});
         sym.$("btnInner").css({"background":"#009999"});

      });
      //Edge binding end

      Symbol.bindElementAction(compId, symbolName, "${_btnLaunch}", "mouseleave", function(sym, e) {
         sym.$("btnInner").css({"box-shadow":"0px 0px 0px 0px #222222"});
         sym.$("btnInner").css({"background":"#00c8c8"});
         

      });
      //Edge binding end

      Symbol.bindElementAction(compId, symbolName, "${_btnLaunch}", "click", function(sym, e) {
         var ballLeft = 1;
         sym.play(10);
         
         

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 29, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 37, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 47, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 55, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 64, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 74, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 82, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 90, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 98, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 108, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 116, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 125, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 135, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 143, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 151, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 159, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 169, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 177, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 186, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 196, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 204, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 212, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 220, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 230, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 238, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 247, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 257, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 265, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 274, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 282, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 292, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 300, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 309, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 319, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 327, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 335, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 343, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 353, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 361, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 370, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 380, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 388, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 398, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 406, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 416, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 424, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 433, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 443, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 451, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 459, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 467, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 477, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 485, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 494, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 504, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 512, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 521, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 529, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 539, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 547, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 556, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 566, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 574, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 582, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 590, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 600, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 608, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 617, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 627, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 635, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 643, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 651, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 661, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 669, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 678, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 688, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 696, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 704, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 712, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 722, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 730, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 739, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 749, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 757, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 766, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 774, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 784, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 792, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 801, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 811, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 819, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 827, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 835, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 845, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 853, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 862, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 872, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 880, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 890, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 898, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 908, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 916, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 925, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 935, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 943, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 951, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 959, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 969, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 977, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 986, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 996, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1004, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1013, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1023, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1031, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1040, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1050, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1058, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1066, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1074, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1084, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1092, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1101, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1111, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1119, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1127, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1135, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1145, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1153, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1162, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1172, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1180, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1188, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1196, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1206, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1214, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1223, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1233, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1241, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1250, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1258, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1268, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1276, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1285, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1295, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1303, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1311, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1319, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1329, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1337, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1346, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1356, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1364, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1374, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1382, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1392, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1400, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1409, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1419, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1427, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1435, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1443, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1453, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1461, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1470, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1480, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1488, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1497, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1505, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1515, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1523, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1532, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1542, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1550, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1558, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1566, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1576, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1584, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1593, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1603, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1611, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1619, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1627, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1637, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1645, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1654, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1664, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1672, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1680, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1688, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1698, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1706, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1715, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1725, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1733, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1742, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1750, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1760, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1768, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1777, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1787, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1795, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1803, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1811, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1821, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1829, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1838, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1848, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1856, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1866, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1874, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1884, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1892, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1901, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1911, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1919, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1927, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1935, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1945, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1953, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1962, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1972, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1980, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1989, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 1999, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2007, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2016, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2026, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2034, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2042, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2050, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2060, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2068, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2077, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2087, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2095, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2103, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2111, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2121, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2129, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2138, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2148, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2156, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2164, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2172, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2182, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2190, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2199, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2209, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2217, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2226, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2234, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2244, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2252, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2261, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2271, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2279, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2287, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2295, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2305, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2313, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2322, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2332, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2340, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2350, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2358, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2368, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2376, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2385, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2395, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2403, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2411, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2419, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2429, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2437, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2446, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2456, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2464, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2473, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2481, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2491, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2499, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2508, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2518, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2526, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2534, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2542, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2552, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2560, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2569, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2579, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2587, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2595, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2603, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2613, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2621, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2630, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2640, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2648, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2656, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2664, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2674, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2682, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2691, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2701, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2709, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2718, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2726, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2736, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2744, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2753, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2763, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2771, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2779, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2787, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2797, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2805, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2814, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2824, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2832, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2842, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2850, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2860, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2868, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2877, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2887, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2895, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2903, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2911, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2921, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2929, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2938, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2948, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2956, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2965, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2975, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2983, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 2992, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3002, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3010, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3018, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3026, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3036, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3044, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3053, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3063, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3071, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3079, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3087, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3097, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3105, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3114, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3124, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3132, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3140, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3148, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3158, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3166, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3175, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3185, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3193, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3202, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3210, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3220, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3228, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3237, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3247, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3255, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3263, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3271, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3281, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3289, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3298, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3308, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3316, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3326, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3334, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3344, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3352, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3361, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3371, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3379, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3387, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3395, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3405, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3413, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3422, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3432, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3440, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3449, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3457, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3467, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3475, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3484, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3494, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3502, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3510, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3518, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3528, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3536, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3545, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3555, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3563, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3571, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3579, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3589, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3597, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3606, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3616, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3624, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3632, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3640, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3650, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3658, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3667, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3677, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3685, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3694, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3702, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3712, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3720, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3729, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3739, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3747, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3755, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3763, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3773, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3781, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3790, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3800, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3808, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3818, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3826, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3836, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3844, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3853, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3863, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3871, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3879, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3887, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3897, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3905, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3914, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3924, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3932, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3940, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3950, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3958, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3967, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3977, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3985, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 3993, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4001, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4011, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4019, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4028, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4038, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4046, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4054, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4062, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4072, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4080, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4089, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4099, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4107, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4115, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4123, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4133, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4141, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4150, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4160, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4168, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4177, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4185, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4195, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4203, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4212, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4222, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4230, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4238, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4246, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4256, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4264, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4273, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4283, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4291, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4301, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4309, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4319, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4327, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4336, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4346, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4354, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4362, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4370, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4380, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4388, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4397, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4407, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4415, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4424, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4432, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4442, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4450, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4459, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4469, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4477, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4485, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4493, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4503, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4511, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4520, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4530, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4538, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4546, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4554, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4564, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4572, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4581, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4591, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4599, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4607, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4615, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4625, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4633, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4642, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4652, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4660, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4669, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4677, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4687, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4695, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4704, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4714, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4722, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4730, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4738, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4748, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4756, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4765, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4775, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4783, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4793, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4801, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4811, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4819, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4828, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4838, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4846, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4854, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4862, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4872, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4880, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4889, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4899, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4907, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4917, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4927, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4935, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4944, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4954, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4962, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4970, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4978, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4988, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 4996, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5005, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5015, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5023, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5031, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5039, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5049, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5057, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5066, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5076, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5084, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5092, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5100, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5110, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5118, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5127, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5137, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5145, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5154, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5162, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5172, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5180, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5189, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5199, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5207, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5215, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5223, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5233, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5241, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5250, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5260, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5268, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5278, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5286, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5296, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5304, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5313, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5323, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5331, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5339, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5347, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5357, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5365, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5374, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5384, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5392, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5401, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5409, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5419, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5427, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5436, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5446, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5454, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5462, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5470, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5480, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5488, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5497, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5507, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5515, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5523, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5531, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5541, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5549, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5558, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5568, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5576, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5584, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5592, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5602, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5610, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5619, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5629, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5637, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5646, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5654, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5664, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5672, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5681, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5691, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5699, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5707, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5715, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5725, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5733, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5742, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5752, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5760, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5770, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5778, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5788, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5796, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5805, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5815, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5823, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5831, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5839, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5849, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5857, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5866, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5876, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5884, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5894, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5904, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5912, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5921, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5931, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5939, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5947, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5955, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5965, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5973, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5982, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 5992, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6000, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6008, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6016, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6026, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6034, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6043, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6053, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6061, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6069, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6077, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6087, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6095, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6104, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6114, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6122, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6131, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6139, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6149, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6157, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6166, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6176, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6184, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6192, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6200, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6210, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6218, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6227, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6237, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6245, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6255, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6263, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6273, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6281, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6290, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6300, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6308, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6316, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6324, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6334, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6342, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6351, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6361, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6369, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6378, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6386, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6396, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6404, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6413, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6423, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6431, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6439, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6447, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6457, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6465, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6474, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6484, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6492, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6500, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6508, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6518, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6526, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6535, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6545, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6553, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6561, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6569, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6579, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6587, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6596, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6606, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6614, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6623, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6631, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6641, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6649, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6658, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6668, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6676, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6684, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6692, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6702, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6710, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6719, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6729, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6737, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6747, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6755, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6765, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6773, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6782, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6792, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6800, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6808, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6816, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6826, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6834, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6843, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6853, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

      Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 6861, function(sym, e) {
         projTime=sym.getPosition()/1000;
         ballLeft=xScale*xVel*projTime;
         ballTop=-yScale*(parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime);
         xPos=xVel*projTime;
         yPos=parseFloat(projHeight) + yVel*projTime + 0.5*gravity*projTime*projTime;
         
         if (yPos>0)
         {
         sym.$("lblxVel").html((Math.round(100*xVel)/100).toFixed(2));
         sym.$("lblyVel").html((Math.round(100*yVel)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*xPos)/100).toFixed(2));
         sym.$("lblyPos").html((Math.round(100*yPos)/100).toFixed(2));
         sym.$("lblFT").html((Math.round(100*projTime)/100).toFixed(2));
         sym.$("Ball").css({"position":"absolute", "top":ballTop, "left":ballLeft});
         }
         else
         {
         sym.$("lblFT").html((Math.round(100*flightTime)/100).toFixed(2));
         sym.$("lblxPos").html((Math.round(100*horzDisp)/100).toFixed(2));
         }

      });
      //Edge binding end

   })("stage");
   //Edge symbol end:'stage'

   //=========================================================
   
   //Edge symbol: 'Ball'
   (function(symbolName) {   
   
   })("Ball");
   //Edge symbol end:'Ball'

})(jQuery, AdobeEdge, "EDGE-686622889");