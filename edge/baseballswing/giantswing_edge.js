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
                            id: 'videoplayback00',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback00.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback01',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback01.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback02',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback02.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback03',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback03.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback04',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback04.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback05',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback05.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback06',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback06.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback07',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback07.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback08',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback08.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback09',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback09.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback10',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback10.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback11',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback11.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback12',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback12.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback13',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback13.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback14',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback14.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback15',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback15.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback16',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback16.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback17',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback17.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback18',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback18.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback19',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback19.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback20',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback20.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback21',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback21.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback22',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback22.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback23',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback23.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback24',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback24.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback25',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback25.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback26',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback26.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback27',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback27.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback28',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback28.jpg",'0px','0px']
                        },
                        {
                            id: 'videoplayback29',
                            display: 'block',
                            type: 'image',
                            rect: ['0px', '0px', '600px', '574px', 'auto', 'auto'],
                            cursor: 'crosshair',
                            fill: ["rgba(0,0,0,0)",im+"videoplayback29.jpg",'0px','0px']
                        },
                        {
                            id: 'labelAngle',
                            type: 'text',
                            rect: ['813px', '15px', '127px', '30px', 'auto', 'auto'],
                            text: "Angle (deg)",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(48,79,140,1.00)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", "normal"]
                        },
                        {
                            id: 'bkgdInfo',
                            type: 'rect',
                            rect: ['72px', '534px', '452px', '30px', 'auto', 'auto'],
                            fill: ["rgba(227,227,227,1.00)"],
                            stroke: [2,"rgba(19,19,19,1.00)","none"]
                        },
                        {
                            id: 'txtInfo',
                            type: 'text',
                            rect: ['72px', '539px', '456px', '24px', 'auto', 'auto'],
                            text: "Click on the HIP throughout the motion",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(0,0,0,1.00)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", ""]
                        },
                        {
                            id: 'bkgdAngle',
                            type: 'rect',
                            rect: ['826px', '52px', '100px', '520px', 'auto', 'auto'],
                            borderRadius: ["10px", "10px", "10px", "10px"],
                            fill: ["rgba(17,17,17,1)"],
                            stroke: [2,"rgb(34, 34, 34)","none"],
                            boxShadow: ["", 3, 3, 3, 0, "rgba(0,0,0,0.65098)"]
                        },
                        {
                            id: 'bkgdHip',
                            type: 'rect',
                            rect: ['608px', '52px', '100px', '520px', 'auto', 'auto'],
                            borderRadius: ["10px", "10px", "10px", "10px"],
                            fill: ["rgba(17,17,17,1)"],
                            stroke: [2,"rgb(34, 34, 34)","none"],
                            boxShadow: ["", 3, 3, 3, 0, "rgba(0,0,0,0.65098)"]
                        },
                        {
                            id: 'bkgdGrip',
                            type: 'rect',
                            rect: ['717px', '52px', '100px', '520px', 'auto', 'auto'],
                            borderRadius: ["10px", "10px", "10px", "10px"],
                            fill: ["rgba(17,17,17,1)"],
                            stroke: [2,"rgb(34, 34, 34)","none"],
                            boxShadow: ["", 3, 3, 3, 0, "rgba(0,0,0,0.65098)"]
                        },
                        {
                            id: 'txtOutput',
                            type: 'text',
                            rect: ['608px', '52px', '100px', '520px', 'auto', 'auto'],
                            overflow: 'auto',
                            text: "",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [14, "px"], "rgba(17,17,17,1.00)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", "normal"]
                        },
                        {
                            id: 'txtGrip',
                            type: 'text',
                            rect: ['720px', '52px', '100px', '520px', 'auto', 'auto'],
                            overflow: 'auto',
                            text: "",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [14, "px"], "rgba(229,229,229,1.00)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", "normal"]
                        },
                        {
                            id: 'txtAngle',
                            type: 'text',
                            rect: ['829px', '52px', '100px', '520px', 'auto', 'auto'],
                            overflow: 'auto',
                            text: "",
                            align: "center",
                            font: ['Arial, Helvetica, sans-serif', [14, "px"], "rgba(229,229,229,1.00)", "400", "none solid rgb(0, 0, 0)", "normal", "break-word", "normal"]
                        },
                        {
                            id: 'btnHip',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['608px', '5px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Hip'
                        },
                        {
                            id: 'btnFilter',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['826px', '630px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Filter Data'
                        },
                        {
                            id: 'btnGrip',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['717px', '5px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Grip'
                        },
                        {
                            id: 'btnSelectAngle',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['826px', '582px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Select Angle'
                        },
                        {
                            id: 'btnSelectGrip',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['717px', '582px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Select Grip'
                        },
                        {
                            id: 'btnSelectHip',
                            symbolName: 'simpleButton',
                            type: 'rect',
                            rect: ['608px', '582px', '100px', '40', 'auto', 'auto'],
                            sizeRange: ['100px','undefined','undefined','undefined'],
                            title: 'Select Hip'
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '940px', '680px', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 100000,
                    autoPlay: true,
                    data: [
                        [
                            "eid73",
                            "display",
                            0,
                            0,
                            "linear",
                            "${baseball01}",
                            'block',
                            'block'
                        ],
                        [
                            "eid274",
                            "display",
                            72000,
                            0,
                            "linear",
                            "${giantswing143}",
                            'block',
                            'none'
                        ],
                        [
                            "eid76",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing149}",
                            'block',
                            'block'
                        ],
                        [
                            "eid277",
                            "display",
                            75000,
                            0,
                            "linear",
                            "${giantswing149}",
                            'block',
                            'none'
                        ],
                        [
                            "eid86",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing169}",
                            'block',
                            'block'
                        ],
                        [
                            "eid287",
                            "display",
                            85000,
                            0,
                            "linear",
                            "${giantswing169}",
                            'block',
                            'none'
                        ],
                        [
                            "eid371",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnGrip}",
                            '717px',
                            '717px'
                        ],
                        [
                            "eid12",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing021}",
                            'block',
                            'block'
                        ],
                        [
                            "eid211",
                            "display",
                            11000,
                            0,
                            "linear",
                            "${giantswing021}",
                            'block',
                            'none'
                        ],
                        [
                            "eid80",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing157}",
                            'block',
                            'block'
                        ],
                        [
                            "eid281",
                            "display",
                            79000,
                            0,
                            "linear",
                            "${giantswing157}",
                            'block',
                            'none'
                        ],
                        [
                            "eid384",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnSelectAngle}",
                            '582px',
                            '582px'
                        ],
                        [
                            "eid51",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing099}",
                            'block',
                            'block'
                        ],
                        [
                            "eid252",
                            "display",
                            50000,
                            0,
                            "linear",
                            "${giantswing099}",
                            'block',
                            'none'
                        ],
                        [
                            "eid97",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing191}",
                            'block',
                            'block'
                        ],
                        [
                            "eid298",
                            "display",
                            96000,
                            0,
                            "linear",
                            "${giantswing191}",
                            'block',
                            'none'
                        ],
                        [
                            "eid99",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing195}",
                            'block',
                            'block'
                        ],
                        [
                            "eid300",
                            "display",
                            98000,
                            0,
                            "linear",
                            "${giantswing195}",
                            'block',
                            'none'
                        ],
                        [
                            "eid72",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing141}",
                            'block',
                            'block'
                        ],
                        [
                            "eid273",
                            "display",
                            71000,
                            0,
                            "linear",
                            "${giantswing141}",
                            'block',
                            'none'
                        ],
                        [
                            "eid56",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing109}",
                            'block',
                            'block'
                        ],
                        [
                            "eid257",
                            "display",
                            55000,
                            0,
                            "linear",
                            "${giantswing109}",
                            'block',
                            'none'
                        ],
                        [
                            "eid88",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing173}",
                            'block',
                            'block'
                        ],
                        [
                            "eid289",
                            "display",
                            87000,
                            0,
                            "linear",
                            "${giantswing173}",
                            'block',
                            'none'
                        ],
                        [
                            "eid52",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing101}",
                            'block',
                            'block'
                        ],
                        [
                            "eid253",
                            "display",
                            51000,
                            0,
                            "linear",
                            "${giantswing101}",
                            'block',
                            'none'
                        ],
                        [
                            "eid23",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing043}",
                            'block',
                            'block'
                        ],
                        [
                            "eid224",
                            "display",
                            22000,
                            0,
                            "linear",
                            "${giantswing043}",
                            'block',
                            'none'
                        ],
                        [
                            "eid98",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing193}",
                            'block',
                            'block'
                        ],
                        [
                            "eid299",
                            "display",
                            97000,
                            0,
                            "linear",
                            "${giantswing193}",
                            'block',
                            'none'
                        ],
                        [
                            "eid27",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing051}",
                            'block',
                            'block'
                        ],
                        [
                            "eid228",
                            "display",
                            26000,
                            0,
                            "linear",
                            "${giantswing051}",
                            'block',
                            'none'
                        ],
                        [
                            "eid1",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing001}",
                            'block',
                            'block'
                        ],
                        [
                            "eid2",
                            "display",
                            1000,
                            0,
                            "linear",
                            "${giantswing001}",
                            'block',
                            'none'
                        ],
                        [
                            "eid32",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing061}",
                            'block',
                            'block'
                        ],
                        [
                            "eid233",
                            "display",
                            31000,
                            0,
                            "linear",
                            "${giantswing061}",
                            'block',
                            'none'
                        ],
                        [
                            "eid362",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnHip}",
                            '5px',
                            '5px'
                        ],
                        [
                            "eid74",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing145}",
                            'block',
                            'block'
                        ],
                        [
                            "eid275",
                            "display",
                            73000,
                            0,
                            "linear",
                            "${giantswing145}",
                            'block',
                            'none'
                        ],
                        [
                            "eid43",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing083}",
                            'block',
                            'block'
                        ],
                        [
                            "eid244",
                            "display",
                            42000,
                            0,
                            "linear",
                            "${giantswing083}",
                            'block',
                            'none'
                        ],
                        [
                            "eid50",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing097}",
                            'block',
                            'block'
                        ],
                        [
                            "eid251",
                            "display",
                            49000,
                            0,
                            "linear",
                            "${giantswing097}",
                            'block',
                            'none'
                        ],
                        [
                            "eid8",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing013}",
                            'block',
                            'block'
                        ],
                        [
                            "eid207",
                            "display",
                            7000,
                            0,
                            "linear",
                            "${giantswing013}",
                            'block',
                            'none'
                        ],
                        [
                            "eid369",
                            "width",
                            0,
                            0,
                            "linear",
                            "${btnGrip}",
                            '100px',
                            '100px'
                        ],
                        [
                            "eid85",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing167}",
                            'block',
                            'block'
                        ],
                        [
                            "eid286",
                            "display",
                            84000,
                            0,
                            "linear",
                            "${giantswing167}",
                            'block',
                            'none'
                        ],
                        [
                            "eid28",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing053}",
                            'block',
                            'block'
                        ],
                        [
                            "eid229",
                            "display",
                            27000,
                            0,
                            "linear",
                            "${giantswing053}",
                            'block',
                            'none'
                        ],
                        [
                            "eid53",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing103}",
                            'block',
                            'block'
                        ],
                        [
                            "eid254",
                            "display",
                            52000,
                            0,
                            "linear",
                            "${giantswing103}",
                            'block',
                            'none'
                        ],
                        [
                            "eid57",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing111}",
                            'block',
                            'block'
                        ],
                        [
                            "eid258",
                            "display",
                            56000,
                            0,
                            "linear",
                            "${giantswing111}",
                            'block',
                            'none'
                        ],
                        [
                            "eid49",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing095}",
                            'block',
                            'block'
                        ],
                        [
                            "eid250",
                            "display",
                            48000,
                            0,
                            "linear",
                            "${giantswing095}",
                            'block',
                            'none'
                        ],
                        [
                            "eid91",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing179}",
                            'block',
                            'block'
                        ],
                        [
                            "eid292",
                            "display",
                            90000,
                            0,
                            "linear",
                            "${giantswing179}",
                            'block',
                            'none'
                        ],
                        [
                            "eid70",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing137}",
                            'block',
                            'block'
                        ],
                        [
                            "eid271",
                            "display",
                            69000,
                            0,
                            "linear",
                            "${giantswing137}",
                            'block',
                            'none'
                        ],
                        [
                            "eid22",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing041}",
                            'block',
                            'block'
                        ],
                        [
                            "eid223",
                            "display",
                            21000,
                            0,
                            "linear",
                            "${giantswing041}",
                            'block',
                            'none'
                        ],
                        [
                            "eid45",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing087}",
                            'block',
                            'block'
                        ],
                        [
                            "eid246",
                            "display",
                            44000,
                            0,
                            "linear",
                            "${giantswing087}",
                            'block',
                            'none'
                        ],
                        [
                            "eid9",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing015}",
                            'block',
                            'block'
                        ],
                        [
                            "eid208",
                            "display",
                            8000,
                            0,
                            "linear",
                            "${giantswing015}",
                            'block',
                            'none'
                        ],
                        [
                            "eid44",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing085}",
                            'block',
                            'block'
                        ],
                        [
                            "eid245",
                            "display",
                            43000,
                            0,
                            "linear",
                            "${giantswing085}",
                            'block',
                            'none'
                        ],
                        [
                            "eid48",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing093}",
                            'block',
                            'block'
                        ],
                        [
                            "eid249",
                            "display",
                            47000,
                            0,
                            "linear",
                            "${giantswing093}",
                            'block',
                            'none'
                        ],
                        [
                            "eid5",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing007}",
                            'block',
                            'block'
                        ],
                        [
                            "eid205",
                            "display",
                            4000,
                            0,
                            "linear",
                            "${giantswing007}",
                            'block',
                            'none'
                        ],
                        [
                            "eid89",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing175}",
                            'block',
                            'block'
                        ],
                        [
                            "eid290",
                            "display",
                            88000,
                            0,
                            "linear",
                            "${giantswing175}",
                            'block',
                            'none'
                        ],
                        [
                            "eid375",
                            "width",
                            0,
                            0,
                            "linear",
                            "${btnFilter}",
                            '100px',
                            '100px'
                        ],
                        [
                            "eid36",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing069}",
                            'block',
                            'block'
                        ],
                        [
                            "eid237",
                            "display",
                            35000,
                            0,
                            "linear",
                            "${giantswing069}",
                            'block',
                            'none'
                        ],
                        [
                            "eid87",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing171}",
                            'block',
                            'block'
                        ],
                        [
                            "eid288",
                            "display",
                            86000,
                            0,
                            "linear",
                            "${giantswing171}",
                            'block',
                            'none'
                        ],
                        [
                            "eid54",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing105}",
                            'block',
                            'block'
                        ],
                        [
                            "eid255",
                            "display",
                            53000,
                            0,
                            "linear",
                            "${giantswing105}",
                            'block',
                            'none'
                        ],
                        [
                            "eid11",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing019}",
                            'block',
                            'block'
                        ],
                        [
                            "eid210",
                            "display",
                            10000,
                            0,
                            "linear",
                            "${giantswing019}",
                            'block',
                            'none'
                        ],
                        [
                            "eid392",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnSelectAngle}",
                            '826px',
                            '826px'
                        ],
                        [
                            "eid10",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing017}",
                            'block',
                            'block'
                        ],
                        [
                            "eid209",
                            "display",
                            9000,
                            0,
                            "linear",
                            "${giantswing017}",
                            'block',
                            'none'
                        ],
                        [
                            "eid29",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing055}",
                            'block',
                            'block'
                        ],
                        [
                            "eid230",
                            "display",
                            28000,
                            0,
                            "linear",
                            "${giantswing055}",
                            'block',
                            'none'
                        ],
                        [
                            "eid81",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing159}",
                            'block',
                            'block'
                        ],
                        [
                            "eid282",
                            "display",
                            80000,
                            0,
                            "linear",
                            "${giantswing159}",
                            'block',
                            'none'
                        ],
                        [
                            "eid366",
                            "width",
                            0,
                            0,
                            "linear",
                            "${btnHip}",
                            '100px',
                            '100px'
                        ],
                        [
                            "eid92",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing181}",
                            'block',
                            'block'
                        ],
                        [
                            "eid293",
                            "display",
                            91000,
                            0,
                            "linear",
                            "${giantswing181}",
                            'block',
                            'none'
                        ],
                        [
                            "eid38",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing073}",
                            'block',
                            'block'
                        ],
                        [
                            "eid239",
                            "display",
                            37000,
                            0,
                            "linear",
                            "${giantswing073}",
                            'block',
                            'none'
                        ],
                        [
                            "eid17",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing031}",
                            'block',
                            'block'
                        ],
                        [
                            "eid218",
                            "display",
                            16000,
                            0,
                            "linear",
                            "${giantswing031}",
                            'block',
                            'none'
                        ],
                        [
                            "eid34",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing065}",
                            'block',
                            'block'
                        ],
                        [
                            "eid235",
                            "display",
                            33000,
                            0,
                            "linear",
                            "${giantswing065}",
                            'block',
                            'none'
                        ],
                        [
                            "eid25",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing047}",
                            'block',
                            'block'
                        ],
                        [
                            "eid226",
                            "display",
                            24000,
                            0,
                            "linear",
                            "${giantswing047}",
                            'block',
                            'none'
                        ],
                        [
                            "eid83",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing163}",
                            'block',
                            'block'
                        ],
                        [
                            "eid284",
                            "display",
                            82000,
                            0,
                            "linear",
                            "${giantswing163}",
                            'block',
                            'none'
                        ],
                        [
                            "eid77",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing151}",
                            'block',
                            'block'
                        ],
                        [
                            "eid278",
                            "display",
                            76000,
                            0,
                            "linear",
                            "${giantswing151}",
                            'block',
                            'none'
                        ],
                        [
                            "eid75",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing147}",
                            'block',
                            'block'
                        ],
                        [
                            "eid276",
                            "display",
                            74000,
                            0,
                            "linear",
                            "${giantswing147}",
                            'block',
                            'none'
                        ],
                        [
                            "eid59",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing115}",
                            'block',
                            'block'
                        ],
                        [
                            "eid260",
                            "display",
                            58000,
                            0,
                            "linear",
                            "${giantswing115}",
                            'block',
                            'none'
                        ],
                        [
                            "eid82",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing161}",
                            'block',
                            'block'
                        ],
                        [
                            "eid283",
                            "display",
                            81000,
                            0,
                            "linear",
                            "${giantswing161}",
                            'block',
                            'none'
                        ],
                        [
                            "eid21",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing039}",
                            'block',
                            'block'
                        ],
                        [
                            "eid222",
                            "display",
                            20000,
                            0,
                            "linear",
                            "${giantswing039}",
                            'block',
                            'none'
                        ],
                        [
                            "eid18",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing033}",
                            'block',
                            'block'
                        ],
                        [
                            "eid219",
                            "display",
                            17000,
                            0,
                            "linear",
                            "${giantswing033}",
                            'block',
                            'none'
                        ],
                        [
                            "eid78",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing153}",
                            'block',
                            'block'
                        ],
                        [
                            "eid279",
                            "display",
                            77000,
                            0,
                            "linear",
                            "${giantswing153}",
                            'block',
                            'none'
                        ],
                        [
                            "eid383",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnFilter}",
                            '630px',
                            '630px'
                        ],
                        [
                            "eid101",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing199}",
                            'block',
                            'block'
                        ],
                        [
                            "eid302",
                            "display",
                            100000,
                            0,
                            "linear",
                            "${giantswing199}",
                            'block',
                            'block'
                        ],
                        [
                            "eid62",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing121}",
                            'block',
                            'block'
                        ],
                        [
                            "eid263",
                            "display",
                            61000,
                            0,
                            "linear",
                            "${giantswing121}",
                            'block',
                            'none'
                        ],
                        [
                            "eid100",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing197}",
                            'block',
                            'block'
                        ],
                        [
                            "eid301",
                            "display",
                            99000,
                            0,
                            "linear",
                            "${giantswing197}",
                            'block',
                            'none'
                        ],
                        [
                            "eid24",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing045}",
                            'block',
                            'block'
                        ],
                        [
                            "eid225",
                            "display",
                            23000,
                            0,
                            "linear",
                            "${giantswing045}",
                            'block',
                            'none'
                        ],
                        [
                            "eid93",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing183}",
                            'block',
                            'block'
                        ],
                        [
                            "eid294",
                            "display",
                            92000,
                            0,
                            "linear",
                            "${giantswing183}",
                            'block',
                            'none'
                        ],
                        [
                            "eid388",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnSelectHip}",
                            '582px',
                            '582px'
                        ],
                        [
                            "eid37",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing071}",
                            'block',
                            'block'
                        ],
                        [
                            "eid238",
                            "display",
                            36000,
                            0,
                            "linear",
                            "${giantswing071}",
                            'block',
                            'none'
                        ],
                        [
                            "eid31",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing059}",
                            'block',
                            'block'
                        ],
                        [
                            "eid232",
                            "display",
                            30000,
                            0,
                            "linear",
                            "${giantswing059}",
                            'block',
                            'none'
                        ],
                        [
                            "eid6",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing009}",
                            'block',
                            'block'
                        ],
                        [
                            "eid204",
                            "display",
                            5000,
                            0,
                            "linear",
                            "${giantswing009}",
                            'block',
                            'none'
                        ],
                        [
                            "eid13",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing023}",
                            'block',
                            'block'
                        ],
                        [
                            "eid214",
                            "display",
                            12000,
                            0,
                            "linear",
                            "${giantswing023}",
                            'block',
                            'none'
                        ],
                        [
                            "eid20",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing037}",
                            'block',
                            'block'
                        ],
                        [
                            "eid221",
                            "display",
                            19000,
                            0,
                            "linear",
                            "${giantswing037}",
                            'block',
                            'none'
                        ],
                        [
                            "eid94",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing185}",
                            'block',
                            'block'
                        ],
                        [
                            "eid295",
                            "display",
                            93000,
                            0,
                            "linear",
                            "${giantswing185}",
                            'block',
                            'none'
                        ],
                        [
                            "eid35",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing067}",
                            'block',
                            'block'
                        ],
                        [
                            "eid236",
                            "display",
                            34000,
                            0,
                            "linear",
                            "${giantswing067}",
                            'block',
                            'none'
                        ],
                        [
                            "eid39",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing075}",
                            'block',
                            'block'
                        ],
                        [
                            "eid240",
                            "display",
                            38000,
                            0,
                            "linear",
                            "${giantswing075}",
                            'block',
                            'none'
                        ],
                        [
                            "eid71",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing139}",
                            'block',
                            'block'
                        ],
                        [
                            "eid272",
                            "display",
                            70000,
                            0,
                            "linear",
                            "${giantswing139}",
                            'block',
                            'none'
                        ],
                        [
                            "eid33",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing063}",
                            'block',
                            'block'
                        ],
                        [
                            "eid234",
                            "display",
                            32000,
                            0,
                            "linear",
                            "${giantswing063}",
                            'block',
                            'none'
                        ],
                        [
                            "eid61",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing119}",
                            'block',
                            'block'
                        ],
                        [
                            "eid262",
                            "display",
                            60000,
                            0,
                            "linear",
                            "${giantswing119}",
                            'block',
                            'none'
                        ],
                        [
                            "eid90",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing177}",
                            'block',
                            'block'
                        ],
                        [
                            "eid291",
                            "display",
                            89000,
                            0,
                            "linear",
                            "${giantswing177}",
                            'block',
                            'none'
                        ],
                        [
                            "eid7",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing011}",
                            'block',
                            'block'
                        ],
                        [
                            "eid206",
                            "display",
                            6000,
                            0,
                            "linear",
                            "${giantswing011}",
                            'block',
                            'none'
                        ],
                        [
                            "eid58",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing113}",
                            'block',
                            'block'
                        ],
                        [
                            "eid259",
                            "display",
                            57000,
                            0,
                            "linear",
                            "${giantswing113}",
                            'block',
                            'none'
                        ],
                        [
                            "eid79",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing155}",
                            'block',
                            'block'
                        ],
                        [
                            "eid280",
                            "display",
                            78000,
                            0,
                            "linear",
                            "${giantswing155}",
                            'block',
                            'none'
                        ],
                        [
                            "eid67",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing131}",
                            'block',
                            'block'
                        ],
                        [
                            "eid268",
                            "display",
                            66000,
                            0,
                            "linear",
                            "${giantswing131}",
                            'block',
                            'none'
                        ],
                        [
                            "eid367",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnGrip}",
                            '5px',
                            '5px'
                        ],
                        [
                            "eid65",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing127}",
                            'block',
                            'block'
                        ],
                        [
                            "eid266",
                            "display",
                            64000,
                            0,
                            "linear",
                            "${giantswing127}",
                            'block',
                            'none'
                        ],
                        [
                            "eid14",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing025}",
                            'block',
                            'block'
                        ],
                        [
                            "eid215",
                            "display",
                            13000,
                            0,
                            "linear",
                            "${giantswing025}",
                            'block',
                            'none'
                        ],
                        [
                            "eid64",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing125}",
                            'block',
                            'block'
                        ],
                        [
                            "eid265",
                            "display",
                            63000,
                            0,
                            "linear",
                            "${giantswing125}",
                            'block',
                            'none'
                        ],
                        [
                            "eid47",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing091}",
                            'block',
                            'block'
                        ],
                        [
                            "eid248",
                            "display",
                            46000,
                            0,
                            "linear",
                            "${giantswing091}",
                            'block',
                            'none'
                        ],
                        [
                            "eid63",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing123}",
                            'block',
                            'block'
                        ],
                        [
                            "eid264",
                            "display",
                            62000,
                            0,
                            "linear",
                            "${giantswing123}",
                            'block',
                            'none'
                        ],
                        [
                            "eid42",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing081}",
                            'block',
                            'block'
                        ],
                        [
                            "eid243",
                            "display",
                            41000,
                            0,
                            "linear",
                            "${giantswing081}",
                            'block',
                            'none'
                        ],
                        [
                            "eid96",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing189}",
                            'block',
                            'block'
                        ],
                        [
                            "eid297",
                            "display",
                            95000,
                            0,
                            "linear",
                            "${giantswing189}",
                            'block',
                            'none'
                        ],
                        [
                            "eid60",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing117}",
                            'block',
                            'block'
                        ],
                        [
                            "eid261",
                            "display",
                            59000,
                            0,
                            "linear",
                            "${giantswing117}",
                            'block',
                            'none'
                        ],
                        [
                            "eid365",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnHip}",
                            '608px',
                            '608px'
                        ],
                        [
                            "eid66",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing129}",
                            'block',
                            'block'
                        ],
                        [
                            "eid267",
                            "display",
                            65000,
                            0,
                            "linear",
                            "${giantswing129}",
                            'block',
                            'none'
                        ],
                        [
                            "eid95",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing187}",
                            'block',
                            'block'
                        ],
                        [
                            "eid296",
                            "display",
                            94000,
                            0,
                            "linear",
                            "${giantswing187}",
                            'block',
                            'none'
                        ],
                        [
                            "eid4",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing005}",
                            'block',
                            'block'
                        ],
                        [
                            "eid202",
                            "display",
                            3000,
                            0,
                            "linear",
                            "${giantswing005}",
                            'block',
                            'none'
                        ],
                        [
                            "eid386",
                            "top",
                            0,
                            0,
                            "linear",
                            "${btnSelectGrip}",
                            '582px',
                            '582px'
                        ],
                        [
                            "eid398",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnFilter}",
                            '826px',
                            '826px'
                        ],
                        [
                            "eid15",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing027}",
                            'block',
                            'block'
                        ],
                        [
                            "eid216",
                            "display",
                            14000,
                            0,
                            "linear",
                            "${giantswing027}",
                            'block',
                            'none'
                        ],
                        [
                            "eid3",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing003}",
                            'block',
                            'block'
                        ],
                        [
                            "eid201",
                            "display",
                            2000,
                            0,
                            "linear",
                            "${giantswing003}",
                            'block',
                            'none'
                        ],
                        [
                            "eid84",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing165}",
                            'block',
                            'block'
                        ],
                        [
                            "eid285",
                            "display",
                            83000,
                            0,
                            "linear",
                            "${giantswing165}",
                            'block',
                            'none'
                        ],
                        [
                            "eid68",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing133}",
                            'block',
                            'block'
                        ],
                        [
                            "eid269",
                            "display",
                            67000,
                            0,
                            "linear",
                            "${giantswing133}",
                            'block',
                            'none'
                        ],
                        [
                            "eid26",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing049}",
                            'block',
                            'block'
                        ],
                        [
                            "eid227",
                            "display",
                            25000,
                            0,
                            "linear",
                            "${giantswing049}",
                            'block',
                            'none'
                        ],
                        [
                            "eid69",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing135}",
                            'block',
                            'block'
                        ],
                        [
                            "eid270",
                            "display",
                            68000,
                            0,
                            "linear",
                            "${giantswing135}",
                            'block',
                            'none'
                        ],
                        [
                            "eid55",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing107}",
                            'block',
                            'block'
                        ],
                        [
                            "eid256",
                            "display",
                            54000,
                            0,
                            "linear",
                            "${giantswing107}",
                            'block',
                            'none'
                        ],
                        [
                            "eid46",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing089}",
                            'block',
                            'block'
                        ],
                        [
                            "eid247",
                            "display",
                            45000,
                            0,
                            "linear",
                            "${giantswing089}",
                            'block',
                            'none'
                        ],
                        [
                            "eid30",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing057}",
                            'block',
                            'block'
                        ],
                        [
                            "eid231",
                            "display",
                            29000,
                            0,
                            "linear",
                            "${giantswing057}",
                            'block',
                            'none'
                        ],
                        [
                            "eid387",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnSelectHip}",
                            '608px',
                            '608px'
                        ],
                        [
                            "eid40",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing077}",
                            'block',
                            'block'
                        ],
                        [
                            "eid241",
                            "display",
                            39000,
                            0,
                            "linear",
                            "${giantswing077}",
                            'block',
                            'none'
                        ],
                        [
                            "eid16",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing029}",
                            'block',
                            'block'
                        ],
                        [
                            "eid217",
                            "display",
                            15000,
                            0,
                            "linear",
                            "${giantswing029}",
                            'block',
                            'none'
                        ],
                        [
                            "eid41",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing079}",
                            'block',
                            'block'
                        ],
                        [
                            "eid242",
                            "display",
                            40000,
                            0,
                            "linear",
                            "${giantswing079}",
                            'block',
                            'none'
                        ],
                        [
                            "eid19",
                            "display",
                            0,
                            0,
                            "linear",
                            "${giantswing035}",
                            'block',
                            'block'
                        ],
                        [
                            "eid220",
                            "display",
                            18000,
                            0,
                            "linear",
                            "${giantswing035}",
                            'block',
                            'none'
                        ],
                        [
                            "eid395",
                            "left",
                            0,
                            0,
                            "linear",
                            "${btnSelectGrip}",
                            '717px',
                            '717px'
                        ]
                    ]
                }
            },
            "txtOutput": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            rect: ['2px', '0px', '98px', '463px', 'auto', 'auto'],
                            id: 'Text',
                            text: '',
                            font: ['Arial, Helvetica, sans-serif', [24, ''], 'rgba(0,0,0,1)', 'normal', 'none', '', 'break-word', 'normal'],
                            type: 'text'
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '100px', '463px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "txtClickText": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            type: 'text',
                            rect: ['0px', '0px', '183px', '46px', 'auto', 'auto'],
                            id: 'Text',
                            text: 'Click on the Hip',
                            align: 'left',
                            font: ['Arial, Helvetica, sans-serif', [24, 'px'], 'rgba(0,0,0,1)', '400', 'none solid rgb(0, 0, 0)', 'normal', 'break-word', 'normal']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '183px', '46px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "txtClick": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'txtClickText',
                            symbolName: 'txtClickText',
                            type: 'rect',
                            rect: ['0px', '0px', '183', '46', 'auto', 'auto']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '183px', '46px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "btnClipboard": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'btnClipboard',
                            type: 'image',
                            rect: ['0px', '0px', '164px', '30px', 'auto', 'auto'],
                            fill: ['rgba(0,0,0,0)', 'images/btnClipboard.jpg', '0px', '0px']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '164px', '30px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "btnClip": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'btnClipboard3',
                            rect: ['0px', '0px', '164px', '30px', 'auto', 'auto'],
                            type: 'image',
                            fill: ['rgba(0,0,0,0)', 'images/btnClipboard.jpg', '0px', '0px']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '164px', '30px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "symCopyAngle": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'btnCopyAngle',
                            type: 'image',
                            rect: ['0px', '0px', '100px', '30px', 'auto', 'auto'],
                            fill: ['rgba(0,0,0,0)', 'images/btnCopyAngle.jpg', '0px', '0px']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '100px', '30px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "btnCopyGripsym": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            id: 'btnCopyGrip',
                            type: 'image',
                            rect: ['0px', '0px', '100px', '30px', 'auto', 'auto'],
                            fill: ['rgba(0,0,0,0)', 'images/btnCopyGrip.jpg', '0px', '0px']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '100px', '30px']
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            },
            "buttonHip": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: false,
                content: {
                    dom: [
                        {
                            rect: ['0px', '0px', '100px', '34px', 'auto', 'auto'],
                            boxShadow: ['', 3, 3, 3, 0, 'rgba(0,0,0,0.00)'],
                            id: 'Rectangle',
                            stroke: [0, 'rgba(0,0,0,1)', 'none'],
                            type: 'rect',
                            fill: ['rgba(37,37,37,1.00)']
                        },
                        {
                            font: ['Arial, Helvetica, sans-serif', [24, ''], 'rgba(231,231,231,1.00)', 'normal', 'none', '', 'break-word', 'normal'],
                            type: 'text',
                            id: 'Text',
                            text: 'Hip',
                            align: 'center',
                            rect: ['17px', '5px', '66px', '24px', 'auto', 'auto']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            rect: [null, null, '100px', '24px']
                        }
                    }
                },
                timeline: {
                    duration: 2000,
                    autoPlay: true,
                    labels: {
                        "normal": 8,
                        "over": 1000,
                        "down": 2000
                    },
                    data: [
                        [
                            "eid357",
                            "boxShadow.color",
                            0,
                            1000,
                            "linear",
                            "${Rectangle}",
                            'rgba(0,0,0,0)',
                            'rgba(25,25,25,1.00)'
                        ],
                        [
                            "eid359",
                            "color",
                            0,
                            1000,
                            "linear",
                            "${Text}",
                            'rgba(231,231,231,1.00)',
                            'rgba(223,223,223,1.00)'
                        ],
                        [
                            "eid360",
                            "color",
                            1000,
                            1000,
                            "linear",
                            "${Text}",
                            'rgba(223,223,223,1.00)',
                            'rgba(123,123,123,1)'
                        ]
                    ]
                }
            },
            "simpleButton": {
                version: "5.0.1",
                minimumCompatibleVersion: "5.0.0",
                build: "5.0.1.386",
                scaleToFit: "none",
                centerStage: "none",
                resizeInstances: true,
                content: {
                    dom: [
                        {
                            rect: ['0', '0', '100%', '40', 'auto', 'auto'],
                            borderRadius: ['6px 6px', '6px 6px', '6px 6px', '6px 6px'],
                            boxShadow: ['', 2, 2, 8, 0, 'rgba(0,0,0,0.40625)'],
                            id: 'base_a',
                            stroke: [0, 'rgba(0,0,0,1)', 'none'],
                            type: 'rect',
                            fill: ['rgba(192,192,192,1)', [270, [['rgba(127,127,127,1.00)', 0], ['rgba(255,255,255,1.00)', 100]]]]
                        },
                        {
                            rect: ['0', '0', '98%', '36', 'auto', 'auto'],
                            borderRadius: ['6px 6px', '6px 6px', '6px 6px', '6px 6px'],
                            boxShadow: ['inset', 0, 0, 43, 2, 'rgba(124,156,172,0.60)'],
                            id: 'base_b',
                            stroke: [2, 'rgba(255,255,255,1.00)', 'solid'],
                            type: 'rect',
                            fill: ['rgba(192,192,192,0.00)', [270, [['rgba(223,242,242,1.00)', 0], ['rgba(75,113,191,1.00)', 100]]]],
                            c: [
                            {
                                rect: ['-2', '11', '102%', '27', 'auto', 'auto'],
                                title: 'Hip',
                                font: ['Arial, Helvetica, sans-serif', [16, 'px'], 'rgba(48,79,140,1.00)', 'normal', 'none', '', 'break-word', ''],
                                id: 'label',
                                text: 'LABEL',
                                align: 'center',
                                type: 'text'
                            }]
                        },
                        {
                            rect: ['0px', '0', '100%', '40px', 'auto', 'auto'],
                            type: 'rect',
                            id: 'hotspot',
                            stroke: [0, 'rgb(0, 0, 0)', 'none'],
                            cursor: 'pointer',
                            fill: ['rgba(192,192,192,0)']
                        }
                    ],
                    style: {
                        '${symbolSelector}': {
                            isStage: 'true',
                            rect: [undefined, undefined, '200', '40']
                        }
                    }
                },
                timeline: {
                    duration: 2000,
                    autoPlay: false,
                    labels: {
                        "normal": 0,
                        "enter": 1000,
                        "down": 2000
                    },
                    data: [
                        [
                            "eid32",
                            "top",
                            1000,
                            0,
                            "linear",
                            "${base_a}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid27",
                            "top",
                            2000,
                            0,
                            "linear",
                            "${base_a}",
                            '0px',
                            '2px'
                        ],
                        [
                            "eid28",
                            "top",
                            2000,
                            0,
                            "linear",
                            "${label}",
                            '11px',
                            '11px'
                        ],
                        [
                            "eid18",
                            "boxShadow.offsetV",
                            1000,
                            0,
                            "linear",
                            "${base_a}",
                            '2px',
                            '2px'
                        ],
                        [
                            "eid21",
                            "boxShadow.offsetV",
                            2000,
                            0,
                            "linear",
                            "${base_a}",
                            '2px',
                            '0px'
                        ],
                        [
                            "eid29",
                            "left",
                            1000,
                            0,
                            "linear",
                            "${base_b}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid23",
                            "left",
                            2000,
                            0,
                            "linear",
                            "${base_b}",
                            '0px',
                            '2px'
                        ],
                        [
                            "eid372",
                            "color",
                            0,
                            1000,
                            "linear",
                            "${label}",
                            'rgba(48,79,140,1.00)',
                            'rgba(2,2,2,1.00)'
                        ],
                        [
                            "eid14",
                            "color",
                            2000,
                            0,
                            "linear",
                            "${label}",
                            'rgba(2,2,2,1.00)',
                            'rgba(0,0,0,1.00)'
                        ],
                        [
                            "eid30",
                            "top",
                            1000,
                            0,
                            "linear",
                            "${base_b}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid26",
                            "top",
                            2000,
                            0,
                            "linear",
                            "${base_b}",
                            '0px',
                            '2px'
                        ],
                        [
                            "eid40",
                            "background-image",
                            0,
                            1000,
                            "linear",
                            "${base_b}",
                            [270,[['rgba(223,242,242,1.00)',0],['rgba(75,113,191,1.00)',100]]],
                            [270,[['rgba(140,140,140,0.50)',51],['rgba(173,173,173,1.00)',51]]]
                        ],
                        [
                            "eid31",
                            "left",
                            1000,
                            0,
                            "linear",
                            "${base_a}",
                            '0px',
                            '0px'
                        ],
                        [
                            "eid24",
                            "left",
                            2000,
                            0,
                            "linear",
                            "${base_a}",
                            '0px',
                            '2px'
                        ],
                        [
                            "eid42",
                            "border-color",
                            0,
                            0,
                            "linear",
                            "${base_b}",
                            'rgba(255,255,255,1.00)',
                            'rgba(255,255,255,1.00)'
                        ],
                        [
                            "eid19",
                            "boxShadow.blur",
                            1000,
                            0,
                            "linear",
                            "${base_a}",
                            '8px',
                            '8px'
                        ],
                        [
                            "eid22",
                            "boxShadow.blur",
                            2000,
                            0,
                            "linear",
                            "${base_a}",
                            '8px',
                            '0px'
                        ],
                        [
                            "eid17",
                            "boxShadow.offsetH",
                            1000,
                            0,
                            "linear",
                            "${base_a}",
                            '2px',
                            '2px'
                        ],
                        [
                            "eid20",
                            "boxShadow.offsetH",
                            2000,
                            0,
                            "linear",
                            "${base_a}",
                            '2px',
                            '0px'
                        ],
                        [
                            "eid25",
                            "left",
                            2000,
                            0,
                            "linear",
                            "${label}",
                            '-2px',
                            '-2px'
                        ]
                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("giantswing_edgeActions.js");
})("EDGE-451776645");
