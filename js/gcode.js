function sendGcode() {
  var url = printerUrl(printerIp, "/printer/gcode/script?script=" + $("#gcode-input").val())
  $("#gcode-input").val("");

  $.post(url, function(data){
  });
}

$(document).ready(function() {
  $(document).on("click", "#gcode-send", function(e){
    sendGcode();
  });


  $("#gcode-input").bind("enterKey",function(e){
    sendGcode();
  });


  $("#gcode-input").keyup(function(e){
    if(e.keyCode == 13){
      $(this).trigger("enterKey");
    }
  });
});
