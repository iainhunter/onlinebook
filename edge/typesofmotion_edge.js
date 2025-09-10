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
                            id: 'Rectilinear',
                            type: 'group',
                            rect: ['-138', '12', '138', '126', 'auto', 'auto'],
                            c: [
                            {
                                id: 'Rectangle',
                                type: 'rect',
                                rect: ['0', '0', '124px', '56px', 'auto', 'auto'],
                                fill: ["rgba(255,0,0,1.00)"],
                                stroke: [7,"rgba(0,0,0,1)","solid"]
                            },
                            {
                                id: 'Text',
                                type: 'text',
                                rect: ['9', '70', 'auto', 'auto', 'auto', 'auto'],
                                text: "Rectilinear<br>Translation",
                                font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                            }]
                        },
                        {
                            id: 'Curvilinear',
                            type: 'group',
                            rect: ['-138', '144', '138', '126', 'auto', 'auto'],
                            c: [
                            {
                                id: 'RectangleCopy',
                                type: 'rect',
                                rect: ['0', '0', '124px', '56px', 'auto', 'auto'],
                                fill: ["rgba(255,255,0,1.00)"],
                                stroke: [7,"rgba(0,0,0,1)","solid"]
                            },
                            {
                                id: 'TextCopy',
                                type: 'text',
                                rect: ['9', '70', 'auto', 'auto', 'auto', 'auto'],
                                text: "Curvilinear<br>Translation",
                                font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                            }]
                        },
                        {
                            id: 'Angular1',
                            type: 'group',
                            rect: ['-138', '274', '138', '98', 'auto', 'auto'],
                            c: [
                            {
                                id: 'RectangleCopy2',
                                type: 'rect',
                                rect: ['0', '0', '124px', '56px', 'auto', 'auto'],
                                fill: ["rgba(0,0,255,1.00)"],
                                stroke: [7,"rgba(0,0,0,1)","solid"]
                            },
                            {
                                id: 'TextCopy2',
                                type: 'text',
                                rect: ['27', '70', 'auto', 'auto', 'auto', 'auto'],
                                text: "Angular",
                                font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"]
                            }]
                        },
                        {
                            id: 'Angular2',
                            type: 'group',
                            rect: ['390', '236', '138', '98', 'auto', 'auto'],
                            opacity: '0',
                            c: [
                            {
                                id: 'RectangleCopy3',
                                type: 'rect',
                                rect: ['0', '0', '124px', '56px', 'auto', 'auto'],
                                opacity: '0.2578125',
                                fill: ["rgba(0,0,255,1)"],
                                stroke: [7,"rgba(0,0,0,1)","solid"],
                                transform: [[],[],[],[],['50%','70%']]
                            },
                            {
                                id: 'TextCopy3',
                                type: 'text',
                                rect: ['27', '70', 'auto', 'auto', 'auto', 'auto'],
                                opacity: '0.2578125',
                                text: "Angular",
                                font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", "nowrap"],
                                transform: [[],[],[],[],['50%','-75%']]
                            }]
                        },
                        {
                            id: 'pause',
                            type: 'image',
                            rect: ['459', '362', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'pause.jpg','0px','0px']
                        },
                        {
                            id: 'play',
                            type: 'image',
                            rect: ['459', '362', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'play.jpg','0px','0px']
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '550', '400', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 4000,
                    autoPlay: true,
                    data: [
                        [
                            "eid23",
                            "top",
                            0,
                            4000,
                            "easeInSine",
                            "${Angular1}",
                            '274px',
                            '-118px'
                        ],
                        [
                            "eid31",
                            "rotateZ",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            '0deg',
                            '0deg'
                        ],
                        [
                            "eid46",
                            "-webkit-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid225",
                            "-moz-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid226",
                            "-ms-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid227",
                            "msTransformOrigin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid228",
                            "-o-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid229",
                            "transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            [50,70],
                            [50,70],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid30",
                            "rotateZ",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            '0deg',
                            '0deg'
                        ],
                        [
                            "eid7",
                            "left",
                            0,
                            1000,
                            "easeInSine",
                            "${Curvilinear}",
                            '-138px',
                            '26px'
                        ],
                        [
                            "eid8",
                            "left",
                            1000,
                            1000,
                            "linear",
                            "${Curvilinear}",
                            '26px',
                            '206px'
                        ],
                        [
                            "eid14",
                            "left",
                            2000,
                            1000,
                            "linear",
                            "${Curvilinear}",
                            '206px',
                            '378px'
                        ],
                        [
                            "eid10",
                            "left",
                            3000,
                            1000,
                            "easeOutSine",
                            "${Curvilinear}",
                            '378px',
                            '550px'
                        ],
                        [
                            "eid55",
                            "opacity",
                            0,
                            250,
                            "easeOutSine",
                            "${Angular2}",
                            '0',
                            '1'
                        ],
                        [
                            "eid54",
                            "opacity",
                            3750,
                            250,
                            "easeOutSine",
                            "${Angular2}",
                            '1',
                            '0'
                        ],
                        [
                            "eid3",
                            "left",
                            0,
                            4000,
                            "linear",
                            "${Rectilinear}",
                            '-138px',
                            '550px'
                        ],
                        [
                            "eid22",
                            "left",
                            0,
                            4000,
                            "easeOutSine",
                            "${Angular1}",
                            '-138px',
                            '282px'
                        ],
                        [
                            "eid48",
                            "-webkit-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid230",
                            "-moz-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid231",
                            "-ms-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid232",
                            "msTransformOrigin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid233",
                            "-o-transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid234",
                            "transform-origin",
                            0,
                            0,
                            "easeOutSine",
                            "${TextCopy3}",
                            [50,-75],
                            [50,-75],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid19",
                            "rotateZ",
                            0,
                            2000,
                            "easeInSine",
                            "${Angular1}",
                            '0deg',
                            '-45deg'
                        ],
                        [
                            "eid28",
                            "rotateZ",
                            2000,
                            2000,
                            "easeOutSine",
                            "${Angular1}",
                            '-45deg',
                            '-90deg'
                        ],
                        [
                            "eid40",
                            "opacity",
                            0,
                            250,
                            "easeOutSine",
                            "${RectangleCopy3}",
                            '0.2578125',
                            '1'
                        ],
                        [
                            "eid39",
                            "opacity",
                            0,
                            250,
                            "easeOutSine",
                            "${TextCopy3}",
                            '0.2578125',
                            '1'
                        ],
                        [
                            "eid6",
                            "top",
                            0,
                            1000,
                            "easeOutSine",
                            "${Curvilinear}",
                            '144px',
                            '263px'
                        ],
                        [
                            "eid9",
                            "top",
                            1000,
                            1000,
                            "easeInSine",
                            "${Curvilinear}",
                            '263px',
                            '234px'
                        ],
                        [
                            "eid15",
                            "top",
                            2000,
                            1000,
                            "easeOutSine",
                            "${Curvilinear}",
                            '234px',
                            '137px'
                        ],
                        [
                            "eid11",
                            "top",
                            3000,
                            1000,
                            "easeInOutSine",
                            "${Curvilinear}",
                            '137px',
                            '214px'
                        ],
                        [
                            "eid60",
                            "rotateZ",
                            0,
                            4000,
                            "easeOutSine",
                            "${Angular2}",
                            '0deg',
                            '720deg'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("typesofmotion_edgeActions.js");
})("EDGE-147981022");
