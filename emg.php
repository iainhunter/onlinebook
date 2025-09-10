<?php 

    // First we execute our common code to connection to the database and start the session 
    require("login/common.php"); 
     
    // At the top of the page we check to see whether the user is logged in or not 
    if(empty($_SESSION['user'])) 
    { 
        // If they are not, we redirect them to the login page. 
        header("Location: login/login.php"); 
         
        // Remember that this die statement is absolutely critical.  Without it, 
        // people can view your members-only content without logging in. 
        die("Redirecting to login.php"); 
    } 

    //Then, check to see if user has an active account or if their account is expired

    $date1 = strtotime($_SESSION['user']['Register_Date']);
    $date2 = strtotime(date('Y-m-d'));
    $secs = $date2 - $date1;// == <seconds between the two times>

    //This allows Admin Access for any user with the Register_Date of 1111-11-11, 0000-00-00 is the default register_date,
    //  so it wouldn't make sense to use 0000-00-00 for Admin Access...

    if ($_SESSION['user']['Register_Date'] == '1111-11-11')
    {
        $secs = 0;
    }

    //Check to see if user has active account or not, if not, then redirect back to access page to renew account

    if($secs >= 31536000) //This is the number of seconds in a year
    {
        // If they do not, we redirect them to the access page.
        header("Location: access.php");

        // Remember that this die statement is absolutely critical.  Without it,
        // people can view your members-only content without logging in.
        die("Redirecting to access.php");
    } 

    // Everything below this point in the file is secured by the login system 
     
    // We can display the user's username to them by reading it from the session array.  Remember that because 
    // a username is user submitted content we must use htmlentities on it before displaying it to the user.

?> 

<!DOCTYPE html>
<html lang="en">

<head>

    <title>Electromyography</title>

	<meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link href="css/style.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Roboto" rel="stylesheet">
    
	<script language="javascript" type="text/javascript" src="dictionary/jquery-1.5.1.min.js"></script>
    <script language="javascript" type="text/javascript" src="dictionary/dictionary.js"></script>
    <script language="javascript" type="application/json" src="dictionary/definitions.json"></script>
	<script src="js/w3.js"></script>
	<script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
	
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
</head>

