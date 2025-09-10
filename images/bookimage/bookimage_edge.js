/**
 * Adobe Edge: symbol definitions
 */
(function($, Edge, compId){
//images folder
var im='images/';

var fonts = {};
var opts = {
    'gAudioPreloadPreference': 'auto',

    'gVideoPreloadPreference': 'auto'
};
var resources = [
];
var symbols = {
"stage": {
    version: "4.0.0",
    minimumCompatibleVersion: "4.0.0",
    build: "4.0.0.359",
    baseState: "Base State",
    scaleToFit: "none",
    centerStage: "none",
    initialState: "Base State",
    gpuAccelerate: true,
    resizeInstances: false,
    content: {
            dom: [
            {
                id: '_02',
                type: 'image',
                rect: ['884', '-6','524','288','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"02.png"]
            },
            {
                id: '_02Copy',
                type: 'image',
                rect: ['884', '-6','524','288','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"02.png"]
            },
            {
                id: '_03',
                type: 'image',
                rect: ['865', '-169','377','288','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"03.png"]
            },
            {
                id: 'Text',
                type: 'text',
                rect: ['132', '19','0','0','auto', 'auto'],
                text: "Biomechanics",
                font: ['Georgia, Times New Roman, Times, serif', 74, "rgba(255,255,255,1.00)", "normal", "none", ""]
            },
            {
                id: 'Y',
                type: 'image',
                rect: ['17', '9','91','100','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"Y.png"]
            }],
            symbolInstances: [

            ]
        },
    states: {
        "Base State": {
            "${__02Copy}": [
                ["style", "left", '1108px'],
                ["style", "top", '-169px']
            ],
            "${_Text}": [
                ["style", "top", '19px'],
                ["color", "color", 'rgba(255,255,255,1.00)'],
                ["style", "font-family", 'Georgia, Times New Roman, Times, serif'],
                ["style", "left", '132px'],
                ["style", "font-size", '74px']
            ],
            "${__02}": [
                ["style", "left", '1428px'],
                ["style", "top", '-9px']
            ],
            "${_Stage}": [
                ["color", "background-color", 'rgba(0,45,98,1.00)'],
                ["style", "height", '120px'],
                ["style", "width", '370px']
            ],
            "${__03}": [
                ["style", "left", '865px'],
                ["style", "top", '-169px']
            ],
            "${_Y}": [
                ["style", "left", '17px'],
                ["style", "top", '10px']
            ]
        }
    },
    timelines: {
        "Default Timeline": {
            fromState: "Base State",
            toState: "",
            duration: 40000,
            autoPlay: true,
            timeline: [
                { id: "eid22", tween: [ "style", "${__02Copy}", "top", '5px', { fromValue: '-169px'}], position: 0, duration: 40000 },
                { id: "eid7", tween: [ "style", "${__02}", "left", '-517px', { fromValue: '1428px'}], position: 0, duration: 40000 },
                { id: "eid11", tween: [ "style", "${__03}", "left", '-464px', { fromValue: '865px'}], position: 0, duration: 40000 },
                { id: "eid21", tween: [ "style", "${__02Copy}", "left", '-522px', { fromValue: '1108px'}], position: 0, duration: 40000 },
                { id: "eid8", tween: [ "style", "${__02}", "top", '-157px', { fromValue: '-9px'}], position: 0, duration: 40000 },
                { id: "eid12", tween: [ "style", "${__03}", "top", '-13px', { fromValue: '-169px'}], position: 0, duration: 40000 }            ]
        }
    }
}
};


Edge.registerCompositionDefn(compId, symbols, fonts, resources, opts);

/**
 * Adobe Edge DOM Ready Event Handler
 */
$(window).ready(function() {
     Edge.launchComposition(compId);
});
})(jQuery, AdobeEdge, "EDGE-129604721");
