#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <WebSocketsServer.h>

#include <ArduinoLog.h>

#include "pb_encode.h"
#include "pb_decode.h"
#include "led.pb.h"

#include "webpage.h"

#include <FastLED.h>
#define TOTAL_LEDS 859

#define LOG_LEVEL LOG_LEVEL_VERBOSE

CRGB leds[TOTAL_LEDS];

const char *ssid = "Krutidrap";
const char *password = "daniel2008";

#define LED LED_BUILTIN

WebServer server(80);
WebSocketsServer webSocket = WebSocketsServer(81);

uint8_t buffer[256];

unsigned long previousMillis = 0;
const long interval = 3000;

bool enableEffect = false;
#include "html_page.h"
#include "functions.h"

uint8_t gHue = 0;
#include "effects.h"

void setup()
{

  Serial.begin(115200);

  Log.begin(LOG_LEVEL, &Serial);

  pinMode(LED, OUTPUT);

  Serial.print("Connecting....: ");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED)
  {
    Serial.print(".");
    delay(500);
  }
  WiFi.mode(WIFI_STA);
  Serial.println();
  Serial.print("Local IP: ");
  Serial.println(WiFi.localIP());

  FastLED.setMaxPowerInVoltsAndMilliamps(5, 20000);
  FastLED.setBrightness(100);

  FastLED.addLeds<WS2812B, 0, GRB>(leds, 0, 115).setCorrection(TypicalLEDStrip);  // budova 2 1. patro
  FastLED.addLeds<WS2812B, 1, GRB>(leds, 115, 99).setCorrection(TypicalLEDStrip); // budova 2 2. patro

  FastLED.addLeds<WS2812B, 3, GRB>(leds, 115 + 99, 123).setCorrection(TypicalLEDStrip);                        // budova 1 1. patro
  FastLED.addLeds<WS2812B, 2, GRB>(leds, 115 + 99 + 123, 128).setCorrection(TypicalLEDStrip);                  // budova 1 2. patro
  FastLED.addLeds<WS2812B, 4, GRB>(leds, 115 + 99 + 123 + 128, 132).setCorrection(TypicalLEDStrip);            // budova 1 3. patro
  FastLED.addLeds<WS2812B, 5, GRB>(leds, 115 + 99 + 123 + 128, 134).setCorrection(TypicalLEDStrip);            // budova 1 4. patro
  FastLED.addLeds<WS2812B, 21, GRB>(leds, 115 + 99 + 123 + 128 + 134, 91 + 37).setCorrection(TypicalLEDStrip); // budova 1 5. patro 1. část
  // FastLED.addLeds<WS2812B,22, GRB>(leds, 115+99+123+128+134+91, 37).setCorrection(TypicalLEDStrip); //budova 1 5. patro 2. část

  // FastLED.addLeds<WS2812, DATA_PIN, GRB>(leds, NUM_LEDS).setRgbw(RgbwDefault());

  server.begin();
  initSvelteStaticFiles(&server);

  webSocket.begin();
  webSocket.onEvent(webSocketEvent);
  fill_solid(leds, TOTAL_LEDS, 0xffff40);
  FastLED.show();
}

void loop()
{
  webSocket.loop();
  server.handleClient();

  if (enableEffect == true)
  {
    /* code */
  }
  
  // FastLED.delay(10);
  //  encoded_msg.led = LEDonoff;
  //  pb_ostream_t ostream = pb_ostream_from_buffer(buffer, sizeof(buffer));
  //  if (!pb_encode(&ostream, &led_ledOnOff_msg, &encoded_msg))
  //  {
  //    Log.errorln("Encode failed: %s", PB_GET_ERROR(&ostream));
  //  }

  // webSocket.broadcastBIN(buffer, ostream.bytes_written);
}