<body>
<div class="grid-container">
	<div class="header">
		<img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" /><div class="HeaderTitle">Physics of Human Movement <div style="font-size: 15px" id="txtCourse"></div></div>
		<p>Chapter 12: Electromyography (EMG)</p>
		<div id="menubar"></div>
    </div>
	
	<div class="left">
        <h2>Objectives</h2>

                <ul>
                    <li>Describe the process of muscle activation</li>
                    <li>Describe how EMG can be measured</li>
                    <li>Describe how EMG signals are processed</li>
                    <li>Interpret EMG signals related to frequency and amplitude</li>
                    <li>Determine the strengths and limitation of EMG measurements</li>
                </ul>

			  <h1>Chapter 12: Electromyography</h1>
				
		<!--  <p>&nbsp;</p>
		<h2>Introduction</h2>  -->
    
		<div id="content01"></div>
		
		
				<p><table width="308" align="right"><tr>
				  <td width="302"><img src="images/voltmeter.jpg" width="300" height="height" style="max-width: 100%" alt="A voltmeter displays the voltage between two locations.  EMG electrodes perform this measurement between locations across a muscle"/>Figure 1-Voltmeter for measuring electrical potential</td></tr></table>Muscle activation leads to a change in electrical potential around muscle membranes. Using surface electrodes or fine wires placed inside muscle, the electrical potential can be measured similar to how a voltmeter measures the electrical potential on a battery (<span class="Figures">Figure 1</span>).</p>
              <p>The voltages measured using electromyography (EMG) can be measured many times per second providing the frequency and amplitude of electrical potential changes which provide much useful information about the activation of muscle.</p>
              <p>&nbsp;</p>
              <h2>Muscle Activation</h2>
				<p>When a motor unit is stimulated, acetylcholine (ACh) is released to the sarcolemma (muscle membrane). The interaction of ACh with gates on the sarcolemma allows positively charged sodium (Na<sup>+</sup>) to flow into the negatively charged intracellular space. Initially, the electrical potential is -90 mV between the intra and extracellular space. The entry of Na<sup>+</sup>creates a signal that travels to the myofibrils within the muscle fiber. When the Na<sup>+</sup> ions arrive, they precipitate the release of Calcium ions (Ca<sup>2+</sup>) which are used with ATP to contract the muscle at the actin/myosin level.</p>
			<p>
			Once the voltage shifts from -90 mV to around -55 mV, the series of events that lead to muscle activation occurs. This will occur anywhere from 10-500 Hz.</p>
			<h2>Measurement of Muscle Activity</h2>
              <p><table width="308" align="right"><tr>
				  <td width="302"><img src="images/emg-electrode.jpg" width="400" height="height" style="max-width: 100%" alt="An EMG electrode placed upon the skin."/>Figure 2-EMG electrode placed on the lower leg</td></tr></table>
			  <p>Electrodes placed on the skin can be sensitive enough to pickup the voltage changes that are occuring with the depolarization across the sarcolemma (<span class="Figures">Figure 2</span>). These electrodes will pick up activity of multiple motor units according to the freqency and magnitude of activation. Single fiber needle electrodes can also be inserted into muscle allowing for measurements of individual muscle fibers.
			</p>
			The actual signal received by the EMG electrodes show the voltage differences between two locations of two metal receivers placed on the skin.  So, rather than showing readings between -90 and -55 mV, the output fluctuates around zero.  Sometimes the signal will be positive and sometimes negative depending upon whether polarization or depolarization is occuring and the direction of propogation of the signal (<span class="Examples">Example 1</span>).</p>
			  <p>&nbsp;</p>

		<table border="0" width="550" height="620" align="right" cellpadding="10"><tr height="500">
			<td width="550">
				<iframe src="https://biomechanics.byu.edu/onlinebook/edge/emg/emg.html" width="570" height="520" style="scrolling='no' frameborder='0'"></iframe>
			</td></tr>
			<tr><td>Example 1-As a signal is propogated across the length of a muscle fiber, the following readings would occur.  The bottom graph shows the actual voltage relative to ground directly under the electrode locations (ranging between -90 and -55mV).  The middle graph shows the signal received at the electrode level after it becomes diminished due to traveling through various tissues.  The top graph shows the difference between electrodes 1 and 2.</td></tr></table>
		
			  <h2>Processing of EMG Signals</h2>
		<p><table width="488" align="left"><tr>
		  <td width="480"><img src="images/rawemg.png" width="474" height="height" style="max-width: 100%" alt="A raw EMG signal showing positive and negative values due to the signals being send in all directions"/>Figure 3-Raw EMG signal of the brachioradialis during isometric wrist flexion<br>&nbsp;
