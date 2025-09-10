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
                id: 'tennis_ball',
                type: 'image',
                rect: ['225px', '58px','200px','200px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"tennis-ball-uses1297317214.jpg",'0px','0px']
            },
            {
                id: 'arrow',
                type: 'image',
                rect: ['115px', '47px','119px','18px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"arrow.png",'0px','0px']
            },
            {
                id: 'arrowSlow',
                type: 'image',
                rect: ['115px', '47px','119px','18px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",im+"arrow.png",'0px','0px']
            },
            {
                id: 'Text3',
                type: 'text',
                rect: ['105px', '243px','auto','auto','auto', 'auto'],
                text: "Curvilinear Translation",
                align: "left",
                font: ['Arial, Helvetica, sans-serif', 24, "rgba(0,0,0,1)", "normal", "none", "normal"]
            },
            {
                id: 'pause',
                type: 'image',
                rect: ['13px', '12px','78px','27px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",'pause.jpg','0px','0px']
            },
            {
                id: 'play',
                type: 'image',
                rect: ['13px', '12px','78px','27px','auto', 'auto'],
                fill: ["rgba(0,0,0,0)",'play.jpg','0px','0px']
            },
            {
                id: 'Rectangle',
                type: 'rect',
                rect: ['105px', '21px','128px','39px','auto', 'auto'],
                fill: ["rgba(255,255,255,1.00)"],
                stroke: [0,"rgba(255,255,255,1.00)","none"]
            },
            {
                id: 'RectangleCopy',
                type: 'rect',
                rect: ['105px', '220px','128px','39px','auto', 'auto'],
                fill: ["rgba(255,255,255,1.00)"],
                stroke: [0,"rgba(255,255,255,1.00)","none"]
            },
            {
                id: 'Text',
                type: 'text',
                rect: ['13px', '65px','192px','214px','auto', 'auto'],
                text: "The air above the ball is moving the same speed as the ball's surface.  The air below the ball is being slowed by the rough surface of the ball.",
                align: "left",
                font: ['Arial, Helvetica, sans-serif', 18, "rgba(0,0,0,1)", "400", "none", "normal"]
            },
            {
                id: 'Text2',
                type: 'text',
                rect: ['183px', '4px','auto','auto','auto', 'auto'],
                text: "Higher Velocity | Lower Pressure",
                align: "left",
                font: ['Arial, Helvetica, sans-serif', 18, "rgba(0,6,207,1.00)", "400", "none", "normal"]
            },
            {
                id: 'Text2Copy',
                type: 'text',
                rect: ['183px', '260px','auto','auto','auto', 'auto'],
                text: "Lower Velocity | Higher Pressure",
                align: "left",
                font: ['Arial, Helvetica, sans-serif', 18, "rgba(155,0,0,1.00)", "400", "none", "normal"]
            }],
            symbolInstances: [

            ]
        },
    states: {
        "Base State": {
            "${_Text2Copy}": [
                ["style", "top", '260px'],
                ["style", "left", '183px'],
                ["color", "color", 'rgba(155,0,0,1.00)']
            ],
            "${_tennis_ball}": [
                ["style", "top", '40px'],
                ["style", "left", '225px'],
                ["transform", "rotateZ", '0deg']
            ],
            "${_play}": [
                ["style", "top", '12px'],
                ["style", "left", '13px']
            ],
            "${_Text2}": [
                ["style", "top", '4px'],
                ["style", "left", '183px'],
                ["color", "color", 'rgba(0,6,207,1.00)']
            ],
            "${_Text}": [
                ["style", "font-size", '18px']
            ],
            "${_arrowSlow}": [
                ["style", "top", '234px'],
                ["style", "left", '115px']
            ],
            "${_RectangleCopy}": [
                ["color", "background-color", 'rgba(255,255,255,1.00)'],
                ["color", "border-color", 'rgba(255,255,255,1.00)'],
                ["style", "top", '220px']
            ],
            "${_Text3}": [
                ["style", "top", '243px'],
                ["style", "opacity", '0'],
                ["style", "left", '105px']
            ],
            "${_Stage}": [
                ["color", "background-color", 'rgba(255,255,255,1)'],
                ["style", "width", '450px'],
                ["style", "height", '300px'],
                ["style", "overflow", 'hidden']
            ],
            "${_Rectangle}": [
                ["color", "background-color", 'rgba(255,255,255,1.00)'],
                ["color", "border-color", 'rgba(255,255,255,1.00)'],
                ["style", "top", '21px']
            ],
            "${_pause}": [
                ["style", "top", '12px'],
                ["style", "left", '13px']
            ],
            "${_arrow}": [
                ["style", "top", '29px'],
                ["style", "left", '115px']
            ]
        }
    },
    timelines: {
        "Default Timeline": {
            fromState: "Base State",
            toState: "",
            duration: 1500,
            autoPlay: true,
            timeline: [
                { id: "eid111", tween: [ "style", "${_arrowSlow}", "left", '283px', { fromValue: '115px'}], position: 0, duration: 500 },
                { id: "eid113", tween: [ "style", "${_arrowSlow}", "left", '391px', { fromValue: '283px'}], position: 500, duration: 500 },
                { id: "eid114", tween: [ "style", "${_arrowSlow}", "left", '450px', { fromValue: '391px'}], position: 1000, duration: 500 },
                { id: "eid110", tween: [ "style", "${_arrow}", "left", '450px', { fromValue: '115px'}], position: 0, duration: 1000 },
                { id: "eid122", tween: [ "style", "${_tennis_ball}", "top", '40px', { fromValue: '40px'}], position: 0, duration: 0 },
                { id: "eid108", tween: [ "transform", "${_tennis_ball}", "rotateZ", '359deg', { fromValue: '0deg'}], position: 0, duration: 1500 }            ]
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
})(jQuery, AdobeEdge, "EDGE-409662847");
