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
                            id: 'golfhit32',
                            type: 'image',
                            rect: ['0px', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit32.jpg",'0px','0px']
                        },
                        {
                            id: 'golfhit22',
                            type: 'image',
                            rect: ['0px', '0px', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit22.jpg",'0px','0px']
                        },
                        {
                            id: 'golfhit12',
                            type: 'image',
                            rect: ['0px', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit12.jpg",'0px','0px']
                        },
                        {
                            id: 'golfhit02',
                            type: 'image',
                            rect: ['0', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit02.jpg",'0px','0px']
                        },
                        {
                            id: 'stepbackwardsblack',
                            type: 'image',
                            rect: ['15px', '11px', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepbackwardsblack.jpg','0px','0px']
                        },
                        {
                            id: 'stepforwardsblack',
                            type: 'image',
                            rect: ['51px', '11px', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepforwardsblack.jpg','0px','0px']
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '400px', '225px', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(0,0,0,1.00)"]
                        }
                    }
                },
                timeline: {
                    duration: 1500,
                    autoPlay: true,
                    labels: {
                        "Frame1": 0,
                        "Frame2": 1000,
                        "Frame3": 1500
                    },
                    data: [
                        [
                            "eid62",
                            "opacity",
                            0,
                            0,
                            "linear",
                            "${golfhit22}",
                            '1',
                            '1'
                        ],
                        [
                            "eid63",
                            "opacity",
                            960,
                            40,
                            "linear",
                            "${golfhit22}",
                            '1',
                            '0'
                        ],
                        [
                            "eid43",
                            "opacity",
                            0,
                            0,
                            "linear",
                            "${golfhit32}",
                            '1',
                            '1'
                        ],
                        [
                            "eid60",
                            "opacity",
                            0,
                            0,
                            "linear",
                            "${golfhit12}",
                            '1',
                            '1'
                        ],
                        [
                            "eid59",
                            "opacity",
                            455,
                            45,
                            "linear",
                            "${golfhit12}",
                            '1',
                            '0'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("golfhit_edgeActions.js");
})("EDGE-594554476");
