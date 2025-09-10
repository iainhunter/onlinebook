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
                            id: 'Ellipse',
                            type: 'ellipse',
                            rect: ['216', '122', '98px', '98px', 'auto', 'auto'],
                            borderRadius: ["50%", "50%", "50%", "50%"],
                            fill: ["rgba(255,255,255,0.00)"],
                            stroke: [3,"rgba(255,255,0,1.00)","solid"]
                        },
                        {
                            id: 'Rectangle2',
                            type: 'rect',
                            rect: ['191px', '174px', '144px', '46', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,1.00)"],
                            stroke: [3,"rgba(0,0,0,1.00)","solid"]
                        },
                        {
                            id: 'Rectangle',
                            type: 'rect',
                            rect: ['252', '90', '239px', '3px', 'auto', 'auto'],
                            borderRadius: ["0px 0px", "0px 0px", "0px 0px", "0px 0px"],
                            fill: ["rgba(255,255,255,1.00)"],
                            stroke: [0,"rgba(255,255,255,1.00)","none"],
                            transform: [[],['-42']]
                        },
                        {
                            id: 'RectangleCopy',
                            type: 'rect',
                            rect: ['252', '171', '239px', '3px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1)"],
                            stroke: [0,"rgb(255, 255, 255)","none"],
                            transform: [[],[],[],['0.75']]
                        },
                        {
                            id: 'RectangleCopy2',
                            type: 'rect',
                            rect: ['254', '34', '239px', '3px', 'auto', 'auto'],
                            fill: ["rgba(255,255,255,1)"],
                            stroke: [0,"rgb(255, 255, 255)","none"],
                            transform: [[],['-90'],[],['0.66'],['86%']]
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['320', '71', 'auto', 'auto', 'auto', 'auto'],
                            text: "15 m/s",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,0,1.00)", "normal", "none", "", "break-word", "nowrap"],
                            transform: [[],['-42']]
                        },
                        {
                            id: 'TextCopy',
                            type: 'text',
                            rect: ['326', '136', 'auto', 'auto', 'auto', 'auto'],
                            text: "42 deg",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,0,1)", "normal", "none", "", "break-word", "nowrap"]
                        },
                        {
                            id: 'Rectangle3',
                            type: 'rect',
                            rect: ['191', '99', '98', '85px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,1)"],
                            stroke: [3,"rgb(0, 0, 0)","solid"],
                            transform: [[],['-42']]
                        },
                        {
                            id: 'Text2',
                            type: 'text',
                            rect: ['466', '80', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '1',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text3',
                            type: 'text',
                            rect: ['477', '92', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '1',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [16, "px"], "rgba(0,255,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text4',
                            type: 'text',
                            rect: ['52', '23', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '1',
                            text: "Vertical Velocity",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [33, "px"], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text4Copy',
                            type: 'text',
                            rect: ['39', '23', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "HorizontalVelocity",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [33, "px"], "rgba(0,240,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text10',
                            type: 'text',
                            rect: ['370', '170', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text13',
                            type: 'text',
                            rect: ['162', '105', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "15 m/s",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text16',
                            type: 'text',
                            rect: ['60', '84', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "11.1 m/s",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,230,255,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text10Copy',
                            type: 'text',
                            rect: ['381', '181', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "x",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [16, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text10Copy3',
                            type: 'text',
                            rect: ['187', '71', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Rectangle5',
                            type: 'rect',
                            rect: ['164', '100', '66px', '0px', 'auto', 'auto'],
                            opacity: '0',
                            fill: ["rgba(0,250,255,1.00)"],
                            stroke: [1,"rgba(0,0,0,0.00)","solid"]
                        },
                        {
                            id: 'Text10Copy2',
                            type: 'text',
                            rect: ['198', '82', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "x",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [16, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text5',
                            type: 'text',
                            rect: ['24', '88', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "sin 42 deg",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text6',
                            type: 'text',
                            rect: ['143', '88', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "=",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text5Copy',
                            type: 'text',
                            rect: ['173', '105', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "15 m/s",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(255,255,0,1.00)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text2Copy',
                            type: 'text',
                            rect: ['200', '67', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text3Copy',
                            type: 'text',
                            rect: ['211', '79', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "v",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [16, "px"], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Rectangle4',
                            type: 'rect',
                            rect: ['169', '99', '77', '0px', 'auto', 'auto'],
                            opacity: '0',
                            fill: ["rgba(0,255,0,1.00)"],
                            stroke: [1,"rgba(0,0,0,0.00)","solid"]
                        },
                        {
                            id: 'stepbackwards',
                            type: 'image',
                            rect: ['14', '169', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepbackwards.jpg','0px','0px']
                        },
                        {
                            id: 'stepforwards',
                            type: 'image',
                            rect: ['51', '169', '25px', '25px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",'stepforwards.jpg','0px','0px']
                        },
                        {
                            id: 'Text7',
                            type: 'text',
                            rect: ['135', '85', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "(",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text8',
                            type: 'text',
                            rect: ['256', '85', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: ")",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text9',
                            type: 'text',
                            rect: ['60', '88', '104', '25', 'auto', 'auto'],
                            opacity: '0',
                            text: "10.0 m/s",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,255,0,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text11',
                            type: 'text',
                            rect: ['15', '85', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "cos 42 deg",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text15',
                            type: 'text',
                            rect: ['264', '85', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: ")",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text12',
                            type: 'text',
                            rect: ['139', '88', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "=",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text14',
                            type: 'text',
                            rect: ['139', '85', 'auto', 'auto', 'auto', 'auto'],
                            opacity: '0',
                            text: "(",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [24, "px"], "rgba(0,240,255,1)", "normal", "none", "normal", "break-word", "nowrap"]
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '500', '205', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(0,0,0,1.00)"]
                        }
                    }
                },
                timeline: {
                    duration: 4500,
                    autoPlay: true,
                    data: [
                        [
                            "eid139",
                            "top",
                            3000,
                            500,
                            "linear",
                            "${Text11}",
                            '85px',
                            '84px'
                        ],
                        [
                            "eid82",
                            "color",
                            2500,
                            0,
                            "linear",
                            "${Text4Copy}",
                            'rgba(0,240,255,1.00)',
                            'rgba(0,240,255,1.00)'
                        ],
                        [
                            "eid140",
                            "top",
                            3000,
                            500,
                            "linear",
                            "${Text12}",
                            '88px',
                            '85px'
                        ],
                        [
                            "eid132",
                            "top",
                            3000,
                            500,
                            "linear",
                            "${Text13}",
                            '105px',
                            '84px'
                        ],
                        [
                            "eid7",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Text3Copy}",
                            '0',
                            '1'
                        ],
                        [
                            "eid76",
                            "opacity",
                            1500,
                            500,
                            "linear",
                            "${Text3Copy}",
                            '1',
                            '0'
                        ],
                        [
                            "eid98",
                            "opacity",
                            2000,
                            500,
                            "linear",
                            "${Text10Copy2}",
                            '0.000000',
                            '0'
                        ],
                        [
                            "eid113",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Text10Copy2}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid186",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text10Copy2}",
                            '1',
                            '0'
                        ],
                        [
                            "eid23",
                            "left",
                            500,
                            500,
                            "linear",
                            "${Text2Copy}",
                            '200px',
                            '15px'
                        ],
                        [
                            "eid55",
                            "opacity",
                            1500,
                            500,
                            "linear",
                            "${Text2}",
                            '1',
                            '0'
                        ],
                        [
                            "eid30",
                            "left",
                            500,
                            500,
                            "linear",
                            "${Text5Copy}",
                            '173px',
                            '60px'
                        ],
                        [
                            "eid102",
                            "opacity",
                            2000,
                            0,
                            "linear",
                            "${Text11}",
                            '0',
                            '0'
                        ],
                        [
                            "eid112",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Text11}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid160",
                            "opacity",
                            3500,
                            500,
                            "linear",
                            "${Text11}",
                            '1',
                            '0'
                        ],
                        [
                            "eid24",
                            "top",
                            500,
                            500,
                            "linear",
                            "${Text2Copy}",
                            '67px',
                            '88px'
                        ],
                        [
                            "eid142",
                            "top",
                            1000,
                            2500,
                            "linear",
                            "${Text2Copy}",
                            '88px',
                            '84px'
                        ],
                        [
                            "eid50",
                            "opacity",
                            1000,
                            500,
                            "linear",
                            "${Text9}",
                            '0',
                            '1'
                        ],
                        [
                            "eid148",
                            "opacity",
                            3000,
                            500,
                            "linear",
                            "${Text15}",
                            '0',
                            '1'
                        ],
                        [
                            "eid159",
                            "opacity",
                            3500,
                            500,
                            "linear",
                            "${Text15}",
                            '1',
                            '0'
                        ],
                        [
                            "eid36",
                            "left",
                            500,
                            500,
                            "linear",
                            "${Text6}",
                            '143px',
                            '40px'
                        ],
                        [
                            "eid35",
                            "top",
                            500,
                            0,
                            "linear",
                            "${Text6}",
                            '88px',
                            '88px'
                        ],
                        [
                            "eid131",
                            "left",
                            3000,
                            500,
                            "linear",
                            "${Text13}",
                            '162px',
                            '60px'
                        ],
                        [
                            "eid85",
                            "opacity",
                            2000,
                            500,
                            "linear",
                            "${Text10Copy}",
                            '0',
                            '1'
                        ],
                        [
                            "eid174",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text10Copy}",
                            '1',
                            '0'
                        ],
                        [
                            "eid68",
                            "rotateZ",
                            1500,
                            500,
                            "linear",
                            "${Text9}",
                            '0deg',
                            '90deg'
                        ],
                        [
                            "eid42",
                            "opacity",
                            500,
                            500,
                            "linear",
                            "${Text8}",
                            '0',
                            '1'
                        ],
                        [
                            "eid48",
                            "opacity",
                            1000,
                            500,
                            "linear",
                            "${Text8}",
                            '1',
                            '0'
                        ],
                        [
                            "eid81",
                            "opacity",
                            2000,
                            500,
                            "linear",
                            "${Text4Copy}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid193",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text4Copy}",
                            '1',
                            '0'
                        ],
                        [
                            "eid62",
                            "width",
                            1500,
                            0,
                            "linear",
                            "${Text9}",
                            '104px',
                            '104px'
                        ],
                        [
                            "eid27",
                            "left",
                            500,
                            500,
                            "linear",
                            "${Text5}",
                            '24px',
                            '143px'
                        ],
                        [
                            "eid56",
                            "opacity",
                            1500,
                            500,
                            "linear",
                            "${Text3}",
                            '1',
                            '0'
                        ],
                        [
                            "eid122",
                            "left",
                            3000,
                            500,
                            "linear",
                            "${Text10Copy3}",
                            '187px',
                            '15px'
                        ],
                        [
                            "eid63",
                            "height",
                            1500,
                            0,
                            "linear",
                            "${Text9}",
                            '25px',
                            '25px'
                        ],
                        [
                            "eid33",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Text6}",
                            '0',
                            '1'
                        ],
                        [
                            "eid74",
                            "opacity",
                            1500,
                            500,
                            "linear",
                            "${Text6}",
                            '1',
                            '0'
                        ],
                        [
                            "eid104",
                            "opacity",
                            2000,
                            0,
                            "linear",
                            "${Text13}",
                            '0',
                            '0'
                        ],
                        [
                            "eid114",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Text13}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid164",
                            "opacity",
                            3500,
                            500,
                            "linear",
                            "${Text13}",
                            '1',
                            '0'
                        ],
                        [
                            "eid149",
                            "opacity",
                            3000,
                            500,
                            "linear",
                            "${Text14}",
                            '0',
                            '1'
                        ],
                        [
                            "eid158",
                            "opacity",
                            3500,
                            500,
                            "linear",
                            "${Text14}",
                            '1',
                            '0'
                        ],
                        [
                            "eid28",
                            "top",
                            500,
                            500,
                            "linear",
                            "${Text5}",
                            '88px',
                            '86px'
                        ],
                        [
                            "eid106",
                            "opacity",
                            2000,
                            0,
                            "linear",
                            "${Text12}",
                            '0',
                            '0'
                        ],
                        [
                            "eid115",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Text12}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid191",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text12}",
                            '1',
                            '0'
                        ],
                        [
                            "eid10",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Text5}",
                            '0',
                            '1'
                        ],
                        [
                            "eid47",
                            "opacity",
                            1000,
                            500,
                            "linear",
                            "${Text5}",
                            '1',
                            '0'
                        ],
                        [
                            "eid70",
                            "top",
                            1500,
                            500,
                            "linear",
                            "${Text9}",
                            '88px',
                            '88px'
                        ],
                        [
                            "eid180",
                            "left",
                            4000,
                            500,
                            "linear",
                            "${Text16}",
                            '60px',
                            '339px'
                        ],
                        [
                            "eid6",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Rectangle4}",
                            '0',
                            '1'
                        ],
                        [
                            "eid29",
                            "opacity",
                            500,
                            500,
                            "linear",
                            "${Rectangle4}",
                            '1',
                            '0'
                        ],
                        [
                            "eid8",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Text2Copy}",
                            '0',
                            '1'
                        ],
                        [
                            "eid75",
                            "opacity",
                            1500,
                            500,
                            "linear",
                            "${Text2Copy}",
                            '1',
                            '0'
                        ],
                        [
                            "eid9",
                            "opacity",
                            0,
                            500,
                            "linear",
                            "${Text5Copy}",
                            '0',
                            '1'
                        ],
                        [
                            "eid46",
                            "opacity",
                            1000,
                            500,
                            "linear",
                            "${Text5Copy}",
                            '1',
                            '0'
                        ],
                        [
                            "eid161",
                            "opacity",
                            3500,
                            0,
                            "linear",
                            "${Text5Copy}",
                            '0',
                            '0'
                        ],
                        [
                            "eid162",
                            "opacity",
                            4000,
                            0,
                            "linear",
                            "${Text5Copy}",
                            '0',
                            '0'
                        ],
                        [
                            "eid136",
                            "left",
                            3000,
                            500,
                            "linear",
                            "${Text11}",
                            '15px',
                            '147px'
                        ],
                        [
                            "eid86",
                            "opacity",
                            2000,
                            500,
                            "linear",
                            "${Text10}",
                            '0',
                            '1'
                        ],
                        [
                            "eid173",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text10}",
                            '1',
                            '0'
                        ],
                        [
                            "eid69",
                            "left",
                            1500,
                            500,
                            "linear",
                            "${Text9}",
                            '60px',
                            '427px'
                        ],
                        [
                            "eid25",
                            "left",
                            500,
                            500,
                            "linear",
                            "${Text3Copy}",
                            '211px',
                            '26px'
                        ],
                        [
                            "eid31",
                            "top",
                            500,
                            500,
                            "linear",
                            "${Text5Copy}",
                            '105px',
                            '87px'
                        ],
                        [
                            "eid179",
                            "top",
                            4000,
                            500,
                            "linear",
                            "${Text16}",
                            '84px',
                            '176px'
                        ],
                        [
                            "eid41",
                            "opacity",
                            500,
                            500,
                            "linear",
                            "${Text7}",
                            '0',
                            '1'
                        ],
                        [
                            "eid45",
                            "opacity",
                            1000,
                            500,
                            "linear",
                            "${Text7}",
                            '1',
                            '0'
                        ],
                        [
                            "eid108",
                            "opacity",
                            2000,
                            0,
                            "linear",
                            "${Text10Copy3}",
                            '0',
                            '0'
                        ],
                        [
                            "eid116",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Text10Copy3}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid189",
                            "opacity",
                            4000,
                            500,
                            "linear",
                            "${Text10Copy3}",
                            '1',
                            '0'
                        ],
                        [
                            "eid26",
                            "top",
                            500,
                            500,
                            "linear",
                            "${Text3Copy}",
                            '79px',
                            '100px'
                        ],
                        [
                            "eid141",
                            "top",
                            1000,
                            2500,
                            "linear",
                            "${Text3Copy}",
                            '100px',
                            '96px'
                        ],
                        [
                            "eid125",
                            "top",
                            3000,
                            500,
                            "linear",
                            "${Text10Copy2}",
                            '82px',
                            '95px'
                        ],
                        [
                            "eid78",
                            "opacity",
                            2000,
                            500,
                            "linear",
                            "${Text4}",
                            '1',
                            '0'
                        ],
                        [
                            "eid168",
                            "opacity",
                            3500,
                            500,
                            "linear",
                            "${Text16}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid128",
                            "left",
                            3000,
                            500,
                            "linear",
                            "${Text12}",
                            '139px',
                            '40px'
                        ],
                        [
                            "eid124",
                            "left",
                            3000,
                            500,
                            "linear",
                            "${Text10Copy2}",
                            '198px',
                            '26px'
                        ],
                        [
                            "eid110",
                            "opacity",
                            2000,
                            0,
                            "linear",
                            "${Rectangle5}",
                            '0',
                            '0'
                        ],
                        [
                            "eid117",
                            "opacity",
                            2500,
                            500,
                            "linear",
                            "${Rectangle5}",
                            '0.000000',
                            '1'
                        ],
                        [
                            "eid143",
                            "opacity",
                            3000,
                            500,
                            "linear",
                            "${Rectangle5}",
                            '1',
                            '0'
                        ],
                        [
                            "eid123",
                            "top",
                            3000,
                            500,
                            "linear",
                            "${Text10Copy3}",
                            '71px',
                            '83px'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("resultant_edgeActions.js");
})("EDGE-1543155890");
