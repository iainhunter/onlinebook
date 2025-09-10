<?php
                require("../login/common.php");
                include ("../ChromePhp.php");

                header("Content-type: text/css; charset: UTF-8");
                if(empty($_SESSION['user']))
    {
        header("Location: ../login/login.php");
        die("Redirecting to ../login/login.php");
    }

                ////ChromePhp::log($_SESSION['user']['Username']);
                $tmpuser = ($_SESSION['user']['Username']);
                $query = "SELECT Colors FROM Users WHERE Username = '" . $tmpuser . "'";

                try
    {
        // These two statements run the query against your database table.
        $stmt = $db->prepare($query); 
        $stmt->execute();
    }
    catch(PDOException $ex)
    {
        // Note: On a production website, you should not output $ex->getMessage().
        // It may provide an attacker with helpful information about your code.
        die("Failed to run query: " . $ex->getMessage());
    }
    // Finally, we can retrieve all of the found rows into an array using fetchAll
    $rows = $stmt->fetchAll();
    foreach($rows as $row):
                                if ($row["Colors"] <> "") {
                                                $headerColor = $row["Colors"];
                                }
    endforeach;
                list($textColor, $headerColor, $Color1, $headerTextColor, $bodyColor) = explode(",", $row['Colors']);
                $headerColor = $headerColor;
?>

body {
                color: <?php echo $textColor; ?>;
                background-color: <?php echo $bodyColor; ?>;
                text-align: left;
                font-family: 'Roboto', sans-serif;
               margin: 0;
}

* {
    box-sizing: border-box;
}

@import "@material/form-field/mdc-form-field";
@import "@material/radio/mdc-radio";

.HeaderTitle {
                color: <?php echo $headerTextColor; ?>;
                font-size: 52px;
                margin: 17px;
}

h3 { margin: 5px;
margin-top: 30px;}

h4 {  margin-top: 0px; }

.item1 {
  grid-area: header;
  max-width: 1290px;
  min-height: 200px;
  grid-area: header;
  background-color: <?php echo $headerColor; ?>;
  color: <?php echo $bodyColor; ?>;
  grid-gap: 0px;
  padding: 0px;
  text-align: left;
  font-size: 28px;
}
.item2 { grid-area: column1; }
.item3 { grid-area: column2; }
.item4 { grid-area: column3; }
.item5 {
  grid-area: footer;
  background-color: <?php echo $bodyColor; ?>;
  padding: 0px;
  text-align: center;
}

.grid-container {
  display: grid;
  grid-template-areas:
    'header header header'
    'column1 column2 column3'
    'footer footer footer';
  grid-gap: 10px;
  padding: 10px;
}



/*   Solved Box     */
.solvedBox {
                padding: 4px;
                margin: 2px;
                max-width: 150px;
                border: 0px;
                font-size: 16px;
}



/*    New NavBar     */
/*Strip the ul of padding and list styling*/
ul.nav {
    list-style-type:none;
    margin:0;
    padding:0;
    position: absolute;
                z-index: 51;
}
/*Create a horizontal list with spacing*/
li.nav {
    display:inline-block;
    float: left;
                vertical-align: middle;
}
/*Style for menu links*/
li.nav a {
    display:block;
    min-width:200px;
    height: 33px;
                line-height: 33px;
    text-align: center;
    font-size: 16px;
    color: <?php echo $bodyColor; ?>;
    background: <?php echo $headerColor; ?>;
    text-decoration: none;
}
/*Hover state for top level links*/
li.nav:hover a {
    background: <?php echo $textColor; ?>;
}
/*Style for dropdown links*/
li.nav:hover ul.nav a {
    background: #f2f2f2;
    color: <?php echo $textColor; ?>;
    min-height: 33px;
    line-height: 33px;
}
/*Hover state for dropdown links*/
li.nav:hover ul.nav a:hover {
    background: <?php echo $Color1; ?>;
    color: #fff;
}
/*Hide dropdown links until they are needed*/
li.nav ul.nav {
    display: none;

}
/*Make dropdown links vertical*/
li.nav ul.nav li.nav {
    display: block;
                vertical-align: middle;
    float: none;
}
/*Display the dropdown on hover*/
ul li a:hover + .nav.hidden, .nav.hidden:hover {
    display: block;
}
/*Prevent text wrapping
li.nav ul.nav li.nav a {
    width: auto;
    min-width: 100px;
    padding: 0px;
}*/
/*Display the dropdown on hover*/
ul li a:hover + .nav, .nav:hover {
    display: block;
}
