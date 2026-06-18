/*
TO-DO {
    better text handling for buttons

    room IDs

     stůl 7.5mmx20mm šrouby
}
*/


//getting elements from html
const HEX_INPUT = document.getElementById("hexInput");
const SAVE_COLOR = document.getElementById("saveColor");
const DELETE_BUTTON = document.getElementById("deleteColor");
const COLOR_PRESET_GRID = document.getElementById("defaultColorGrid");
const INPUT_TIME_BOX = document.getElementById("inputBox");
const TIME_INPUT = document.getElementById("timeInput");
const DROP_DOWN = document.getElementById("dropdown");
const TIME_BROWSER = document.getElementById("timeBrowser");
const SAVE_TIME = document.getElementById("saveTime");
const STATE_BUTTON = document.getElementById("state");
const FLOORS = [document.getElementById("firstFloor"), document.getElementById("secondFloor"), document.getElementById("thirdFloor"), document.getElementById("fourthFloor"), document.getElementById("fifthFloor")];
const FLOOR_BUTTONS = [document.getElementById("buildSel1"), document.getElementById("buildSel2"), document.getElementById("buildSel3"), document.getElementById("buildSel4"), document.getElementById("buildSel5")];
const SELECT_ALL = document.getElementById("selectAll");
const DESELECT_ALL = document.getElementById("deselectAll");
const INVERT_SELECTION = document.getElementById("invertSelection");
const ACCEPT = document.getElementById("accept");

