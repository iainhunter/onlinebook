(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:



(lib.an_TextInput = function(options) {
	this._element = new $.an.TextInput(options);
	this._el = this._element.create();
	var $this = this;
	this.addEventListener('added', function() {
		$this._lastAddedFrame = $this.parent.currentFrame;
		$this._element.attach($('#dom_overlay_container'));
	});
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;



// stage content:
(lib.bedofnails = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		if(!this.inpWeight_change_cbk) {
			function inpWeight_change(evt) {
				weight = $("#inpWeight").val();
				piercepressure = $("#inpPressure").val();
				area = $("#inpArea").val() / 1000000;
				console.log(weight);
				console.log(piercepressure);
				console.log(area);
				console.log(Math.ceil(weight/(piercepressure*1000000*area)));
				this.txtDegrees.text = Math.ceil(weight/(piercepressure*1000000*area));
				if (isNaN(this.txtDegrees.text)) {
					this.txtDegrees.text = "";
					this.txtAlert.text = "Enter only numbers";
				}
				else
				{
					this.txtAlert.text = "";
				}
			}
			$("#dom_overlay_container").on("change", "#inpWeight", inpWeight_change.bind(this));
			this.inpWeight_change_cbk = true;
		}
		
		if(!this.inpPressure_change_cbk) {
			function inpPressure_change(evt) {
				weight = $("#inpWeight").val();
				piercepressure = $("#inpPressure").val();
				area = $("#inpArea").val() / 1000000;
				console.log(weight);
				console.log(piercepressure);
				console.log(area);
				console.log(Math.ceil(weight/(piercepressure*1000000*area)));
				this.txtDegrees.text = Math.ceil(weight/(piercepressure*1000000*area));
				if (isNaN(this.txtDegrees.text)) {
					this.txtDegrees.text = "";
					this.txtAlert.text = "Enter only numbers";
				}
				else
				{
					this.txtAlert.text = "";
				}
			}
			$("#dom_overlay_container").on("change", "#inpPressure", inpPressure_change.bind(this));
			this.inpPressure_change_cbk = true;
		}
		if(!this.inpArea_change_cbk) {
			function inpArea_change(evt) {
				weight = $("#inpWeight").val();
				piercepressure = $("#inpPressure").val();
				area = $("#inpArea").val() / 1000000;
				console.log(weight);
				console.log(piercepressure);
				console.log(area);
				console.log(Math.ceil(weight/(piercepressure*1000000*area)));
				this.txtDegrees.text = Math.ceil(weight/(piercepressure*1000000*area));
				if (isNaN(this.txtDegrees.text)) {
					this.txtDegrees.text = "";
					this.txtAlert.text = "Enter only numbers";
				}
				else
				{
					this.txtAlert.text = "";
				}
			}
			$("#dom_overlay_container").on("change", "#inpArea", inpArea_change.bind(this));
			this.inpArea_change_cbk = true;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// JS
	this.inpPressure = new lib.an_TextInput({'id': 'inpPressure', 'value':'1.2', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.inpPressure.setTransform(232.95,87.8,1,1,0,0,0,50,11);

	this.inpArea = new lib.an_TextInput({'id': 'inpArea', 'value':'6.5', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.inpArea.setTransform(81.85,208.8,1,1,0,0,0,50,11);

	this.inpWeight = new lib.an_TextInput({'id': 'inpWeight', 'value':'700', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.inpWeight.setTransform(81.85,87.8,1,1,0,0,0,50,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.inpWeight},{t:this.inpArea},{t:this.inpPressure}]}).wait(1));

	// Bar
	this.txtAlert = new cjs.Text("", "18px 'Roboto'", "#333399");
	this.txtAlert.name = "txtAlert";
	this.txtAlert.textAlign = "center";
	this.txtAlert.lineHeight = 24;
	this.txtAlert.lineWidth = 303;
	this.txtAlert.parent = this;
	this.txtAlert.setTransform(163.5,238.95);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333399").s().p("AgWBTQANgKAIgXQAIgVAAgbIAAgCQAAgSgEgQQgDgQgHgMQgHgNgIgHIADgKQAMAGAJAQQALAOAFATQAFASAAAUQAAATgFASQgFASgLAPQgJAPgMAHg");
	this.shape.setTransform(122.675,168.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333399").s().p("AgaAqIAAgHIAcggIAJgLQACgFABgFQAAgGgFgEQgEgEgFAAQgIAAgEAEQgFAFAAAIIgKAAQAAgMAHgHQAIgHAMAAQALAAAGAGQAHAGAAAKQAAAMgQAQIgVAZIApAAIAAAIg");
	this.shape_1.setTransform(116.8,163.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333399").s().p("AAzAxIAAg+QAAgLgFgEQgFgFgLgBQgJAAgGAGQgGAGgBAJIAAA+IgPAAIAAg+QAAgUgUgBQgQAAgGAOIAABFIgRAAIAAheIAQAAIAAAKQALgMASAAQATAAAHAPQAEgHAIgEQAIgFAKABQAfAAABAhIAAA/g");
	this.shape_2.setTransform(105.525,168.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333399").s().p("AAzAxIAAg+QAAgLgFgEQgFgFgLgBQgJAAgGAGQgGAGgBAJIAAA+IgPAAIAAg+QAAgUgUgBQgQAAgGAOIAABFIgRAAIAAheIAQAAIAAAKQALgMASAAQATAAAHAPQAEgHAIgEQAIgFAKABQAfAAABAhIAAA/g");
	this.shape_3.setTransform(89.725,168.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333399").s().p("AgBBHQgVgeAAgpQAAgUAFgRQAGgTAKgPQAKgPALgGIADALQgMAJgJAVQgHAUgBAZIAAAHQAAAiAMAYQAHAQAKAIIgDAKQgMgHgJgPg");
	this.shape_4.setTransform(79.175,168.15);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgIAAgIIAQAAQABAIAGAFQAGAFAJAAQAJAAAGgDQAFgEAAgGQAAgIgEgDQgGgDgLgDQgMgDgHgDQgIgDgDgGQgEgFAAgGQAAgMAKgIQAKgJAPABQAQAAAKAIQAKAJAAAMIgRAAQAAgGgFgFQgGgFgIAAQgIAAgFAEQgFADAAAHQAAAGAEADQAFADALACQAMADAIAEQAHADAEAFQAEAGAAAHQAAANgLAIQgKAHgQABQgKgBgJgEg");
	this.shape_5.setTransform(66.575,168.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333399").s().p("AgnBDIAAiDIAOAAIABALQAKgNARAAQARAAAKANQAKANAAAXIAAACQAAAUgKAOQgJANgSAAQgQAAgKgLIAAAugAgXgnIAAAtQAHANAQAAQAKAAAHgJQAHgKAAgRQAAgQgHgJQgHgKgLAAQgPAAgHANg");
	this.shape_6.setTransform(57.1,170.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333399").s().p("AgHBBIAAheIAPAAIAABegAgGgwQgCgDAAgEQAAgEACgCQACgDAEAAQAFAAACADQACACABAEQgBAEgCADQgCADgFAAQgEAAgCgDg");
	this.shape_7.setTransform(49.7,166.825);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333399").s().p("AgCA1QgGgGAAgNIAAg5IgRAAIAAgNIARAAIAAgXIAQAAIAAAXIARAAIAAANIgRAAIAAA5QAAAGACADQACADAGAAIAIgBIAAANQgHACgGAAQgLAAgEgHg");
	this.shape_8.setTransform(44.275,167.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333399").s().p("AgHBDIAAiGIAPAAIAACGg");
	this.shape_9.setTransform(127.225,142.95);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333399").s().p("AgIBBIAAheIAQAAIAABegAgGgwQgCgDgBgEQABgEACgCQACgDAEAAQAEAAADADQADACgBAEQABAEgDADQgDADgEAAQgEAAgCgDg");
	this.shape_10.setTransform(122.9,143.225);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333399").s().p("AgdAqQgJgJAAgMQAAgOALgIQALgIAUAAIAQAAIAAgIQAAgIgFgFQgFgFgKAAQgIAAgGAEQgGAFAAAGIgQAAQAAgHAFgHQAFgHAJgEQAIgDAKAAQAQgBAJAJQAKAIAAAOIAAAsQAAAMADAIIAAABIgRAAIgCgKQgLANgPAAQgOgBgJgHgAgWATQAAAHAFAFQAFAEAIAAQAHAAAHgEQAHgEADgGIAAgUIgNAAQgdAAAAASg");
	this.shape_11.setTransform(115.775,144.95);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333399").s().p("AAVAwIAAg+QAAgJgFgFQgEgGgKAAQgHAAgGAFQgGAEgDAHIAABCIgQAAIAAhdIAPAAIAAALQALgNARAAQAeAAAAAhIAAA+g");
	this.shape_12.setTransform(105.925,144.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333399").s().p("AgNBEIAAhRIgPAAIAAgMIAPAAIAAgKQAAgQAIgIQAHgJAPAAIAMACIgBANIgJAAQgIgBgEAFQgFAEAAAKIAAAKIAVAAIAAAMIgVAAIAABRg");
	this.shape_13.setTransform(93.725,142.85);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333399").s().p("AgeAkQgMgOAAgWIAAAAQAAgOAFgLQAGgLAKgHQAJgFAMAAQATAAAMANQAMAOAAAVIAAABQAAAOgFALQgFALgKAGQgKAHgNAAQgSAAgMgOgAgTgaQgHAKAAARQAAAQAHAJQAIAKALAAQAMAAAIgKQAHgJAAgRQAAgQgHgJQgIgKgMAAQgLAAgIAJg");
	this.shape_14.setTransform(85.225,144.95);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333399").s().p("AgdAqQgJgJAAgMQAAgOALgIQALgIAUAAIAQAAIAAgIQAAgIgFgFQgFgFgKAAQgIAAgGAEQgGAFAAAGIgQAAQAAgHAFgHQAFgHAJgEQAIgDAKAAQAQgBAJAJQAKAIAAAOIAAAsQAAAMADAIIAAABIgRAAIgCgKQgLANgPAAQgOgBgJgHgAgWATQAAAHAFAFQAFAEAIAAQAHAAAHgEQAHgEADgGIAAgUIgNAAQgdAAAAASg");
	this.shape_15.setTransform(70.725,144.95);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333399").s().p("AgbAkQgNgMAAgWIAAgCQAAgNAGgMQAGgLAJgGQAKgHAKABQATAAAKAMQALAMgBAXIAAAGIg/AAQAAANAIAJQAIAJALAAQAJAAAFgDQAGgEAFgGIAKAIQgMASgYABQgSAAgMgOgAgPgcQgGAIgCAMIAvAAIAAgBQgBgMgFgHQgHgHgKAAQgIAAgIAHg");
	this.shape_16.setTransform(61.15,144.95);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333399").s().p("AgWAwIAAhdIAQAAIAAALQAHgNAOAAQAGAAACABIAAAPIgIgBQgPAAgGAOIAABCg");
	this.shape_17.setTransform(53.75,144.85);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333399").s().p("AAnBAIgMgiIg1AAIgMAiIgRAAIAxh/IANAAIAxB/gAgVARIArAAIgWg7g");
	this.shape_18.setTransform(44.325,143.3);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333399").s().p("AgdA2QgKgNAAgWIAAgBQAAgVAKgNQALgNAQAAQAQAAAKALIAAgxIAQAAIAACGIgPAAIgBgLQgJAMgRABQgQgBgLgOgAgQgHQgHAJAAASQAAAQAHAJQAGAKALgBQAPABAIgOIAAgrQgIgOgOAAQgLABgHAIg");
	this.shape_19.setTransform(283.7,166.65);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#333399").s().p("AgbAkQgNgMAAgVIAAgDQABgOAFgLQAGgLAJgGQAKgGAKAAQATAAAKAMQAKAMAAAXIAAAGIg/AAQABAOAHAIQAIAJALAAQAJAAAGgDQAFgEAFgGIAKAIQgMATgXAAQgTgBgMgNgAgOgcQgHAHgCANIAvAAIAAgBQAAgNgGgGQgHgHgKAAQgIAAgHAHg");
	this.shape_20.setTransform(274.15,168.55);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#333399").s().p("AgcA2QgLgNAAgWIAAgBQAAgVAKgNQAKgNASAAQAPAAAKALIAAgxIAQAAIAACGIgPAAIAAgLQgLAMgQABQgRgBgJgOgAgQgHQgHAJAAASQAAAQAHAJQAHAKAKgBQAQABAHgOIAAgrQgIgOgPAAQgKABgHAIg");
	this.shape_21.setTransform(264,166.65);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#333399").s().p("AgbAkQgNgMAAgVIAAgDQABgOAFgLQAGgLAJgGQAKgGAKAAQATAAAKAMQAKAMAAAXIAAAGIg/AAQABAOAHAIQAIAJALAAQAJAAAGgDQAFgEAFgGIAKAIQgMATgYAAQgSgBgMgNgAgPgcQgGAHgCANIAvAAIAAgBQgBgNgFgGQgHgHgKAAQgIAAgIAHg");
	this.shape_22.setTransform(254.45,168.55);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#333399").s().p("AgbAkQgNgMAAgVIAAgDQABgOAFgLQAGgLAJgGQAKgGAKAAQATAAAKAMQAKAMAAAXIAAAGIg/AAQAAAOAIAIQAIAJALAAQAJAAAGgDQAFgEAFgGIAKAIQgMATgXAAQgTgBgMgNgAgOgcQgHAHgBANIAuAAIAAgBQAAgNgGgGQgHgHgKAAQgIAAgHAHg");
	this.shape_23.setTransform(244.9,168.55);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#333399").s().p("AAVAxIAAg+QAAgLgFgEQgEgFgKgBQgHAAgGAFQgGAEgDAHIAABDIgQAAIAAheIAPAAIAAALQALgOARABQAegBAAAjIAAA+g");
	this.shape_24.setTransform(235.075,168.45);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgIAAgIIAQAAQABAIAGAFQAGAFAJAAQAJAAAGgDQAFgEAAgGQAAgIgEgDQgGgDgLgDQgMgDgHgDQgIgDgDgGQgEgFAAgGQAAgMAKgIQAKgJAPABQAQAAAKAIQAKAJAAAMIgRAAQAAgGgFgFQgGgFgIAAQgIAAgFAEQgFADAAAHQAAAGAEADQAFADALACQAMADAIAEQAHADAEAFQAEAGAAAHQAAANgLAIQgKAHgQABQgKgBgJgEg");
	this.shape_25.setTransform(220.975,168.55);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333399").s().p("AgHBEIAAiGIAPAAIAACGg");
	this.shape_26.setTransform(214.175,166.55);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#333399").s().p("AgIBBIAAheIAQAAIAABegAgGgwQgCgDgBgEQABgEACgCQACgDAEAAQAEAAADADQADACgBAEQABAEgDADQgDADgEAAQgEAAgCgDg");
	this.shape_27.setTransform(209.85,166.825);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#333399").s().p("AgdAqQgJgJAAgMQAAgPALgHQALgIAUAAIAQAAIAAgIQAAgIgFgFQgFgFgKgBQgIABgGAEQgGAFAAAGIgQAAQAAgIAFgGQAFgGAJgFQAIgDAKAAQAQAAAJAIQAKAIAAAOIAAArQAAANADAIIAAACIgRAAIgCgLQgLAMgPABQgOgBgJgHgAgWATQAAAHAFAFQAFAEAIAAQAHAAAHgEQAHgEADgGIAAgUIgNAAQgdABAAARg");
	this.shape_28.setTransform(202.725,168.55);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#333399").s().p("AAVAxIAAg+QAAgLgFgEQgEgFgKgBQgHAAgGAFQgGAEgDAHIAABDIgQAAIAAheIAPAAIAAALQALgOARABQAegBAAAjIAAA+g");
	this.shape_29.setTransform(192.875,168.45);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#333399").s().p("AgNBEIAAhRIgPAAIAAgMIAPAAIAAgKQAAgQAIgIQAHgJAPAAIAMACIgBANIgJAAQgIgBgEAFQgFAEAAAKIAAAKIAVAAIAAAMIgVAAIAABRg");
	this.shape_30.setTransform(278.275,142.85);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#333399").s().p("AgeAkQgMgOAAgWIAAAAQAAgOAFgLQAGgLAKgHQAJgFAMAAQATAAAMANQAMAOAAAVIAAABQAAAOgFALQgFALgKAGQgKAHgNAAQgSAAgMgOgAgTgaQgHAKAAARQAAAQAHAJQAIAKALAAQAMAAAIgKQAHgJAAgRQAAgQgHgJQgIgKgMAAQgLAAgIAJg");
	this.shape_31.setTransform(269.775,144.95);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#333399").s().p("AgWAwIAAhdIAPAAIABALQAHgNAOAAQAFAAADABIAAAPIgIgBQgPAAgGAOIAABCg");
	this.shape_32.setTransform(257.65,144.85);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#333399").s().p("AgbAkQgNgMAAgWIAAgCQABgNAFgMQAGgLAJgGQAKgHAKABQATAAAKAMQAKAMAAAXIAAAGIg/AAQAAANAIAJQAIAJALAAQAJAAAGgDQAFgEAFgGIAKAIQgMASgXABQgTAAgMgOgAgOgcQgHAIgBAMIAuAAIAAgBQAAgMgGgHQgHgHgKAAQgIAAgHAHg");
	this.shape_33.setTransform(249.4,144.95);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#333399").s().p("AgYA3IgBALIgOAAIAAiGIAQAAIAAAzQAKgMAQAAQARAAAKANQAKANAAAVIAAACQAAAWgKANQgKAOgRAAQgRAAgKgOgAgXAAIAAAnQAHAPAQAAQALABAGgKQAHgJAAgSQAAgQgHgJQgGgJgLAAQgQABgHAPg");
	this.shape_34.setTransform(239.725,143.05);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#333399").s().p("AAzAwIAAg+QAAgJgFgFQgFgGgLAAQgJABgGAFQgGAGgBAIIAAA+IgPAAIAAg9QAAgVgUAAQgQAAgGAOIAABEIgRAAIAAhdIAQAAIAAAKQALgMASAAQATAAAHAPQAEgHAIgEQAIgFAKABQAfgBABAiIAAA+g");
	this.shape_35.setTransform(226.525,144.85);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#333399").s().p("AgcAoQgJgKABgQIAAg9IAQAAIAAA8QgBAWATgBQARAAAGgOIAAhDIAQAAIAABdIgPAAIgBgJQgJAMgSAAQgPgBgHgIg");
	this.shape_36.setTransform(213.7,145.05);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#333399").s().p("AAgBAIg/hhIAABhIgRAAIAAh/IARAAIBABiIAAhiIAQAAIAAB/g");
	this.shape_37.setTransform(202.3,143.3);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333399").s().p("AgWBTQANgKAIgXQAIgVAAgbIAAgCQAAgSgEgQQgDgQgHgMQgHgNgIgHIADgKQAMAGAJAQQALAPAFARQAFATAAAUQAAATgFASQgFASgLAPQgJAPgMAHg");
	this.shape_38.setTransform(300.375,60.95);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#333399").s().p("AgdAqQgJgJAAgMQAAgOALgIQALgIAUAAIAQAAIAAgIQAAgIgFgFQgFgFgKgBQgIABgGAEQgGAEAAAHIgQAAQAAgIAFgGQAFgHAJgEQAIgDAKAAQAQgBAJAJQAKAIAAAOIAAAsQAAAMADAIIAAABIgRAAIgCgKQgLANgPAAQgOgBgJgHgAgWATQAAAHAFAFQAFAEAIAAQAHAAAHgEQAHgEADgGIAAgUIgNAAQgdAAAAASg");
	this.shape_39.setTransform(292.775,61.35);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#333399").s().p("AgtBAIAAh/IAuAAQAVAAAMALQAMAKAAASQAAATgLAJQgNAKgVAAIgdAAIAAAygAgcAAIAdAAQANAAAIgGQAHgFAAgNQAAgLgHgHQgIgHgMAAIgeAAg");
	this.shape_40.setTransform(282.65,59.7);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#333399").s().p("AAvBAIAAgyIABg1IgpBnIgNAAIgphnIABA1IAAAyIgQAAIAAh/IAVAAIApBnIAqhnIAVAAIAAB/g");
	this.shape_41.setTransform(268.7,59.7);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#333399").s().p("AgBBHQgVgeAAgpQAAgTAFgTQAGgSAKgPQAKgPALgGIADALQgMAKgJAUQgHAUgBAZIAAAHQAAAhAMAZQAHAPAKAJIgDAKQgMgHgJgPg");
	this.shape_42.setTransform(258.175,60.95);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#333399").s().p("AAVAwIAAg+QAAgJgFgFQgEgGgKAAQgHAAgGAFQgGAEgDAHIAABCIgQAAIAAhdIAPAAIAAALQALgNARAAQAeAAAAAhIAAA+g");
	this.shape_43.setTransform(245.275,61.25);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#333399").s().p("AgHBBIAAheIAPAAIAABegAgGgwQgCgDAAgEQAAgEACgCQACgDAEAAQAEAAADADQADACAAAEQAAAEgDADQgDADgEAAQgEAAgCgDg");
	this.shape_44.setTransform(238.15,59.625);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#333399").s().p("AAUBDIgggrIgKAKIAAAhIgQAAIAAiGIAQAAIAABRIAJgLIAcgdIAUAAIgkAmIAoA3g");
	this.shape_45.setTransform(232.025,59.35);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgIAAgIIAQAAQABAIAGAFQAGAFAJAAQAJAAAGgDQAFgFAAgFQAAgIgEgDQgGgDgLgDQgMgDgHgDQgIgEgDgFQgEgFAAgGQAAgMAKgIQAKgIAPAAQAQgBAKAJQAKAJAAAMIgRAAQAAgGgFgFQgGgFgIAAQgIAAgFAEQgFAEAAAGQAAAGAEADQAFADALACQAMAEAIADQAHADAEAFQAEAFAAAIQAAANgLAIQgKAHgQABQgKAAgJgFg");
	this.shape_46.setTransform(222.175,61.35);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#333399").s().p("AgbAkQgMgMAAgWIAAgCQgBgOAGgLQAGgLAJgGQAKgHAKABQATAAAKAMQALAMAAAXIAAAGIhAAAQAAAOAIAIQAIAJALAAQAJAAAFgDQAGgEAFgGIAKAIQgMASgYABQgSAAgMgOgAgPgcQgGAHgCANIAvAAIAAgBQgBgMgGgHQgGgHgKAAQgIAAgIAHg");
	this.shape_47.setTransform(208.4,61.35);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#333399").s().p("AgbAkQgMgNAAgWIAAgCQAAgOAFgLQAGgKAJgHQAJgFAMAAQARAAAKAJQALAKAAAPIgPAAQgBgJgGgGQgHgGgJAAQgLAAgHAJQgHAJAAARIAAACQAAAQAHAJQAHAJALAAQAJAAAGgFQAHgGABgIIAPAAQAAAJgFAHQgFAHgJAFQgJAFgKAAQgSAAgLgOg");
	this.shape_48.setTransform(198.95,61.35);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#333399").s().p("AgWAwIAAhdIAQAAIAAAKQAHgMAOAAQAFAAADABIAAAPIgIgBQgPAAgGAOIAABCg");
	this.shape_49.setTransform(191.6,61.25);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#333399").s().p("AgbAkQgNgMAAgWIAAgCQABgOAFgLQAGgLAJgGQAKgHAKABQATAAAKAMQAKAMAAAXIAAAGIg/AAQABAOAHAIQAIAJALAAQAJAAAGgDQAFgEAFgGIAKAIQgMASgYABQgSAAgMgOgAgOgcQgHAHgCANIAvAAIAAgBQgBgMgFgHQgHgHgKAAQgIAAgHAHg");
	this.shape_50.setTransform(183.35,61.35);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#333399").s().p("AgIBBIAAheIAQAAIAABegAgGgwQgDgDABgEQgBgEADgCQACgDAEAAQAFAAACADQACACABAEQgBAEgCADQgCADgFAAQgEAAgCgDg");
	this.shape_51.setTransform(176.35,59.625);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#333399").s().p("AgnBDIAAiDIAPAAIABALQAKgNAQAAQARAAAKANQAKANAAAXIAAACQAAAUgKAOQgJANgSAAQgQAAgKgLIAAAugAgXgnIAAAtQAHANAPAAQALAAAHgJQAHgKAAgRQAAgQgHgJQgHgKgLAAQgOAAgIANg");
	this.shape_52.setTransform(169.3,63.075);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#333399").s().p("AgeAkQgMgOAAgWIAAAAQAAgOAFgLQAGgLAKgHQAJgFAMgBQATAAAMAOQAMAOAAAVIAAABQAAAOgFALQgFALgKAGQgKAHgNgBQgSAAgMgNgAgTgaQgHAKAAARQAAAQAHAKQAIAJALAAQAMAAAIgJQAHgKAAgRQAAgQgHgJQgIgKgMAAQgLAAgIAJg");
	this.shape_53.setTransform(274.725,37.75);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#333399").s().p("AgCA1QgGgHAAgMIAAg5IgRAAIAAgNIARAAIAAgXIAQAAIAAAXIARAAIAAANIgRAAIAAA5QAAAGACADQACADAGAAIAIgBIAAANQgHACgGAAQgLAAgEgHg");
	this.shape_54.setTransform(266.375,36.7);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#333399").s().p("AgbAkQgNgMAAgWIAAgCQAAgNAGgMQAFgLAKgGQAKgHAKAAQATAAAKANQAKAMAAAXIAAAFIg/AAQABAOAHAKQAIAIALAAQAJAAAGgDQAFgEAFgGIAKAIQgMASgYAAQgSAAgMgNgAgPgcQgGAIgCAMIAvAAIAAgBQgBgMgFgHQgHgHgKAAQgIAAgIAHg");
	this.shape_55.setTransform(254.55,37.75);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#333399").s().p("AgWAwIAAhdIAQAAIAAALQAHgOAOAAQAFAAADACIAAAPIgIgBQgPAAgGAOIAABCg");
	this.shape_56.setTransform(247.15,37.65);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#333399").s().p("AgcAnQgJgIAAgRIAAg9IARAAIAAA8QgBAWATAAQARgBAGgOIAAhDIAQAAIAABdIgPAAIAAgJQgKAMgSgBQgPAAgHgJg");
	this.shape_57.setTransform(238.65,37.85);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgHAAgJIAQAAQABAJAGAEQAGAFAJAAQAJAAAGgDQAFgFAAgGQAAgGgEgEQgGgDgLgDQgMgDgHgDQgIgDgDgFQgEgFAAgHQAAgMAKgJQAKgHAPgBQAQAAAKAJQAKAJAAANIgRAAQAAgIgFgEQgGgFgIAAQgIAAgFAEQgFAEAAAGQAAAGAEADQAFADALACQAMADAIAEQAHADAEAFQAEAGAAAHQAAANgLAIQgKAHgQAAQgKABgJgFg");
	this.shape_58.setTransform(229.025,37.75);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgHAAgJIAQAAQABAJAGAEQAGAFAJAAQAJAAAGgDQAFgFAAgGQAAgGgEgEQgGgDgLgDQgMgDgHgDQgIgDgDgFQgEgFAAgHQAAgMAKgJQAKgHAPgBQAQAAAKAJQAKAJAAANIgRAAQAAgIgFgEQgGgFgIAAQgIAAgFAEQgFAEAAAGQAAAGAEADQAFADALACQAMADAIAEQAHADAEAFQAEAGAAAHQAAANgLAIQgKAHgQAAQgKABgJgFg");
	this.shape_59.setTransform(219.725,37.75);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#333399").s().p("AgbAkQgMgMAAgWIAAgCQgBgNAGgMQAFgLAKgGQAKgHAKAAQATAAAKANQALAMAAAXIAAAFIhAAAQAAAOAIAKQAIAIALAAQAJAAAFgDQAHgEAEgGIAKAIQgMASgXAAQgTAAgMgNgAgOgcQgHAIgBAMIAuAAIAAgBQAAgMgHgHQgFgHgLAAQgJAAgGAHg");
	this.shape_60.setTransform(210.4,37.75);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#333399").s().p("AgWAwIAAhdIAPAAIABALQAHgOAPAAQAEAAADACIAAAPIgIgBQgPAAgGAOIAABCg");
	this.shape_61.setTransform(203,37.65);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#333399").s().p("AgtBAIAAh/IAuAAQAVAAAMALQAMALAAARQAAATgMAJQgMAKgVAAIgdAAIAAAygAgcAAIAdAAQAOAAAHgFQAHgHAAgLQAAgMgHgHQgHgHgNAAIgeAAg");
	this.shape_62.setTransform(194.2,36.1);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#333399").s().p("AgWBTQANgKAIgXQAIgVAAgbIAAgCQAAgSgEgQQgDgQgHgNQgHgMgIgHIADgKQAMAGAJAPQALAQAFARQAFATAAATQAAAUgFASQgFASgLAPQgJAQgMAGg");
	this.shape_63.setTransform(123.225,65.15);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#333399").s().p("AAgBAIg/hhIAABhIgRAAIAAh/IARAAIBABiIAAhiIAQAAIAAB/g");
	this.shape_64.setTransform(114.1,63.9);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#333399").s().p("AgBBHQgVgeAAgpQAAgUAFgSQAGgSAKgPQAKgPALgGIADALQgMAJgJAVQgHAUgBAZIAAAGQAAAjAMAYQAHAPAKAJIgDAKQgMgGgJgQg");
	this.shape_65.setTransform(105.025,65.15);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#333399").s().p("AgCA1QgGgHAAgMIAAg6IgRAAIAAgMIARAAIAAgXIAQAAIAAAXIARAAIAAAMIgRAAIAAA6QAAAGACADQACADAGAAIAIgBIAAANQgHACgGAAQgLAAgEgHg");
	this.shape_66.setTransform(93.875,64.5);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#333399").s().p("AAVBDIAAg/QAAgIgFgGQgEgEgKAAQgHAAgGADQgGAFgDAGIAABDIgQAAIAAiGIAQAAIAAA0QALgOAQAAQAeABAAAgIAAA/g");
	this.shape_67.setTransform(86.275,63.55);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#333399").s().p("AgTA/QgKgFgFgHIAIgKQAKANAQAAQAKAAAHgHQAHgGAAgNIAAgIQgKAMgQAAQgRAAgKgOQgKgNAAgXQAAgWAKgNQAKgNARAAQARAAAJAMIABgKIAPAAIAABbQAAATgLALQgLAKgSAAQgKAAgJgEgAgQgrQgHAJAAASQAAAQAHAJQAGAJALAAQAPAAAIgOIAAgrQgIgNgPAAQgLAAgGAJg");
	this.shape_68.setTransform(76.075,67.325);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#333399").s().p("AgHBBIAAheIAPAAIAABegAgGgwQgCgDAAgEQAAgEACgCQACgDAEAAQAFAAACADQACACABAEQgBAEgCADQgCADgFAAQgEAAgCgDg");
	this.shape_69.setTransform(69.05,63.825);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#333399").s().p("AgbAlQgMgNAAgWIAAgCQgBgNAGgLQAGgMAJgGQAKgHAKAAQATAAAKANQALAMAAAXIAAAFIhAAAQAAAOAIAKQAIAIALAAQAJAAAFgEQAGgDAFgGIAKAIQgMASgYAAQgSAAgMgMgAgPgcQgGAIgCANIAvAAIAAgCQgBgMgFgHQgHgHgKAAQgIAAgIAHg");
	this.shape_70.setTransform(62.15,65.55);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#333399").s().p("AAWAvIgWhHIgWBHIgNAAIgbhdIAPAAIATBFIAXhFIALAAIAXBHIAThHIAQAAIgcBdg");
	this.shape_71.setTransform(50.5,65.55);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgIAAgIIAQAAQABAIAGAFQAGAFAJAAQAJAAAGgEQAFgDAAgHQAAgGgEgEQgGgEgLgCQgMgDgHgDQgIgEgDgEQgEgGAAgHQAAgLAKgJQAKgIAPAAQAQAAAKAJQAKAIAAANIgRAAQAAgGgFgFQgGgFgIAAQgIAAgFAEQgFADAAAHQAAAGAEADQAFADALADQAMADAIADQAHADAEAFQAEAFAAAIQAAANgLAHQgKAJgQgBQgKAAgJgEg");
	this.shape_72.setTransform(115.025,41.95);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#333399").s().p("AgFAVIAAgpIALAAIAAAKIgBAfg");
	this.shape_73.setTransform(108.8,35.3);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#333399").s().p("AAVAxIAAg+QAAgKgFgGQgEgEgKAAQgHAAgGADQgGAFgDAGIAABEIgQAAIAAhfIAPAAIAAANQALgOARgBQAeAAAAAjIAAA+g");
	this.shape_74.setTransform(102.275,41.85);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#333399").s().p("AgeAkQgMgNAAgXIAAAAQAAgOAFgLQAGgLAKgGQAJgHAMAAQATAAAMAOQAMANAAAWIAAABQAAAOgFALQgFALgKAGQgKAGgNAAQgSAAgMgNgAgTgZQgHAJAAARQAAAQAHAKQAIAJALAAQAMAAAIgJQAHgLAAgQQAAgPgHgKQgIgKgMAAQgLAAgIAKg");
	this.shape_75.setTransform(92.225,41.95);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#333399").s().p("AgSAtQgJgEgFgHQgFgIAAgIIAQAAQABAIAGAFQAGAFAJAAQAJAAAGgEQAFgDAAgHQAAgGgEgEQgGgEgLgCQgMgDgHgDQgIgEgDgEQgEgGAAgHQAAgLAKgJQAKgIAPAAQAQAAAKAJQAKAIAAANIgRAAQAAgGgFgFQgGgFgIAAQgIAAgFAEQgFADAAAHQAAAGAEADQAFADALADQAMADAIADQAHADAEAFQAEAFAAAIQAAANgLAHQgKAJgQgBQgKAAgJgEg");
	this.shape_76.setTransform(82.425,41.95);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#333399").s().p("AgWAxIAAhfIAQAAIAAAMQAHgNAOgBQAFABADABIAAAPIgIAAQgPAAgGANIAABDg");
	this.shape_77.setTransform(75.25,41.85);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#333399").s().p("AgbAlQgNgNAAgVIAAgDQAAgNAGgLQAGgMAJgGQAKgGAKgBQATAAAKANQALAMgBAXIAAAFIg/AAQAAAOAIAKQAIAIALAAQAJAAAFgEQAGgDAFgGIAKAIQgMASgYAAQgSABgMgNgAgPgcQgGAHgCAOIAvAAIAAgCQgBgNgFgGQgHgHgKAAQgIAAgIAHg");
	this.shape_78.setTransform(67,41.95);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#333399").s().p("AgtBAIAAh/IAuAAQAVAAAMALQAMALAAARQAAATgLAJQgMAKgWAAIgeAAIAAAygAgdAAIAeAAQANAAAIgFQAHgHAAgLQAAgMgHgHQgIgHgMAAIgfAAg");
	this.shape_79.setTransform(56.9,40.3);

	this.txtDegrees = new cjs.Text("90 ", "30px 'Roboto'", "#333399");
	this.txtDegrees.name = "txtDegrees";
	this.txtDegrees.lineHeight = 38;
	this.txtDegrees.parent = this;
	this.txtDegrees.setTransform(217.8,181.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.txtDegrees},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.txtAlert}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(172.5,160.4,144.5,102.20000000000002);
// library properties:
lib.properties = {
	id: '4B93EBDA609CD5499832C33DCA53321E',
	width: 325,
	height: 274,
	fps: 60,
	color: "#D8F2F0",
	opacity: 1.00,
	manifest: [
		{src:"https://code.jquery.com/jquery-2.2.4.min.js", id:"lib/jquery-2.2.4.min.js"},
		{src:"components/sdk/anwidget.js", id:"sdk/anwidget.js"},
		{src:"components/ui/src/textinput.js", id:"an.TextInput"}
	],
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
function _updateVisibility(evt) {
	if((this.getStage() == null || this._off || this._lastAddedFrame != this.parent.currentFrame) && this._element) {
		this._element.detach();
		stage.removeEventListener('drawstart', this._updateVisibilityCbk);
		this._updateVisibilityCbk = false;
	}
}
function _handleDrawEnd(evt) {
	var props = this.getConcatenatedDisplayProps(this._props), mat = props.matrix;
	var tx1 = mat.decompose(); var sx = tx1.scaleX; var sy = tx1.scaleY;
	var dp = window.devicePixelRatio || 1; var w = this.nominalBounds.width * sx; var h = this.nominalBounds.height * sy;
	mat.tx/=dp;mat.ty/=dp; mat.a/=(dp*sx);mat.b/=(dp*sx);mat.c/=(dp*sy);mat.d/=(dp*sy);
	this._element.setProperty('transform-origin', this.regX + 'px ' + this.regY + 'px');
	var x = (mat.tx + this.regX*mat.a + this.regY*mat.c - this.regX);
	var y = (mat.ty + this.regX*mat.b + this.regY*mat.d - this.regY);
	var tx = 'matrix(' + mat.a + ',' + mat.b + ',' + mat.c + ',' + mat.d + ',' + x + ',' + y + ')';
	this._element.setProperty('transform', tx);
	this._element.setProperty('width', w);
	this._element.setProperty('height', h);
	this._element.update();
}

function _tick(evt) {
	var stage = this.getStage();
	stage&&stage.on('drawend', this._handleDrawEnd, this, true);
	if(!this._updateVisibilityCbk) {
		this._updateVisibilityCbk = stage.on('drawstart', this._updateVisibility, this, false);
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;