<head>
	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    <link href="css/videoquiz.php" rel="stylesheet">
	<link rel="stylesheet" href="//code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="https://rawgit.com/allensarkisyan/VideoFrame/master/VideoFrame.min.js"></script>
	<script src="https://code.jquery.com/jquery-1.12.4.js"></script>
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>
	<script src="js/w3.js"></script>
	<style>
		@media (max-width: 1000px) {
			.grid-container  {
			grid-template-areas: 'header'
			'left'
			'right'
			'footer';
		}
			h3 { margin-top: 70px; }
	</style>
	<script>
	  window.dataLayer = window.dataLayer || [];
	  function gtag(){dataLayer.push(arguments);}
	  gtag('js', new Date());
	  gtag('config', 'UA-109277761-1');
	</script>
    <script>  $( function() { $.datepicker.setDefaults({ dateFormat: 'd-M-yy' });
			$( "#datepicker" ).datepicker(); } );</script>
</head>
<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement</div>
		<p>Video Quiz Results</p>
		<div w3-include-html="navbarcss.html"></div>
    </div>
	<div class="left">
				<div style="padding: 10px;" align="left">Date range: <input width="100" id="datepicker" type="text" onChange="updateData()" value = ""> to <span id="date"></span></div>
				<script>
					var monthNames = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" ];
					studentNumber = 1;
					n =  new Date();
					y = n.getFullYear();
					m = n.getMonth();
					d = n.getDate();
					document.getElementById("date").innerHTML = d + "-" + monthNames[m] + "-" + y;
					function updateData(whichquiz)
					{
						var senddate = document.getElementById("datepicker").value;
						var xmlhttp = new XMLHttpRequest();
						    xmlhttp.onreadystatechange = function() {
							if (this.readyState == 4 && this.status == 200) {
								document.getElementById("content").innerHTML = this.responseText;
                                console.log(this.responseText);
							}
						}
						console.log("php/videolessonres.php?q1=" + senddate + "&q2=" + whichquiz);
						xmlhttp.open("GET", "php/videolessonresdate.php?q1=" + senddate + "&q2=" + whichquiz,true);
						xmlhttp.send();
					}
				</script>
			<div style="padding: 10px;" align="left" id="content"></div>
		</div></div>
	<div class="row">
		<div style='padding: 10px;' align='left' id='textresponse'></div>
		</div>
	</div></div>
<p>&nbsp;</p>
<p>&nbsp;</p>
            </div>
</div>
            <div class="footer">
                    <p>Copyright &copy; <script>document.write( new Date().getFullYear() );</script> &middot; All Rights Reserved &middot; <a href="http://biomechanics.byu.edu/">BYU Biomechanics</a>
                    </p>
                </div>
            </div>
            <hr>
        </div>
    </div>
    <script>w3.includeHTML();</script>
	</body>