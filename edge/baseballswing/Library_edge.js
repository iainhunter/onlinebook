/**
 * Adobe Edge: symbol definitions
 */
(function($, Edge, compId){
//images folder
var im='images/';

var fonts = {};
   fonts['source-sans-pro, sans-serif']='<script src=\"http://use.edgefonts.net/source-sans-pro:n4,n9,n7,i7,i4,n3,i3,n6,i6,i9,n2,i2:all.js\"></script>';


var resources = [
];
var symbols = {
"stage": {
   version: "1.5.0",
   minimumCompatibleVersion: "1.5.0",
   build: "1.5.0.217",
   baseState: "Base State",
   initialState: "Base State",
   gpuAccelerate: false,
   resizeInstances: false,
   content: {
         dom: [
         {
            id:'About',
            type:'rect',
            rect:['0px','300px','700px','200px','auto','auto'],
            fill:["rgba(231,231,231,1.00)"],
            stroke:[0,"rgba(0,0,0,1)","none"],
            c:[
            {
               id:'Text',
               type:'text',
               rect:['34px','30px','auto','auto','auto','auto'],
               text:"Component<br>Library",
               font:['source-sans-pro, sans-serif',68,"rgba(0,0,0,1)","100","none",""]
            },
            {
               id:'InfoCopy',
               type:'text',
               rect:['449px','150px','221px','40px','auto','auto'],
               text:"by EdgeDocks.com",
               align:"right",
               font:['source-sans-pro, sans-serif',20,"rgba(255,255,255,1.00)","100","none",""]
            }]
         },
         {
            id:'simpleButton',
            type:'rect',
            rect:['265','35','174px','auto','auto','auto'],
            title:'SIMPLE BUTTON'
         },
         {
            id:'simpleButton2',
            type:'rect',
            rect:['265','35','174px','auto','auto','auto'],
            title:'SIMPLE BUTTON'
         },
         {
            id:'Info',
            type:'text',
            rect:['28px','214px','645px','40px','auto','auto'],
            text:"Use Properties-&gt;Accessibility-&gt;Title to set label of the button",
            align:"center",
            font:['source-sans-pro, sans-serif',14,"rgba(196,196,196,1.00)","300","none",""]
         }],
         symbolInstances: [
         {
            id:'simpleButton2',
            symbolName:'simpleButton'
         },
         {
            id:'simpleButton',
            symbolName:'simpleButton'
         }
         ]
      },
   states: {
      "Base State": {
         "${_About}": [
            ["color", "background-color", 'rgba(231,231,231,1)'],
            ["style", "height", '200px'],
            ["style", "top", '300px']
         ],
         "${_Info}": [
            ["style", "top", '214px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(196,196,196,1.00)'],
            ["style", "font-family", 'source-sans-pro, sans-serif'],
            ["style", "font-weight", '300'],
            ["style", "font-size", '14px']
         ],
         "${_Text}": [
            ["style", "top", '30px'],
            ["style", "font-weight", '100'],
            ["style", "line-height", '70px'],
            ["style", "font-family", 'source-sans-pro, sans-serif'],
            ["style", "left", '34px'],
            ["style", "font-size", '68px']
         ],
         "${_Stage}": [
            ["color", "background-color", 'rgba(255,255,255,1)'],
            ["style", "overflow", 'hidden'],
            ["style", "height", '500px'],
            ["style", "width", '700px']
         ],
         "${_simpleButton}": [
            ["style", "top", '69px'],
            ["style", "left", '228px'],
            ["style", "width", '174px']
         ],
         "${_InfoCopy}": [
            ["style", "top", '150px'],
            ["style", "width", '221px'],
            ["style", "text-align", 'right'],
            ["style", "font-weight", '100'],
            ["color", "color", 'rgba(255,255,255,1.00)'],
            ["style", "font-family", 'source-sans-pro, sans-serif'],
            ["style", "left", '449px'],
            ["style", "font-size", '20px']
         ],
         "${_simpleButton2}": [
            ["style", "top", '135px'],
            ["style", "left", '228px'],
            ["style", "width", '243px']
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
            { id: "eid50", tween: [ "style", "${_simpleButton2}", "left", '228px', { fromValue: '228px'}], position: 0, duration: 0 },
            { id: "eid51", tween: [ "style", "${_simpleButton2}", "top", '135px', { fromValue: '135px'}], position: 0, duration: 0 },
            { id: "eid52", tween: [ "style", "${_simpleButton}", "left", '228px', { fromValue: '228px'}], position: 0, duration: 0 },
            { id: "eid53", tween: [ "style", "${_simpleButton}", "top", '69px', { fromValue: '69px'}], position: 0, duration: 0 }         ]
      }
   }
},
"simpleButton": {
   version: "1.5.0",
   minimumCompatibleVersion: "1.5.0",
   build: "1.5.0.217",
   baseState: "Base State",
   initialState: "Base State",
   gpuAccelerate: false,
   resizeInstances: true,
   content: {
   dom: [
   {
      rect: ['0px','0px','100%','40px','auto','auto'],
      borderRadius: ['6px 6px','6px 6px','6px 6px','6px 6px'],
      boxShadow: ['',2,2,8,0,'rgba(0,0,0,0.40625)'],
      id: 'base_a',
      stroke: [0,'rgba(0,0,0,1)','none'],
      type: 'rect',
      fill: ['rgba(192,192,192,1)',[270,[['rgba(127,127,127,1.00)',0],['rgba(255,255,255,1.00)',100]]]]
   },
   {
      rect: ['0px','0px','98%','36px','auto','auto'],
      borderRadius: ['6px 6px','6px 6px','6px 6px','6px 6px'],
      boxShadow: ['inset',0,0,43,2,'rgba(124,156,172,0.60)'],
      id: 'base_b',
      stroke: [2,'rgba(70,70,70,0.71)','solid'],
      type: 'rect',
      fill: ['rgba(192,192,192,0.00)',[270,[['rgba(180,209,227,0.50)',51],['rgba(220,220,220,1.00)',51]]]],
      c: [
      {
         type: 'text',
         rect: ['-4px','9px','102%','27px','auto','auto'],
         align: 'center',
         id: 'label',
         text: 'LABEL',
         textShadow: ['rgba(255,255,255,1.00)',2,2,1],
         font: ['Arial, Helvetica, sans-serif',16,'rgba(89,89,89,1.00)','normal','none','']
      }]
   },
   {
      rect: ['0px','0px','100%','40px','auto','auto'],
      type: 'rect',
      id: 'hotspot',
      stroke: [0,'rgb(0, 0, 0)','none'],
      cursor: ['pointer'],
      fill: ['rgba(192,192,192,0)']
   }],
   symbolInstances: [
   ]
   },
   states: {
      "Base State": {
         "${_hotspot}": [
            ["style", "top", '0px'],
            ["style", "cursor", 'pointer']
         ],
         "${_label}": [
            ["subproperty", "textShadow.blur", '1px'],
            ["subproperty", "textShadow.offsetH", '1px'],
            ["color", "color", 'rgba(89,89,89,1.00)'],
            ["subproperty", "textShadow.offsetV", '1px'],
            ["style", "left", '-2px'],
            ["style", "font-size", '16px'],
            ["style", "top", '11px'],
            ["style", "text-align", 'center'],
            ["style", "height", '27px'],
            ["subproperty", "textShadow.color", 'rgba(255,255,255,1.00)'],
            ["style", "width", '102.04%']
         ],
         "${symbolSelector}": [
            ["style", "height", '40px'],
            ["style", "min-width", '100px'],
            ["style", "width", '200px']
         ],
         "${_base_a}": [
            ["style", "border-top-left-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["subproperty", "boxShadow.blur", '8px'],
            ["style", "border-bottom-right-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["gradient", "background-image", [270,[['rgba(127,127,127,1.00)',0],['rgba(255,255,255,1.00)',100]]]],
            ["style", "border-top-right-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "width", '100%'],
            ["style", "top", '0px'],
            ["style", "border-bottom-left-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "left", '0px'],
            ["style", "height", '40px'],
            ["subproperty", "boxShadow.offsetV", '2px'],
            ["subproperty", "boxShadow.offsetH", '2px'],
            ["subproperty", "boxShadow.color", 'rgba(0,0,0,0.40625)']
         ],
         "${_base_b}": [
            ["subproperty", "boxShadow.inset", 'inset'],
            ["gradient", "background-image", [270,[['rgba(165,255,0,0.59)',51],['rgba(221,255,99,1.00)',51]]]],
            ["style", "left", '0px'],
            ["style", "border-bottom-left-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["subproperty", "boxShadow.offsetV", '0px'],
            ["subproperty", "boxShadow.offsetH", '0px'],
            ["color", "background-color", 'rgba(192,192,192,0.00)'],
            ["style", "border-top-left-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["subproperty", "boxShadow.color", 'rgba(124,156,172,0.60)'],
            ["style", "border-bottom-right-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "border-style", 'solid'],
            ["style", "border-top-right-radius", [6,6], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "width", '98%'],
            ["style", "top", '0px'],
            ["subproperty", "boxShadow.spread", '2px'],
            ["style", "height", '36px'],
            ["subproperty", "boxShadow.blur", '43px'],
            ["style", "border-width", '2px'],
            ["color", "border-color", 'rgba(255,255,255,1.00)']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 2000,
         autoPlay: false,
         labels: {
            "normal": 0,
            "enter": 1000,
            "down": 2000
         },
         timeline: [
            { id: "eid18", tween: [ "subproperty", "${_base_a}", "boxShadow.offsetV", '2px', { fromValue: '2px'}], position: 1000, duration: 0 },
            { id: "eid21", tween: [ "subproperty", "${_base_a}", "boxShadow.offsetV", '0px', { fromValue: '2px'}], position: 2000, duration: 0 },
            { id: "eid28", tween: [ "style", "${_label}", "top", '11px', { fromValue: '11px'}], position: 2000, duration: 0 },
            { id: "eid42", tween: [ "color", "${_base_b}", "border-color", 'rgba(255,255,255,1.00)', { animationColorSpace: 'RGB', valueTemplate: undefined, fromValue: 'rgba(255,255,255,1.00)'}], position: 0, duration: 0 },
            { id: "eid40", tween: [ "gradient", "${_base_b}", "background-image", [270,[['rgba(140,140,140,0.50)',51],['rgba(173,173,173,1.00)',51]]], { fromValue: [270,[['rgba(165,255,0,0.59)',51],['rgba(221,255,99,1.00)',51]]]}], position: 0, duration: 1000 },
            { id: "eid31", tween: [ "style", "${_base_a}", "left", '0px', { fromValue: '0px'}], position: 1000, duration: 0 },
            { id: "eid24", tween: [ "style", "${_base_a}", "left", '2px', { fromValue: '0px'}], position: 2000, duration: 0 },
            { id: "eid32", tween: [ "style", "${_base_a}", "top", '0px', { fromValue: '0px'}], position: 1000, duration: 0 },
            { id: "eid27", tween: [ "style", "${_base_a}", "top", '2px', { fromValue: '0px'}], position: 2000, duration: 0 },
            { id: "eid36", tween: [ "subproperty", "${_label}", "textShadow.offsetV", '1px', { fromValue: '1px'}], position: 0, duration: 0 },
            { id: "eid33", tween: [ "subproperty", "${_label}", "textShadow.offsetH", '1px', { fromValue: '1px'}], position: 0, duration: 0 },
            { id: "eid30", tween: [ "style", "${_base_b}", "top", '0px', { fromValue: '0px'}], position: 1000, duration: 0 },
            { id: "eid26", tween: [ "style", "${_base_b}", "top", '2px', { fromValue: '0px'}], position: 2000, duration: 0 },
            { id: "eid19", tween: [ "subproperty", "${_base_a}", "boxShadow.blur", '8px', { fromValue: '8px'}], position: 1000, duration: 0 },
            { id: "eid22", tween: [ "subproperty", "${_base_a}", "boxShadow.blur", '0px', { fromValue: '8px'}], position: 2000, duration: 0 },
            { id: "eid29", tween: [ "style", "${_base_b}", "left", '0px', { fromValue: '0px'}], position: 1000, duration: 0 },
            { id: "eid23", tween: [ "style", "${_base_b}", "left", '2px', { fromValue: '0px'}], position: 2000, duration: 0 },
            { id: "eid17", tween: [ "subproperty", "${_base_a}", "boxShadow.offsetH", '2px', { fromValue: '2px'}], position: 1000, duration: 0 },
            { id: "eid20", tween: [ "subproperty", "${_base_a}", "boxShadow.offsetH", '0px', { fromValue: '2px'}], position: 2000, duration: 0 },
            { id: "eid12", tween: [ "color", "${_label}", "color", 'rgba(89,89,89,1.00)', { animationColorSpace: 'RGB', valueTemplate: undefined, fromValue: 'rgba(89,89,89,1.00)'}], position: 0, duration: 0 },
            { id: "eid13", tween: [ "color", "${_label}", "color", 'rgba(2,2,2,1.00)', { animationColorSpace: 'RGB', valueTemplate: undefined, fromValue: 'rgba(89,89,89,1.00)'}], position: 1000, duration: 0 },
            { id: "eid14", tween: [ "color", "${_label}", "color", 'rgba(0,0,0,1.00)', { animationColorSpace: 'RGB', valueTemplate: undefined, fromValue: 'rgba(2,2,2,1.00)'}], position: 2000, duration: 0 },
            { id: "eid25", tween: [ "style", "${_label}", "left", '-2px', { fromValue: '-2px'}], position: 2000, duration: 0 }         ]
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
})(jQuery, AdobeEdge, "EDGE-349170812");
