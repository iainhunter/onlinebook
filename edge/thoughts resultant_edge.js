/**
 * Adobe Edge: symbol definitions
 */
(function($, Edge, compId){
//images folder
var im='images/';

var fonts = {};


var resources = [
];
var symbols = {
"stage": {
   version: "1.0.0",
   minimumCompatibleVersion: "0.1.7",
   build: "1.0.1.204",
   baseState: "Base State",
   initialState: "Base State",
   gpuAccelerate: false,
   resizeInstances: false,
   content: {
         dom: [
         {
            id:'Slide6',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide6.JPG",'0px','0px']
         },
         {
            id:'Slide5',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide5.JPG",'0px','0px']
         },
         {
            id:'Slide4',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide4.JPG",'0px','0px']
         },
         {
            id:'Slide3',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide3.JPG",'0px','0px']
         },
         {
            id:'Slide2',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide2.JPG",'0px','0px']
         },
         {
            id:'Slide1',
            type:'image',
            rect:['0','0','800px','600px','auto','auto'],
            fill:["rgba(0,0,0,0)",im+"Slide1.JPG",'0px','0px']
         }],
         symbolInstances: [

         ]
      },
   states: {
      "Base State": {
         "${_Slide2}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "width", '800px']
         ],
         "${_Slide5}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "width", '800px']
         ],
         "${_Slide6}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "left", '1px'],
            ["style", "width", '800px']
         ],
         "${_Stage}": [
            ["color", "background-color", 'rgba(255,255,255,1)'],
            ["style", "width", '800px'],
            ["style", "height", '600px'],
            ["style", "overflow", 'hidden']
         ],
         "${_Slide3}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "width", '800px']
         ],
         "${_Slide4}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "width", '800px']
         ],
         "${_Slide1}": [
            ["style", "height", '600px'],
            ["style", "opacity", '1'],
            ["style", "width", '800px']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 1250,
         autoPlay: true,
         timeline: [
            { id: "eid10", tween: [ "style", "${_Slide5}", "opacity", '1', { fromValue: '1'}], position: 0, duration: 0 },
            { id: "eid23", tween: [ "style", "${_Slide5}", "opacity", '0', { fromValue: '1'}], position: 1000, duration: 250 },
            { id: "eid7", tween: [ "style", "${_Slide2}", "opacity", '1', { fromValue: '1'}], position: 0, duration: 0 },
            { id: "eid16", tween: [ "style", "${_Slide2}", "opacity", '0', { fromValue: '1'}], position: 255, duration: 245 },
            { id: "eid13", tween: [ "style", "${_Slide1}", "opacity", '0', { fromValue: '1'}], position: 0, duration: 250 },
            { id: "eid8", tween: [ "style", "${_Slide3}", "opacity", '1', { fromValue: '1'}], position: 0, duration: 0 },
            { id: "eid18", tween: [ "style", "${_Slide3}", "opacity", '0', { fromValue: '1'}], position: 500, duration: 250 },
            { id: "eid25", tween: [ "style", "${_Slide6}", "left", '1px', { fromValue: '1px'}], position: 995, duration: 0 },
            { id: "eid9", tween: [ "style", "${_Slide4}", "opacity", '1', { fromValue: '1'}], position: 0, duration: 0 },
            { id: "eid21", tween: [ "style", "${_Slide4}", "opacity", '0', { fromValue: '1'}], position: 750, duration: 250 },
            { id: "eid24", tween: [ "style", "${_Slide6}", "opacity", '1', { fromValue: '1'}], position: 1250, duration: 0 }         ]
      }
   }
}
};


Edge.registerCompositionDefn(compId, symbols, fonts, resources);

/**
 * Adobe Edge DOM Ready Event Handler
 */
$(window).ready(function() {
     Edge.launchComposition(compId);
});
})(jQuery, AdobeEdge, "EDGE-437695361");
