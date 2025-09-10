/***********************
 * Adobe Edge Animate Composition Actions
 *
 * Edit this file with caution, being careful to preserve 
 * function signatures and comments starting with 'Edge' to maintain the 
 * ability to interact with these actions from within Adobe Edge Animate
 *
 ***********************/
(function($, Edge, compId) {
    var Composition = Edge.Composition,
        Symbol = Edge.Symbol; // aliases for commonly used Edge classes

    //Edge symbol: 'stage'
    (function(symbolName) {


        Symbol.bindTriggerAction(compId, symbolName, "Default Timeline", 0, function(sym, e) {

            sym.stop();

        });
        //Edge binding end

        Symbol.bindTimelineAction(compId, symbolName, "Default Timeline", "update", function(sym, e) {


        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "document", "compositionReady", function(sym, e) {
            // insert code to be run when the composition is fully loaded here
            boolHipGrip = "Hip";
            outputText = "";
            angleText = "";
            dataXHip = [];
            dataYHip = [];
            dataXGrip = [];
            dataYGrip = [];
            dataX = [];
            dataY = [];
            angleGS = [];
            filteredAngles = [];
            frameNum = 1;
            firstColor = "#4b71bf";
            secondColor = "#dff2f2";
            thirdColor = "#5d7353";
            sym.$("bkgdHip").css("background-color", firstColor);
            sym.$("bkgdGrip").css("background-color", secondColor);
            sym.$("bkgdAngle").css("background-color", secondColor);
            sym.$("bkgdInfo").css("background-color", firstColor);
            sym.$("txtGrip").css("color", firstColor);
            sym.$("txtOutput").css("color", secondColor);
            sym.$("txtAngle").css("color", firstColor);
            sym.$("txtInfo").css("color", secondColor);

        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback01}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<table><tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<table><tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback02}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback03}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback04}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback05}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback06}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback07}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback08}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback09}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback10}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback11}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback12}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback13}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback14}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback15}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback16}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {


                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback17}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback18}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback19}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback20}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback21}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback22}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback23}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback24}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback25}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback26}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback27}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback28}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${videoplayback29}", "click", function(sym, e) {
            // insert code for mouse click here
            document.getElementById('Stage').addEventListener('click', mouseMove, false);

            function mouseMove(e) {
                var offsetX = document.getElementById('Stage').offsetLeft;
                var offsetY = document.getElementById('Stage').offsetTop;

                var newX = e.pageX - offsetX;
                var newY = e.pageY - offsetY;
                sym.$("cursor").css({
                    "left": newX,
                    "top": newY
                });

                //Put data into arrays
                dataX[frameNum] = (newX * 0.00751174).toFixed(3);
                dataY[frameNum] = ((574 - newY) * 0.00751174).toFixed(3);
                if (boolHipGrip == "Hip") {
                    dataXHip[frameNum] = Number(dataX[frameNum]);
                    dataYHip[frameNum] = Number(dataY[frameNum]);
                }
                if (boolHipGrip == "Grip") {
                    dataXGrip[frameNum] = Number(dataX[frameNum]);
                    dataYGrip[frameNum] = Number(dataY[frameNum]);
                }

                //Output data to textbox
                outputText += '<tr><td>' + dataX[frameNum] + '</td><td>' + dataY[frameNum] + '</td></tr>';
                if (boolHipGrip == "Hip") {
                    sym.$("txtOutput").html(outputText);
                } else {
                    sym.$("txtGrip").html(outputText);
                }
                if (Number(dataXHip[frameNum]) > 0 && Number(dataYHip[frameNum]) > 0 && Number(dataXGrip[frameNum]) > 0 && Number(dataYGrip[frameNum]) > 0) {
                    angleGS[frameNum] = CalcAngles(dataXHip[frameNum], dataYHip[frameNum], dataXGrip[frameNum], dataYGrip[frameNum]);
                    angleText += '<tr><td>' + angleGS[frameNum] + '</td></tr>';
                    sym.$("txtAngle").html(angleText);
                }

                frameNum = frameNum + 1;
                sym.stop((frameNum - 1) * 1000);

                document.getElementById('Stage').removeEventListener("click", mouseMove);
            }
        });
        //Edge binding end




        Symbol.bindElementAction(compId, symbolName, "${btnHip}", "click", function(sym, e) {
            //Clear Text Box
            outputText = "";
            angleText = "";
            var infoText = "Click on the HIP throughout the motion";
            sym.$("txtInfo").html(infoText);
            sym.$("bkgdHip").css("background-color", firstColor);
            sym.$("bkgdGrip").css("background-color", secondColor);
            sym.$("txtGrip").css("color", firstColor);
            sym.$("txtOutput").css("color", secondColor);
            dataXHip = [];
            dataYHip = [];
            dataX = [];
            dataY = [];
            angleGS = [];
            sym.$("txtOutput").html(outputText);
            frameNum = 1;
            sym.stop(1);
            boolHipGrip = "Hip";


        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${btnGrip}", "click", function(sym, e) {
            //Clear Text Box
            outputText = "";
            angleText = "";
            var infoText = "Click on the GRIP throughout the motion";
            sym.$("bkgdGrip").css("background-color", firstColor);
            sym.$("bkgdHip").css("background-color", secondColor);
            sym.$("txtGrip").css("color", secondColor);
            sym.$("txtOutput").css("color", firstColor);
            sym.$("txtGrip").html(outputText);
            sym.$("txtInfo").html(infoText);
            dataXGrip = [];
            dataYGrip = [];
            dataX = [];
            dataY = [];
            angleGS = [];
            frameNum = 1;
            sym.stop(1);
            boolHipGrip = "Grip";

        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${btnFilter}", "click", function(sym, e) {
            var infoText = "Filtering is complete";
            sym.$("txtInfo").html(infoText);
            var SamplingFreq = 60;
            var Cutoff = 4;
            //First Pass
            var w = Math.tan(Math.PI * Cutoff / 0.802 / SamplingFreq);
            var K1 = Math.sqrt(2) * w;
            var K2 = Math.pow(w, 2);
            var a0 = K2 / (1 + K1 + K2);
            var K3 = 2 * a0 / K2;
            var a1 = 2 * a0;
            var a2 = a0;
            var b1 = -2 * a0 + K3;
            var b2 = 1 - 2 * a0 - K3;
            filteredAngles[1] = angleGS[1];
            filteredAngles[2] = angleGS[2];
            for (i = 3; i < angleGS.length; i++) {
                filteredAngles[i] = a0 * angleGS[i] + a1 * angleGS[i - 1] + a2 * angleGS[i - 2] + b1 * filteredAngles[i - 1] + b2 * filteredAngles[i - 2];
            }

            //Second Pass
            var w2 = Math.tan(Math.PI * Cutoff / 0.435 / SamplingFreq);
            var K12 = Math.sqrt(2) * w2;
            var K22 = Math.pow(w2, 2);
            var a02 = K22 / (1 + K12 + K22);
            var K32 = 2 * a02 / K22;
            var a12 = 2 * a02;
            var a22 = a02;
            var b12 = -2 * a02 + K32;
            var b22 = 1 - 2 * a02 - K32;
            filteredAngles[angleGS.length - 1] = angleGS[angleGS.length - 1];
            filteredAngles[angleGS.length - 2] = angleGS[angleGS.length - 2];
            for (i = angleGS.length - 3; i > 0; i--) {
                filteredAngles[i] = a02 * angleGS[i + 2] + a12 * angleGS[i + 1] + a22 * angleGS[i] + b12 * filteredAngles[i + 1] + b22 * filteredAngles[i + 2];
            }

            //Send filtered data to txtAngles
            angleText = '<table><tr><td>' + filteredAngles[1].toFixed(1) + '</td></tr>';
            for (i = 2; i < angleGS.length - 1; i++) {
                tempData = Math.round(filteredAngles[i] * 10) / 10;
                angleText += '<tr><td>' + tempData + '</td></tr>';
            }
            angleText += '<tr><td>' + filteredAngles[angleGS.length - 1] + '</td></tr></table>';
            sym.$("txtAngle").html(angleText);


        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${btnSelectAngle}", "click", function(sym, e) {
			for (i = 1; i < angleGS.length; i++) {
				console.log(angleGS[i])
			}
            var text = "";
			var TAB = String.fromCharCode(9);
			var CRLF = String.fromCharCode(13) + String.fromCharCode(10);
            if (filteredAngles.length>1) {
				for (i = 1; i < filteredAngles.length; i++) {
                text += filteredAngles[i] + CRLF;
            }
			}
			else
			{
				for (i = 1; i < angleGS.length; i++) {
                text += angleGS[i] + CRLF;
            }
			}
            window.prompt("Copy to clipboard: Ctrl+C, Enter", text);

        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${btnSelectGrip}", "click", function(sym, e) {
            var text = "";
			var TAB = String.fromCharCode(9);
			var CRLF = String.fromCharCode(13) + String.fromCharCode(10);
            for (i = 1; i < dataXGrip.length; i++) {
                text += dataXGrip[i] + TAB + dataYGrip[i] + CRLF;
            }
            window.prompt("Copy to clipboard: Ctrl+C, Enter", text);

        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${btnSelectHip}", "click", function(sym, e) {
            var text = "";
			var TAB = String.fromCharCode(9);
			var CRLF = String.fromCharCode(13) + String.fromCharCode(10);
            for (i = 1; i < dataXHip.length; i++) {
                text += dataXHip[i] + TAB + dataYHip[i] + CRLF;
            }
            window.prompt("Copy to clipboard: Ctrl+C, Enter", text);


        });
        //Edge binding end

    })("stage");
   //Edge symbol end:'stage'

    //=========================================================

    //Edge symbol: 'txtOutput'
    (function(symbolName) {

        Symbol.bindSymbolAction(compId, symbolName, "creationComplete", function(sym, e) {
            // insert code to be run when the symbol is created here

        });
        //Edge binding end

    })("txtOutput");
   //Edge symbol end:'txtOutput'

    //=========================================================

    //Edge symbol: 'txtClickText'
    (function(symbolName) {

    })("txtClickText");
   //Edge symbol end:'txtClickText'

    //=========================================================

    //Calculate Angles
    function CalcAngles(xHip1, yHip1, xGrip1, yGrip1) {
            var angle = 0;
            //Quadrant I
            if (xHip1 < xGrip1 && yHip1 > yGrip1) {
                angle = -(Math.atan((xHip1 - xGrip1) / (yHip1 - yGrip1)) * 57.3);
            }
            //Quadrant II
            if (xHip1 < xGrip1 && yHip1 < yGrip1) {
                angle = (Math.PI - Math.atan((xHip1 - xGrip1) / (yHip1 - yGrip1))) * 57.3;
            }
            //Quadrant III
            if (xHip1 > xGrip1 && yHip1 < yGrip1) {
                angle = Math.PI * 57.3 - (Math.atan((xHip1 - xGrip1) / (yHip1 - yGrip1)) * 57.3);
            }
            //Quadrant IV
            if (xHip1 > xGrip1 && yHip1 > yGrip1) {
                angle = (2 * Math.PI - Math.atan((xHip1 - xGrip1) / (yHip1 - yGrip1))) * 57.3;
            }
            //0deg
            if (xHip1 == xGrip1 && yHip1 > yGrip1) {
                angle = 0;
            }
            //90deg
            if (xHip1 < xGrip1 && yHip1 == yGrip1) {
                angle = 90;
            }
            //180deg
            if (xHip1 == xGrip1 && yHip1 < yGrip1) {
                angle = 180;
            }
            //270deg
            if (xHip1 > xGrip1 && yHip1 == yGrip1) {
                angle = 270;
            }
            return angle.toFixed(1);
        }
        //Edge symbol: 'txtClick'
        (function(symbolName) {


        })("txtClick");
   //Edge symbol end:'txtClick'


    //=========================================================

    //Edge symbol: 'btnClipboard'
    (function(symbolName) {

    })("btnClipboard");
   //Edge symbol end:'btnClipboard'

    //=========================================================

    //Edge symbol: 'btnClip'
    (function(symbolName) {

    })("btnClip");
   //Edge symbol end:'btnClip'

    //=========================================================

    //Edge symbol: 'symCopyAngle'
    (function(symbolName) {

    })("symCopyAngle");
   //Edge symbol end:'symCopyAngle'

    //=========================================================

    //Edge symbol: 'btnCopyGripsym'
    (function(symbolName) {

        Symbol.bindElementAction(compId, symbolName, "${btnCopyGrip}", "click", function(sym, e) {
            var text = txtGrip;
            window.prompt("Copy Hip to clipboard: Ctrl+C, Enter", text);


        });
        //Edge binding end

    })("btnCopyGripsym");
   //Edge symbol end:'btnCopyGripsym'

    //=========================================================

    //Edge symbol: 'buttonHip'
    (function(symbolName) {

    })("buttonHip");
   //Edge symbol end:'buttonHip'

    //=========================================================

    //Edge symbol: 'simpleButton'
    (function(symbolName) {

        Symbol.bindElementAction(compId, symbolName, "${hotspot}", "mouseenter", function(sym, e) {
            sym.stop("enter");

        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${hotspot}", "mouseleave", function(sym, e) {
            sym.stop("normal");


        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${hotspot}", "mouseup", function(sym, e) {
            sym.stop("enter");


        });
        //Edge binding end

        Symbol.bindElementAction(compId, symbolName, "${hotspot}", "mousedown", function(sym, e) {
            sym.stop("down");


        });
        //Edge binding end

        Symbol.bindSymbolAction(compId, symbolName, "creationComplete", function(sym, e) {
            // Read title attribute and use it as label
            var title = sym.getSymbolElement().attr("title");
            sym.$("label").html(title);

        });
        //Edge binding end

    })("simpleButton");
   //Edge symbol end:'simpleButton'

})(window.jQuery || AdobeEdge.$, AdobeEdge, "EDGE-451776645");