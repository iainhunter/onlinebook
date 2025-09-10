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
            id:'btnOuter',
            type:'rect',
            rect:['57px','580px','100px','47px','auto','auto'],
            borderRadius:["5px 5px","5px 5px","5px 5px","5px 5px"],
            fill:["rgba(87,87,87,1.00)"],
            stroke:[0,"rgb(0, 0, 0)","none"]
         },
         {
            id:'Rectangle2',
            type:'rect',
            rect:['65px','55px','470px','300px','auto','auto'],
            fill:["rgba(0,0,0,1.00)"],
            stroke:[0,"rgb(0, 0, 0)","none"]
         },
         {
            id:'btnInner',
            type:'rect',
            rect:['60px','583px','94px','41px','auto','auto'],
            borderRadius:["4px 4px","4px 4px","4px 4px","4px 4px"],
            fill:["rgba(0,200,200,1.00)"],
            stroke:[0,"rgb(0, 0, 0)","none"]
         },
         {
            id:'btnText',
            type:'text',
            rect:['67px','590px','auto','auto','auto','auto'],
            text:"Launch",
            font:['Arial, Helvetica, sans-serif',24,"rgba(0,0,0,1)","normal","none",""]
         },
         {
            id:'lblxVel',
            type:'text',
            rect:['485px','530px','58px','32px','auto','auto'],
            text:"0",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'lblyVel',
            type:'text',
            rect:['485px','564px','58px','29px','auto','auto'],
            text:"0",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'lblxPos',
            type:'text',
            rect:['485px','433px','58px','32px','auto','auto'],
            text:"0",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'lblMH',
            type:'text',
            rect:['485px','467px','58px','29px','auto','auto'],
            text:"0",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'lblFT',
            type:'text',
            rect:['485px','499px','58px','29px','auto','auto'],
            text:"0",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy',
            type:'text',
            rect:['40px','435px','168px','37px','auto','auto'],
            cursor:['text'],
            text:"Initial Vel (m/s):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy2',
            type:'text',
            rect:['12px','468px','196px','37px','auto','auto'],
            cursor:['text'],
            text:"Initial Angle (deg):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy3',
            type:'text',
            rect:['12px','501px','196px','37px','auto','auto'],
            cursor:['text'],
            text:"Initial Height (m):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy4',
            type:'text',
            rect:['12px','534px','196px','37px','auto','auto'],
            cursor:['text'],
            text:"Gravity (m/s/s):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy8',
            type:'text',
            rect:['307px','432px','168px','37px','auto','auto'],
            cursor:['text'],
            text:"Horiz Disp (m):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy7',
            type:'text',
            rect:['294px','465px','181px','37px','auto','auto'],
            cursor:['text'],
            text:"Max Height (m):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy6',
            type:'text',
            rect:['294px','498px','181px','37px','auto','auto'],
            cursor:['text'],
            text:"Flight Time (s):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy5',
            type:'text',
            rect:['294px','531px','181px','37px','auto','auto'],
            cursor:['text'],
            text:"Horz Vel (m/s):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'txtVelCopy9',
            type:'text',
            rect:['294px','563px','181px','37px','auto','auto'],
            cursor:['text'],
            text:"Vert Vel (m/s):",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,0,1.00)","normal","none",""]
         },
         {
            id:'Text',
            type:'text',
            rect:['128px','9px','auto','auto','auto','auto'],
            text:"Shot Put Motion",
            align:"center",
            font:['Arial, Helvetica, sans-serif',34,"rgba(0,255,0,1.00)","normal","none","normal"]
         },
         {
            id:'Text2',
            type:'text',
            rect:['168px','381px','auto','auto','auto','auto'],
            text:"Horizontal Position (m)",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text2Copy',
            type:'text',
            rect:['-83px','184px','auto','auto','auto','auto'],
            text:"Vertical Position (m)",
            align:"right",
            font:['Arial, Helvetica, sans-serif',24,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'btnLaunch',
            type:'rect',
            rect:['57px','580px','100px','47px','auto','auto'],
            fill:["rgba(0,200,200,0.00)"],
            stroke:[0,"rgb(0, 0, 0)","none"]
         },
         {
            id:'Text4',
            type:'text',
            rect:['58px','356px','auto','auto','auto','auto'],
            text:"0",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy7',
            type:'text',
            rect:['48px','343px','auto','auto','auto','auto'],
            text:"0",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'Text4Copy8',
            type:'text',
            rect:['44px','44px','auto','auto','auto','auto'],
            text:"20",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'Text4Copy9',
            type:'text',
            rect:['44px','193px','auto','auto','auto','auto'],
            text:"10",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'Text4Copy10',
            type:'text',
            rect:['48px','269px','auto','auto','auto','auto'],
            text:"5",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'Text4Copy2',
            type:'text',
            rect:['212px','356px','auto','auto','auto','auto'],
            text:"10",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy3',
            type:'text',
            rect:['368px','356px','auto','auto','auto','auto'],
            text:"20",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy',
            type:'text',
            rect:['524px','356px','auto','auto','auto','auto'],
            text:"30",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy4',
            type:'text',
            rect:['447px','356px','auto','auto','auto','auto'],
            text:"25",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy5',
            type:'text',
            rect:['290px','356px','auto','auto','auto','auto'],
            text:"15",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy6',
            type:'text',
            rect:['136px','356px','auto','auto','auto','auto'],
            text:"5",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"]
         },
         {
            id:'Text4Copy11',
            type:'text',
            rect:['44px','118px','auto','auto','auto','auto'],
            text:"15",
            align:"center",
            font:['Arial, Helvetica, sans-serif',18,"rgba(255,255,255,1.00)","normal","none","normal"],
            transform:[[],['270']]
         },
         {
            id:'Rectangle5',
            type:'rect',
            rect:['142px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy6',
            type:'rect',
            rect:['64px','55px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy',
            type:'rect',
            rect:['221px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy2',
            type:'rect',
            rect:['299px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy3',
            type:'rect',
            rect:['377px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy4',
            type:'rect',
            rect:['456px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle5Copy5',
            type:'rect',
            rect:['534px','54px','1px','300px','auto','auto'],
            fill:["rgba(86,86,86,1.00)"],
            stroke:[0,"rgba(87,87,87,1.00)","solid"]
         },
         {
            id:'Rectangle6',
            type:'rect',
            rect:['65px','279px','470px','1px','auto','auto'],
            fill:["rgba(86,86,86,1)"],
            stroke:[0,"rgb(87, 87, 87)","solid"]
         },
         {
            id:'Rectangle6Copy',
            type:'rect',
            rect:['65px','204px','470px','1px','auto','auto'],
            fill:["rgba(86,86,86,1)"],
            stroke:[0,"rgb(87, 87, 87)","solid"]
         },
         {
            id:'Rectangle6Copy2',
            type:'rect',
            rect:['65px','129px','470px','1px','auto','auto'],
            fill:["rgba(86,86,86,1)"],
            stroke:[0,"rgb(87, 87, 87)","solid"]
         },
         {
            id:'Rectangle6Copy3',
            type:'rect',
            rect:['64px','54px','470px','1px','auto','auto'],
            fill:["rgba(86,86,86,1)"],
            stroke:[0,"rgb(87, 87, 87)","solid"]
         },
         {
            id:'Rectangle6Copy4',
            type:'rect',
            rect:['65px','354px','470px','1px','auto','auto'],
            fill:["rgba(86,86,86,1)"],
            stroke:[0,"rgb(87, 87, 87)","solid"]
         },
         {
            id:'Ball',
            type:'rect',
            rect:['101','119','auto','auto','auto','auto']
         }],
         symbolInstances: [
         {
            id:'Ball',
            symbolName:'Ball'
         }
         ]
      },
   states: {
      "Base State": {
         "${_Rectangle5Copy6}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["style", "left", '64px'],
            ["style", "width", '1px']
         ],
         "${_Rectangle5Copy5}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["style", "top", '54px'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "left", '534px'],
            ["style", "width", '1px']
         ],
         "${_lblxPos}": [
            ["style", "top", '433px'],
            ["style", "text-align", 'right'],
            ["style", "font-size", '24px'],
            ["style", "height", '32px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "left", '485px'],
            ["style", "width", '58px']
         ],
         "${_Text2}": [
            ["style", "top", '381px'],
            ["style", "left", '168px'],
            ["color", "color", 'rgba(255,255,255,1.00)']
         ],
         "${_Rectangle6Copy2}": [
            ["style", "top", '129px']
         ],
         "${_btnOuter}": [
            ["color", "background-color", 'rgba(87,87,87,1.00)'],
            ["style", "border-top-left-radius", [5,5], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "border-bottom-right-radius", [5,5], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "left", '57px'],
            ["style", "width", '100px'],
            ["style", "top", '580px'],
            ["style", "border-bottom-left-radius", [5,5], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "height", '47px'],
            ["style", "border-top-right-radius", [5,5], {valueTemplate:'@@0@@px @@1@@px'} ]
         ],
         "${_Text4Copy}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '524px'],
            ["style", "font-size", '18px']
         ],
         "${_Text4Copy8}": [
            ["style", "top", '44px'],
            ["style", "text-align", 'center'],
            ["transform", "rotateZ", '270deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '44px'],
            ["style", "font-size", '18px']
         ],
         "${_Text4Copy9}": [
            ["style", "top", '193px'],
            ["style", "text-align", 'center'],
            ["transform", "rotateZ", '270deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '44px'],
            ["style", "font-size", '18px']
         ],
         "${_Rectangle6Copy4}": [
            ["style", "top", '354px']
         ],
         "${_txtVelCopy9}": [
            ["style", "top", '563px'],
            ["style", "width", '181px'],
            ["style", "text-align", 'right'],
            ["style", "left", '294px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '37px'],
            ["style", "cursor", 'text'],
            ["style", "font-size", '24px']
         ],
         "${_btnInner}": [
            ["color", "background-color", 'rgba(0,200,200,1.00)'],
            ["style", "border-top-left-radius", [4,4], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "border-bottom-right-radius", [4,4], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "left", '60px'],
            ["style", "width", '94px'],
            ["style", "top", '583px'],
            ["style", "border-bottom-left-radius", [4,4], {valueTemplate:'@@0@@px @@1@@px'} ],
            ["style", "height", '41px'],
            ["style", "border-top-right-radius", [4,4], {valueTemplate:'@@0@@px @@1@@px'} ]
         ],
         "${_lblMH}": [
            ["style", "top", '467px'],
            ["style", "text-align", 'right'],
            ["style", "font-size", '24px'],
            ["style", "height", '29px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "left", '485px'],
            ["style", "width", '58px']
         ],
         "${_Text4Copy2}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '212px'],
            ["style", "font-size", '18px']
         ],
         "${_Ball}": [
            ["transform", "scaleX", '0.66667'],
            ["style", "top", '348px'],
            ["style", "left", '58px'],
            ["transform", "scaleY", '0.66667']
         ],
         "${_Rectangle6Copy}": [
            ["style", "top", '204px']
         ],
         "${_Text4Copy11}": [
            ["style", "top", '118px'],
            ["style", "text-align", 'center'],
            ["transform", "rotateZ", '270deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '44px'],
            ["style", "font-size", '18px']
         ],
         "${_Text4Copy6}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '136px'],
            ["style", "font-size", '18px']
         ],
         "${_Rectangle5Copy3}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["style", "top", '54px'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "left", '377px'],
            ["style", "width", '1px']
         ],
         "${_lblFT}": [
            ["style", "top", '499px'],
            ["style", "text-align", 'right'],
            ["style", "width", '58px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '29px'],
            ["style", "left", '485px'],
            ["style", "font-size", '24px']
         ],
         "${_Text4}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1.00)'],
            ["style", "left", '58px'],
            ["style", "font-size", '18px']
         ],
         "${_Stage}": [
            ["color", "background-color", 'rgba(0,8,69,1.00)'],
            ["style", "width", '570px'],
            ["style", "height", '650px'],
            ["style", "overflow", 'hidden']
         ],
         "${_lblyVel}": [
            ["style", "top", '564px'],
            ["style", "text-align", 'right'],
            ["style", "font-size", '24px'],
            ["style", "height", '29px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "left", '485px'],
            ["style", "width", '58px']
         ],
         "${_Text}": [
            ["style", "top", '9px'],
            ["style", "letter-spacing", '3px'],
            ["color", "color", 'rgba(0,255,0,1.00)'],
            ["style", "left", '128px'],
            ["style", "font-size", '34px']
         ],
         "${_txtVelCopy}": [
            ["style", "top", '435px'],
            ["style", "width", '168px'],
            ["style", "text-align", 'right'],
            ["style", "left", '40px'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "height", '37px'],
            ["style", "cursor", 'text'],
            ["style", "font-size", '24px']
         ],
         "${_btnText}": [
            ["style", "top", '590px'],
            ["style", "left", '67px']
         ],
         "${_Rectangle5Copy2}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["style", "top", '54px'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "left", '299px'],
            ["style", "width", '1px']
         ],
         "${_Text2Copy}": [
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "top", '184px'],
            ["style", "left", '-83px'],
            ["transform", "rotateZ", '270deg']
         ],
         "${_lblxVel}": [
            ["style", "top", '530px'],
            ["style", "text-align", 'right'],
            ["style", "font-size", '24px'],
            ["style", "height", '32px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "left", '485px'],
            ["style", "width", '58px']
         ],
         "${_Rectangle5Copy}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["style", "top", '54px'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "left", '221px'],
            ["style", "width", '1px']
         ],
         "${_txtVelCopy3}": [
            ["style", "top", '501px'],
            ["style", "width", '196px'],
            ["style", "text-align", 'right'],
            ["style", "left", '12px'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "height", '37px'],
            ["style", "cursor", 'text'],
            ["style", "font-size", '24px']
         ],
         "${_txtVelCopy7}": [
            ["style", "top", '465px'],
            ["style", "width", '181px'],
            ["style", "text-align", 'right'],
            ["style", "left", '294px'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '37px'],
            ["style", "cursor", 'text'],
            ["style", "font-size", '24px']
         ],
         "${_txtVelCopy6}": [
            ["style", "top", '498px'],
            ["style", "font-size", '24px'],
            ["style", "text-align", 'right'],
            ["style", "cursor", 'text'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '37px'],
            ["style", "left", '294px'],
            ["style", "width", '181px']
         ],
         "${_Text4Copy4}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '447px'],
            ["style", "font-size", '18px']
         ],
         "${_Rectangle5Copy4}": [
            ["color", "background-color", 'rgba(86,86,86,1)'],
            ["style", "top", '54px'],
            ["style", "border-width", '0px'],
            ["style", "border-style", 'solid'],
            ["color", "border-color", 'rgb(87, 87, 87)'],
            ["style", "left", '456px'],
            ["style", "width", '1px']
         ],
         "${_Rectangle6Copy3}": [
            ["style", "top", '54px'],
            ["style", "left", '64px']
         ],
         "${_Text4Copy5}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '290px'],
            ["style", "font-size", '18px']
         ],
         "${_txtVelCopy2}": [
            ["style", "top", '468px'],
            ["style", "font-size", '24px'],
            ["style", "text-align", 'right'],
            ["style", "cursor", 'text'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "height", '37px'],
            ["style", "left", '12px'],
            ["style", "width", '196px']
         ],
         "${_txtVelCopy5}": [
            ["style", "top", '531px'],
            ["style", "font-size", '24px'],
            ["style", "text-align", 'right'],
            ["style", "cursor", 'text'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '37px'],
            ["style", "left", '294px'],
            ["style", "width", '181px']
         ],
         "${_Rectangle6}": [
            ["style", "top", '279px']
         ],
         "${_Text4Copy10}": [
            ["style", "top", '269px'],
            ["style", "text-align", 'center'],
            ["transform", "rotateZ", '270deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '48px'],
            ["style", "font-size", '18px']
         ],
         "${_Rectangle2}": [
            ["style", "top", '55px'],
            ["style", "height", '300px'],
            ["color", "background-color", 'rgba(0,0,0,1.00)'],
            ["style", "left", '65px'],
            ["style", "width", '470px']
         ],
         "${_txtVelCopy8}": [
            ["style", "top", '432px'],
            ["style", "font-size", '24px'],
            ["style", "text-align", 'right'],
            ["style", "cursor", 'text'],
            ["color", "color", 'rgba(255,255,0,1.00)'],
            ["style", "height", '37px'],
            ["style", "left", '307px'],
            ["style", "width", '168px']
         ],
         "${_txtVelCopy4}": [
            ["style", "top", '534px'],
            ["style", "width", '196px'],
            ["style", "text-align", 'right'],
            ["style", "left", '12px'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "height", '37px'],
            ["style", "cursor", 'text'],
            ["style", "font-size", '24px']
         ],
         "${_Rectangle5}": [
            ["style", "top", '54px'],
            ["color", "background-color", 'rgba(86,86,86,1.00)'],
            ["style", "left", '142px'],
            ["color", "border-color", 'rgba(87,87,87,1.00)'],
            ["style", "border-style", 'solid'],
            ["style", "border-width", '0px'],
            ["style", "width", '1px']
         ],
         "${_btnLaunch}": [
            ["style", "top", '580px'],
            ["style", "height", '47px'],
            ["color", "background-color", 'rgba(0,200,200,0.00)'],
            ["style", "left", '57px'],
            ["style", "width", '100px']
         ],
         "${_Text4Copy7}": [
            ["style", "top", '343px'],
            ["style", "text-align", 'center'],
            ["transform", "rotateZ", '270deg'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '48px'],
            ["style", "font-size", '18px']
         ],
         "${_Text4Copy3}": [
            ["style", "top", '356px'],
            ["style", "text-align", 'center'],
            ["color", "color", 'rgba(255,255,255,1)'],
            ["style", "left", '368px'],
            ["style", "font-size", '18px']
         ]
      }
   },
   timelines: {
      "Default Timeline": {
         fromState: "Base State",
         toState: "",
         duration: 6861,
         autoPlay: true,
         timeline: [
            { id: "eid25", tween: [ "style", "${_Ball}", "left", '58px', { fromValue: '58px'}], position: 0, duration: 0 },
            { id: "eid19", tween: [ "transform", "${_Ball}", "scaleY", '0.66667', { fromValue: '0.66667'}], position: 0, duration: 0 },
            { id: "eid23", tween: [ "style", "${_Ball}", "top", '348px', { fromValue: '348px'}], position: 0, duration: 0 },
            { id: "eid17", tween: [ "transform", "${_Ball}", "scaleX", '0.66667', { fromValue: '0.66667'}], position: 0, duration: 0 }         ]
      }
   }
},
"Ball": {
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
      rect: ['0px','0px','15px','15px','auto','auto'],
      borderRadius: ['50%','50%','50%','50%'],
      id: 'Ellipse',
      stroke: [0,'rgba(0,0,0,1)','none'],
      type: 'ellipse',
      fill: ['rgba(255,255,0,1.00)']
   }],
   symbolInstances: [
   ]
   },
   states: {
      "Base State": {
         "${_Ellipse}": [
            ["color", "background-color", 'rgba(255,255,0,1.00)'],
            ["style", "left", '0px'],
            ["style", "top", '0px']
         ],
         "${symbolSelector}": [
            ["style", "height", '15px'],
            ["style", "width", '15px']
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


Edge.registerCompositionDefn(compId, symbols, fonts, resources);

/**
 * Adobe Edge DOM Ready Event Handler
 */
$(window).ready(function() {
     Edge.launchComposition(compId);
});
})(jQuery, AdobeEdge, "EDGE-686622889");
