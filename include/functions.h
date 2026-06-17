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

  // String payloadString = (const char *)payload;
  // Serial.print("payloadString= ");
  // Serial.println(payloadString);

  if (type == WStype_BIN)
  {
    PurkynkaLed_setColor decoded = PurkynkaLed_setColor_init_zero;
    pb_istream_t istream = pb_istream_from_buffer(payload, welength);
    pb_decode(&istream, &PurkynkaLed_setColor_msg, &decoded);

    fill_solid(leds, TOTAL_LEDS, CRGB(decoded.R, decoded.G, decoded.B));
    FastLED.show();
    
    HexDump(Serial, payload, welength);
    Serial.println(decoded.R);
    Serial.println(decoded.G);
    Serial.println(decoded.B);
    Serial.println();
    
    //Serial.println(LEDonoff);
  }
}