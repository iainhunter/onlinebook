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
            id:'Rectangle',
            type:'rect',
            rect:['36px','112px','323px','2px','auto','auto'],
            fill:["rgba(255,255,255,1.00)"],
            stroke:[0,"rgba(0,0,0,1)","none"]
         },
         {
            id:'RectangleCopy',
            type:'rect',
            rect:['197px','66px','323px','2px','auto','auto'],
            fill:["rgba(255,255,255,1.00)"],
            stroke:[0,"rgba(0,0,0,1)","none"],
            transform:[[],['90deg'],[],['0.28']]
         },
         {
            id:'RectangleCopy2',
            type:'rect',
            rect:['37px','66px','323px','2px','auto','auto'],
            fill:["rgba(255,255,255,1.00)"],
            stroke:[0,"rgba(0,0,0,1)","none"],
            transform:[[],['-16deg'],[],['1.03']]
         },
         {
            id:'Text',
            type:'text',
            rect:['162px','114px','auto','auto','auto','auto'],
            text:"18 m/s",
            font:['Arial, Helvetica, sans-serif',[24,""],"rgba(243,255,0,1.00)","normal","none",""]
         },
         {
            id:'TextCopy2',
            type:'text',
            rect:['162px','114px','auto','auto','auto','auto'],
            text:"18 m/s",
            font:['Arial, Helvetica, sans-serif',24,"rgba(243,255,0,1.00)","normal","none",""]
         },
         {
            id:'TextCopy',
            type:'text',
            rect:['344px','53px','auto','auto','auto','auto'],
            text:"5 m/s",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,240,255,1.00)","normal","none",""],
            transform:[[],['90deg']]
         },
         {
            id:'TextCopy3',
            type:'text',
            rect:['344px','53px','auto','auto','auto','auto'],
            text:"5 m/s",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,240,255,1.00)","normal","none",""],
            transform:[[],['90deg']]
         },
         {
            id:'Text10',
            type:'text',
            rect:['136px','343px','auto','auto','auto','auto'],
            text:"a",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none","normal"]
         },
         {
            id:'Text12',
            type:'text',
            rect:['239px','343px','auto','auto','auto','auto'],
            text:"c",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Ellipse',
            type:'ellipse',
            rect:['-77px','27px','168px','168px','auto','auto'],
            borderRadius:["50%","50%","50%","50%"],
            fill:["rgba(255,255,255,0.00)"],
            stroke:[3,"rgba(255,255,255,1.00)","solid"]
         },
         {
            id:'Rectangle2',
            type:'rect',
            rect:['-93px','114px','190px','87px','auto','auto'],
            fill:["rgba(0,0,0,1.00)"],
            stroke:[0,"rgb(255, 255, 255)","solid"]
         },
         {
            id:'Rectangle2Copy',
            type:'rect',
            rect:['-82px','-18px','190px','134px','auto','auto'],
            fill:["rgba(0,0,0,1.00)"],
            stroke:[0,"rgb(255, 255, 255)","solid"],
            transform:[[],['-16deg']]
         },
         {
            id:'Text2',
            type:'text',
            rect:['128px','86px','auto','auto','auto','auto'],
            text:"?",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text2Copy',
            type:'text',
            rect:['192px','39px','auto','auto','auto','auto'],
            text:"?",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['-16deg']]
         },
         {
            id:'Text3',
            type:'text',
            rect:['115px','172px','auto','auto','auto','auto'],
            text:"Tan",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Rectangle3',
            type:'rect',
            rect:['245px','184px','59px','2px','auto','auto'],
            fill:["rgba(255,255,255,1.00)"],
            stroke:[0,"rgb(255, 255, 255)","solid"]
         },
         {
            id:'Text4',
            type:'text',
            rect:['251px','156px','auto','auto','auto','auto'],
            text:"Opp",
            align:"center",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,240,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy',
            type:'text',
            rect:['257px','186px','auto','auto','auto','auto'],
            text:"Adj",
            align:"center",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none","normal"]
         },
         {
            id:'stepbackwards1',
            type:'image',
            rect:['25px','12px','25px','25px','auto','auto'],
            fill:["rgba(0,0,0,0)",'stepbackwards1.jpg','0px','0px']
         },
         {
            id:'stepforwards1',
            type:'image',
            rect:['57px','12px','25px','25px','auto','auto'],
            fill:["rgba(0,0,0,0)",'stepforwards1.jpg','0px','0px']
         },
         {
            id:'Text5',
            type:'text',
            rect:['244px','172px','auto','auto','auto','auto'],
            text:"0.28",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text7',
            type:'text',
            rect:['245px','172px','auto','auto','auto','auto'],
            text:"Tan",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text6',
            type:'text',
            rect:['160px','172px','auto','auto','auto','auto'],
            text:"(ang) =",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text8',
            type:'text',
            rect:['286px','162px','auto','auto','auto','auto'],
            text:"-1",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text7Copy',
            type:'text',
            rect:['50px','172px','auto','auto','auto','auto'],
            text:"Tan",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text8Copy',
            type:'text',
            rect:['91px','162px','auto','auto','auto','auto'],
            text:"-1",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text9',
            type:'text',
            rect:['245px','173px','auto','auto','auto','auto'],
            text:"15.6 deg",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Rectangle4',
            type:'rect',
            rect:['209px','170px','7px','38px','auto','auto'],
            fill:["rgba(0,0,0,1.00)"],
            stroke:[0,"rgba(0,0,0,1.00)","solid"]
         },
         {
            id:'Text17',
            type:'text',
            rect:['248px','170px','auto','auto','auto','auto'],
            text:"18.7 m/s",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Rectangle4Copy',
            type:'rect',
            rect:['160px','167px','7px','38px','auto','auto'],
            fill:["rgba(0,0,0,1.00)"],
            stroke:[0,"rgba(0,0,0,1.00)","solid"]
         },
         {
            id:'Text11',
            type:'text',
            rect:['188','343','auto','auto','auto','auto'],
            text:"b",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,240,255,1)","normal","none","normal"]
         },
         {
            id:'Text16',
            type:'text',
            rect:['128px','168px','auto','auto','auto','auto'],
            text:"18",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1)","normal","none","normal"]
         },
         {
            id:'Text16Copy',
            type:'text',
            rect:['193px','168px','auto','auto','auto','auto'],
            text:"5",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,220,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text13',
            type:'text',
            rect:['222px','345px','auto','auto','auto','auto'],
            text:"=",
            align:"left",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text14',
            type:'text',
            rect:['152px','337px','auto','auto','auto','auto'],
            text:"2",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text14Copy',
            type:'text',
            rect:['203px','337px','auto','auto','auto','auto'],
            text:"2",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text14Copy2',
            type:'text',
            rect:['253px','337px','auto','auto','auto','auto'],
            text:"2",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         },
         {
            id:'Text15',
            type:'text',
            rect:['171px','344px','auto','auto','auto','auto'],
            text:"+",
            align:"left",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1)","normal","none","normal"]
         }],
         symbolInstances: [

         ]
      },
   states: {
      "Base State": {
         "${_Rectangle2}": [
            ["style", "top", '114px'],
            ["style", "height", '87px'],
            ["color", "background-color", 'rgba(0,0,0,1.00)'],
            ["style", "border-width", '0px'],
            ["style", "width", '190px']
         ],
         "${_Text2Copy}": [
            ["style", "top", '39px'],
            ["transform", "rotateZ", '-16deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "opacity", '1'],
            ["style", "left", '192px']
         ],
         "${_Text14Copy}": [
            ["style", "top", '162px'],
            ["style", "opacity", '0'],
            ["style", "left", '208px'],
            ["style", "font-size", '18px']
         ],
         "${_Text8}": [
            ["style", "top", '162px'],
            ["style", "opacity", '0'],
            ["style", "left", '286px'],
            ["style", "font-size", '18px']
         ],
         "${_Text16Copy}": [
            ["style", "top", '168px'],
            ["style", "opacity", '0'],
            ["style", "left", '193px'],
            ["color", "color", 'rgba(0,220,255,1.00)']
         ],
         "${_Text14Copy2}": [
            ["style", "top", '162px'],
            ["style", "opacity", '0'],
            ["style", "left", '258px'],
            ["style", "font-size", '18px']
         ],
         "${_Text7Copy}": [
            ["style", "top", '172px'],
            ["style", "opacity", '0'],
            ["style", "left", '50px']
         ],
         "${_Text4Copy}": [
            ["style", "top", '186px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "opacity", '0'],
            ["style", "left", '257px']
         ],
         "${_Text10}": [
            ["style", "top", '168px'],
            ["style", "opacity", '0'],
            ["style", "left", '141px'],
            ["color", "color", 'rgba(255,255,0,1.00)']
         ],
         "${_Rectangle3}": [
            ["color", "background-color", 'rgba(255,255,255,1.00)'],
            ["style", "opacity", '0'],
            ["style", "left", '245px']
         ],
         "${_Ellipse}": [
            ["color", "background-color", 'rgba(255,255,255,0.00)'],
            ["style", "top", '27px'],
            ["style", "left", '-77px'],
            ["style", "border-style", 'solid'],
            ["style", "border-width", '3px'],
            ["color", "border-color", 'rgba(255,255,255,1.00)']
         ],
         "${_Text9}": [
            ["style", "top", '173px'],
            ["style", "opacity", '0'],
            ["style", "left", '245px']
         ],
         "${_TextCopy}": [
            ["style", "top", '55.48px'],
            ["style", "height", '24.799987792969px'],
            ["transform", "rotateZ", '90deg'],
            ["color", "color", 'rgba(0,240,255,1.00)'],
            ["style", "opacity", '1'],
            ["style", "left", '338.72px'],
            ["style", "width", '71.75px']
         ],
         "${_Text7}": [
            ["style", "top", '172px'],
            ["style", "opacity", '0'],
            ["style", "left", '245px']
         ],
         "${_Text11}": [
            ["style", "top", '168px'],
            ["style", "opacity", '0'],
            ["style", "left", '193px']
         ],
         "${_Text3}": [
            ["style", "top", '172px'],
            ["style", "opacity", '0'],
            ["style", "left", '115px']
         ],
         "${_Text5}": [
            ["color", "color", 'rgba(255,255,255,1.00)'],
            ["style", "opacity", '0'],
            ["style", "left", '244px'],
            ["style", "top", '172px']
         ],
         "${_stepbackwards1}": [
            ["style", "left", '25px'],
            ["style", "top", '12px']
         ],
         "${_Rectangle4Copy}": [
            ["style", "top", '167px'],
            ["color", "background-color", 'rgba(0,0,0,1)'],
            ["style", "opacity", '0'],
            ["color", "border-color", 'rgb(0, 0, 0)'],
            ["style", "left", '156px'],
            ["style", "width", '12.200012207031px']
         ],
         "${_RectangleCopy}": [
            ["style", "top", '65.92px'],
            ["transform", "rotateZ", '90deg'],
            ["transform", "scaleX", '0.28'],
            ["style", "left", '196.5px'],
            ["color", "background-color", 'rgba(255,255,255,1)']
         ],
         "${_TextCopy2}": [
            ["color", "color", 'rgba(243,255,0,1)'],
            ["style", "opacity", '0'],
            ["style", "left", '162px'],
            ["style", "top", '114px']
         ],
         "${_Rectangle}": [
            ["color", "background-color", 'rgba(255,255,255,1.00)'],
            ["style", "left", '36px'],
            ["style", "top", '112px']
         ],
         "${_Text2}": [
            ["style", "top", '86px'],
            ["style", "opacity", '1'],
            ["style", "left", '128px'],
            ["color", "color", 'rgba(255,255,255,1.00)']
         ],
         "${_Text16}": [
            ["style", "top", '168px'],
            ["style", "opacity", '0'],
            ["style", "left", '128px']
         ],
         "${_TextCopy3}": [
            ["style", "top", '57.59px'],
            ["style", "height", '24.766666412354px'],
            ["transform", "rotateZ", '90deg'],
            ["color", "color", 'rgba(0,240,255,1)'],
            ["style", "opacity", '0'],
            ["style", "left", '331.63px'],
            ["style", "width", '85.916651407878px']
         ],
         "${_stepforwards1}": [
            ["style", "left", '57px'],
            ["style", "top", '12px']
         ],
         "${_Text15}": [
            ["style", "top", '169px'],
            ["style", "opacity", '0'],
            ["style", "left", '176px']
         ],
         "${_Text14}": [
            ["style", "top", '162px'],
            ["style", "opacity", '0'],
            ["style", "left", '157px'],
            ["style", "font-size", '18px']
         ],
         "${_Text17}": [
            ["style", "top", '170px'],
            ["style", "opacity", '0'],
            ["style", "left", '248px'],
            ["transform", "rotateZ", '0deg']
         ],
         "${_Rectangle2Copy}": [
            ["style", "top", '-17.63px'],
            ["style", "left", '-81.92px'],
            ["transform", "rotateZ", '-16deg'],
            ["style", "height", '133.55054591916px'],
            ["color", "background-color", 'rgba(0,0,0,1)'],
            ["style", "border-width", '0px'],
            ["style", "width", '190px']
         ],
         "${_Text13}": [
            ["style", "top", '170px'],
            ["style", "opacity", '0'],
            ["style", "left", '227px']
         ],
         "${_Text6}": [
            ["style", "top", '172px'],
            ["style", "opacity", '0'],
            ["style", "left", '160px']
         ],
         "${_RectangleCopy2}": [
            ["style", "top", '66.18px'],
            ["transform", "rotateZ", '-16deg'],
            ["transform", "scaleX", '1.03'],
            ["style", "left", '36.67px'],
            ["color", "background-color", 'rgba(255,255,255,1)']
         ],
         "${_Text}": [
            ["color", "color", 'rgba(243,255,0,1.00)'],
            ["style", "opacity", '1'],
            ["style", "left", '162px'],
            ["style", "top", '114px']
         ],
         "${_Text12}": [
            ["style", "top", '168px'],
            ["style", "opacity", '0'],
            ["style", "left", '244px'],
            ["color", "color", 'rgba(255,255,255,1.00)']
         ],
         "${_Stage}": [
            ["color", "background-color", 'rgba(0,0,0,1.00)'],
            ["style", "width", '400px'],
            ["style", "height", '220px'],
            ["style", "overflow", 'hidden']
         ],
         "${_Rectangle4}": [
            ["color", "background-color", 'rgba(0,0,0,1.00)'],
            ["style", "height", '37.666667938232px'],
            ["style", "opacity", '0'],
            ["color", "border-color", 'rgba(0,0,0,1.00)'],
            ["style", "width", '9px']
         ],
         "${_Text4}": [
            ["style", "top", '156px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(0,240,255,1.00)'],
            ["style", "opacity", '0'],
            ["style", "left", '251px']
         ],
         "${_Text8Copy}": [
            ["style", "top", '162px'],
            ["style", "opacity", '0'],
            ["style", "left", '91px'],
            ["style", "font-size", '18px']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 5000,
         autoPlay: false,
         timeline: [
            { id: "eid111", tween: [ "style", "${_Text14}", "left", '157px', { fromValue: '157px'}], position: 3500, duration: 0 },
            { id: "eid170", tween: [ "style", "${_Rectangle4Copy}", "width", '12.200012207031px', { fromValue: '12.200012207031px'}], position: 2500, duration: 0 },
            { id: "eid115", tween: [ "style", "${_Text13}", "left", '227px', { fromValue: '227px'}], position: 3500, duration: 0 },
            { id: "eid149", tween: [ "style", "${_Text17}", "left", '153.07px', { fromValue: '248px'}], position: 4500, duration: 500 },
            { id: "eid105", tween: [ "style", "${_Text14Copy}", "left", '208px', { fromValue: '208px'}], position: 3500, duration: 0 },
            { id: "eid104", tween: [ "style", "${_Text15}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid136", tween: [ "style", "${_Text15}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid74", tween: [ "style", "${_Text9}", "top", '89px', { fromValue: '173px'}], position: 2500, duration: 500 },
            { id: "eid108", tween: [ "style", "${_Text12}", "top", '168px', { fromValue: '168px'}], position: 3500, duration: 0 },
            { id: "eid150", tween: [ "style", "${_Text17}", "top", '40.13px', { fromValue: '170px'}], position: 4500, duration: 500 },
            { id: "eid173", tween: [ "style", "${_TextCopy}", "left", '338.52px', { fromValue: '338.72px'}], position: 0, duration: 500 },
            { id: "eid22", tween: [ "style", "${_TextCopy}", "left", '245px', { fromValue: '338.52px'}], position: 500, duration: 500 },
            { id: "eid49", tween: [ "style", "${_Text8Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 1500, duration: 500 },
            { id: "eid57", tween: [ "style", "${_Text8Copy}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid106", tween: [ "style", "${_Text14Copy}", "top", '162px', { fromValue: '162px'}], position: 3500, duration: 0 },
            { id: "eid80", tween: [ "style", "${_TextCopy2}", "opacity", '1', { fromValue: '0'}], position: 2500, duration: 500 },
            { id: "eid101", tween: [ "style", "${_Text11}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid122", tween: [ "style", "${_Text11}", "opacity", '0', { fromValue: '1'}], position: 3500, duration: 500 },
            { id: "eid37", tween: [ "style", "${_Text5}", "left", '307px', { fromValue: '244px'}], position: 1500, duration: 500 },
            { id: "eid112", tween: [ "style", "${_Text14}", "top", '162px', { fromValue: '162px'}], position: 3500, duration: 0 },
            { id: "eid47", tween: [ "style", "${_Text7Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 1500, duration: 500 },
            { id: "eid56", tween: [ "style", "${_Text7Copy}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid79", tween: [ "style", "${_TextCopy3}", "opacity", '1', { fromValue: '0'}], position: 2500, duration: 500 },
            { id: "eid29", tween: [ "style", "${_TextCopy}", "opacity", '0', { fromValue: '1'}], position: 1000, duration: 500 },
            { id: "eid127", tween: [ "style", "${_Text16Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 3500, duration: 500 },
            { id: "eid135", tween: [ "style", "${_Text16Copy}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid102", tween: [ "style", "${_Text13}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid154", tween: [ "style", "${_Text13}", "opacity", '0', { fromValue: '1'}], position: 4500, duration: 500 },
            { id: "eid35", tween: [ "style", "${_Text6}", "opacity", '1', { fromValue: '0'}], position: 0, duration: 500 },
            { id: "eid69", tween: [ "style", "${_Text6}", "opacity", '0', { fromValue: '1'}], position: 2500, duration: 500 },
            { id: "eid107", tween: [ "style", "${_Text12}", "left", '244px', { fromValue: '244px'}], position: 3500, duration: 0 },
            { id: "eid140", tween: [ "style", "${_Text12}", "left", '211px', { fromValue: '244px'}], position: 4000, duration: 500 },
            { id: "eid98", tween: [ "style", "${_Text12}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid157", tween: [ "style", "${_Text12}", "opacity", '0', { fromValue: '1'}], position: 4500, duration: 500 },
            { id: "eid109", tween: [ "style", "${_Text10}", "left", '141px', { fromValue: '141px'}], position: 3500, duration: 0 },
            { id: "eid119", tween: [ "style", "${_Text15}", "left", '176px', { fromValue: '176px'}], position: 3500, duration: 0 },
            { id: "eid113", tween: [ "style", "${_Text11}", "left", '193px', { fromValue: '193px'}], position: 3500, duration: 0 },
            { id: "eid117", tween: [ "style", "${_Text14Copy2}", "left", '258px', { fromValue: '258px'}], position: 3500, duration: 0 },
            { id: "eid99", tween: [ "style", "${_Text10}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid121", tween: [ "style", "${_Text10}", "opacity", '0', { fromValue: '1'}], position: 3500, duration: 500 },
            { id: "eid65", tween: [ "style", "${_Rectangle4Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 2000, duration: 500 },
            { id: "eid116", tween: [ "style", "${_Text13}", "top", '170px', { fromValue: '170px'}], position: 3500, duration: 0 },
            { id: "eid155", tween: [ "style", "${_Text2Copy}", "opacity", '0', { fromValue: '1'}], position: 4500, duration: 500 },
            { id: "eid114", tween: [ "style", "${_Text11}", "top", '168px', { fromValue: '168px'}], position: 3500, duration: 0 },
            { id: "eid118", tween: [ "style", "${_Text14Copy2}", "top", '162px', { fromValue: '162px'}], position: 3500, duration: 0 },
            { id: "eid19", tween: [ "style", "${_Text}", "left", '237px', { fromValue: '162px'}], position: 500, duration: 500 },
            { id: "eid70", tween: [ "style", "${_Text2}", "opacity", '0', { fromValue: '1'}], position: 2500, duration: 500 },
            { id: "eid11", tween: [ "style", "${_Rectangle3}", "opacity", '1', { fromValue: '0.000000'}], position: 0, duration: 500 },
            { id: "eid26", tween: [ "style", "${_Rectangle3}", "opacity", '0', { fromValue: '1'}], position: 1000, duration: 500 },
            { id: "eid171", tween: [ "style", "${_TextCopy}", "height", '24.799987792969px', { fromValue: '24.799987792969px'}], position: 0, duration: 0 },
            { id: "eid168", tween: [ "style", "${_Rectangle4Copy}", "left", '156px', { fromValue: '156px'}], position: 2500, duration: 0 },
            { id: "eid48", tween: [ "style", "${_Text8}", "opacity", '1', { fromValue: '0.000000'}], position: 1500, duration: 500 },
            { id: "eid52", tween: [ "style", "${_Text8}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid46", tween: [ "style", "${_Text7}", "opacity", '1', { fromValue: '0.000000'}], position: 1500, duration: 500 },
            { id: "eid51", tween: [ "style", "${_Text7}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid100", tween: [ "style", "${_Text14}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid138", tween: [ "style", "${_Text14}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid103", tween: [ "style", "${_Text14Copy2}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid137", tween: [ "style", "${_Text14Copy2}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid172", tween: [ "style", "${_TextCopy}", "top", '55.48px', { fromValue: '55.48px'}], position: 0, duration: 500 },
            { id: "eid23", tween: [ "style", "${_TextCopy}", "top", '158px', { fromValue: '55.48px'}], position: 500, duration: 500 },
            { id: "eid165", tween: [ "style", "${_TextCopy}", "width", '71.75px', { fromValue: '71.75px'}], position: 210, duration: 0 },
            { id: "eid60", tween: [ "style", "${_Text9}", "opacity", '1', { fromValue: '0.000000'}], position: 2000, duration: 500 },
            { id: "eid73", tween: [ "style", "${_Text9}", "left", '109px', { fromValue: '245px'}], position: 2500, duration: 500 },
            { id: "eid20", tween: [ "style", "${_Text}", "top", '187px', { fromValue: '114px'}], position: 500, duration: 500 },
            { id: "eid97", tween: [ "style", "${_Text14Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 3000, duration: 500 },
            { id: "eid133", tween: [ "style", "${_Text14Copy}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid30", tween: [ "style", "${_Text}", "opacity", '0', { fromValue: '1'}], position: 1000, duration: 500 },
            { id: "eid128", tween: [ "style", "${_Text16}", "opacity", '1', { fromValue: '0.000000'}], position: 3500, duration: 500 },
            { id: "eid134", tween: [ "style", "${_Text16}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid167", tween: [ "style", "${_Rectangle4}", "width", '9px', { fromValue: '9px'}], position: 2500, duration: 0 },
            { id: "eid151", tween: [ "transform", "${_Text17}", "rotateZ", '-16deg', { fromValue: '0deg'}], position: 4500, duration: 500 },
            { id: "eid166", tween: [ "style", "${_Rectangle4}", "height", '37.666667938232px', { fromValue: '37.666667938232px'}], position: 2500, duration: 0 },
            { id: "eid66", tween: [ "style", "${_Rectangle4}", "opacity", '1', { fromValue: '0.000000'}], position: 2000, duration: 500 },
            { id: "eid142", tween: [ "style", "${_Rectangle4}", "opacity", '0', { fromValue: '1'}], position: 4000, duration: 500 },
            { id: "eid24", tween: [ "transform", "${_TextCopy}", "rotateZ", '0deg', { fromValue: '90deg'}], position: 500, duration: 500 },
            { id: "eid12", tween: [ "style", "${_Text3}", "opacity", '1', { fromValue: '0.000000'}], position: 0, duration: 500 },
            { id: "eid55", tween: [ "style", "${_Text3}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid6", tween: [ "style", "${_Text4}", "opacity", '1', { fromValue: '0.000000'}], position: 0, duration: 500 },
            { id: "eid13", tween: [ "style", "${_Text4}", "opacity", '0', { fromValue: '1'}], position: 500, duration: 500 },
            { id: "eid120", tween: [ "style", "${_Text15}", "top", '169px', { fromValue: '169px'}], position: 3500, duration: 0 },
            { id: "eid110", tween: [ "style", "${_Text10}", "top", '168px', { fromValue: '168px'}], position: 3500, duration: 0 },
            { id: "eid33", tween: [ "style", "${_Text5}", "opacity", '1', { fromValue: '0.000000'}], position: 1000, duration: 500 },
            { id: "eid53", tween: [ "style", "${_Text5}", "opacity", '0', { fromValue: '1'}], position: 2000, duration: 500 },
            { id: "eid5", tween: [ "style", "${_Text4Copy}", "opacity", '1', { fromValue: '0.000000'}], position: 0, duration: 500 },
            { id: "eid14", tween: [ "style", "${_Text4Copy}", "opacity", '0', { fromValue: '1'}], position: 500, duration: 500 },
            { id: "eid145", tween: [ "style", "${_Text17}", "opacity", '1', { fromValue: '0.000000'}], position: 4000, duration: 500 }         ]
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
})(jQuery, AdobeEdge, "EDGE-47060701");
