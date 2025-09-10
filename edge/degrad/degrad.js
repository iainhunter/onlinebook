(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Symbol1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0066FF").ss(4.7,1,1).p("AAAJiIAAzD");
	this.shape.setTransform(0,61);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(-2.3,-2.3,4.699999999999999,126.7), null);


(lib.SliderButton = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Shape
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgwCZIAwkxIAxExg");
	this.shape.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.8,-15.2,9.7,30.5);


(lib.Highlight = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(86,197,215,0.498)").s().p("Egn3ADSIAAmjMBPvAAAIAAGjg");
	this.shape.setTransform(255.225,21);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,510.5,42);


(lib.SliderBar = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(61));

	// Circle Highlight
	this.instance = new lib.Symbol1();
	this.instance.parent = this;
	this.instance.setTransform(111,-147.95,1,1,0,0,0,0,122);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:61,rotation:6.1017,x:117.45,y:-208.6},0).wait(1).to({rotation:12.2034,x:123.85,y:-207.55},0).wait(1).to({rotation:18.3051,x:130.15,y:-205.85},0).wait(1).to({rotation:24.4068,x:136.2,y:-203.45},0).wait(1).to({rotation:30.5085,x:141.95,y:-200.5},0).wait(1).to({rotation:36.6102,x:147.35,y:-196.9},0).wait(1).to({rotation:42.7119,x:152.35,y:-192.75},0).wait(1).to({rotation:48.8136,x:156.9,y:-188.1},0).wait(1).to({rotation:54.9153,x:160.9,y:-183},0).wait(1).to({rotation:61.0169,x:164.35,y:-177.5},0).wait(1).to({rotation:67.1186,x:167.2,y:-171.65},0).wait(1).to({rotation:73.2203,x:169.4,y:-165.55},0).wait(1).to({rotation:79.322,x:170.9,y:-159.25},0).wait(1).to({rotation:85.4237,x:171.8,y:-152.8},0).wait(1).to({rotation:91.5254,x:171.95,y:-146.3},0).wait(1).to({rotation:97.6271,x:171.45,y:-139.85},0).wait(1).to({rotation:103.7288,x:170.25,y:-133.45},0).wait(1).to({rotation:109.8305,x:168.35,y:-127.25},0).wait(1).to({rotation:115.9322,x:165.85,y:-121.25},0).wait(1).to({rotation:122.0339,x:162.7,y:-115.55},0).wait(1).to({rotation:128.1356,x:158.95,y:-110.25},0).wait(1).to({rotation:134.2373,x:154.7,y:-105.35},0).wait(1).to({rotation:140.339,x:149.9,y:-100.95},0).wait(1).to({rotation:146.4407,x:144.7,y:-97.1},0).wait(1).to({rotation:152.5424,x:139.1,y:-93.8},0).wait(1).to({rotation:158.6441,x:133.2,y:-91.1},0).wait(1).to({rotation:164.7458,x:127,y:-89.05},0).wait(1).to({rotation:170.8475,x:120.7,y:-87.7},0).wait(1).to({rotation:176.9492,x:114.2,y:-87},0).wait(1).to({rotation:183.0508,x:107.75},0).wait(1).to({rotation:189.1525,x:101.25,y:-87.7},0).wait(1).to({rotation:195.2542,x:94.95,y:-89.05},0).wait(1).to({rotation:201.3559,x:88.75,y:-91.1},0).wait(1).to({rotation:207.4576,x:82.85,y:-93.8},0).wait(1).to({rotation:213.5593,x:77.25,y:-97.1},0).wait(1).to({rotation:219.661,x:72.05,y:-100.95},0).wait(1).to({rotation:225.7627,x:67.25,y:-105.35},0).wait(1).to({rotation:231.8644,x:63,y:-110.25},0).wait(1).to({rotation:237.9661,x:59.25,y:-115.55},0).wait(1).to({rotation:244.0678,x:56.1,y:-121.25},0).wait(1).to({rotation:250.1695,x:53.65,y:-127.25},0).wait(1).to({rotation:256.2712,x:51.75,y:-133.45},0).wait(1).to({rotation:262.3729,x:50.55,y:-139.85},0).wait(1).to({rotation:268.4746,x:50.05,y:-146.3},0).wait(1).to({rotation:274.5763,x:50.2,y:-152.8},0).wait(1).to({rotation:280.678,x:51.1,y:-159.25},0).wait(1).to({rotation:286.7797,x:52.6,y:-165.55},0).wait(1).to({rotation:292.8814,x:54.8,y:-171.65},0).wait(1).to({rotation:298.9831,x:57.6,y:-177.5},0).wait(1).to({rotation:305.0847,x:61.05,y:-183},0).wait(1).to({rotation:311.1864,x:65.05,y:-188.1},0).wait(1).to({rotation:317.2881,x:69.6,y:-192.75},0).wait(1).to({rotation:323.3898,x:74.6,y:-196.9},0).wait(1).to({rotation:329.4915,x:80,y:-200.5},0).wait(1).to({rotation:335.5932,x:85.75,y:-203.45},0).wait(1).to({rotation:341.6949,x:91.8,y:-205.85},0).wait(1).to({rotation:347.7966,x:98.1,y:-207.55},0).wait(1).to({rotation:353.8983,x:104.5,y:-208.6},0).wait(1).to({rotation:360,x:111,y:-208.95},0).to({_off:true},1).wait(1));

	// Highlight
	this.instance_1 = new lib.Highlight("single",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,0,0.0007,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1},59).to({_off:true},1).wait(1));

	// Circle
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333399").s().p("AtCNDQlZlaAAnpQAAnoFZlaQFalZHoAAQHpAAFaFZQFZFaAAHoQAAHplZFaQlaFZnpAAQnoAAlalZg");
	this.shape.setTransform(114,-144.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},60).wait(1));

	// Regions
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333399").s().p("Egn3ADSIAAmjMBPvAAAIAAGjg");
	this.shape_1.setTransform(255.225,21);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(61));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.3,-272.3,523.8,314.3);


