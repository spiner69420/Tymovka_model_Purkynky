//=====================
//HTML code for webpage
//=====================
const char webpageCode[] PROGMEM =
R"=====(
<!DOCTYPE HTML>
<html>
<head>
  <title>Pičo Web Server</title>
</head>
<!-------------------------------C S S------------------------------>
<style>
  #btn
  {
    display: inline-block;
    text-decoration: none;
    background: #8CD460;
    color: rgba(255,255,255, 0.80);
    font-weight: bold;
    font: 60px arial, sans-serif;
    width: 150px;
    height: 150px;
    line-height: 150px;
    border-radius: 50%;
    text-align: center;
    vertical-align: middle;
    overflow: hidden;
    box-shadow: 0px 0px 0px 8px #8CD460;
    border: solid 2px rgba(255,255,255, 0.47);
    transition: 0.5s;
  }
  body {text-align:center; font-family:"Calibri"; background-color:rgba(0, 3, 8, 0.26)}
  h1   {color: rgba(0, 0, 255, 0.87); font-size: 50px;}
</style>
<!------------------------------H T M L----------------------------->
<body>
   <h1>P Í Č O<br>WebSocket Server</h1>
   <a href="#" id="btn" ONCLICK='button()'> </a>
<!-----------------------------JavaScript--------------------------->
  <script src="https://cdn.jsdelivr.net/npm/protobufjs@7.2.5/dist/protobuf.min.js"></script>
  <script>
     // Define the protobuf message type matching led.proto
     const LedOnOff = new protobuf.Type("ledOnOff").add(new protobuf.Field("led", 1, "bool"));
     const root = new protobuf.Root().define("led").add(LedOnOff);

     InitWebSocket()
     function InitWebSocket()
     {
       websock = new WebSocket('ws://'+window.location.hostname+':81/'); 
       websock.binaryType = "arraybuffer"; // Set binary type for protobuf
       websock.onmessage = function(evt)
       {
          // Decode the protobuf message
          const buffer = new Uint8Array(evt.data);
          const decodedMessage = LedOnOff.decode(buffer);
          
          console.log("Received buffer:", buffer);
          console.log("Decoded protobuf message:", decodedMessage);
          
          document.getElementById('btn').innerHTML = decodedMessage.led ? 'ON' : 'OFF';
          if(decodedMessage.led)
          {
            document.getElementById('btn').style.background='#FF0000';
            document.getElementById('btn').style["boxShadow"] = "0px 0px 0px 8px #FF0000";
          }
          else
          {
            document.getElementById('btn').style.background='#111111';
            document.getElementById('btn').style["boxShadow"] = "0px 0px 0px 8px #111111";
          }
       }
     }
     //-------------------------------------------------------------
     function button()
     {
        let isLedOn = false;
        if(document.getElementById('btn').innerHTML == 'ON')
        {
          isLedOn = false; // Toggle to OFF
        } else {
          isLedOn = true;  // Toggle to ON
        }

        // Create and encode the protobuf message
        const message = LedOnOff.create({ led: isLedOn });
        const buffer = LedOnOff.encode(message).finish();
        
        websock.send(buffer);
     }
  </script>
</body>
</html>
)=====";