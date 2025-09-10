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
   version: "0.1.5",
   build: "0.9.0.113",
   baseState: "Base State",
   initialState: "Base State",
   gpuAccelerate: true,
   content: {
         dom: [
         {
            id:'_02',
            type:'image',
            rect:[0,0,524,288],
            fill:["rgba(0,0,0,0)",im+"02.png"],
            transform:[[884,-6]]
         },
         {
            id:'_02Copy',
            type:'image',
            rect:[0,0,524,288],
            fill:["rgba(0,0,0,0)",im+"02.png"],
            transform:[[884,-6]]
         },
         {
            id:'_03',
            type:'image',
            rect:[0,0,377,288],
            fill:["rgba(0,0,0,0)",im+"03.png"],
            transform:[[865,-169]]
         },
         {
            id:'Text',
            type:'text',
            rect:[250,87,0,0],
            text:"Biomechanics",
            font:["Georgia, Times New Roman, Times, serif",74,"rgba(255,255,255,1.00)","normal","none",""],
            transform:[[-118,-68]]
         },
         {
            id:'Y',
            type:'image',
            rect:[0,0,91,100],
            fill:["rgba(0,0,0,0)",im+"Y.png"],
            transform:[[17,9]]
         }],
         symbolInstances: [

         ]
      },
   states: {
      "Base State": {
         "${__02Copy}": [
            ["transform", "translateX", '1108.157px'],
            ["transform", "translateY", '-169px']
         ],
         "${_Text}": [
            ["transform", "translateX", '-118.08px'],
            ["color", "color", 'rgba(255,255,255,1.00)'],
            ["style", "font-family", 'Georgia, Times New Roman, Times, serif'],
            ["transform", "translateY", '-68.399px'],
            ["style", "font-size", '74px']
         ],
         "${__02}": [
            ["transform", "translateX", '1427.838px'],
            ["transform", "translateY", '-9.319px']
         ],
         "${_Stage}": [
            ["style", "height", '120px'],
            ["color", "background-color", 'rgba(0,45,98,1.00)'],
            ["style", "width", '900px']
         ],
         "${__03}": [
            ["transform", "translateX", '865.16px'],
            ["transform", "translateY", '-169px']
         ],
         "${_Y}": [
            ["transform", "translateX", '17.28px'],
            ["transform", "translateY", '9.999px']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 40000,
         autoPlay: true,
         labels: {

         },
         timeline: [
            { id: "eid22", tween: [ "transform", "${__02Copy}", "translateY", '5.258px', { fromValue: '-169px'}], position: 0, duration: 40000 },
            { id: "eid8", tween: [ "transform", "${__02}", "translateY", '-157px', { fromValue: '-9.319px'}], position: 0, duration: 40000 },
            { id: "eid12", tween: [ "transform", "${__03}", "translateY", '-13px', { fromValue: '-169px'}], position: 0, duration: 40000 },
            { id: "eid7", tween: [ "transform", "${__02}", "translateX", '-517.121px', { fromValue: '1427.838px'}], position: 0, duration: 40000 },
            { id: "eid21", tween: [ "transform", "${__02Copy}", "translateX", '-522px', { fromValue: '1108.157px'}], position: 0, duration: 40000 },
            { id: "eid11", tween: [ "transform", "${__03}", "translateX", '-463.8px', { fromValue: '865.16px'}], position: 0, duration: 40000 }         ]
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
})(jQuery, AdobeEdge, "EDGE-129604721");
