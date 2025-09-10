<?php
	 
require("../login/common.php");

	 $sql = 'load data local infile "/Users/iainhunter/Downloads/users.csv"
        into table test fields terminated by ","
        optionally enclosed by "\""
        lines terminated by "\n"';

mysql_query($sql) or die(myqsl_error());
	 
?>