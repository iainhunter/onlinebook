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
                            id: 'fulcrum_3',
                            type: 'image',
                            rect: ['244px', '435px', '112px', '54px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"fulcrum.png",'0px','0px']
                        },
                        {
                            id: 'board_3',
                            type: 'image',
                            rect: ['1px', '293px', '300px', '144px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"board.png",'0px','0px'],
                            transform: [[],[],[],[],['100%','100%']]
                        },
                        {
                            id: 'hand_3',
                            type: 'image',
                            rect: ['186px', '395px', '71px', '84px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"hand.png",'0px','0px'],
                            transform: [[],[],[],[],['162%','48%']]
                        },
                        {
                            id: 'fulcrum_2',
                            type: 'image',
                            rect: ['244px', '281px', '112px', '54px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"fulcrum.png",'0px','0px']
                        },
                        {
                            id: 'hand_2',
                            type: 'image',
                            rect: ['-2px', '244px', '71px', '84px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"hand.png",'0px','0px'],
                            transform: [[],[],[],[],['426%','44%']]
                        },
                        {
                            id: 'board_2',
                            type: 'image',
                            rect: ['1px', '139px', '300px', '144px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"board2.png",'0px','0px'],
                            transform: [[],[],[],[],['100%','99%']]
                        },
                        {
                            id: 'fulcrum_1',
                            type: 'image',
                            rect: ['95px', '114px', '112px', '54px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"fulcrum.png",'0px','0px']
                        },
                        {
                            id: 'board_1',
                            type: 'image',
                            rect: ['1px', '-29px', '300px', '144px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"board.png",'0px','0px'],
                            transform: [[],[],[],[],['50%','101%']]
                        },
                        {
                            id: 'hand_1',
                            type: 'image',
                            rect: ['243px', '78px', '71px', '84px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"hand.png",'0px','0px'],
                            transform: [[],[],[],[],['-129%','43%']]
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['101px', '168px', 'auto', 'auto', 'auto', 'auto'],
                            text: "1st Class",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'TextCopy',
                            type: 'text',
                            rect: ['101px', '335px', 'auto', 'auto', 'auto', 'auto'],
                            text: "2nd Class",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'TextCopy2',
                            type: 'text',
                            rect: ['101px', '471px', 'auto', 'auto', 'auto', 'auto'],
                            text: "3rd Class",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text2',
                            type: 'text',
                            rect: ['370px', '84px', '240px', '168px', 'auto', 'auto'],
                            text: "1, 2, 3, F, R, E<br>1st Class, Fulcrum in Middle<br><br>2nd Class, Resistance in Middle<br><br>3rd Class, Effort in Middle",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, "px"], "rgba(0,0,0,1)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", ""]
                        },
                        {
                            id: 'pause',
                            type: 'image',
                            rect: ['532px', '462px', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"pause.jpg",'0px','0px']
                        },
                        {
                            id: 'play',
                            type: 'image',
                            rect: ['532px', '462px', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"play.jpg",'0px','0px']
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: [undefined, undefined, '619px', '499px'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 4000,
                    autoPlay: false,
                    data: [
                        [
                            "eid26",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${board_1}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid27",
                            "rotateZ",
                            1000,
                            1000,
                            "easeInQuad",
                            "${board_1}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid28",
                            "rotateZ",
                            2000,
                            1000,
                            "easeOutQuad",
                            "${board_1}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid29",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${board_1}",
                            '-10deg',
                            '0deg'
                        ],
                        [
                            "eid4",
                            "originX",
                            0,
                            0,
                            "linear",
                            "${board_3}",
                            '100%',
                            '100%'
                        ],
                        [
                            "eid5",
                            "originY",
                            0,
                            0,
                            "linear",
                            "${board_3}",
                            '100%',
                            '100%'
                        ],
                        [
                            "eid6",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${board_3}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid7",
                            "rotateZ",
                            1000,
                            1005,
                            "easeInQuad",
                            "${board_3}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid9",
                            "rotateZ",
                            2005,
                            995,
                            "easeOutQuad",
                            "${board_3}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid8",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${board_3}",
                            '-10deg',
                            '0deg'
                        ],
                        [
                            "eid1",
                            "left",
                            0,
                            0,
                            "linear",
                            "${board_3}",
                            '1px',
                            '1px'
                        ],
                        [
                            "eid32",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${hand_1}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid33",
                            "rotateZ",
                            1000,
                            1000,
                            "easeInQuad",
                            "${hand_1}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid35",
                            "rotateZ",
                            2000,
                            1000,
                            "easeOutQuad",
                            "${hand_1}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid36",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${hand_1}",
                            '-10deg',
                            '0deg'
                        ],
                        [
                            "eid16",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${board_2}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid17",
                            "rotateZ",
                            1000,
                            1000,
                            "easeInQuad",
                            "${board_2}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid18",
                            "rotateZ",
                            2000,
                            1000,
                            "easeOutQuad",
                            "${board_2}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid19",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${board_2}",
                            '-10deg',
                            '0deg'
                        ],
                        [
                            "eid11",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${hand_3}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid12",
                            "rotateZ",
                            1000,
                            1000,
                            "easeInQuad",
                            "${hand_3}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid13",
                            "rotateZ",
                            2000,
                            1000,
                            "easeOutQuad",
                            "${hand_3}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid14",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${hand_3}",
                            '-10deg',
                            '0deg'
                        ],
                        [
                            "eid2",
                            "top",
                            0,
                            0,
                            "linear",
                            "${board_3}",
                            '293px',
                            '293px'
                        ],
                        [
                            "eid21",
                            "rotateZ",
                            0,
                            1000,
                            "easeOutQuad",
                            "${hand_2}",
                            '0deg',
                            '10deg'
                        ],
                        [
                            "eid22",
                            "rotateZ",
                            1000,
                            1000,
                            "easeInQuad",
                            "${hand_2}",
                            '10deg',
                            '0deg'
                        ],
                        [
                            "eid23",
                            "rotateZ",
                            2000,
                            1000,
                            "easeOutQuad",
                            "${hand_2}",
                            '0deg',
                            '-10deg'
                        ],
                        [
                            "eid24",
                            "rotateZ",
                            3000,
                            1000,
                            "easeInQuad",
                            "${hand_2}",
                            '-10deg',
                            '0deg'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("levers_edgeActions.js");
})("EDGE-442123978");