// stage content:
(lib.degrad = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.button.on("pressmove", function(e)
		{
			e.target.x = this.clamp(e.stageX, this.bar.x, this.bar.x + this.bar.nominalBounds.width);	
			this.setProportion();
		}.bind(this));
		
		this.setProportion = function()
		{
			var prop = (this.button.x - this.bar.x) / this.bar.nominalBounds.width;
			
			this.txt.x = this.button.x;
			this.txt.text = Math.round(prop * 360) + " deg";
			this.bar.gotoAndStop(Math.floor(this.bar.timeline.duration * prop));
			this.txtDegrees.text = "Degrees: " + Math.round(prop * 360) + " deg";
			this.txtRadians.text = "Radians: " + Math.round(prop * 360 /57.3*100)/100 + " rad";
		}.bind(this);
		
		this.clamp = function(value, min, max)
		{
			if (value < min)
				return min;
			else if (value > max)
				return max;
			else
				return value;
		}
		
		setTimeout(this.setProportion, 0);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Bar
	this.txtRadians = new cjs.Text("Radians: ", "14px 'Roboto'", "#333399");
	this.txtRadians.name = "txtRadians";
	this.txtRadians.lineHeight = 19;
	this.txtRadians.parent = this;
	this.txtRadians.setTransform(30,395.35);

	this.txtDegrees = new cjs.Text("Degrees: ", "14px 'Roboto'", "#333399");
	this.txtDegrees.name = "txtDegrees";
	this.txtDegrees.lineHeight = 19;
	this.txtDegrees.parent = this;
	this.txtDegrees.setTransform(30,369.35);

	this.txt = new cjs.Text("38%", "14px 'Roboto'", "#FFFFFF");
	this.txt.name = "txt";
	this.txt.textAlign = "center";
	this.txt.lineHeight = 19;
	this.txt.lineWidth = 78;
	this.txt.parent = this;
	this.txt.setTransform(194,297.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5E5D5B").s().p("AgWApQgIgLAAgVIAAgQQAAgWAHgKQAIgLAPAAQAQAAAIAKQAHAKAAAWIAAAPQAAAXgHAKQgIALgQAAQgPAAgHgKgAgNggQgFAHAAAPIAAATQAAAQAFAIQAFAIAIAAQAJAAAFgHQAFgIAAgPIAAgUQAAgQgFgHQgEgIgKAAQgJAAgEAIg");
	this.shape.setTransform(525.725,344.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5E5D5B").s().p("AgVAnQgJgKAAgSIAAgFQAAgaAMgOQALgPAWgBIADAAIAAALIgDAAQgOAAgJAJQgIAIgCAQQAJgKAMABQANAAAIAJQAHAIABAPQAAAPgJAJQgJAJgOAAQgNAAgIgLgAgKgBQgFADgDAGIAAAEQAAANAGAHQAFAIAHAAQAJAAAFgHQAFgFAAgLQAAgKgFgGQgFgGgIAAQgFAAgGAEg");
	this.shape_1.setTransform(518,344.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5E5D5B").s().p("AgWAsQgJgIABgMIAMAAQAAAHAGAFQAEAFAIAAQAJAAAFgFQAFgFAAgJQAAgIgFgFQgGgFgJAAIgJAAIAAgJIAJAAQAIAAAFgFQAFgEAAgIQABgSgSAAQgIAAgEAFQgFAFAAAHIgMAAQgBgLAJgIQAJgIAMAAQAOAAAIAHQAIAIAAANQAAAHgEAGQgFAGgGADQAHABAFAGQAFAGAAAJQAAANgJAIQgJAIgOAAQgNAAgJgHg");
	this.shape_2.setTransform(509.9,344.825);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#5E5D5B").s().p("AgWApQgIgLAAgVIAAgQQAAgWAHgKQAIgLAPAAQAQAAAIAKQAHAKAAAWIAAAPQAAAXgHAKQgIALgQAAQgPAAgHgKgAgNggQgFAHAAAPIAAATQAAAQAFAIQAFAIAIAAQAJAAAFgHQAFgIAAgPIAAgUQAAgQgFgHQgEgIgKAAQgJAAgEAIg");
	this.shape_3.setTransform(290.475,344.825);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#5E5D5B").s().p("AgWArQgJgHAAgNQAAgIAFgHQAEgGAIgDQgHgDgDgGQgEgFAAgIQAAgMAIgIQAIgHAMAAQANAAAIAHQAIAIAAAMQAAAIgEAFQgDAGgHAEQAIACAEAGQAFAHAAAIQAAANgJAHQgJAIgOAAQgNAAgJgIgAgNAJQgFAFAAAJQAAAIAFAFQAFAFAIAAQAJAAAFgFQAFgFAAgIQAAgJgFgFQgGgFgIAAQgIAAgFAFgAgLgjQgFAEAAAIQAAAIAFAFQAEAEAHAAQAIAAAEgEQAFgFAAgIQAAgHgFgFQgFgFgHAAQgGAAgFAFg");
	this.shape_4.setTransform(282.625,344.825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#5E5D5B").s().p("AAGAyIAAhTIgYAJIAAgLIAjgOIACAAIAABjg");
	this.shape_5.setTransform(273.925,344.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#5E5D5B").s().p("AgWApQgIgLAAgVIAAgQQAAgWAHgKQAIgLAPAAQAQAAAIAKQAHAKAAAWIAAAPQAAAXgHAKQgIALgQAAQgPAAgHgKgAgNggQgFAHAAAPIAAATQAAAQAFAIQAFAIAIAAQAJAAAFgHQAFgIAAgPIAAgUQAAgQgFgHQgEgIgKAAQgJAAgEAIg");
	this.shape_6.setTransform(26.975,344.825);

	this.button = new lib.SliderButton();
	this.button.name = "button";
	this.button.parent = this;
	this.button.setTransform(192.7,331.45);
	new cjs.ButtonHelper(this.button, 0, 1, 2);

	this.bar = new lib.SliderBar();
	this.bar.name = "bar";
	this.bar.parent = this;
	this.bar.setTransform(19.8,286);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bar},{t:this.button},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.txt},{t:this.txtDegrees},{t:this.txtRadians}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(290.8,233.7,240.90000000000003,180.5);
// library properties:
lib.properties = {
	id: '4B93EBDA609CD5499832C33DCA53321E',
	width: 550,
	height: 440,
	fps: 60,
	color: "#E4E0DB",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['4B93EBDA609CD5499832C33DCA53321E'] = {
	getStage: function() { return exportRoot.getStage(); },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}			
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;			
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});			
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;			
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;