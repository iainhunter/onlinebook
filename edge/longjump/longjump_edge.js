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
                            id: 'longjumpwebmhd',
                            type: 'video',
                            tag: 'video',
                            rect: ['0', '0', '320px', '45px', 'auto', 'auto'],
                            source: [vid+"longjump.webmhd.webm"],
                            preload: 'auto'
                        },
                        {
                            id: 'longjumpoggtheora',
                            type: 'video',
                            tag: 'video',
                            rect: ['0px', '290px', '304px', '228px', 'auto', 'auto'],
                            controls: 'controls',
                            autoplay: 'autoplay',
                            loop: 'loop',
                            source: [vid+"longjump.oggtheora.ogv"],
                            preload: 'auto'
                        },
                        {
                            id: 'longjump',
                            type: 'video',
                            tag: 'video',
                            rect: ['0', '0', '273px', '205px', 'auto', 'auto'],
                            source: [vid+"longjump.mp4"],
                            preload: 'auto'
                        },
                        {
                            id: 'longjumpforces',
                            type: 'image',
                            rect: ['0', '0px', '623px', '298px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"longjumpforces.jpg",'0px','0px']
                        },
                        {
                            id: 'Text',
                            type: 'text',
                            rect: ['320px', '298px', '304px', '45px', 'auto', 'auto'],
                            text: "Avg Vert Force (N): 2667<br>Avg Horz Force (N): -736",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(255,0,0,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'Text3',
                            type: 'text',
                            rect: ['320', '351px', 'auto', 'auto', 'auto', 'auto'],
                            text: "Ground Contact Time (s): 0.128",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(101,56,137,1.00)", "400", "none solid rgb(255, 0, 0)", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'Text4',
                            type: 'text',
                            rect: ['320', '378px', 'auto', 'auto', 'auto', 'auto'],
                            text: "Mass (kg): 71.4",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(94,136,64,1.00)", "400", "none solid rgb(101, 56, 137)", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'impulse',
                            type: 'image',
                            rect: ['350px', '216px', '169px', '38px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"impulse.jpg",'0px','0px']
                        },
                        {
                            id: 'Text6',
                            type: 'text',
                            rect: ['320', '406px', 'auto', 'auto', 'auto', 'auto'],
                            text: "Vertical Impulse (Ns): 342<br>Horz Impulse (Ns): -94",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(27,27,27,1.00)", "400", "none solid rgb(94, 136, 64)", "normal", "break-word", "nowrap"]
                        },
                        {
                            id: 'TextCopy',
                            type: 'text',
                            rect: ['320px', '298px', '304px', '45px', 'auto', 'auto'],
                            text: "Avg Vert Force (N): 2667<br>Avg Horz Force (N): -736",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(213,0,0,1.00)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'Text7',
                            type: 'text',
                            rect: ['320', '457px', 'auto', 'auto', 'auto', 'auto'],
                            text: "Vertical Change in Vel (m/s): 4.79<br>Horz Change in Vel (m/s): -1.32",
                            align: "left",
                            font: ['Arial, Helvetica, sans-serif', [20, "px"], "rgba(71,121,194,1.00)", "400", "none solid rgb(27, 27, 27)", "normal", "break-word", "nowrap"]
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '624px', '517px', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 18970.703,
                    autoPlay: true,
                    data: [

                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("longjump_edgeActions.js");
})("EDGE-346243961");
