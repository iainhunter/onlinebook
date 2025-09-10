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
                            id: 'Text',
                            type: 'text',
                            rect: ['646px', '236px', '231px', '28px', 'auto', 'auto'],
                            text: "The jumper loses horizontal velocity with every foot contact, but still gets a good flight time due to the enormous vertical forces applied.",
                            font: ['Arial, Helvetica, sans-serif', [24, ""], "rgba(0,0,0,1)", "normal", "none", "", "break-word", ""]
                        },
                        {
                            id: 'triplejumpoggtheora',
                            type: 'video',
                            tag: 'video',
                            rect: ['0px', '149px', '640', '480', 'auto', 'auto'],
                            source: ['images/triplejump.oggtheora.ogv'],
                            preload: 'auto'
                        },
                        {
                            id: 'triplejumpwebmhd',
                            type: 'video',
                            tag: 'video',
                            rect: ['192', '425', '320px', '45px', 'auto', 'auto'],
                            source: ['images/triplejump.webmhd.webm'],
                            preload: 'auto'
                        },
                        {
                            id: 'triplejump2',
                            type: 'video',
                            tag: 'video',
                            rect: ['0px', '149px', '640', '480', 'auto', 'auto'],
                            controls: 'controls',
                            autoplay: 'autoplay',
                            loop: 'loop',
                            source: ['images/triplejump.mp4'],
                            preload: 'auto'
                        },
                        {
                            id: 'triplejumpgraphs2',
                            type: 'image',
                            rect: ['0', '0px', '885px', '236px', 'auto', 'auto'],
                            fill: ["rgba(0,0,0,0)",im+"triplejumpgraphs.jpg",'0px','0px']
                        }
                    ],
                    style: {
                        '${Stage}': {
                            isStage: true,
                            rect: ['null', 'null', '885px', '629px', 'auto', 'auto'],
                            overflow: 'hidden',
                            fill: ["rgba(255,255,255,1)"]
                        }
                    }
                },
                timeline: {
                    duration: 0,
                    autoPlay: true,
                    data: [

                    ]
                }
            }
        };

    AdobeEdge.registerCompositionDefn(compId, symbols, fonts, scripts, resources, opts);

    if (!window.edge_authoring_mode) AdobeEdge.getComposition(compId).load("triplejump_edgeActions.js");
})("EDGE-346243961");
