$(document).ready(function() {
  $('#submit').click(function () {
    $.ajax({
      type:"GET",
      url:"sample1.json",
      dataType:"json",
      success: function (data) {
        var SampleFileMessage="<ul>";
        $.each(data, function(i,n){
          SampleFileMessage+="<li>"+n["optiontext"]+"</li>";
        });
        SampleFileMessage+="</ul>";
        $('#message').append(SampleFileMessage);
      }
    });
    return false;
  });
})