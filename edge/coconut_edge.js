/*jslint */
/*global AdobeEdge: false, window: false, document: false, console:false, alert: false */
(function (compId) {

    "use strict";
    var im='images/',
        aud='media/',
        vid='media/',
        js='js/',
        fonts = {
        },
        opts = {
            'gAudioPreloadPreference': 'auto',
            'gVideoPreloadPreference': 'auto'
        },
        resources = [
        ],
        scripts = [
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-01-14).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-02-23) (1).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-02-23) (2).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-02-23).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-02-25).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-IAIN on 2013-02-28).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-LAPTOP on 2013-02-21).js",
            js+"jquery-1.7.1.min (Conflicted copy from HUNTER-LAPTOP on 2013-02-23).js",
            js+"jquery-1.7.1.min (Conflicted copy from Iain’s MacBook Pro on 2013-01-05).js",
            js+"jquery-1.7.1.min (Conflicted copy from Iain’s MacBook Pro on 2013-02-26) (1).js",
            js+"jquery-1.7.1.min (Conflicted copy from Iain’s MacBook Pro on 2013-02-26).js",
            js+"jquery-1.7.1.min.js",
            js+"jquery-2.0.3.min.js",
            js+"jquery.easing.1.3 (Conflicted copy from HUNTER-IAIN on 2013-01-14).js",
            js+"jquery.easing.1.3 (Conflicted copy from HUNTER-LAPTOP on 2013-02-21).js",
            js+"jquery.easing.1.3 (Conflicted copy from Iain’s MacBook Pro on 2013-01-05).js",
            js+"jquery.easing.1.3.js"
        ],
        symbols = {
            "stage": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'coconut',
                            type: 'image',
                            rect: ['137', '0', '423px', '374px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"coconut.jpg",'0px','0px']
                        },
                        {
                            id: 'coconut_tree_falling',
                            type: 'image',
                            rect: ['0', '0', '137px', '500px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"coconut%20tree%20falling.jpg",'0px','0px']
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['153', '387', 'auto', 'auto', 'auto', 'auto'],
                            text: "Time (s)",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'TextCopy',
                            type: 'text',
                            rect: ['283', '387', 'auto', 'auto', 'auto', 'auto'],
                            text: "Height (m)",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'TextCopy2',
                            type: 'text',
                            rect: ['406', '387', '152', '28', 'auto', 'auto'],
                            text: "Velocity (m/s)",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'txtTime',
                            type: 'text',
                            rect: ['153', '420', '87', 'auto', 'auto', 'auto'],
                            text: "0",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'txtHeight',
                            type: 'text',
                            rect: ['283', '420', '113', 'auto', 'auto', 'auto'],
                            text: "26",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'txtVel',
                            type: 'text',
                            rect: ['406', '420', '152', '28', 'auto', 'auto'],
                            text: "0",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'coco',
                            type: 'ellipse',
                            rect: ['62', '100', '7', '7', 'auto', 'auto'],
                            borderRadius: ["50%", "50%", "50%", "50%"],
                            fill: ["rgba(70,36,15,1.00)"],
                            stroke: [0,"rgba(0,0,0,1)","none"],
                            boxShadow: ["", 0, 0, 2, 2, "rgba(255,255,0,1.00)"]
                        },
                        {
                            id: 'playblack',
                            type: 'image',
                            rect: ['394', '466', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'playblack.jpg','0px','0px']
                        },
                        {
                            id: 'stepbackwardsblack',
                            type: 'image',
                            rect: ['489', '467', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepbackwardsblack.jpg','0px','0px']
                        },
                        {
                            id: 'stepforwardsblack',
                            type: 'image',
                            rect: ['525', '467', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepforwardsblack.jpg','0px','0px']
                        },
                        {
                            id: 'pauseblack',
                            type: 'image',
                            rect: ['394', '466', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'pauseblack.jpg','0px','0px']
                        },
                        {
                            id: 'MovingLine',
                            type: 'rect',
                            rect: ['200', '15px', '2', '259', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,1.00)"],
                            stroke: [1,"rgb(0, 0, 0)","none"]
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '560', '500', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(0,0,0,1.00)"]
                        }
                    }
                },
                timeline: {
                    duration: 2300,
                    autoPlay: true,
                    data: [
                        [
                            "eid19",
                            "boxShadow.spread",
                            0,
                            0,
                            "easeInCubic",
                            "${coco}",
                            '2px',
                            '2px'
                        ],
                        [
                            "eid24",
                            "left",
                            0,
                            2300,
                            "linear",
                            "${MovingLine}",
                            '200px',
                            '512px'
                        ],
                        [
                            "eid22",
                            "boxShadow.offsetV",
                            0,
                            0,
                            "easeInCubic",
                            "${coco}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid18",
                            "boxShadow.color",
                            0,
                            0,
                            "easeInCubic",
                            "${coco}",
                            'rgba(255,255,0,1.00)',
                            'rgba(255,255,0,1.00)'
                        ],
                        [
                            "eid20",
                            "boxShadow.blur",
                            0,
                            0,
                            "easeInCubic",
                            "${coco}",
                            '2px',
                            '2px'
                        ],
                        [
                            "eid21",
                            "boxShadow.offsetH",
                            0,
                            0,
                            "easeInCubic",
                            "${coco}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid17",
                            "top",
                            0,
                            2300,
                            "easeInCubic",
                            "${coco}",
                            '100px',
                            '493px'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("coconut_edgeActions.js");
})("EDGE-594554476");
