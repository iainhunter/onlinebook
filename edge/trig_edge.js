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
                            id: 'Rectangle',
                            type: 'rect',
                            rect: ['-8px', '-22px', '479px', '121', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1.00)"],
                            stroke: [0,"rgba(0,0,0,1)","none"]
                        },
                        {
                            id: 'Ellipse',
                            type: 'ellipse',
                            rect: ['226px', '315px', '69px', '69px', 'auto', 'auto'],
                            borderRadius: ["50%", "50%", "50%", "50%"],
                            fill: ["rgba(192,192,192,0.00)"],
                            stroke: [2,"rgba(255,255,255,1.00)","solid"]
                        },
                        {
                            id: 'Rectangle3',
                            type: 'rect',
                            rect: ['213px', '273px', '60px', '82px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,1)"],
                            stroke: [1,"rgba(0, 0, 0, 0)","solid"],
                            transform: [[],['36']]
                        },
                        {
                            id: 'Rectangle2',
                            type: 'rect',
                            rect: ['204px', '352px', '102px', '44px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,1.00)"],
                            stroke: [1,"rgba(0,0,0,0.00)","solid"]
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['292', '7', 'auto', 'auto', 'auto', 'auto'],
                            text: "Sin = Opp/Hyp<br>Cos = Adj/Hyp<br>Tan = Opp/Adj",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1.00)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text2',
                            type: 'text',
                            rect: ['14', '7', 'auto', 'auto', 'auto', 'auto'],
                            text: "Some Of His<br>Children Are Having<br>Trouble Over Algebra",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Opposite',
                            type: 'rect',
                            rect: ['422', '114px', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1.00)"],
                            stroke: [0,"rgba(255,255,255,1.00)","none"]
                        },
                        {
                            id: 'Hypotenuse',
                            type: 'rect',
                            rect: ['339', '115', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1.00)"],
                            stroke: [0,"rgba(255,255,255,1.00)","none"],
                            transform: [[],['35'],[],['1','1.22']]
                        },
                        {
                            id: 'Adjacent',
                            type: 'rect',
                            rect: ['339', '233', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1.00)"],
                            stroke: [0,"rgba(255,255,255,1.00)","none"],
                            transform: [[],['90'],[],['1','0.7']]
                        },
                        {
                            id: 'AdjacentCopy',
                            type: 'rect',
                            rect: ['163', '29', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1)"],
                            stroke: [0,"rgb(255, 255, 255)","none"],
                            transform: [[],['90'],[],['0.75','0.24']]
                        },
                        {
                            id: 'Text3',
                            type: 'text',
                            rect: ['297', '352', 'auto', 'auto', 'auto', 'auto'],
                            text: "Adjacent",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text4',
                            type: 'text',
                            rect: ['390', '225', 'auto', 'auto', 'auto', 'auto'],
                            text: "Opposite",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"],
                            transform: [[],['-90']]
                        },
                        {
                            id: 'Text5',
                            type: 'text',
                            rect: ['257', '213', 'auto', 'auto', 'auto', 'auto'],
                            text: "Hypotenuse",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"],
                            transform: [[],['-55']]
                        },
                        {
                            id: 'Sine',
                            type: 'text',
                            rect: ['56', '133', 'auto', 'auto', 'auto', 'auto'],
                            text: "Sine =",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Cosine',
                            type: 'text',
                            rect: ['30', '216', 'auto', 'auto', 'auto', 'auto'],
                            text: "Cosine =",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Tangent',
                            type: 'text',
                            rect: ['15', '298', 'auto', 'auto', 'auto', 'auto'],
                            text: "Tangent =",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text9',
                            type: 'text',
                            rect: ['141', '118', 'auto', 'auto', 'auto', 'auto'],
                            text: "Opp",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text9Copy3',
                            type: 'text',
                            rect: ['143', '148', 'auto', 'auto', 'auto', 'auto'],
                            text: "Hyp",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text9Copy4',
                            type: 'text',
                            rect: ['143', '228', 'auto', 'auto', 'auto', 'auto'],
                            text: "Hyp",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'AdjacentCopy2',
                            type: 'rect',
                            rect: ['163', '109', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1)"],
                            stroke: [0,"rgb(255, 255, 255)","none"],
                            transform: [[],['90'],[],['0.75','0.24']]
                        },
                        {
                            id: 'Text9Copy',
                            type: 'text',
                            rect: ['147', '198', 'auto', 'auto', 'auto', 'auto'],
                            text: "Adj",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'AdjacentCopy3',
                            type: 'rect',
                            rect: ['163', '194', '2px', '237px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1)"],
                            stroke: [0,"rgb(255, 255, 255)","none"],
                            transform: [[],['90'],[],['0.75','0.24']]
                        },
                        {
                            id: 'Text9Copy2',
                            type: 'text',
                            rect: ['141', '283', 'auto', 'auto', 'auto', 'auto'],
                            text: "Opp",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text9Copy5',
                            type: 'text',
                            rect: ['147', '313', 'auto', 'auto', 'auto', 'auto'],
                            text: "Adj",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '465', '400', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(0,0,0,1.00)"]
                        }
                    }
                },
                timeline: {
                    duration: 1500,
                    autoPlay: true,
                    data: [
                        [
                            "eid7",
                            "color",
                            0,
                            250,
                            "linear",
                            "${Text9Copy3}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,0,1.00)'
                        ],
                        [
                            "eid9",
                            "color",
                            250,
                            250,
                            "linear",
                            "${Text9Copy3}",
                            'rgba(0,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid21",
                            "color",
                            750,
                            250,
                            "linear",
                            "${Text9Copy4}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,0,1.00)'
                        ],
                        [
                            "eid28",
                            "color",
                            1000,
                            250,
                            "linear",
                            "${Text9Copy4}",
                            'rgba(0,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid35",
                            "color",
                            1250,
                            250,
                            "linear",
                            "${Text9Copy2}",
                            'rgba(255,255,255,1)',
                            'rgba(255,255,0,1.00)'
                        ],
                        [
                            "eid17",
                            "color",
                            750,
                            250,
                            "linear",
                            "${Text9Copy}",
                            'rgba(255,255,255,1.00)',
                            'rgba(0,255,255,1.00)'
                        ],
                        [
                            "eid25",
                            "color",
                            1000,
                            250,
                            "linear",
                            "${Text9Copy}",
                            'rgba(0,255,255,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid4",
                            "color",
                            0,
                            250,
                            "linear",
                            "${Text4}",
                            'rgba(255,255,255,1.00)',
                            'rgba(255,255,0,1.00)'
                        ],
                        [
                            "eid12",
                            "color",
                            250,
                            250,
                            "linear",
                            "${Text4}",
                            'rgba(255,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid34",
                            "color",
                            1250,
                            250,
                            "linear",
                            "${Text4}",
                            'rgba(255,255,255,1)',
                            'rgba(255,255,0,1.00)'
                        ],
                        [
                            "eid18",
                            "color",
                            750,
                            250,
                            "linear",
                            "${Text3}",
                            'rgba(255,255,255,1.00)',
                            'rgba(0,255,255,1.00)'
                        ],
                        [
                            "eid26",
                            "color",
                            1000,
                            250,
                            "linear",
                            "${Text3}",
                            'rgba(0,255,255,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid32",
                            "color",
                            1250,
                            250,
                            "linear",
                            "${Text3}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,255,1.00)'
                        ],
                        [
                            "eid33",
                            "color",
                            1250,
                            250,
                            "linear",
                            "${Text9Copy5}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,255,1.00)'
                        ],
                        [
                            "eid8",
                            "color",
                            0,
                            250,
                            "linear",
                            "${Text5}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,0,1.00)'
                        ],
                        [
                            "eid11",
                            "color",
                            250,
                            250,
                            "linear",
                            "${Text5}",
                            'rgba(0,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid22",
                            "color",
                            750,
                            250,
                            "linear",
                            "${Text5}",
                            'rgba(255,255,255,1)',
                            'rgba(0,255,0,1.00)'
                        ],
                        [
                            "eid27",
                            "color",
                            1000,
                            250,
                            "linear",
                            "${Text5}",
                            'rgba(0,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid3",
                            "color",
                            0,
                            250,
                            "linear",
                            "${Text9}",
                            'rgba(255,255,255,1.00)',
                            'rgba(255,255,0,1.00)'
                        ],
                        [
                            "eid10",
                            "color",
                            250,
                            250,
                            "linear",
                            "${Text9}",
                            'rgba(255,255,0,1)',
                            'rgba(255,255,255,1.00)'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("trig_edgeActions.js");
})("EDGE-1530578566");
