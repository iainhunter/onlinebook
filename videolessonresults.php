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
</head>
<body onload="updateData()">
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Video Quiz Results</p>
		<div id="menubar"></div>
    </div>
	<div class="left">
        <div id="txtTitle"></div>
				<script>
                    var coursecode = "5dfe8be88cf88";
					studentNumber = 1;
					function updateData(whichquiz)
					{
						var xmlhttp = new XMLHttpRequest();
						    xmlhttp.onreadystatechange = function() {
							if (this.readyState == 4 && this.status == 200) {
								document.getElementById("content").innerHTML = this.responseText;
							}
						}
						xmlhttp.open("GET", "php/videolessonres.php?q1=" + coursecode + "&q2=" + whichquiz,true);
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
<script>
            var accounttype = "";
            $.ajax({
                type: "GET",
                url: "http://biomechanics.byu.edu/onlinebook/php/getaccounttype.php",
                success: function(data){
                    accounttype = data;
                    if (accounttype=="Teacher") {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarteacher.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    else
                    {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarcss.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    return;
                }
            });
            
            </script>
<script>
 $.ajax({
		type: "GET",
		url: "http://biomechanics.byu.edu/onlinebook/php/getcourse.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
            if (data=="") {
                document.getElementById('txtTitle').innerHTML = "You are not connected with a course.<br>Go to Account><a href='managecourses.php'>Manage Courses</a> to set up a course, then share the code with your students for them to attach the course.";
            }
            else
            {
                document.getElementById('txtTitle').innerHTML = "Displaying results for " + data + ".";
            }
			return;
		}
	});
</script>
	</body>