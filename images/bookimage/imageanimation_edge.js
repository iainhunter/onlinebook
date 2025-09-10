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
    gpuAccelerate: false,
    resizeInstances: false,
    content: {
            dom: [
            {
                id: 'LongJump2',
                type: 'rect',
                rect: ['104', '178','auto','auto','auto', 'auto']
            },
            {
                id: 'Running2',
                type: 'rect',
                rect: ['69', '173','auto','auto','auto', 'auto']
            },
            {
                id: 'tennis1',
                type: 'image',
                rect: ['319px', '168px','291px','400px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"tennis1.png",'0px','0px']
            }],
            symbolInstances: [
            {
                id: 'LongJump2',
                symbolName: 'LongJump'
            },
            {
                id: 'Running2',
                symbolName: 'Running'
            }
            ]
        },
    states: {
        "Base State": {
            "${_Stage}": [
                ["color", "background-color", 'rgba(223,242,242,1.00)'],
                ["style", "width", '240px'],
                ["style", "height", '240px'],
                ["style", "overflow", 'hidden']
            ],
            "${_tennis1}": [
                ["style", "top", '-57px'],
                ["transform", "scaleY", '0.5'],
                ["transform", "scaleX", '0.5'],
                ["style", "height", '400px'],
                ["style", "opacity", '0'],
                ["style", "left", '147px'],
                ["style", "width", '291px']
            ],
            "${_Running2}": [
                ["style", "top", '-135px'],
                ["transform", "scaleY", '0.5'],
                ["transform", "scaleX", '0.5'],
                ["style", "opacity", '0'],
                ["style", "left", '-245px']
            ],
            "${_LongJump2}": [
                ["style", "top", '-44px'],
                ["transform", "scaleY", '0.5'],
                ["transform", "scaleX", '0.5'],
                ["style", "opacity", '0'],
                ["style", "left", '-238px']
            ]
        }
    },
    timelines: {
        "Default Timeline": {
            fromState: "Base State",
            toState: "",
            duration: 19000,
            autoPlay: true,
            timeline: [
                { id: "eid50", tween: [ "style", "${_tennis1}", "left", '-201px', { fromValue: '147px'}], position: 8000, duration: 8000 },
                { id: "eid35", tween: [ "style", "${_Running2}", "opacity", '1', { fromValue: '0'}], position: 3500, duration: 1000 },
                { id: "eid40", tween: [ "style", "${_Running2}", "opacity", '0', { fromValue: '1'}], position: 10500, duration: 1000 },
                { id: "eid47", tween: [ "style", "${_tennis1}", "opacity", '1', { fromValue: '0'}], position: 8000, duration: 1028 },
                { id: "eid54", tween: [ "style", "${_tennis1}", "opacity", '0', { fromValue: '1'}], position: 15027, duration: 973 },
                { id: "eid10", tween: [ "style", "${_LongJump2}", "left", '133px', { fromValue: '-238px'}], position: 0, duration: 8000 },
                { id: "eid62", tween: [ "transform", "${_tennis1}", "scaleY", '0.5', { fromValue: '0.5'}], position: 8000, duration: 0 },
                { id: "eid14", tween: [ "style", "${_LongJump2}", "opacity", '1', { fromValue: '0'}], position: 0, duration: 1000 },
                { id: "eid17", tween: [ "style", "${_LongJump2}", "opacity", '0', { fromValue: '1'}], position: 7000, duration: 1000 },
                { id: "eid61", tween: [ "transform", "${_tennis1}", "scaleX", '0.5', { fromValue: '0.5'}], position: 8000, duration: 0 },
                { id: "eid36", tween: [ "style", "${_Running2}", "left", '123px', { fromValue: '-245px'}], position: 3500, duration: 8000 },
                { id: "eid60", tween: [ "transform", "${_Running2}", "scaleY", '0.5', { fromValue: '0.5'}], position: 3500, duration: 0 },
                { id: "eid51", tween: [ "style", "${_tennis1}", "top", '-141px', { fromValue: '-57px'}], position: 8000, duration: 8000 },
                { id: "eid11", tween: [ "style", "${_LongJump2}", "top", '-183px', { fromValue: '-44px'}], position: 0, duration: 8000 },
                { id: "eid59", tween: [ "transform", "${_Running2}", "scaleX", '0.5', { fromValue: '0.5'}], position: 3500, duration: 0 },
                { id: "eid37", tween: [ "style", "${_Running2}", "top", '-130px', { fromValue: '-135px'}], position: 3500, duration: 8000 }            ]
        }
    }
},
"LongJump": {
    version: "4.0.0",
    minimumCompatibleVersion: "4.0.0",
    build: "4.0.0.359",
    baseState: "Base State",
    scaleToFit: "none",
    centerStage: "none",
    initialState: "Base State",
    gpuAccelerate: false,
    resizeInstances: false,
    content: {
            dom: [
                {
                    id: 'longjump1',
                    type: 'image',
                    rect: ['0px', '0px', '349px', '493px', 'auto', 'auto'],
                    fill: ['rgba(0,0,0,0)', 'images/longjump1.png', '0px', '0px']
                }
            ],
            symbolInstances: [
            ]
        },
    states: {
        "Base State": {
            "${_longjump1}": [
                ["style", "left", '0px'],
                ["style", "top", '0px']
            ],
            "${symbolSelector}": [
                ["style", "height", '493px'],
                ["style", "width", '349px']
            ]
        }
    },
    timelines: {
        "Default Timeline": {
            fromState: "Base State",
            toState: "",
            duration: 0,
            autoPlay: true,
            timeline: [
            ]
        }
    }
},
"Running": {
    version: "4.0.0",
    minimumCompatibleVersion: "4.0.0",
    build: "4.0.0.359",
    baseState: "Base State",
    scaleToFit: "none",
    centerStage: "none",
    initialState: "Base State",
    gpuAccelerate: false,
    resizeInstances: false,
    content: {
            dom: [
                {
                    id: 'running1',
                    type: 'image',
                    rect: ['0px', '0px', '363px', '500px', 'auto', 'auto'],
                    fill: ['rgba(0,0,0,0)', 'images/running1.png', '0px', '0px']
                }
            ],
            symbolInstances: [
            ]
        },
    states: {
        "Base State": {
            "${symbolSelector}": [
                ["style", "height", '500px'],
                ["style", "width", '363px']
            ],
            "${_running1}": [
                ["style", "left", '0px'],
                ["style", "top", '0px']
            ]
        }
    },
    timelines: {
        "Default Timeline": {
            fromState: "Base State",
            toState: "",
            duration: 0,
            autoPlay: true,
            timeline: [
            ]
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
})(jQuery, AdobeEdge, "EDGE-372214104");
