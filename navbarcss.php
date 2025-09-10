<!DOCTYPE html>

<style>

    
nav menuitem {
   margin:0;
   padding:0;
   position:relative;
   display:block;
   opacity:0;
   cursor:pointer;
}

nav menuitem > menu {
   position: absolute;
   pointer-events:none;
       margin:0;
   padding:0;
    
}
nav > menu { display:flex; }

nav > menu > menuitem { pointer-events: all; opacity:1; }
menu menuitem a { white-space:nowrap; display:block; }
   
menuitem:hover > menu {
   pointer-events:initial;
       margin:0;
   padding:0;
}
menuitem:hover > menu > menuitem,
menu:hover > menuitem{
   opacity:1;
       margin:0;
   padding:0;
}
nav > menu > menuitem menuitem menu {
   transform:translateX(100%);
   top:0; right:0;
       margin:0;
   padding:0;
}
/* User Styles Below Not Required */

nav { 
   margin:0;
   padding:0;

   z-index: 99999; 
	position: absolute; 
	top: 136px;

}

nav a {
   margin:0;
   font-size: 18px;
   text-decoration:none;
   min-width:190px;
   transition: background 0.5s, color 0.5s, transform 0.5s;
   padding:7px 7px;
   box-sizing:border-box;
   border-radius:0px;
   box-shadow: 0px 0px 0px rgba(0, 0, 0, 0.5);
   position:relative;
}

nav a:hover:before {
   content: '';
   top:0;left:0;
   position:absolute;
   background:rgba(0, 0, 0, 0.2);
   width:100%;
   height:100%;
}

nav > menu > menuitem > a + menu:after{
   content: '';
   position:absolute;
   border:0px solid transparent;
   border-top: 0px solid white;
   left:12px;
   top: -40px;  
}
nav menuitem > menu > menuitem > a + menu:after{ 
   content: '';
   position:absolute;
   border:0px solid transparent;
   border-left: 10px solid white;
   top: 10px;
   left:-180px;
   transition: opacity 0.6, transform 0s;
}

nav > menu > menuitem > menu > menuitem{
   transition: transform 0.3s, opacity 0.3s;
   transform:translateY(120%);
   opacity:0;
}
nav > menu > menuitem:hover > menu > menuitem,
nav > menu > menuitem.hover > menu > menuitem{
   transform:translateY(0%);
   opacity: 1;
}

menuitem > menu > menuitem > menu > menuitem{
   transition: transform 0.3s, opacity 0.3s;
   transform:translateX(95px) translateY(0%);
   opacity: 0;
} 
menuitem > menu > menuitem:hover > menu > menuitem,  
menuitem > menu > menuitem.hover > menu > menuitem{  
   transform:translateX(0) translateY(0%);
   opacity: 1;
}

    
.cells {
   background:#ffffff;
   color:#194759;
}
    
.cells a:link{
   background:#ffffff;
   color:#194759;
}
  
    .cells a:visited{
   background:#ffffff;
   color:#194759;
}

</style>


<script>
// For the thumbnail demo! :]

var count = 1
setTimeout(demo, 500)
setTimeout(demo, 700)
setTimeout(demo, 900)
setTimeout(reset, 2000)

setTimeout(demo, 2500)
setTimeout(demo, 2750)
setTimeout(demo, 3050)


var mousein = false
function demo() {
   if(mousein) return
   document.getElementById('demo' + count++)
      .classList.toggle('hover')
   
}

function demo2() {
   if(mousein) return
   document.getElementById('demo2')
      .classList.toggle('hover')
}

function reset() {
   count = 1
   var hovers = document.querySelectorAll('.hover')
   for(var i = 0; i < hovers.length; i++ ) {
      hovers[i].classList.remove('hover')
   }
}

document.addEventListener('mouseover', function() {
   mousein = true
   reset()
})
    
var accounttype = <?php htmlentities($_SESSION['user']['Account_Type'], ENT_QUOTES, 'UTF-8');?>;
    console.log("Account Type: " + accounttype);

    
</script>