</td></tr></table>
		<p>The raw EMG signal (<span class="Figures">Figure 3</span>) is the sum of all the voltages being received from any motor units that surface electrodes are in position to receive. Depending upon the strength of each signal, distance between electrodes and motor units, and tissues between electrodes and motor units, amplitudes of the initial signal will be decreased by varying amounts.  Since the signals are all summed, some will partly amplify others while others will partly diminish others. The frequencies of signals may also vary. There is no way to separate the signals from each motor unit, but there are some methods to interpret useful information from the raw signal. Since signals are received in positive and negative directions, some signals will be viewed as positive while others will be negative. The average of the signals will be very close to zero. The first step of processing is typically <strong>full-wave rectification</strong>. This involves taking the absolute value of every data point.</p>
		</p>
		<p><strong>Filtering</strong> </p>
		<p>After this,  data are normally filtered due to some of the signal coming from electrical interference. A notch filter is normally applied at the frequency of AC current, which in the US is 60 Hz. The notch filter removes much of the noise at that specific frequency. However, some of the true EMG signal is included in this signal. A band-pass filter will also be applied which allows frequencies matching the expected EMG frequencies to pass through. Various situations will use different cut-off frequencies for this, but may be between about 10 and 500 Hz.</p>
                <p><strong>Root Mean Square</strong>
                <table width="488" align="right"><tr>
                  <td width="480"><img src="images/rms.png" width="474" height="height" style="max-width: 100%" alt="The root mean square of EMG. This shows the amplitude of an EMG signal across time"/>Figure 4-Root mean square (RMS) across time</td></tr></table>
		<p>Another approach for quantification of muscle activity is the root mean square (RMS). All data are squared. Those results are summed, then divided by the number of observations. Finally, the square root is taken of that result (<span class="Figures">Figure 4</span>). Integrating RMS data across time provides the area under the rectified signal will provide a number in Volt seconds allowing for a quantification of muscle activity. The magnitudes of the RMS at any point in time or averaged across time is a common method for looking at how activated the muscle is relative to some reference such as the RMS of a maximum voluntary contraction.
                </p>
                </p>
              <p><strong>Fast-Fourier Transform (Power Spectrum)</strong> </p>
	<p>The Fast-Fourier Transform (FFT) is often used to calcuate the frequencies present in the EMG signal. Multiple frequencies will be provided in the FFT output. This is typically reported in a power spectrum graph (<span class="Figures">Figure 5</span>). This will produce an output of the likelihood of any given frequency to be present in the signal. Multiple frequencies will be displayed in a power spectrum graph since multiple motor units are providing the signals that the surface electrodes will receive. Some will be stronger signals than others based upon the strength of their signal, the distance from the measurement area, and the tissues between the electrode and motor unit. The output of FFT allows for calculation of median frequency. This is where 50% of the total power is observed. The most common use of calculating median frequency is determining fatigue across time.</p>
	<p>&nbsp;</p>
              <table width="488" align="left" valign="top"><tr>
	<td width="480"><img src="images/powerspectrum.png" width="474" height="height" style="max-width: 100%" alt="A power spectrum shows the power of given frequencies within a signal"/><br>
		      Figure 5-Power spectrum created through Fast-Fourier Transform</td></tr></table>
                
				<h2>Uses of EMG Outputs</h2>
              <p><strong>Magnitude of Voluntary Contractions</strong></p>
	<p>After placing the electrodes on the skin, a person could perform a sub-maximal or maximal voluntary contraction. This voltage can be used as comparison for subsequent activations. <span class="Figures">Figure 6</span> shows 5 seconds of vastus lateralis activity while running.  Notice the variation in maximum amplitudes step-by-step. If an EMG measurement had taken place prior to the running with the subject performing a maximum voluntary contraction during something like a knee extension, the data might be reported as a percent of maximum. This is a nice way to classify the magnitude of a contraction. There are challenges with this approach though. During dynamic activities, surface electrodes will not always pick up the same motor units in the same way due to movement of various tissues. Another common approach to help here is to use the maximum activity during the data collection and call that 100%.</p>
	<p>For other movements and isometric activations, it is common to have a reference position or activation that is not maximal effort. Then, the data is all set to that reference and might have values above and below 100%.</p>
	<table width="488" align="right" valign="top">
	<tr>
	<td width="480"><img src="images/vastus.png" width="474" height="height" style="max-width: 100%" alt="The root mean square of the vastus lateralis muscle throughout a few steps of running. The signal cycles high and low throughout each step"/><br>
        Figure 6-Five seconds of root mean square EMG of the vastus lateralis during running</td></tr></table>
              <p><strong>Fatigue</strong></p>
              <p>Fatigue is commmonly categorized through calculations of median frequency across time. As someone experiences neuromuscular fatigue, the median frequency will gradually decrease. Abilities across the pathway leading to activation of type I fibers will decrease resulting in a lower activation frequency.</p>
              <p><strong>Electromechanical Delay</strong></p>
              <p>The timing of muscle activation is very accurate along with the timing of many force measuring devices. This allows researchers to measure electromechanical delay. This is the time from when muscle activation occurs until force is recorded at the end of the limb or other body part.  This is useful for reflex studues. For example, someone might be watching a display that changes color. When the color changes, they squeeze a handgrip measuring device. The researchers then have the time from stimulus, to muscle activation, to force at the hand.</p>
			  <h2>Limitations of EMG</h2>
				<p>While much useful data can be obtained through electromyography, there are limitations that researchers must be aware of to avoid making incorrect conclusions about their data collections. Surface electrodes are separated from the motor units by skin, adipose tissue, and other muscles. This leads to a loss of signal dependent upon the these tissues and will not be consistent across people or even different locations on the same person. </p>
				<p>For dynamic activities, the electrode will move with the skin, which is usually not matching the movement of the muscle. Even if the same motor units are being measured, they will likely be in different locations to measurements taken at another point in time leading to a change in the measured amplitudes or even direction of the signal passing under the electrode.</p>
				<p>It is difficult with certain areas to isolate one muscle. Consider measuring the rectus femoris. There is no way to know whether the vastus medialis is being partly received in the same surface electrode that is placed over the rectus femoris. A similar issue arises when try to measure the vastus medialis or any deep muscle. Having the electrodes record signals far from the skin is challenging and will often have the trouble of more superficial muscles interfering with the desired signal.</p>
				<p>Many of the problems listed above can be solved with fine-wire electrodes, but these can be painful and are restricted in use in many countries or states.</p>
					
                <h2>Conclusion</h2>
                <p>EMG is a valuable tool in biomechanics for certain uses. The limitations listed above keep researchers from certain measurements of interest, but can still provide some useful and accurate information. Electromechanical delay, the timing of muscle activity, magnitudes of activation, and frequencies of activation are very helpful in certain studies, but must be well-thought through in terms of the methodology to avoid making incorrect conclusions.</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>


            </div>


