/*
 
Shows weather forecast in element.
Requires gwproxy.php to be present on webserver
container is a jQuery element or selector
locale and location are strings.
location could be whatever google accepts like
'New York' or ',,,22500000,31000000' to get weather for lat=22.5 and long=31
 
*/
 
function showWeather(container,location,locale){
 
        $(container).text('Please wait. Loading weather...');
 
        $.get( 'gwproxy.php?weather=' + encodeURI(location) + '&hl='+encodeURI(locale), function(xml) {
 
                function addForecastDiv( day, condition, temp, icon ){
 alert(day);
 
                        daydiv = $("<div class='day'></div>");
                        daydiv.append( "<img src='../../Online Book/js/" + icon + "' />" );
                        daydiv.append( "<div class='name'>" + day + "</div>" );
                        daydiv.append( "<p class='condition'>" + condition + "</p>" );
                        daydiv.append( "<p class='temp'>" + temp + "</p>");
                        $(container).append(daydiv);
 
                }
 
                $(container).text('');
 
                var t_unit = '°F';
 
                if( $(xml).find('forecast_information').find('unit_system').attr('data') == 'SI' )
                        t_unit = '°C';
 
                addForecastDiv(
                        'Now',
                        $(xml).find('current_conditions').find('condition').attr('data') + '<br/>' +
                        $(xml).find('current_conditions').find('humidity').attr('data') + '<br/>' +
                        $(xml).find('current_conditions').find('wind_condition').attr('data'),
                        $(xml).find('current_conditions').find('temp_f').attr('data') + '°F, ' +
                        $(xml).find('current_conditions').find('temp_c').attr('data') + '°C',
                        $(xml).find('current_conditions').find('icon').attr('data')
                );
 
                $(xml).find('forecast_conditions').each(function(){
                        addForecastDiv(
                                $(this).find('day_of_week').attr('data'),
                                $(this).find('condition').attr('data'),
                                $(this).find('low').attr('data') + t_unit + ' - ' +
                                $(this).find('high').attr('data') + t_unit,
                                $(this).find('icon').attr('data')
                        );
                });
 
        },'xml');
 
}