<nav>
		<menu>
            <menuitem id="demo1">
				<a>Chapters</a>
				<menu>
				    <menuitem class="cells"><a href="forces.php">1. Forces</a></menuitem>
                    <menuitem class="cells"><a href="linearkinematics.php">2. Linear Kinematics</a></menuitem>
                    <menuitem class="cells"><a href="projectile.php">3. Projectile Motion</a></menuitem>
                    <menuitem class="cells"><a href="linearkinetics.php">4. Linear Kinetics</a></menuitem>
                    <menuitem class="cells"><a href="workenergy.php">5. Work &amp; Energy</a></menuitem>
                    <menuitem class="cells"><a href="centerofmass.php">6. Torques &amp; Center of Mass</a></menuitem>
                    <menuitem class="cells"><a href="jointactions.php">7. Joint Actions</a></menuitem>
                    <menuitem class="cells"><a href="angularkinematics.php">8. Angular Kinematics</a></menuitem>
                    <menuitem class="cells"><a href="angularkinetics.php">9. Angular Kinetics</a></menuitem>
                    <menuitem class="cells"><a href="fluids.php">10. Fluid Mechanics</a></menuitem>
                    <menuitem class="cells"><a href="musclemechanics.php">11. Muscle Mechanics</a></menuitem>
                    <menuitem class="cells"><a href="emg.php">12. Electromyography</a></menuitem>
                    <menuitem class="cells"><a href="application.php">13. Biomechanics Applied</a></menuitem>
                    <menuitem class="cells"><a href="injurymechanics.php">14. Injury Mechanics</a></menuitem>
                    <menuitem class="cells"><a href="glossary.php">Glossary</a></menuitem>
                    <menuitem class="cells"><a href="extraproblems.php">Sample Problems</a></menuitem>
                    <menuitem class="cells"><a href="equationsheet362.pdf">Equation Sheet</a></menuitem>
				</menu>
			</menuitem>

			<menuitem id="demo2">
				<a>Video Lectures</a>
				<menu>
               <menuitem class="cells">
                  <a>1. Forces &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=36cdffaa-1237-4a84-8a8d-a9e5011601a9">Forces</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=9d778845-b71c-4148-8344-a9e5011adad4">Friction</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=fb5c6321-9d30-4f4a-b565-a9e5011f8f09">Resultants</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>2. Linear Kinematics &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=b7d18255-1428-4f80-ba90-aa020145a316">Part 1</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=dbbc11e4-6501-427f-9dd3-aa02014b14f8">Part 2</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>3. Projectile Motion &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=e25e5f5d-5458-4188-b8de-aa020154f6ec">Part 1</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=d1991a6e-9de3-4ba4-a79a-aa03013de6da">Part 2</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>4. Linear Kinetics &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=da40b2f8-6440-43ae-a014-aa02015fb0bd">Momentum</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=00ad9841-b12c-483c-9b87-aa180156a275">Impulse</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=13ffa4e4-92cd-4086-b7b0-aa180150db76">Motion</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>5. Work/Energy &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=5f505581-4800-4f31-9e5a-aa180160b65f">Part 1</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=7b4a9e9d-b8e6-44a2-b057-aa18016693ef">Part 2</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>6. Torques &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=4d080ae9-476f-41ee-8dae-aa530156a280">Torques</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=d85c4a18-d73e-4a42-8ebc-aa53015cf60c">Moment Arms</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=bbb902ff-f0e0-4517-a4ac-aa5301600ed3">Center of Mass</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=103b0ae6-757e-48cd-b707-aa69014b30cc">7. Joint Actions</a></menuitem>

               <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=8e1904ce-19ae-449c-b8e4-aa69014f6e3c">8. Angular Kinematics</a></menuitem>

               <menuitem class="cells">
                  <a>9. Angular Kinetics &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=f78f3435-8327-40ce-9fe9-aa690154d359">Part 1</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=94a02be9-f8e8-436c-a9ef-aa69015c83c5">Part 2</a></menuitem>
                  </menu>  
               </menuitem>

               <menuitem class="cells">
                  <a>10. Fluid Mechanics &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=3ed86e63-9a43-4634-b2ec-aa79014cd177">Buoyancy &amp; Drag</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=a5f85050-01c3-425a-a154-aa79015334fd">Application</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=28ec9d04-e8c6-4fbc-9701-aa790158e770">Lift</a></menuitem>
                  </menu>  
               </menuitem>


               <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=cf0a1e44-a315-481b-aae9-aa79015d73a9">11. Muscle Mechanics</a></menuitem>

               <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=5d0c566e-aac2-4a1f-b2d9-aa8e00fdacf2">12. Electromyography</a></menuitem>

               <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=614d94bc-09d2-4c46-9272-aa8e010184ac">13. Biomechanics Applied</a></menuitem>

               <menuitem class="cells">
                  <a>14. Injury Mechanics &#9658;</a>
                  <menu>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=25933611-f976-425c-8127-aa7d0112adb7">Part 1</a></menuitem>
                     <menuitem class="cells"><a href="https://byu.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=2d8e7dfc-78f0-40c7-8260-aa7d011bcc82">Part 2</a></menuitem>
                  </menu>  
               </menuitem>

				</menu>
			</menuitem>


         <menuitem>				
            <a>Video Quizzes</a>
				<menu>
				    <menuitem class="cells"><a href="vidlessonlongjump.php"><b>Linear Kinematics:</b> Long Jump</a></menuitem>
                    <menuitem class="cells"><a href="vidlessonusain.php"><b>Linear Kinematics:</b> Sprinting</a></menuitem>
                    <menuitem class="cells"><a href="vidlessonshot.php"><b>Projectile Motion:</b> Shot Put</a></menuitem>
                    <menuitem class="cells"><a href="vidlessonstart.php"><b>Linear Kinetics:</b> Race Start</a></menuitem>
                    <menuitem class="cells"><a href="vidlessonpolevault.php"><b>Work Energy:</b> Pole Vault</a></menuitem>
                    <menuitem class="cells"><a href="vidlessonhighjump.php"><b>Center of Mass:</b> High Jump</a></menuitem>
                    <menuitem class="cells"><a href="vidlesson5speeds.php"><b>Angular Kinetics:</b> Running</a></menuitem>
                    <menuitem class="cells"><a href="vidlessongymnastspin.php"><b>Angular Kinetics:</b> Gymnast</a></menuitem>
				</menu>
			</menuitem>

         <menuitem>				
            <a>Biomechanics Links</a>
				<menu>
				    <menuitem class="cells"><a href="http://www.asbweb.org/">American Society of Biomechanics</a></menuitem>
                    <menuitem class="cells"><a href="https://isbweb.org/">International Society of Biomechanics</a></menuitem>
                    <menuitem class="cells"><a href="https://isbs.org/">International Society of Biomech in Sports</a></menuitem>
                    <menuitem class="cells"><a href="http://biomch-l.isbweb.org/">Biomechanics Forum</a></menuitem>
                    <menuitem class="cells"><a href="http://www.jbiomech.com/">Journal of Biomechanics</a></menuitem>
                    <menuitem class="cells"><a href="http://journals.humankinetics.com/journal/jab">Journal of Applied Biomechanics</a></menuitem>
                    <menuitem class="cells"><a href="https://isbs.org/about-us/journal">Sports Biomechanics</a></menuitem>
				</menu>
			</menuitem>


         <menuitem>				
            <a>Account</a>
				<menu>
                    <menuitem class="cells"><a href="completedproblems.php">Completed Problems</a></menuitem>
                    <menuitem class="cells"><a href="http://biomechanics.byu.edu/onlinebook/survey.php">Survey</a></menuitem>
					<menuitem class="cells"><a href="colors.php">Color Scheme</a></menuitem>
                    <menuitem class="cells"><a href="login/logout.php" class="dropdown-toggle" role="button" aria-expanded="false">Sign Out</a></menuitem>
				</menu>
			</menuitem>

		</menu>
	</nav>