const TIME_MULTIPLIER = [67, 26, 89, 20, 19, 74, 31, 58, 92, 14, 47, 63, 28, 85, 36, 51, 77, 22, 94, 40, 18, 69, 33, 57, 81, 24, 73, 46, 88, 12]; //multipliers for animation times
const ANIMATION_NAME = ["time", "space", "bigger", "trigger", "minor", "shadow", "pulse", "flash", "twist", "glow", "shift", "bounce", "slide", "flicker", "drift", "ripple", "crash", "spark", "zoom", "rotate", "wave", "stretch", "shrink", "blur", "snap", "float", "shake", "warp", "echo", "storm"]; //animation list for now filled with temp values
const DEFAULT_COLOR = "#FFFFFF"; //will load current color from mc
const DEFAULT_COLOR_PRESETS = ["#DC143C", "#FF0000", "#FF4500", "#FF7F00", "#FF8C00", "#FFD700", "#FFFF00", "#BFFF00", "#ADFF2F", "#00FF00", "#00FF7F", "#20B2AA", "#00CED1", "#00FFFF", "#1E90FF", "#007FFF", "#0000FF", "#4B0082", "#8B00FF", "#FF00FF", "#FF1493"]; //list of preselected saved colors
const ALLOWED_CHARACTERS_HEX = /^[#0-9A-F]+$/i; //used to check if it is a valid hex
const ALLOWED_CHARACTERS_TIME = /^[#0-9:]+$/i; //used to check valid characters for time
const TIMES = SunCalc.getTimes(new Date(), 49.207, 16.604); //gets sunset and sunrise for the location of the school
const OPTIONS_FUNC = [TIMES.sunrise.getHours() + ':' + TIMES.sunrise.getMinutes(), TIMES.sunset.getHours() + ':' + TIMES.sunset.getMinutes()]; //gets current sun rise and sun set times
const OPTIONS = ["Východ slunce", "Záchod slunce"];
const ROOMS_BY_FLOORS = {
    0: ["D12", "D61", "D62", "D63", "D64", "D65", "D65A", "D66", "D67", "kabinet 9", "kabinet 10", "kabinet 11", "WC", "chodba k jídelně", "dílna údržby", "jídelna", "kantýna", "mystery room", "ošetřovna", "sborovna 1", "sborovna 3", "spodní schody", "strojovna vzduchotechniky", "studovna", "vzduchotechnika", "šatna 1", "šatna 2", "šatny (idk ty vedle mystery roomky)", "šatny chodba", "šatny vedle vchodu", "tělocvična", "údržba", "údržba (kabinet)", "vstupní hala", "vzduchotechnika", "zadní schody"],
    1: ["U1", "U2", "U3", "U5", "U7", "U8", "U9", "U10", "U11", "U12", "U13", "U14", "U24", "U26", "U27", "U28", "U29", "U30", "U31", "U32", "U33", "U34", "U35", "U36", "U37", "U38", "U38B", "kabinet 103", "kabinet 107", "kabinet 108", "kabinet 202", "kabinet 205", "kabinet 220", "kabinet 225", "kabinet 228", "kabinet 231", "WC", "WC", "WC", "chodba", "nářaďovna + sklad lyží", "pingpong", "posilovna", "sklad učebnic", "výchovná poradkyně"],
    2: ["U15", "U16", "U17", "U18", "U19", "U20", "U21", "U22", "U23", "U25", "kabinet 318", "kabinet 319", "kabinet 321", "kabinet 325", "kabinet 329", "WC", "WC", "chodba", "kanceláře xxx", "ředitelna", "sborovna 2", "sekretariát", "správce budov", "zasedací místnost"],
    3: ["U39", "U40", "U41", "U42", "U43", "U44", "U45", "U46", "U47", "U48", "U49", "kabinet 403", "kabinet 411", "kabinet 417", "kabinet 420", "kabinet 422", "kabinet 426", "kabinet 428", "kabinet 430", "kabinet 432", "WC", "WC", "chodba", "skleník", "technici (Čížkovo doupě)"],
    4: ["U50", "U51", "U52", "U53", "U54", "U55", "U56", "U57", "U58", "U59", "U60", "kabinet 508", "kabinet 513", "kabinet 553", "WC", "WC", "aula", "chodba", "krček", "technická místnost"]
};
const PROTO_SOURCE = `
syntax = "proto3";

package PurkynkaLed;

message setColor {
    int32 R = 1;
    int32 G = 2;
    int32 B = 3;
    repeated int32 index = 4;
}

message setAction {
    int32 action = 1;
    int32 speed = 2;
    repeated int32 index = 3;
}

message all {
    oneof payload {
        setColor msg1 = 1;
        setAction msg2 = 2;
    }
}
`;

var ADDED_COLOR_PRESETS = []; //will be filled with created color presets
var customColorPresets = []; //add buttons here so we can set them to created color
var previousColor;
var button;
var selectedTimeOption = false; //controls if 
var nextState = true; //true = zapnout, false = vypnout
var savedTimes = []; //will contain timed actions (for now on/off)
var lastFloor = FLOORS[0]; //is used to change floors for room selection
var protobuffMessage, setColor, setAction; //create variables for protobuf messeges 
var num = 0;

DROP_DOWN.style.display = "none";
HEX_INPUT.value = DEFAULT_COLOR; //default color eventually will be the current color of the LEDs

for (var i = 1; i < 5; i++) {FLOORS[i].style.display = "none";}

let ws = new WebSocket('ws://'+window.location.hostname+':81/'); 
ws.binaryType = "arraybuffer"; // Set binary type for protobuf

ws.onopen = () => { //temp
    console.log("Ready to send commands");
};

ws.onmessage = (event) => {
    // e.g. device confirms state change, or sends current LED status
    const data = new Uint8Array(event.data);
    const msg = setColor.decode(data);
    console.log("Device says:", msg);
};

ws.onerror = (err) => console.error("WS error:", err);
ws.onclose = () => console.log("Connection closed"); //temp

function initProto() {
    protobuffMessage = protobuf.parse(PROTO_SOURCE).root;
    all = protobuffMessage.lookupType("PurkynkaLed.all");
}

function sendSetColor(r, g, b, indices, ws) { //im stupid :)
    const payload = {msg1:{R: r, G: g, B: b, index: indices}};

    const errMsg = all.verify(payload);
    if (errMsg) throw new Error(errMsg);

    const message = all.create(payload);
    const buffer = all.encode(message).finish(); // Uint8Array
    
    ws.send(buffer); // binary WebSocket frame
    console.log(buffer);
}

function sendSetAction(action, speed, indices, ws) {
    const PAYLOAD = {msg2:{action, speed, index: indices}};

    const ERRMSG = all.verify(PAYLOAD);
    if (ERRMSG) throw new Error(ERRMSG);

    const MESSAGE = all.create(PAYLOAD);
    const BUFFER = all.encode(MESSAGE).finish(); // Uint8Array

    ws.send(BUFFER); // binary WebSocket frame
    console.log(BUFFER);
}

function applyColor(event) { //pressing button sets color for input and color wheel from saved colors
    HEX_INPUT.value = event.target.value;
    colorPicker.color.hexString = HEX_INPUT.value;
    changeColor(HEX_INPUT.value);
}

function setColorPreset() { //set color preset to selected color
    for (var i = 0; i < 14; i++) {
        button = customColorPresets[i];
        if (this.id == i && (ADDED_COLOR_PRESETS.includes(HEX_INPUT.value) || DEFAULT_COLOR_PRESETS.includes(HEX_INPUT.value))) {alert("Tato barva je již uložená!");} //checks if color is already saved

        else if (this.id == i) {
            button.style.backgroundColor = HEX_INPUT.value; //background set to preselected color
            button.value = HEX_INPUT.value; //set value to color hex 
            button.addEventListener("click", applyColor);
        }

        button.removeEventListener("click", setColorPreset);
    }

    ADDED_COLOR_PRESETS[i] = HEX_INPUT.value;
}

function saveColor() { //set selected color preset to selected color
    for (var i = 0; i < 14; i++) {
        customColorPresets[i].addEventListener("click", setColorPreset);
    }
}

function deleteColor() { //set selected color preset to selected color
    for (var i = 0; i < 14; i++) {
        customColorPresets[i].addEventListener("click", deleteColorPreset);
    }
}

function syncColorTextInput() { //sync text color wheel, trigger LED color change, if there is a missing # add it back in
    HEX_INPUT.value =  HEX_INPUT.value.toUpperCase();

    if (HEX_INPUT.value.length >= 7 && HEX_INPUT.value[0] == "#" && ALLOWED_CHARACTERS_HEX.test(HEX_INPUT.value)) { //input with leading # 
        HEX_INPUT.style.color = "#E0E0E0";
        colorPicker.color.hexString = HEX_INPUT.value; 
        previousColor = HEX_INPUT.value;
        changeColorForAll(HEX_INPUT.value);
    }

    else if (HEX_INPUT.value.length >= 6 && HEX_INPUT.value[0] != "#" && ALLOWED_CHARACTERS_HEX.test(HEX_INPUT.value)) { //input without leading # changes to correct formating
        HEX_INPUT.style.color = "#E0E0E0";
        colorPicker.color.hexString = HEX_INPUT.value;
        if (previousColor.substring(1, 7) == HEX_INPUT.value) {HEX_INPUT.value = "#" + HEX_INPUT.value;}
        previousColor = HEX_INPUT.value;
        changeColorForAll(HEX_INPUT.value);
    }

    else { //set the text color to red if an invalid hex is input
        HEX_INPUT.style.value = "#FF0000"; 
    }
};

function syncColorWheel() { //sync color wheel and text, trigger LED color change
    HEX_INPUT.value = colorPicker.color.hexString.toUpperCase();
    sendSetColor(Number("0x" + HEX_INPUT.value.slice(1, 3)), Number("0x" + HEX_INPUT.value.slice(3, 5)), Number("0x" + HEX_INPUT.value.slice(5, 7)), [0, 1, 2, 3], ws);
}

function deleteColorPreset() { //deletes saved color and puts back default grey color
    for (var i = 0; i < 14; i++) {
        button = customColorPresets[i];

        if (this.id == i) {
            button.style.backgroundColor = "#444444";
            button.removeAttribute("value");
        }

        button.removeEventListener("click", applyColor);
        button.removeEventListener("click", deleteColorPreset);
    }
    ADDED_COLOR_PRESETS[i] = "";
}

function changeFloor() { //used to select from which floor rooms are displayed
    if (lastFloor != FLOORS[this.value]) {
        FLOORS[this.value].style.display = ""; //goes back to default display value
        lastFloor.style.display = "none";
        lastFloor = FLOORS[this.value];
    }
}

function generateRoomButton(floor, rooms) { //creates floors based on predefined lists of rooms
    rooms.forEach(function(room) {
        btn = document.createElement("button");
        btn.className = "roomBtn";
        btn.addEventListener("click", function() {this.classList.toggle("selected");});
        btn.innerHTML = room;
        btn.name = "room";

        floor.appendChild(btn);
    });
}

function deleteSavedTime() { //delets the coresponding time element
    tempListOfTimes = [];
    TIME_BROWSER.querySelectorAll("div").forEach(div => tempListOfTimes.push(div));
    
    for (var i = 0; i < tempListOfTimes.length; i++) {
        if (tempListOfTimes[i].id == this.id) TIME_BROWSER.removeChild(tempListOfTimes[i]);
        savedTimes.splice(savedTimes.indexOf(this.id), 1); 
    }
}

function createTimeElement() { //creates a new stored time element
    time = INPUT_TIME_BOX.value;
    state = STATE_BUTTON.innerHTML;

    if (ALLOWED_CHARACTERS_TIME.test(time) && !savedTimes.includes(time + state)) { //checks if time is a valid time
        file = document.createElement("div");
        file.className = "storedTime";
        file.id = time + state;
        document.getElementById("timeBrowser").appendChild(file);

        what = document.createElement("button"); //text is a unpressable button for reasons
        what.innerHTML = state;
        what.className = "timeFile";
        file.appendChild(what);

        when = document.createElement("button"); //also a unpressable button
        when.innerHTML = time;
        when.className = "timeFile";
        file.appendChild(when);

        deleteTime = document.createElement("button");
        deleteTime.innerHTML = "Delete";
        deleteTime.className = "timeFile delete";
        deleteTime.id = time + state;
        deleteTime.addEventListener("click", deleteSavedTime);

        file.appendChild(deleteTime);
        
        savedTimes.push(time + state);
    }

    else {
        INPUT_TIME_BOX.style.color = "#FF0000"
    }
}

function createAnimationElement(setName, time) { //creates animation saved element from name and timestep
    var file = document.createElement("div");
    file.className = "storedTime";
    file.id = name + "#" + time;
    document.getElementById("animations").appendChild(file);

    var name = document.createElement("button");
    name.innerHTML = setName;
    name.value = time;
    name.className = "animFile";
    name.name = num;
    console.log(num, setName, time);
    name.addEventListener("click", function() {
        console.log(Number(this.name), Number(this.value), [1, 2, 3, 4], ws);
        sendSetAction(Number(this.name), Number(this.value), [1, 2, 3, 4], ws);
    });
    file.appendChild(name);

    var timeRange = document.createElement("input");
    timeRange.type = "range";
    timeRange.min = time;
    timeRange.max = 100*time;
    timeRange.step = time;
    timeRange.value = 50*time;
    timeRange.name = num;
    timeRange.className = "timeRange anim";
    timeRange.addEventListener("input", function() {
        console.log(Number(this.name), Number(this.step), [1, 2, 3, 4], ws);
        sendSetAction(Number(this.name), Number(this.step), [1, 2, 3, 4], ws);
    });
    file.appendChild(timeRange);

    num += 1;
}

function changeState() { //changes selected action
    INPUT_TIME_BOX.style.color = "#FFFFFF";
    if (nextState) {
        STATE_BUTTON.innerHTML = "Zapnout";
        nextState = false;
    }

    else {
        STATE_BUTTON.innerHTML = "Vypnout";
        nextState = true;
    }
}

var colorPicker = new iro.ColorPicker('#colorPicker', { //create a new iro color wheel and puts it in a variable
    width: 350,
    color: DEFAULT_COLOR //default color eventually will be the current color of the leds
});

for (var i = 0; i < ANIMATION_NAME.length; i++) createAnimationElement(ANIMATION_NAME[i], TIME_MULTIPLIER[i]);

DEFAULT_COLOR_PRESETS.forEach(function(color) { //creates a default color presets
    button = document.createElement("button"); 
    button.className = "colorBtn";
    button.style.backgroundColor = color;
    button.value = color; //set id to color hex
    button.addEventListener("click", applyColor);
    COLOR_PRESET_GRID.appendChild(button);
});

for (var i = 0; i < 14; i++) { //precreates the buttons for adding more color presets
    button = document.createElement("button"); 
    button.className = "colorBtn";
    button.id = i; 
    customColorPresets[i] = button;
    COLOR_PRESET_GRID.appendChild(button);
}

for (var i = 0; i < 5; i++) { //generates all rooms sorted by floors
    generateRoomButton(FLOORS[i], ROOMS_BY_FLOORS[i]);
}

for (var i = 0; i < OPTIONS.length; i++) { //creates dropdown options for time inputs
    var item = document.createElement("div");   
    item.textContent = OPTIONS[i];  
    item.id = String(i);

    item.addEventListener("click", function() {
        INPUT_TIME_BOX.value = OPTIONS_FUNC[this.id];
        DROP_DOWN.style.display = "none";
        selectedTimeOption = true;
    });

    DROP_DOWN.appendChild(item);
}

FLOOR_BUTTONS.forEach(function(floorButton) {floorButton.addEventListener("click", changeFloor);});

document.querySelectorAll("input[name='toggle']").forEach(radio => radio.addEventListener("change", getSelectedPage)); //initialize page selectors  

colorPicker.on('color:change', syncColorWheel);

HEX_INPUT.addEventListener("input", syncColorTextInput);

DELETE_BUTTON.addEventListener("click", deleteColor);

SAVE_COLOR.addEventListener("click", saveColor);

INPUT_TIME_BOX.addEventListener("focus", function() {DROP_DOWN.style.display = "block";}); //when text field is selected it show a menu where you can select premade times

TIME_INPUT.addEventListener("mouseleave", function() {DROP_DOWN.style.display = "none";});

INPUT_TIME_BOX.addEventListener("mouseenter", function() {DROP_DOWN.style.display = "block";});

INPUT_TIME_BOX.addEventListener("input", function() {INPUT_TIME_BOX.style.color = "#FFFFFF";});

SAVE_TIME.addEventListener("click", createTimeElement);

STATE_BUTTON.addEventListener("click", changeState);

SELECT_ALL.addEventListener("click", function() {document.querySelectorAll("button[name='room']").forEach(button => button.className = "roomBtn selected")});

DESELECT_ALL.addEventListener("click", function() {document.querySelectorAll("button[name='room']").forEach(button => button.className = "roomBtn")});

INVERT_SELECTION.addEventListener("click", function() {
    document.querySelectorAll("button[name='room']").forEach(button => {
        if (button.className == "roomBtn") button.className = "roomBtn selected";
        else button.className = "roomBtn";
    })
});

INPUT_TIME_BOX.addEventListener("blur", function() {
    var parts = INPUT_TIME_BOX.value.split(":");

    var hours = parts[0] || "0";
    var minutes = parts[1] || "0";

    hours = hours.padStart(2, "0");
    minutes = minutes.padStart(2, "0");

    hours = Math.min(Math.max(hours, 0), 23);
    minutes = Math.min(Math.max(minutes, 0), 59);

    INPUT_TIME_BOX.value = `${hours}:${minutes}`;
});

initProto();