<!-- ***Equations and Problems*** -->

            <div class="right">

                    <h2>Practice
                    </h2>
                    <p>

                        <br />
                        <div class="cqProblem">
                            <div class="main">
                                <div class="cqpanel">
                                    <div id="cqtitle">
                                        <h2>Concepts</h2>
                                    </div>
                                    <hr>
                            <div id="quiz">
                            <table><tr><td><button class="cqbutton" id="prev">
                                <a href="#" style="color: white; text-decoration: none;">Prev</a>
                            </button></td>
								<td><button class="cqbutton" id="next">
                                <a href="#" style="color: white; text-decoration: none;">Next</a>
                            </button></td></tr></table>
                            
                            <button class="cqbutton" id="start">
                                <a href="#" style="color: white; text-decoration: none;">Start Over</a>
                            </button>
							</div>
                                    <p>&nbsp;</p>
                                    <p>&nbsp;</p>
                                </div>
                            </div>
                        </div>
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

        <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
        <script src="js/jquery-1.11.3.min.js"></script>
        <script src="js/bootstrap.js"></script>
        <script type="text/javascript" src="js/quizemg.js"></script>
        <script>w3.includeHTML();</script>

<!-- Get Intro -->
<script type="text/javascript">
	var receiveddata = [];
	receiveddata.length=0;
	if (window.XMLHttpRequest) {
		// code for IE7+, Firefox, Chrome, Opera, Safari
		xmlhttp=new XMLHttpRequest();
	  } else { // code for IE6, IE5
		xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
	  }
	  xmlhttp.onreadystatechange=function() {
		if (this.readyState==4 && this.status==200) {
            document.getElementById('content01').innerHTML =  this.responseText;
		  }
	  }

    xmlhttp.open("GET", "php/getcontent.php?q1=chapter12intro", true);
xmlhttp.send();
</script>

<script>
 $.ajax({
		type: "GET",
		url: "php/getcourse.php",
		success: function(data){
			document.getElementById('txtCourse').innerHTML = data;
			return;
		}
	});
</script>
        <script>
            var accounttype = "";
            $.ajax({
                type: "GET",
                url: "php/getaccounttype.php",
                success: function(data){
                    accounttype = data;
                    if (accounttype=="Teacher") {
                        document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarteacher.html?v=1.1'></div>";
                        w3.includeHTML();
                    }
                    else if (accounttype=="TA")
					{
						document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarta.html?v=1.1'></div>";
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
</body>

</html>