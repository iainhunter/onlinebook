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
                            id: 'roundtrack',
                            type: 'image',
                            rect: ['10', '10', '261px', '261px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'roundtrack.jpg','0px','0px']
                        },
                        {
                            id: 'mini2',
                            type: 'image',
                            rect: ['108', '16', '65', '26', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'mini.gif','0px','0px']
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['97', '302', 'auto', 'auto', 'auto', 'auto'],
                            text: "X Velocity",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(0,0,255,1.00)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text2',
                            type: 'text',
                            rect: ['275', '127', '99', '24', 'auto', 'auto'],
                            text: "Y Velocity",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, ""], "rgba(0,0,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"],
                            transform: [[],['90']]
                        },
                        {
                            id: 'Text3',
                            type: 'text',
                            rect: ['87', '127', 'auto', 'auto', 'auto', 'auto'],
                            text: "Acceleration",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, ""], "rgba(255,0,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Yvel_arrow',
                            type: 'image',
                            rect: ['290', '139', '12px', '0', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'blue%20arrow.png','0px','0px']
                        },
                        {
                            id: 'Xvel_arrow',
                            type: 'image',
                            rect: ['175', '250', '12px', '80', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'blue%20arrow.png','0px','0px'],
                            transform: [[],['270']]
                        },
                        {
                            id: 'play',
                            type: 'image',
                            rect: ['251', '255', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'play.jpg','0px','0px']
                        },
                        {
                            id: 'pause',
                            type: 'image',
                            rect: ['251', '255', '78px', '27px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'pause.jpg','0px','0px']
                        },
                        {
                            id: 'stepbackwards',
                            type: 'image',
                            rect: ['258', '289', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepbackwards.jpg','0px','0px']
                        },
                        {
                            id: 'stepforwards',
                            type: 'image',
                            rect: ['300', '289', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepforwards.jpg','0px','0px']
                        },
                        {
                            id: 'Acc_arrow',
                            type: 'image',
                            rect: ['135', '42', '12px', '70px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'red%20arrow.png','0px','0px'],
                            transform: [[],[],[],[],['50%','139%']]
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '340', '330', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1.00)"]
                        }
                    }
                },
                timeline: {
                    duration: 6000,
                    autoPlay: true,
                    data: [
                        [
                            "eid33",
                            "left",
                            0,
                            0,
                            "easeOutSine",
                            "${Text3}",
                            '87px',
                            '87px'
                        ],
                        [
                            "eid115",
                            "top",
                            0,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '250px',
                            '290px'
                        ],
                        [
                            "eid116",
                            "top",
                            1500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '290px',
                            '250px'
                        ],
                        [
                            "eid111",
                            "top",
                            3000,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '250px',
                            '290px'
                        ],
                        [
                            "eid114",
                            "top",
                            4500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '290px',
                            '250px'
                        ],
                        [
                            "eid4",
                            "left",
                            0,
                            1500,
                            "easeOutSine",
                            "${mini2}",
                            '108px',
                            '218px'
                        ],
                        [
                            "eid11",
                            "left",
                            1500,
                            1500,
                            "easeInSine",
                            "${mini2}",
                            '218px',
                            '108px'
                        ],
                        [
                            "eid14",
                            "left",
                            3000,
                            1500,
                            "easeOutSine",
                            "${mini2}",
                            '108px',
                            '-2px'
                        ],
                        [
                            "eid18",
                            "left",
                            4500,
                            1500,
                            "easeInSine",
                            "${mini2}",
                            '-2px',
                            '108px'
                        ],
                        [
                            "eid6",
                            "rotateZ",
                            0,
                            1500,
                            "linear",
                            "${mini2}",
                            '0deg',
                            '90deg'
                        ],
                        [
                            "eid9",
                            "rotateZ",
                            1500,
                            1500,
                            "linear",
                            "${mini2}",
                            '90deg',
                            '180deg'
                        ],
                        [
                            "eid12",
                            "rotateZ",
                            3000,
                            1500,
                            "linear",
                            "${mini2}",
                            '180deg',
                            '270deg'
                        ],
                        [
                            "eid16",
                            "rotateZ",
                            4500,
                            1500,
                            "linear",
                            "${mini2}",
                            '270deg',
                            '360deg'
                        ],
                        [
                            "eid5",
                            "top",
                            0,
                            1500,
                            "easeInSine",
                            "${mini2}",
                            '16px',
                            '126px'
                        ],
                        [
                            "eid10",
                            "top",
                            1500,
                            1500,
                            "easeOutSine",
                            "${mini2}",
                            '126px',
                            '236px'
                        ],
                        [
                            "eid15",
                            "top",
                            3000,
                            1500,
                            "easeInSine",
                            "${mini2}",
                            '236px',
                            '126px'
                        ],
                        [
                            "eid17",
                            "top",
                            4500,
                            1500,
                            "easeOutSine",
                            "${mini2}",
                            '126px',
                            '16px'
                        ],
                        [
                            "eid100",
                            "left",
                            0,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '175px',
                            '135px'
                        ],
                        [
                            "eid118",
                            "left",
                            1500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '135px',
                            '95px'
                        ],
                        [
                            "eid119",
                            "left",
                            3000,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '95px',
                            '135px'
                        ],
                        [
                            "eid113",
                            "left",
                            4500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '135px',
                            '175px'
                        ],
                        [
                            "eid28",
                            "rotateZ",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            '90deg',
                            '90deg'
                        ],
                        [
                            "eid36",
                            "color",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            'rgba(0,0,255,1.00)',
                            'rgba(0,0,255,1.00)'
                        ],
                        [
                            "eid19",
                            "font-size",
                            0,
                            0,
                            "easeOutSine",
                            "${Text}",
                            '20px',
                            '20px'
                        ],
                        [
                            "eid59",
                            "top",
                            3000,
                            1500,
                            "easeInSine",
                            "${Yvel_arrow}",
                            '139px',
                            '59px'
                        ],
                        [
                            "eid60",
                            "top",
                            4500,
                            1500,
                            "easeOutSine",
                            "${Yvel_arrow}",
                            '59px',
                            '139px'
                        ],
                        [
                            "eid57",
                            "rotateZ",
                            0,
                            0,
                            "linear",
                            "${Yvel_arrow}",
                            '0deg',
                            '0deg'
                        ],
                        [
                            "eid56",
                            "rotateZ",
                            3000,
                            0,
                            "linear",
                            "${Yvel_arrow}",
                            '0deg',
                            '180deg'
                        ],
                        [
                            "eid29",
                            "top",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            '127px',
                            '127px'
                        ],
                        [
                            "eid23",
                            "width",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            '99px',
                            '99px'
                        ],
                        [
                            "eid24",
                            "left",
                            0,
                            0,
                            "easeOutSine",
                            "${Text}",
                            '97px',
                            '97px'
                        ],
                        [
                            "eid31",
                            "left",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            '275px',
                            '275px'
                        ],
                        [
                            "eid25",
                            "top",
                            0,
                            0,
                            "easeOutSine",
                            "${Text}",
                            '302px',
                            '302px'
                        ],
                        [
                            "eid71",
                            "rotateZ",
                            0,
                            0,
                            "linear",
                            "${Xvel_arrow}",
                            '270deg',
                            '270deg'
                        ],
                        [
                            "eid72",
                            "rotateZ",
                            1500,
                            0,
                            "linear",
                            "${Xvel_arrow}",
                            '270deg',
                            '90deg'
                        ],
                        [
                            "eid125",
                            "rotateZ",
                            4500,
                            0,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '90deg',
                            '270deg'
                        ],
                        [
                            "eid99",
                            "height",
                            0,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '80px',
                            '0px'
                        ],
                        [
                            "eid101",
                            "height",
                            1500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '0px',
                            '80px'
                        ],
                        [
                            "eid109",
                            "height",
                            3000,
                            1500,
                            "easeOutSine",
                            "${Xvel_arrow}",
                            '80px',
                            '0px'
                        ],
                        [
                            "eid112",
                            "height",
                            4500,
                            1500,
                            "easeInSine",
                            "${Xvel_arrow}",
                            '0px',
                            '80px'
                        ],
                        [
                            "eid40",
                            "rotateZ",
                            0,
                            6000,
                            "linear",
                            "${Acc_arrow}",
                            '0deg',
                            '360deg'
                        ],
                        [
                            "eid35",
                            "color",
                            0,
                            0,
                            "easeOutSine",
                            "${Text}",
                            'rgba(0,0,255,1.00)',
                            'rgba(0,0,255,1.00)'
                        ],
                        [
                            "eid34",
                            "color",
                            0,
                            0,
                            "easeOutSine",
                            "${Text3}",
                            'rgba(255,0,0,1.00)',
                            'rgba(255,0,0,1.00)'
                        ],
                        [
                            "eid49",
                            "height",
                            0,
                            1500,
                            "easeOutSine",
                            "${Yvel_arrow}",
                            '0px',
                            '80px'
                        ],
                        [
                            "eid50",
                            "height",
                            1500,
                            1500,
                            "easeInSine",
                            "${Yvel_arrow}",
                            '80px',
                            '0px'
                        ],
                        [
                            "eid53",
                            "height",
                            3000,
                            1500,
                            "easeInSine",
                            "${Yvel_arrow}",
                            '0px',
                            '80px'
                        ],
                        [
                            "eid61",
                            "height",
                            4500,
                            1500,
                            "easeOutSine",
                            "${Yvel_arrow}",
                            '80px',
                            '0px'
                        ],
                        [
                            "eid43",
                            "-webkit-transform-origin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid227",
                            "-moz-transform-origin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid228",
                            "-ms-transform-origin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid229",
                            "msTransformOrigin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid230",
                            "-o-transform-origin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid231",
                            "transform-origin",
                            0,
                            0,
                            "linear",
                            "${Acc_arrow}",
                            [50,139],
                            [50,139],
                            {valueTemplate: '@@0@@% @@1@@%'}
                        ],
                        [
                            "eid27",
                            "height",
                            0,
                            0,
                            "easeOutSine",
                            "${Text2}",
                            '24px',
                            '24px'
                        ],
                        [
                            "eid32",
                            "top",
                            0,
                            0,
                            "easeOutSine",
                            "${Text3}",
                            '127px',
                            '127px'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("rotationacc_edgeActions.js");
})("EDGE-333471192");
