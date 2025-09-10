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
            id:'Text2',
            type:'text',
            rect:['7px','52px','auto','auto','auto','auto'],
            text:"v  = 5 m/s<br>v  = 10 m/s",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text3',
            type:'text',
            rect:['16px','95px','auto','auto','auto','auto'],
            text:"v",
            align:"left",
            font:['Arial, Helvetica, sans-serif',14,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text3Copy',
            type:'text',
            rect:['16px','67px','auto','auto','auto','auto'],
            text:"h",
            align:"left",
            font:['Arial, Helvetica, sans-serif',14,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text6',
            type:'text',
            rect:['141px','39px','auto','auto','auto','auto'],
            text:"Flight Time = ?<br>Maximum Height = ?<br>Horizontal Displacement = ?",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text7',
            type:'text',
            rect:['7px','7px','auto','auto','auto','auto'],
            text:"Practice Question",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,6,121,1.00)","700","none","normal"]
         },
         {
            id:'Text2Copy',
            type:'text',
            rect:['7px','205px','auto','auto','auto','auto'],
            text:"v  = 20 m/s<br>at 45 deg",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text6Copy',
            type:'text',
            rect:['141px','192px','auto','auto','auto','auto'],
            text:"Flight Time = ?<br>Maximum Height = ?<br>Horizontal Displacement = ?",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text6Copy3',
            type:'text',
            rect:['141px','39px','auto','auto','auto','auto'],
            opacity:0,
            text:"Flight Time = 2.04 m<br>Maximum Height = 5.10 m<br>Horizontal Displacement = 10.2 m",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text6Copy2',
            type:'text',
            rect:['141px','192px','auto','auto','auto','auto'],
            opacity:0,
            text:"Flight Time = 2.9 s<br>Maximum Height = 10.1 m<br>Horizontal Displacement = 40.6 m",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none","normal"]
         },
         {
            id:'Text7Copy',
            type:'text',
            rect:['7px','160px','auto','auto','auto','auto'],
            text:"Practice Question",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,6,121,1.00)","700","none","normal"]
         }],
         symbolInstances: [

         ]
      },
   states: {
      "Base State": {
         "${_Text3Copy}": [
            ["style", "top", '67px'],
            ["style", "left", '16px'],
            ["style", "font-size", '14px']
         ],
         "${_Text6Copy}": [
            ["style", "top", '192px'],
            ["style", "opacity", '1'],
            ["style", "left", '141px'],
            ["style", "font-size", '24px']
         ],
         "${_Text3}": [
            ["style", "top", '95px'],
            ["style", "left", '16px'],
            ["style", "font-size", '14px']
         ],
         "${_Text2}": [
            ["style", "left", '7px'],
            ["style", "top", '52px']
         ],
         "${_Text6}": [
            ["style", "top", '39px'],
            ["style", "opacity", '1'],
            ["style", "left", '141px'],
            ["style", "font-size", '24px']
         ],
         "${_Text6Copy3}": [
            ["style", "top", '39px'],
            ["style", "opacity", '0'],
            ["style", "left", '141px'],
            ["style", "font-size", '24px']
         ],
         "${_Text7}": [
            ["style", "top", '7px'],
            ["style", "font-weight", '700'],
            ["style", "left", '7px'],
            ["color", "color", 'rgba(0,6,121,1.00)']
         ],
         "${_Stage}": [
            ["color", "background-color", 'rgba(255,255,255,1)'],
            ["style", "width", '509px'],
            ["style", "height", '291px'],
            ["style", "overflow", 'hidden']
         ],
         "${_Text2Copy}": [
            ["style", "top", '205px'],
            ["style", "left", '7px']
         ],
         "${_Text7Copy}": [
            ["style", "top", '160px'],
            ["style", "font-weight", 'bold'],
            ["style", "left", '7px'],
            ["color", "color", 'rgba(0,6,121,1)']
         ],
         "${_Text6Copy2}": [
            ["style", "top", '192px'],
            ["style", "opacity", '0'],
            ["style", "left", '141px'],
            ["style", "font-size", '24px']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 1005,
         autoPlay: true,
         timeline: [
            { id: "eid3", tween: [ "style", "${_Text6Copy}", "opacity", '0', { fromValue: '1'}], position: 0, duration: 1000 },
            { id: "eid12", tween: [ "style", "${_Text6Copy3}", "opacity", '1', { fromValue: '0'}], position: 0, duration: 1000 },
            { id: "eid11", tween: [ "style", "${_Text6Copy2}", "opacity", '1', { fromValue: '0'}], position: 0, duration: 1000 },
            { id: "eid4", tween: [ "style", "${_Text6}", "opacity", '0', { fromValue: '1'}], position: 0, duration: 1000 }         ]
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
})(jQuery, AdobeEdge, "EDGE-926488133");
