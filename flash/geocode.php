<?
$handle = fopen("http://maps.google.com/maps/geo?q=".urlencode($_GET["q"])."&key=yourGoogleAPIKeyHere&output=csv", "r");
$contents = '';
while (!feof($handle)) {
  $contents .= fread($handle, 8192);
}
fclose($handle);

$a = explode(",", $contents); 
echo "a=".$a[2]."&b=".$a[3];
?>