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
                            id: 'golfhit3',
                            type: 'image',
                            rect: ['0', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit3.jpg",'0px','0px']
                        },
                        {
                            id: 'golfhit2',
                            type: 'image',
                            rect: ['0', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit2.jpg",'0px','0px']
                        },
                        {
                            id: 'golfhit1',
                            type: 'image',
                            rect: ['0', '0', '400px', '225px', 'auto', 'auto'],
                            opacity: '1',
                            fill: ["rgba(0,0,0,0)",im+"golfhit1.jpg",'0px','0px']
                        },
                        {
                            id: 'stepforwardsblack',
                            type: 'image',
                            rect: ['46px', '12px', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"stepforwardsblack.jpg",'0px','0px']
                        },
                        {
                            id: 'stepbackwardsblack',
                            type: 'image',
                            rect: ['12px', '12px', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"stepbackwardsblack.jpg",'0px','0px']
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '400px', '225px', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 1000,
                    autoPlay: true,
                    labels: {
                        "Frame0": 0,
                        "Frame1": 505,
                        "Frame2": 1000
                    },
                    data: [
                        [
                            "eid13",
                            "opacity",
                            0,
                            0,
                            "linear",
                            "${golfhit2}",
                            '1',
                            '1'
                        ],
                        [
                            "eid12",
                            "opacity",
                            500,
                            500,
                            "linear",
                            "${golfhit2}",
                            '1',
                            '0'
                        ],
                        [
                            "eid4",
                            "opacity",
                            0,
                            0,
                            "linear",
                            "${golfhit3}",
                            '1',
                            '1'
                        ],
                        [
                            "eid10",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${golfhit1}",
                            '1',
                            '0'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("golfhit1_edgeActions.js");
})("EDGE-1321709366");
