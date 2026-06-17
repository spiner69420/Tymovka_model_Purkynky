#include "hexdump.h"

#include "led.pb.h"
#include "pb_encode.h"
#include "pb_decode.h"

//=======================================
// handle function: send webpage to client
//=======================================
void webpage()
{
  server.send(200, "text/html", webpageCode);
}
//=====================================================
// function process event: new data received from client
//=====================================================
void webSocketEvent(uint8_t num, WStype_t type, uint8_t *payload, size_t welength)
{

  String payloadString = (const char *)payload;
  Serial.print("payloadString= ");
  Serial.println(payloadString);

  if (type == WStype_BIN)
  {
    PurkynkaLed_all decoded = PurkynkaLed_all_init_zero;
    pb_istream_t istream = pb_istream_from_buffer(payload, welength);
    pb_decode(&istream, &PurkynkaLed_all_msg, &decoded);

    HexDump(Serial, payload, welength);

    Serial.println();
    
    if (decoded.which_payload == PurkynkaLed_all_msg1_tag)
    {
      // Serial.println("R: " + decoded.payload.msg1.R);
      // Serial.println("G: " + decoded.payload.msg1.G);
      // Serial.println("B: " + decoded.payload.msg1.B);
      // Serial.println();
      enableEffect = false;
      fill_solid(leds, TOTAL_LEDS, CRGB(decoded.payload.msg1.R, decoded.payload.msg1.G, decoded.payload.msg1.B));
      FastLED.show();
    }
    else if (decoded.which_payload == PurkynkaLed_all_msg2_tag)
    {
      Serial.println(decoded.payload.msg2.action);
    }

    // Serial.println(LEDonoff);
  }
}