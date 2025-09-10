<?php
 
/**
Simple CURL Proxy for google weather service to be used with AJAX
**/
 
// secret Google API params
$weather = (@$_GET['weather']?$_GET['weather']:'New York');
$hl = (@$_GET['hl']?$_GET['hl']:'en');
 
$session = curl_init('http://www.google.com/ig/api?weather='.urlencode($weather).'&hl='.urlencode($hl));
 
//we will need header to convert encoding
curl_setopt( $session, CURLOPT_HEADER, true );
curl_setopt( $session, CURLOPT_RETURNTRANSFER, true );
 
$response = curl_exec($session);
$curl_info = curl_getinfo($session);
 
// split response into header and content
$headers_size = $curl_info[header_size];
$headers = substr($response, 0, $headers_size);
$content = substr($response, $headers_size);
 
// search for encoding in headers
$e_start = strpos( $headers, "charset=" );
$e_end = strpos( $headers, "\n", $e_start + 1 );
$encoding = substr( $headers, $e_start+8, $e_end-$e_start-9 );
 
// we convert encoding to UTF8 to avoid problems in javascript
header('Content-Type: text/xml; charset=UTF-8');
echo mb_convert_encoding( $content, 'UTF-8', $encoding );
 
curl_close( $session );
 
?>