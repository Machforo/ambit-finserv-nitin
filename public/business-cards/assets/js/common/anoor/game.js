// Main KFD Controller

// Environment

//import PinchPlugin from 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexpinchplugin.min.js';
var PROD_ENV = true;
var flagShare = 0;

// var video_scroller_fpath = './assets/js/common/plugins/scroller/videoScroller.js';
// var video_scroller_offer_fpath = './assets/js/common/plugins/scroller/scroller_offer.js';
//   $.getScript(video_scroller_offer_fpath,function(){
//     console.log("offerings videos");
//     //alert();
//   $.getScript(video_scroller_fpath,function(){
// });
//   });

var LOADER_SCREEN = true;

var w1, w2, w3, w4, w5, s1, a1;
var divId = "outer_div";

// Phaser Initialize
var XRes = 1080,
  YRes = 1920;
var game_canvas_id = "phaser-canvas";
var StartX = -1000,
  count = 0,
  SfxIndex = 0,
  offset = 0,
  sfx_offset = 0,
  cur_scr = 0,
  currentTween,
  currentSound,
  currentTimer,
  loaderText;

var game_scale = Phaser.Scale.FIT;
if (window.isMobile) {
  game_scale = Phaser.Scale.FIT;
} else {
  game_scale = Phaser.Scale.FIT;
}

function checkIOS() {
  var agent = window.navigator.userAgent;
  start = agent.indexOf("OS");
  if (
    (agent.indexOf("iPhone") > -1 || agent.indexOf("iPad") > -1) &&
    start > -1
  ) {
    return agent.substr(start + 3, 4).replace("_", ".");
  }
  return 0;
}
var mobile_type = "";
if (window.isMobile) {
  if (parseFloat(checkIOS())) {
    mobile_type = "ios";
  } else {
    mobile_type = "android";
  }
}

var config = {
  parent: divId,
  dom: {
    createContainer: true,
  },
  type: Phaser.CANVAS,
  width: XRes,
  height: YRes,
  scale: {
    mode: game_scale,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: {
    preload: preload,
    create: create,
    update: update,
  },
  audio: {
    disableWebAudio: true,
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
};

var game = new Phaser.Game(config);

var obj_list = new Array();
var obj_but_list = new Array();
var obj_text_list = new Array();
var obj_input_list = new Array();
var text_group,
  input_group,
  cust_group,
  top_group1,
  top_group2,
  top_group3,
  top_group4,
  top_group5,
  top_group6,
  top_group7,
  top_group8,
  red_dot_group;
var screen_list = [];
var cur_sfx_list = new Array();
var events_list = [];
var lang = "eng";
var sysLang = "eng";
var sysFlow = "normal";
var START_SCREEN = 0;
var load_scrn = START_SCREEN;

var translitLangArr = {
  eng: "english",
  tam: "tamil",
  hin: "hindi",
  tel: "telugu",
  mal: "malayalam",
  kan: "kannada",
  ben: "bengali",
  mar: "marathi",
  guj: "gujarati",
  pun: "punjabi",
  ori: "oriya",
  maw: "marwari",
  ass: "assamese",
  miz: "mizo",
};
var fontFamilyLangArr = {
  eng: "Jost-Bold",
  tam: "Tamil",
  hin: "Hind",
  tel: "Telugu",
  mal: "malayalam",
  kan: "kannada",
  ben: "bengali",
  mar: "marathi",
  guj: "gujarati",
  pun: "punjabi",
  ori: "oriya",
  maw: "marwari",
  ass: "assamese",
  miz: "Calibri",
  ind: "Glacial Indifference",
};
var numberSystemLangArr = {
  eng: "common",
  tam: "common",
  hin: "Hind",
  tel: "common",
  mal: "Hind",
  kan: "common",
  ben: "common",
  mar: "common",
  guj: "common",
  pun: "common",
  ori: "common",
  maw: "common",
  ass: "common",
  miz: "common",
};
var choosenLangArr = {
  eng: "English",
  tam: "Tamil",
  hin: "Hindi",
  tel: "Telugu",
  mal: "Malayalam",
  kan: "Kannada",
  ben: "bengali",
  mar: "marathi",
  guj: "gujarati",
  pun: "punjabi",
  oriya: "ori",
  marwari: "maw",
  assamese: "ass",
  mizo: "miz",
};

// Default for camera
var webcamtext;
var camera_record_status = false;

// Default for SMS OTP
var smsOTPText;
var smsOTP_btn_status = false;
var smsOTPCur = "M@yjo$";
var smsOTPOk = false;
var smsOTPValidTxt;
var smsOTPValid_btn_status = false;

// Default for rest load
var restLoadText;
var restLoadStatus = false;
var restLoadString;

// Default Face Detect
var intervalFaceDetectCam;
var faceDetectStatus = false;
var faceDetectText;
var faceDStr = "",
  faceDNStr = "";
var camera_btn_status = false;

// Input Null Check
var inputNullStr = "";
var inputNullTxt;
var inputNullTxt1;

var edit_btn_status = false;

// Default Light Sensor
var lightcamtext;

// Personal Details - Check Box
var check_status = {
  name: true,
  email_id: true,
  address: true,
  dob: true,
  phone_no: true,
};

// Repeatedly Captured Photo Image
var cap_photo_img_append = false;
var cap_consent_img_append = false;
var cap_captured_img_append = false;
var cap_screen_img_append = false;

// Screen Name
var cur_screen_name;

// AutoLoad Screen
var auto_load_enable = true;
var auto_load_scrn_no = 3;

// Camera Error
var cameraErrorPageStatus = true;
var cameraErrorPageNo = 5;
var videoLoadPageNo = 20;

// Photo Load
var imgLoadPageNo = 0;
var imgLoadEnable = false;
var imgRequest = 0;
var intervalImgRequest;
var intervalImgCount = 0;

// Disagreement Variables
var disagreement_status = false;
var thankDisPageNo = 0;
var thankNorPageNo = 0;

// Default Font Values
var dbg_color = "#ffffff";
var df_color = "#000000";
var df_size = 27;
var df_weight = "Medium";
var df_align = "center";
var df_family = "";
var df_boundsAlignH = "left";
var df_wordWrap = false;
var df_wordWrapWidth = 1000;

// Default Input Field Values
var di_size = 14;
var di_fill = "#3b3a3a";
var di_weight = "Medium";
var di_width = 150;
var di_height = 90;
var di_padding = 0;
var di_placeHolder = "Enter value ...";
var di_backgroundColor = "#ffffff";
var di_placeHolderColor = "#3b3a3a";
var di_cursorColor = "#3b3a3a";

//alert(window.res_params.flow_data.Application_Number);
var facedetect_1, facedetect_2, facedetect_3, ques_text, y, n;

var connection;
var type, nettype, netrtt, netdown;

window.q1 = "";
window.q2 = "";
window.q3 = "";
window.q4 = "";
window.q5 = "";
window.q6 = "";
window.q7 = "";
window.q8 = "";
window.q9 = "";

// Initially Pre-load All Assets
function loadAssets() {
  typeof commonAssets === "function" ? commonAssets() : "";
  typeof customAssets === "function" ? customAssets() : "";
}

/*
    Loader Module
 */

function loaderScreenInit() {
  game.cameras.main.backgroundColor = dbg_color;

  loaderText = game.add.text(
    game.cameras.main.centerX,
    game.cameras.main.centerY,
    "",
    {
      fill: df_color,
    }
  );

  //console.log(loaderText);
  loaderText.setOrigin(0.5, 0.5);
  text_group.add(loaderText);

  loadAssets();
  this.game.scale.pageAlignHorizontally = true;
  this.game.scale.pageAlignVertically = true;
  this.game.scale.refresh();

  game.load.on("progress", loadStart);

  game.load.on("fileprogress", fileComplete);

  game.load.on("complete", loadComplete);

  game.load.start();
}

/*
Load Rest Assets
 */

function loadRestAssetStart() {
  restLoadStatus = true;
  if (sysLang == "eng") {
    restLoadString = "Loading assets...";
  } else if (sysLang == "ind") {
    restLoadString = "memuat aset ...";
  }

  restLoadString = transliterateText(restLoadString, translitLangArr[sysLang]);

  /* restLoadText = game.add.text(XRes/2, YRes/2, restLoadString, {
        font: fontFamilyLangArr[sysLang],
        fontSize: "70px",
        fontWeight: "bold",
        fill: "#FFFFFF",
        align: "center"
    });

    restLoadText.setOrigin(0.5, 0.5); */

  restLoadText = addTextToGame(
    restLoadString,
    XRes / 2,
    YRes / 2,
    fontFamilyLangArr[sysLang],
    "70px",
    "#FFFFFF",
    "center",
    1080,
    0.5,
    0.5,
    false
  );
  //console.log(restLoadText);

  restLoadText.alpha = 0;
  game.add.tween(restLoadText).to(
    {
      alpha: 1,
    },
    500,
    Phaser.Easing.Linear.None,
    true,
    0,
    250,
    true
  );

  obj_list.push(restLoadText);
  obj_text_list.push(restLoadText);
}

function loadRestAssetProgress(lprec) {
  if (lprec === undefined) {
    lprec = 0;
  }
  var restLoadProgressString = restLoadString + " " + lprec + " % ";
  restLoadText.setText(restLoadProgressString);
}

function loadRestAssetComplete() {
  //restLoadStatus = false;
  //restLoadText.setText("");

  if (auto_load_enable) {
    goToPage(auto_load_scrn_no);
  }
}

function resetValues() {
  cap_photo_img_append = false;
  cap_screen_img_append = false;
  cap_consent_img_append = false;
  smsOTPCur = "M@yjo$";
  smsOTPOk = false;
  cap_captured_img_append = false;
  disagreement_status = false;
  imgLoadEnable = false;
  imgRequest = 0;
  intervalImgCount = 0;
}

function loadStart() {
  $("#" + game_canvas_id).css("pointer-events", "none");
  loaderText.text = "Loading...";

  //console.log("LOAD START");

  if (cur_scr == 2) {
    loadRestAssetStart();
  }
}

function fileComplete(progress, cacheKey, success, totalLoaded, totalFiles) {
  loaderText.text = "Loading... " + progress + "%";
  if (cur_scr == 2) {
    loadRestAssetProgress(progress);
  }
}

function loadComplete() {
  $("#" + game_canvas_id).css("pointer-events", "auto");
  loaderText.visible = false;

  if (cur_scr == 0) {
    resetValues();
  }
  if (cur_scr == 2) {
    loadRestAssetComplete();
  }

  if (load_scrn == 0 || (load_scrn == 2 && (cur_scr == 0 || cur_scr == 1))) {
    goScreen(load_scrn);
  }
}
var second_scene_loader_text;
function preload() {
  //console.log('Preload');
  // Groups
  game = this;
  text_group = game.add.group();
  input_group = game.add.group();
  top_group1 = game.add.group();
  top_group2 = game.add.group();
  top_group3 = game.add.group();
  top_group4 = game.add.group();
  top_group5 = game.add.group();
  top_group6 = game.add.group();
  top_group7 = game.add.group();
  top_group8 = game.add.group();
  red_dot_group = game.add.group();
  //game.children.bringToTop(text_group);
  //addPlugins();

  // game.load.audio('backmusic', ['./assets/audio/product/eng/scenes/backmusic.mp3']);
  /*game.load.scenePlugin('rexuiplugin', './assets/js/common/plugins/rex/rexuiplugin.min.js', 'rexUI', 'rexUI');
    game.load.plugin('rexinputtextplugin', './assets/js/common/plugins/rex/rexinputtextplugin.min.js', true);
	game.load.plugin('rexcanvasplugin', './assets/js/common/plugins/rex/rexcanvasplugin.min.js', true);
    game.load.plugin('rexfilechooserplugin', './assets/js/common/plugins/rex/rexfilechooserplugin.min.js', true);
    //game.load.plugin('rexyoutubeplayerplugin', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexyoutubeplayerplugin.min.js', true);
    game.load.scenePlugin('rexuiplugin', './assets/js/common/plugins/rex/rexuiplugin.min.js', 'rexUI', 'rexUI');
    game.load.plugin('rexbuttonplugin', './assets/js/common/plugins/rex/rexbuttonplugin.min.js', true);

    game.load.plugin('rexscaleplugin', './assets/js/common/plugins/rex/rexscaleplugin.min.js', true);
    game.load.plugin('rexflashplugin', './assets/js/common/plugins/rex/rexflashplugin.min.js', true);
    game.load.plugin('rexshakepositionplugin', './assets/js/common/plugins/rex/rexshakepositionplugin.min.js', true);
*/
  // game.load.plugin('ajaxzoomplugin', './assets/js/common/jquery/ajaxzoomplugin.min.js', true);
  // game.load.plugin('rexpinchplugin', './assets/js/common/plugins/rex/rexpinchplugin.min.js', true);

  game.load.plugin(
    "rexinputtextplugin",
    "./assets/js/common/plugins/rex/rexinputtextplugin.min.js",
    true
  );
  game.load.plugin(
    "rexcanvasplugin",
    "./assets/js/common/plugins/rex/rexcanvasplugin.min.js",
    true
  );
  //game.load.plugin('rexfilechooserplugin', './assets/js/common/plugins/rex/rexfilechooserplugin.min.js', true);
  //game.load.plugin('rexyoutubeplayerplugin', './assets/js/common/plugins/rex/rexyoutubeplayerplugin.min.js', true);
  game.load.scenePlugin(
    "rexuiplugin",
    "./assets/js/common/plugins/rex/rexuiplugin.min.js",
    "rexUI",
    "rexUI"
  );
  //game.load.plugin('rexbuttonplugin', './assets/js/common/plugins/rex/rexbuttonplugin.min.js', true);

  game.load.plugin(
    "rexscaleplugin",
    "./assets/js/common/plugins/rex/rexscaleplugin.min.js",
    true
  );
  game.load.plugin(
    "rexflashplugin",
    "./assets/js/common/plugins/rex/rexflashplugin.min.js",
    true
  );
  game.load.plugin(
    "rexmovetoplugin",
    "./assets/js/common/plugins/rex/rexmovetoplugin.min.js",
    true
  );
  //game.load.plugin('rexflipplugin', './assets/js/common/plugins/rex/rexflipplugin.min.js', true);
  game.load.plugin(
    "rexshakepositionplugin",
    "./assets/js/common/plugins/rex/rexshakepositionplugin.min.js",
    true
  );




//ambit file upload
  game.load.plugin('rexfilechooserplugin', './assets/js/common/plugins/rex/rexfilechooserplugin.min.js', true);
  game.load.plugin('rexcanvasplugin', './assets/js/common/plugins/rex/rexcanvasplugin.min.js', true);
  //game.load.plugin('rextexttypingplugin', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rextexttypingplugin.min.js', true);

  //game.load.plugin('rexpinchplugin', 'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexpinchplugin.min.js', true);

  //this.load.scenePlugin({

  // });

  // console.log('PRELOAD ',game.plugins.get('rexpinchplugin'));
  // console.log('PRELOAD ',game.plugins.get('rexcanvasplugin'));

  LOADER_SCREEN ? loaderScreenInit() : loadAssets();

  this.load.on("progress", function (progress) {
    var progress = Math.round(progress * 100);

    var bg = game.add.sprite(0, 0, "blurred_bg");
    bg.setOrigin(0, 0);

    obj_list.push(bg);

    if (second_scene_loader_text) second_scene_loader_text.destroy();

    second_scene_loader_text = addTextToGame(
      "Loading .. " + progress + "%",
      540,
      960,
      fontFamilyLangArr[sysLang],
      "70px",
      "#FFFFFF",
      "center",
      1080,
      0.5,
      0.5,
      false
    );

    obj_list.push(second_scene_loader_text);

    //console.log('PROGRESS = ',progress);
  });
}

function addFileInputPlugin(sprite_id, x_pos, y_pos) {
  console.log("In File Chooser = ", sprite_id);
  var width = 663;
  var height = 500;
  var x = x_pos;
  var y = y_pos;

  var fileChooser = game.add.rexFileChooser({
    accept: "image/*",
    multiple: false,
  });
  obj_list.push(fileChooser);

  var canvas = game.add.rexCanvas(x, y, width, height);
  canvas.setOrigin(0.5, 0);

  canvas.fitTo = function (parent) {
    //var newSize = FitTo(this, parent, true);
    this.setDisplaySize(width, height);
  }.bind(canvas);

  obj_list.push(canvas);

  var button = game.add
    .rectangle(x, y, width, height, "#FFFFFF")
    .setStrokeStyle(2, "#FFFFFF");
  button.setOrigin(0.5, 0);
  button.alpha = 0;
  obj_list.push(button);

  fileChooser
    .syncTo(getSpriteObject(sprite_id))
    .on("change", async function (gameObject) {
      reset_kyc_flags();
      //  playAudio('2');

      files = gameObject.files;
      if (sysLang == "eng") {
        getSpriteObject("upload").alpha = 0;
      }
      if (sysLang == "hin") {
        getSpriteObject("upload_hindi").alpha = 0;
      }

      var choosen_file = files[0];
      var choosen_file_b64 = await readUploadedFileAsBase64(choosen_file);

      if (files.length === 0) {
        return;
      }

      var url = URL.createObjectURL(files[0]);
      console.log("selected file url is", url);

      canvas.loadFromURLPromise(url).then(function () {
        URL.revokeObjectURL(url);
        canvas.fitTo(button);
      });
      //  display_text(540,1790,window.please_wait_text,'35px','#cd1f38','center','bold');
      getTextObject(window.please_wait_text).alpha = 1;
      await call_VIDEO_CONSENT_ID_URL_API_ENC(
        choosen_file_b64,
        "video_consent_id",
        window.member_code,
        "idcard",
        window.latitude_value,
        window.longitude_value
      );
      if (window.session_status == "false") {
        goToPage(16);
      } else {
        //  display_text(540,1790,'','35px','#cd1f38','center','bold');
        getSpriteObject("proceed").alpha = 1;
        getTextObject(window.proceed).alpha = 1;
        getTextObject(window.please_wait_text).alpha = 0;
      }
    });
}

function create() {
  game.game.canvas.id = game_canvas_id;
  game.cameras.main.backgroundColor = dbg_color;

  game.events.on("pause", onGamePause);
  game.events.on("resume", onGameResume);

  this.game.scale.refresh();

  !LOADER_SCREEN ? goScreen(START_SCREEN) : "";

  //console.log('document.getElementById = ',document.getElementById(game_canvas_id));

  // console.log(this.plugins.get('rexpinchplugin'));
  /*var dragScale = this.plugins.get('rexpinchplugin').add(this);

        var camera = this.cameras.main;
        dragScale.on('drag1', function (dragScale) {
                // alert('drag');
                //var drag1Vector = dragScale.drag1Vector;
                //camera.scrollX -= drag1Vector.x / camera.zoom;
                //camera.scrollY -= drag1Vector.y / camera.zoom;
            }).on('pinch', function (dragScale) {
                //alert('pinch');
                var scaleFactor = dragScale.scaleFactor;
                camera.zoom *= scaleFactor;

                if(camera.zoom < 1)
                    camera.zoom = 1;
                //alert(camera.zoom);
            }, this) */
  //             var dragScale = this.plugins.get('rexpinchplugin').add(this);

  // var camera = this.cameras.main;
  // dragScale
  //     .on('drag1', function(dragScale) {

  //     })
  //     .on('pinch', function(dragScale) {

  //         var scaleFactor = dragScale.scaleFactor;
  //         camera.zoom *= scaleFactor;

  //         if (camera.zoom < 1)
  //             camera.zoom = 1;

  //     }, this)
}

function update() {
  setDepth(top_group1, 1);
  setDepth(top_group2, 2);
  setDepth(top_group3, 4);
  setDepth(top_group4, 4);
  setDepth(top_group5, 5);
  setDepth(text_group, 6);

  //updateVideoFrame();
}

function onGamePause() {
  if (currentTween != null) currentTween.pause();
  if (currentSound != null) currentSound.pause();
  if (currentTimer != null) currentTimer.pause();
}

function onGameResume() {
  if (currentTween != null) currentTween.resume();
  if (currentSound != null) currentSound.resume();
  if (currentTimer != null) currentTimer.resume();
}

// Disable canvas inputs
function canvasInputDisable() {
  //  //console.log("Fn : canvasInputDisable ");
  $("#" + game_canvas_id).css("pointer-events", "none");
}

// Enable canvas inputs
function canvasInputEnable() {
  //  //console.log("Fn : canvasInputEnable ");
  $("#" + game_canvas_id).css("pointer-events", "auto");
}

// Text styling
function SetupText(obj, txt) {
  var font_family = obj.fontFamily
    ? obj.fontFamily
    : fontFamilyLangArr[sysLang];
  var font_size = obj.size || df_size;
  var align = obj.align || df_align;
  var weight = obj.weight || df_weight;
  var color = obj.color || df_color;
  var boundsAlign = obj.boundsAlignH || df_boundsAlignH;
  var wordWrap = obj.wordWrap || df_wordWrap;
  var wordWrapWidth = obj.wordWrapWidth || df_wordWrapWidth;
  var fontStyle = obj.fontStyle || "normal";

  var strokeThickness = 0;
  if (weight == "bold") strokeThickness = 2;

  var font_obj = game.add.text(obj.sx, obj.sy, txt, {
    fontFamily: font_family,
    fontSize: font_size,
    fontStyle: fontStyle,
    color: color,
    align: align,
    stroke: color,
    strokeThickness: strokeThickness,
    wordWrap: {
      width: wordWrapWidth,
      callback: null,
      callbackScope: null,
      useAdvancedWrap: false,
    },
  });

  //console.log("FONT OBJ = ", font_obj);

  if (obj.lineSpacing) {
    font_obj.lineSpacing = obj.lineSpacing;
  }
  if (obj.padding) {
    font_obj.padding.set(obj.padding[0], obj.padding[1]);
  }
  // font_obj.setTextBounds(0, 0, XRes,YRes);
  //font_obj.setTextBounds(0,0,game.width, game.height);
  font_obj.setOrigin(0.5, 0.5);
  font_obj.inputEnabled = false;

  if (obj.alpha == 0) {
    font_obj.alpha = 0;
  }

  text_group.add(font_obj);

  return font_obj;
}

function addTextToGame(
  txt,
  xPos,
  yPos,
  font_family,
  font_size,
  color,
  align,
  wordWrapWidth,
  anchorX,
  anchorY,
  inputEnabled
) {
  var font_obj = game.add.text(xPos, yPos, txt, {
    fontFamily: font_family,
    fontSize: font_size,
    color: color,
    align: align,
    stroke: color,
    strokeThickness: 1,
    wordWrap: {
      width: wordWrapWidth,
      callback: null,
      callbackScope: null,
      useAdvancedWrap: false,
    },
  });

  //console.log("ADDING FONT OBJ = ", font_obj);

  font_obj.setOrigin(anchorX, anchorY);
  font_obj.inputEnabled = false;

  text_group.add(font_obj);
  obj_list.push(font_obj);
  obj_text_list.push(font_obj);

  return font_obj;
}

// Input Field styling // Modified for Phaser 3
function SetupInputField(obj, txt) {
  var font_family = obj.fontFamily
    ? obj.fontFamily
    : fontFamilyLangArr[sysLang];
  var font_size = obj.size + "px";
  var font = font_size + "px " + font_family;
  var fill = obj.fill || di_fill;
  var fontWeight = obj.fontWeight || di_weight;
  var width = obj.width || di_width;
  var height = obj.height || di_height;
  var padding = obj.padding || di_padding;
  var placeHolder = obj.placeHolder || di_placeHolder;
  var backgroundColor = obj.backgroundColor || di_backgroundColor;
  var placeHolderColor = obj.placeHolderColor || di_placeHolderColor;
  var cursorColor = obj.cursorColor || di_cursorColor;

  var input_obj = addInputField(
    obj.key,
    obj.x,
    obj.y,
    width,
    height,
    obj.type,
    txt,
    placeHolder,
    font_size,
    backgroundColor,
    font_family,
    fill,
    obj.align,
    obj.maxLength
  );

  if (txt) {
    input_obj.setText(txt);
  } else {
    input_obj.setText("");
  }
  if (obj.key) {
    input_obj.key = obj.key;
  }
  input_obj.setOrigin(0.5, 0.5);

  if (obj.onBlur != "") {
    input_obj.on("blur", function (inputText, e) {
      var nextInput = getInputObject(obj.onBlur);

      if (nextInput != null) {
        nextInput.setFocus();
      }
    });
  }

  if (obj.alpha == 0) {
    input_obj.alpha = 0;
  }

  input_group.add(input_obj);
  return input_obj;
}

function addInputField(
  ip_id,
  x,
  y,
  width,
  height,
  ip_type,
  ip_text,
  ip_placeholder,
  ip_fontsize,
  ip_bgcolor,
  ip_fontfamily,
  ip_fontcolor,
  ip_align,
  ip_maxLength
) {
  var inputText = game.add.rexInputText(x, y, width, height, {
    id: ip_id,
    type: ip_type, //text | textarea | password | number | color
    text: ip_text,
    placeholder: ip_placeholder,
    fontSize: ip_fontsize,
    backgroundColor: ip_bgcolor,
    borderColor: "transparent",
    fontFamily: ip_fontfamily,
    color: ip_fontcolor,
    align: ip_align,
  });

  //console.log(inputText);

  obj_list.push(inputText);
  obj_input_list.push(inputText);

  inputText.on("textchange", function (inputText, e) {
    if (inputText.text.length >= ip_maxLength) {
      inputText.setText(inputText.text.substring(0, ip_maxLength));
      inputText.setBlur();
    }
  });

  return inputText;
}

function getInputObject(key) {
  for (var i = 0; i < input_group.children.entries.length; i++) {
    if (input_group.children.entries[i].key == key) {
      return input_group.children.entries[i];
    }
  }

  return null;
}

// function getTextObject(text) {
//   for (var i = 0; i < text_group.children.entries.length; i++) {
//     if (text_group.children.entries[i].text == text) {
//       return text_group.children.entries[i];
//     }
//   }

//   return null;
// }

function getTextObject(text) {
  for (var i = 0; i < text_group.children.entries.length; i++) {
    if (text_group.children.entries[i].text == text) {
      return text_group.children.entries[i];
    }
  }

  return null;
}

function getSpriteObject(key) {
  //console.log(obj_list);
  for (var i = 0; i < obj_list.length; i++) {
    if (obj_list[i].type == "Sprite") {
      if (obj_list[i].texture.key == key) {
        return obj_list[i];
      }
    }
  }

  return null;
}

function LoadAnimation(obj, params) {
  var anim_name = "default";
  var sprite_name = params.sprite;
  var x = params.x;
  var y = params.y;
  if (!obj) {
    obj = game.add.sprite(0, 0, sprite_name);
    obj.setOrigin(0.5);
  }
  obj.x = x;
  obj.y = y;
  obj.inputEnabled = true;

  if (params.toTopObj) {
    groupToTop(obj, params.toTopObj);
  }

  return obj;
}

function AddEvent(ev) {
  events_list[events_list.length] = ev;
}

function PlaySpriteAnim(anim) {
  //console.log('SPRITE = ', anim);
  var timer = game.time.addEvent({
    delay: 1000 * anim.delay, // ms
    callback: function () {
      var temp = LoadAnimation(temp, anim); //.x, anim.y, anim.sprite);

      temp.id = anim.id;
      temp.fn_type = anim.fn_type;
      temp.fn_param = anim.fn_param;

      if (anim.fn_type)
        temp.setInteractive({
          useHandCursor: true,
        });

      //temp.play('default', anim.timing, anim.loop);
      if (anim.scale) temp.scale = anim.scale;

      if (anim.alpha == 0) temp.alpha = 0;

      if (anim.anchor != null) {
        temp.setOrigin(anim.anchor[0], anim.anchor[1]);
      } else {
        temp.setOrigin(0.5);
      }

      var params = anim.params;

      if (params) {
        var type = anim.anim_type;
        var x1 = anim.x,
          y1 = anim.y,
          x2 = params[0],
          y2 = params[1];

        //     //console.log(type," ",x1," ",y1," ",x2," ",y2);

        // Move Type
        temp.setOrigin(0.5, 0.5);
        if (anim.anim_type == "move") {
          game.add.tween(temp).to(
            {
              x: x2,
              y: y2,
            },
            Phaser.Timer.SECOND * anim.timing,
            Phaser.Easing.Linear.None,
            true,
            Phaser.Timer.SECOND * anim.delay
          );
          if (anim.disappear) {
            AddEvent(
              game.time.events.add(
                Phaser.Timer.SECOND * anim.disappear,
                function () {
                  game.add.tween(temp.scale).to(
                    {
                      x: 0,
                      y: 0,
                    },
                    200,
                    anim.tween_type,
                    true,
                    Phaser.Timer.SECOND * anim.disappear
                  );
                },
                this
              )
            );
          }
        } else if (anim.anim_type == "ms0xy") {
          // Scale & Move to a specific position & scale value from 0 - x.
          var scale_params = anim.scale_params;
          var scale_x = scale_params[0] ? scale_params[0] : 1;
          var scale_y = scale_params[1] ? scale_params[1] : 1;

          temp.scale = 0;
          game.add.tween(temp.scale).to(
            {
              x: scale_x,
              y: scale_y,
            },
            Phaser.Timer.SECOND * anim.timing,
            anim.tween_type,
            true,
            Phaser.Timer.SECOND * anim.delay
          );

          // Move event
          AddEvent(
            game.time.events.add(
              Phaser.Timer.SECOND,
              function () {
                game.add.tween(temp).to(
                  {
                    x: x2,
                    y: y2,
                  },
                  Phaser.Timer.SECOND * anim.timing,
                  anim.tween_type,
                  true,
                  Phaser.Timer.SECOND * anim.delay
                );
              },
              this
            )
          );
        } else if (anim.anim_type == "scale") {
          //   //console.log("In Scale");
          temp.scale = x2;
          game.add.tween(temp.scale).to(
            {
              x: y2,
              y: y2,
            },
            Phaser.Timer.SECOND * anim.timing,
            Phaser.Easing.Linear.None,
            true,
            Phaser.Timer.SECOND * 2
          );
        } else if (anim.anim_type == "alpha") {
          temp.alpha = x2;
          game.add.tween(temp).to(
            {
              alpha: y2,
            },
            Phaser.Timer.SECOND * anim.timing,
            anim.tween_type,
            true
          );
        } else if (anim.anim_type == "spin") {
          var tween = game.add.tween(temp).to(
            {
              angle: x2,
            },
            Phaser.Timer.SECOND * anim.timing,
            anim.tween_type,
            true
          );
          if (anim.loop) {
            tween.loop(true);
            tween.yoyo(true, Phaser.Timer.SECOND * y2);
          }
        } else if (anim.anim_type == "zoominout") {
          //     //console.log("In Zoom In Out");
          temp.scale = 1;

          game.add.tween(temp.scale).to(
            {
              x: 1.2,
              y: 1.2,
            },
            Phaser.Timer.SECOND * anim.timing,
            Phaser.Easing.Linear.None,
            true,
            Phaser.Timer.SECOND * 2
          );

          game.add.tween(temp.scale).to(
            {
              x: 1,
              y: 1,
            },
            Phaser.Timer.SECOND * anim.timing,
            Phaser.Easing.Linear.None,
            true,
            Phaser.Timer.SECOND * 2
          );
        }
      }
      if (anim.fade) {
        //     //console.log("Inside Fade "+anim.fade);
        game.add.tween(temp).to(
          {
            alpha: 0,
          },
          145,
          Phaser.Easing.Linear.None,
          true,
          Phaser.Timer.SECOND * anim.fade
        );
      } else if (anim.disappear)
        game.add.tween(temp.scale).to(
          {
            x: 0,
            y: 0,
          },
          200,
          anim.tween_type,
          true,
          Phaser.Timer.SECOND * anim.disappear
        );
      else if (anim.fade)
        game.add.tween(temp).to(
          {
            alpha: 0,
          },
          145,
          Phaser.Easing.Linear.None,
          true,
          Phaser.Timer.SECOND * anim.fade
        );

      if (anim.onClickFn) {
        temp.inputEnabled = true;

        temp.setInteractive({
          useHandCursor: true,
        });

        temp.on("pointerdown", function (pointer) {
          eval(anim.onClickFn);
        });

        //temp.events.onInputDown.add(function () { eval(anim.onClickFn) }, this);
      }

      obj_list.push(temp);
      schedule_tween(temp);
    },
    callbackScope: this,
    loop: false,
  });

  AddEvent(timer);
}

function checkObjList(name) {
  for (var i = 0; i < obj_list.length; i++) {
    if (obj_list[i].key == name) {
      //console.log('Found ', name);
      obj_list[i].destroy();
    }
  }
}

function schedule_tween(obj) {
  if (!window.stage.screens[cur_scr].tweens) return;
  for (var i = 0; i < window.stage.screens[cur_scr].tweens.length; i++) {
    var tween = window.stage.screens[cur_scr].tweens[i];
    if (tween.obj.startsWith(obj.key)) {
      game.add.tween(obj).to(
        {
          x: tween.x,
          y: tween.y,
        },
        tween.timing,
        tween.tween_type,
        true,
        Phaser.Timer.SECOND * tween.delay
      );
      break;
    }
  }
}

function PlayTextAnim(anim) {
  //console.log('TEXT = ', anim);

  var text_toDisplay = "";

  var orgStr = anim.text[0].content;
  text_toDisplay = orgStr;

  var tween_type = anim.tween_type.toLowerCase();
  var txt = SetupText(anim, text_toDisplay);

  //console.log('INDEX = ', game.children);

  txt.id = anim.id;

  if (anim.anchor != null) {
    if (typeof anim.anchor[1] !== undefined) {
      txt.setOrigin(anim.anchor[0], anim.anchor[1]);
    } else {
      txt.setOrigin(anim.anchor[0], 0);
    }
  }

  //Has to Be Modified for Phaser 3
  if (tween_type.startsWith("typewrite")) {
    txt.text = "";
    AddEvent(
      game.time.events.add(
        Phaser.Timer.SECOND * anim.delay,
        function () {
          txt = typeWriter(txt, text_toDisplay, anim.timing);
          obj_list.push(txt);
          obj_text_list.push(txt);
        },
        this
      )
    );
  }
  //Has to Be Modified for Phaser 3
  else if (tween_type.startsWith("fadein")) {
    txt.alpha = 0;
    //     //console.log("Inside Fade "+anim.fade);

    game.add.tween(txt).to(
      {
        alpha: 1,
      },
      anim.timing,
      "Linear",
      true,
      Phaser.Timer.SECOND * anim.delay
    );

    obj_list.push(txt);
    obj_text_list.push(txt);

    if (anim.disappear)
      game.add.tween(txt).to(
        {
          alpha: 0,
        },
        anim.timing * 2,
        "Linear",
        true,
        Phaser.Timer.SECOND * anim.disappear
      );

    obj_list.push(txt);
    obj_text_list.push(txt);
  } else {
    var timer = game.time.addEvent({
      delay: 1000 * anim.delay,
      callback: function () {
        //game.add.tween(txt).to({x:anim.x, y: anim.y}, anim.timing, anim.tween_type, true);

        var tween = game.tweens.add({
          targets: txt,
          ease: "Elastic", // 'Cubic', 'Elastic', 'Bounce', 'Back'
          duration: anim.timing,
          repeat: 0, // -1: infinity
          yoyo: false,
        });

        //console.log(tween);

        txt.fn_type = anim.fn_type;
        txt.fn_param = anim.fn_param;

        if (anim.onClickFn) {
          txt.inputEnabled = true;

          txt.setInteractive({
            useHandCursor: true,
          });

          txt.on("pointerdown", function (pointer) {
            eval(anim.onClickFn);
          });
        }

        if (anim.fn_type) {
          txt.inputEnabled = true;
          txt.input.useHandCursor = true;
        }

        if (anim.disappear)
          game.add.tween(txt.scale).to(
            {
              x: 0,
              y: 0,
            },
            0.1,
            anim.tween_type,
            true,
            Phaser.Timer.SECOND * anim.disappear
          );

        obj_list.push(txt);
        obj_text_list.push(txt);
      },
      callbackScope: this,
      loop: false,
    });

    AddEvent(timer);
  }

  //console.log("TXT = ",txt);
  return txt;
}

// Text typewriting animation
function typeWriter(obj, txt, interval, n, cb) {
  n = n || 0;
  cb = cb || null;
  if (n == 0) obj.text = "";
  if (n < txt.length) {
    obj.text += txt.charAt(n);
    n++;
    setTimeout(function () {
      typeWriter(obj, txt, interval, n, cb);
      game.world.bringToTop(text_group);
    }, interval);
  } else if (cb != null) cb.call(this);
  return obj;
}

// function PlayInputAnim(anim) {
//     var text_toDisplay = "";
//     for (var i = 0; i < anim.text.length; i++) {
//         if (anim.text[i].content.startsWith("$var.")) {
//             var str1 = anim.text[i].content.slice(5);

//             if (str1.startsWith("number_")) {
//                 var orgStr = eval(str1.slice(7));
//                 if (anim.text[i].enableNumericType) {
//                     orgStr = formatNumber(orgStr);
//                 }

//                 if (anim.text[i].defaultDecimalPart) {
//                     orgStr = validateDecimalPart(orgStr);
//                 }

//                 var str_in_words = numberInWords(orgStr, numberSystemLangArr[sysLang]);
//                 sfx_offset += str_in_words.length * 0.5;

//                 text_toDisplay += orgStr;
//             } else if (str1.startsWith("alphanumeric_")) {
//                 var orgStr = eval(str1.slice(13));
//                 var str_in_words = strInLetter(orgStr);

//                 sfx_offset += str_in_words.length * 0.5;
//                 text_toDisplay += orgStr;
//             } else {
//                 var orgStr = eval(str1);
//                 if (anim.text[i].transliterate) {
//                     if (['hindi', 'tamil', 'telugu'].indexOf(anim.text[i].transliterate) >= 0) {
//                         var text_arr = orgStr.split(" ");
//                         var transliterate = anim.text[i].transliterate;

//                         if (text_arr.length > 0) {
//                             var transliterate_result = "";
//                             for (var j = 0; j < text_arr.length; j++) {
//                                 if (isNaN(text_arr[j])) {
//                                     transliterate_result += transliterateText(text_arr[j], transliterate);
//                                 } else {
//                                     transliterate_result += text_arr[j];
//                                 }

//                                 transliterate_result += " ";
//                             }
//                             text_toDisplay += transliterate_result;
//                         }

//                 } else {
//                     text_toDisplay += orgStr;
//                 }
//             }
//         } else {
//             var orgStr = anim.text[i].content;
//             if (anim.text[i].transliterate) {
//                 if (['hindi', 'tamil', 'telugu'].indexOf(anim.text[i].transliterate) >= 0) {
//                     var text_arr = orgStr.split(" ");
//                     var transliterate = anim.text[i].transliterate;

//                     if (text_arr.length > 0) {
//                         var transliterate_result = "";
//                         for (var j = 0; j < text_arr.length; j++) {
//                             if (isNaN(text_arr[j])) {
//                                 transliterate_result += transliterateText(text_arr[j], transliterate);
//                             } else {
//                                 transliterate_result += text_arr[j];
//                             }

//                             transliterate_result += " ";
//                         }
//                         text_toDisplay += transliterate_result;
//                     }
//                 }
//             } else {
//                 text_toDisplay += orgStr;
//             }
//         }
//     }

//     var tween_type = anim.tween_type.toLowerCase();
//     var inputField = SetupInputField(anim, text_toDisplay);
//     inputField.id = anim.id;

//     if (anim.anchor != null) {
//         if (typeof anim.anchor[1] !== undefined) {
//             inputField.setOrigin(anim.anchor[0], anim.anchor[1]);
//         } else {
//             inputField.setOrigin(anim.anchor[0], 0);
//         }

//     }

//     return inputField;
// }

function PlayInputAnim(anim) {
  var text_toDisplay = "";
  for (var i = 0; i < anim.text.length; i++) {
    if (anim.text[i].content.startsWith("$var.")) {
      var str1 = anim.text[i].content.slice(5);

      if (str1.startsWith("number_")) {
        var orgStr = eval(str1.slice(7));
        if (anim.text[i].enableNumericType) {
          orgStr = formatNumber(orgStr);
        }

        if (anim.text[i].defaultDecimalPart) {
          orgStr = validateDecimalPart(orgStr);
        }

        var str_in_words = numberInWords(orgStr, numberSystemLangArr[sysLang]);
        sfx_offset += str_in_words.length * 0.5;

        text_toDisplay += orgStr;
      } else if (str1.startsWith("alphanumeric_")) {
        var orgStr = eval(str1.slice(13));
        var str_in_words = strInLetter(orgStr);

        sfx_offset += str_in_words.length * 0.5;
        text_toDisplay += orgStr;
      } else {
        var orgStr = eval(str1);
        if (anim.text[i].transliterate) {
          if (
            ["hindi", "tamil", "telugu"].indexOf(anim.text[i].transliterate) >=
            0
          ) {
            var text_arr = orgStr.split(" ");
            var transliterate = anim.text[i].transliterate;

            if (text_arr.length > 0) {
              var transliterate_result = "";
              for (var j = 0; j < text_arr.length; j++) {
                if (isNaN(text_arr[j])) {
                  transliterate_result += transliterateText(
                    text_arr[j],
                    transliterate
                  );
                } else {
                  transliterate_result += text_arr[j];
                }

                transliterate_result += " ";
              }
              text_toDisplay += transliterate_result;
            }
          }
        } else {
          text_toDisplay += orgStr;
        }
      }
    } else {
      var orgStr = anim.text[i].content;
      if (anim.text[i].transliterate) {
        if (
          ["hindi", "tamil", "telugu"].indexOf(anim.text[i].transliterate) >= 0
        ) {
          var text_arr = orgStr.split(" ");
          var transliterate = anim.text[i].transliterate;

          if (text_arr.length > 0) {
            var transliterate_result = "";
            for (var j = 0; j < text_arr.length; j++) {
              if (isNaN(text_arr[j])) {
                transliterate_result += transliterateText(
                  text_arr[j],
                  transliterate
                );
              } else {
                transliterate_result += text_arr[j];
              }

              transliterate_result += " ";
            }
            text_toDisplay += transliterate_result;
          }
        }
      } else {
        text_toDisplay += orgStr;
      }
    }
  }

  var tween_type = anim.tween_type.toLowerCase();
  var inputField = SetupInputField(anim, text_toDisplay);
  inputField.id = anim.id;

  if (anim.anchor != null) {
    if (typeof anim.anchor[1] !== undefined) {
      inputField.setOrigin(anim.anchor[0], anim.anchor[1]);
    } else {
      inputField.setOrigin(anim.anchor[0], 0);
    }
  }

  return inputField;
}

function OnStopCB(v) {
  return function () {
    if (cur_sfx_list[v + 1]) {
      currentSound = cur_sfx_list[v + 1].play();
    }
  };
}

function onSoundStop() {
  ////console.log("Fn : onSoundStop");
  //canvasInputEnable();
}

function onSoundPlay() {
  ////console.log("Fn : onSoundPlay");
  //
  //  InputDisable();
}

function PlaySound(anim) {
  cur_sfx_list.length = 0;
  for (var i = 0; i < anim.sound.length; i++) {
    if (anim.sound[i].startsWith("$var.")) {
      var str1 = anim.sound[i].slice(5);

      if (str1.startsWith("number_")) {
        var str2 = str1.slice(7);
        var res = numberInWords(eval(str2), numberSystemLangArr[sysLang]);
        for (var j = 0; j < res.length; j++) {
          res[j] ? cur_sfx_list.push(game.add.audio(res[j])) : "";
        }
      } else if (str1.startsWith("currency_")) {
        var str2 = str1.slice(9);
        var res = currencyInWords(eval(str2), numberSystemLangArr[sysLang]);
        for (var j = 0; j < res.length; j++) {
          res[j] ? cur_sfx_list.push(game.add.audio(res[j])) : "";
        }
      } else if (str1.startsWith("alphanumeric_")) {
        //console.log("Str Sound : alphanumeric_");
        var str2 = str1.slice(13);
        var strValue = str2.startsWith("window.") ? eval(str2) : str2;
        var res = strInLetter(strValue);
        for (var j = 0; j < res.length; j++) {
          res[j] ? cur_sfx_list.push(game.add.audio(res[j])) : "";
        }
      } else if (str1.startsWith("dateStr_")) {
        var str2 = str1.slice(8);
        var res = strInDate(eval(str2));
        for (var j = 0; j < res.length; j++) {
          res[j] ? cur_sfx_list.push(game.add.audio(res[j])) : "";
        }
      } else if (str1.startsWith("dateMonthStr_")) {
        var str2 = str1.slice(13);
        var res = strInDateMonth(eval(str2));
        for (var j = 0; j < res.length; j++) {
          res[j] ? cur_sfx_list.push(game.add.audio(res[j])) : "";
        }
      } else {
        var audioName = eval(str1);
        cur_sfx_list.push(game.add.audio(audioName));
      }
    } else {
      cur_sfx_list.push(game.sound.add(anim.sound[i]));
    }
  }

  //   //console.log("cur_sfx_list.length ",cur_sfx_list.length);
  if (cur_sfx_list.length == 0) return;
  var v = 0;

  for (var i = 0; i <= cur_sfx_list.length - 1; i++) {
    //      //console.log("cur_sfx_list for : ",i);
    v = i;

    if (cur_scr > 0) {
      cur_sfx_list[i].on("play", onSoundPlay);
      cur_sfx_list[i].on("stop", onSoundStop);
    }
    cur_sfx_list[i].on("stop", OnStopCB(i));
  }
  if (cur_sfx_list.length > 0) {
    console.log("CURRENT AUDIO = ", cur_sfx_list[0]);
    currentSound = cur_sfx_list[0].play();

    console.log("CURRENT AUDIO IS PLAYING? ", cur_sfx_list[0].isPlaying);
  }
}

// If need to play a specific screen directly
function actionOnClick(scr_no) {
  CleanUp();
  StartPage(scr_no);
  ShowScreen();
}

function actionOnClickDelay(scr_no, delay) {
  checkObjList("Button_Agree");
  game.add.sprite(280, 1810, "Agree_New_selected");
  canvasInputDisable();
  if (cur_scr === 0) {
    cur_sfx_list[0].play();
  }
  setTimeout(function () {
    canvasInputEnable();
    goToPage(scr_no);
  }, 1000 * delay);
}

// function goToPage(scr_no) {
//   //console.log('go to page');
//   CleanUp();
//   StartPage(scr_no);
//   //console.log('Cur Scr = ', cur_scr);
//   ShowScreen();

//   // if(scroller_interval!=null)
//   //     clearInterval(scroller_interval);
// }

function nullify(obj) {
  if (obj != null) obj.destroy();
}

function goToPageBack(scr_no) {
  CleanUp();
  StartPage(scr_no);
  ShowScreen();
  screenBackBtn = true;
}


function goToPage(scr_no) {

  // if (cur_scr!= 2)
  // {
      if (img_canvas)
          img_canvas.alpha = 0;

  // }

  if (cur_scr != 11)
  {
      if (fileChooser){
          fileChooser.alpha = 0;
      }
  }
  else
  {
      if (fileChooser){
          fileChooser.alpha = 1;
      }
  }

  //console.log('go to page');
  CleanUp();
  StartPage(scr_no);
  //console.log('Cur Scr = ', cur_scr);
  ShowScreen();



}


function ShowScreen() {
  //console.log('Show Screen Begun');

  sfx_offset = 0;
  game.sound.stopAll();
  if (window.stage.screens.count <= 0) return;
  if (window.stage.screens[cur_scr].condition != null) {
    var cond = eval(window.stage.screens[cur_scr].condition);
    if (eval(window.stage.screens[cur_scr].condition) == false) {
      TransitScreen();
      return;
    }
  }

  // Videos
  if (window.stage.screens[cur_scr].video != null)
    for (var i = 0; i < window.stage.screens[cur_scr].video.length; i++)
      PlayVideo(window.stage.screens[cur_scr].video[i]);

  // Buttons
  if (window.stage.screens[cur_scr].buttons != null)
    for (var i = 0; i < window.stage.screens[cur_scr].buttons.length; i++)
      ShowButton(window.stage.screens[cur_scr].buttons[i]);

  // Sprite Animations
  if (window.stage.screens[cur_scr].sprite_animations != null)
    for (
      var i = 0;
      i < window.stage.screens[cur_scr].sprite_animations.length;
      i++
    )
      PlaySpriteAnim(window.stage.screens[cur_scr].sprite_animations[i]);

  // Text Animations
  if (window.stage.screens[cur_scr].text_animations != null)
    for (
      var i = 0;
      i < window.stage.screens[cur_scr].text_animations.length;
      i++
    )
      PlayTextAnim(window.stage.screens[cur_scr].text_animations[i]);

  // Input Field Animations
  if (window.stage.screens[cur_scr].input_animations != null)
    for (
      var i = 0;
      i < window.stage.screens[cur_scr].input_animations.length;
      i++
    )
      PlayInputAnim(window.stage.screens[cur_scr].input_animations[i]);

  // Sound
  if (window.stage.screens[cur_scr].sound_list != null)
    for (var i = 0; i < window.stage.screens[cur_scr].sound_list.length; i++)
      PlaySound(window.stage.screens[cur_scr].sound_list[i]);

  // Functions
  if (window.stage.screens[cur_scr].functions != null)
    for (var i = 0; i < window.stage.screens[cur_scr].functions.length; i++)
      call_fn(window.stage.screens[cur_scr].functions[i]);

  // Screen Names
  if (window.stage.screens[cur_scr].name != null)
    cur_screen_name = window.stage.screens[cur_scr].name;

  if (window.stage.screens[cur_scr].timing >= 0)
    game.time.events.add(
      Phaser.Timer.SECOND * (window.stage.screens[cur_scr].timing + sfx_offset),
      TransitScreen,
      this
    );

  //console.log('Show Screen Complete');
}

function CleanUp() {
  //console.log('Clean Up Started ', text_group);

  //stopCameraFeed();

  for (var i = 0; i < obj_but_list.length; i++) {
    obj_but_list[i].x = -game.width * 2;
    obj_but_list[i] = null;
  }
  for (var i = 0; i < obj_text_list.length; i++) {
    obj_text_list[i].x = -game.width * 2;
    obj_text_list[i].destroy();
    obj_text_list[i] = null;
  }
  for (var i = 0; i < obj_input_list.length; i++) {
    obj_input_list[i].x = -game.width * 2;
    obj_input_list[i] = null;
  }
  for (var i = 0; i < obj_list.length; i++) {
    obj_list[i].x = -game.width * 2;
    obj_list[i].destroy();
    obj_list[i] = null;
  }
  for (var i = 0; i < text_group.children.size; i++) {
    //console.log('Text Group');
    text_group.children.entries[i].destroy();
  }
  for (var i = 0; i < events_list.length; i++) {
    game.time.removeAllEvents();
  }

  obj_but_list = obj_but_list.filter(function (el) {
    return el != null;
  });

  obj_text_list = obj_text_list.filter(function (el) {
    return el != null;
  });

  obj_input_list = obj_input_list.filter(function (el) {
    return el != null;
  });

  obj_list = obj_list.filter(function (el) {
    return el != null;
  });

  cur_sfx_list.length = 0;

  screenBackBtn = false;

  //console.log('Clean Up Done');
}

function TransitScreen() {
  CleanUp();
  cur_scr = ++cur_scr % window.stage.screens.length;
  ShowScreen();
}

function ReloadScreen() {
  CleanUp();
  ShowScreen();
}

function prevScreen() {
  CleanUp();
  cur_scr = cur_scr - 1;
  if (cur_scr < 0) {
    cur_scr = 0;
    return;
  }
  ShowScreen();
}

function goScreen(scr_no) {
  CleanUp();

  if (scr_no > 0) {
    if (scr_no + 1 <= window.stage.screens.length) {
      cur_scr = scr_no;
      ShowScreen();
    } else {
      cur_scr = 0;
      ShowScreen();
    }
  } else {
    cur_scr = 0;
    ShowScreen();
  }
}

function nextScreen() {
  CleanUp();
  cur_scr = ++cur_scr % window.stage.screens.length;
  ShowScreen();
}

function goFull() {
  if (game.scale.isFullScreen) {
    game.scale.stopFullScreen();
  } else {
    game.scale.startFullScreen(false);
  }
}

// Custom group to Top
function groupToTop(obj, i) {
  ////console.log('GROUP TO TOP = ',obj,',DEPTH = ',i);
  if (i == 1) {
    top_group1.add(obj);
    //game.children.bringToTop(top_group1);

    setDepth(top_group1, 1);
  } else if (i == 2) {
    top_group2.add(obj);
    //game.children.bringToTop(top_group2);

    setDepth(top_group2, 2);
  } else if (i == 3) {
    top_group3.add(obj);
    //game.children.bringToTop(top_group3);

    setDepth(top_group3, 3);
  } else if (i == 4) {
    top_group4.add(obj);
    //game.children.bringToTop(top_group4);

    setDepth(top_group4, 4);
  } else if (i == 5) {
    top_group5.add(obj);
    //game.children.bringToTop(top_group5);

    setDepth(top_group5, 5);
  } else if (i == 6) {
    text_group.add(obj);
    //game.children.bringToTop(top_group5);

    setDepth(text_group, 6);
  }

  else if (i == 7) {
    top_group6.add(obj);
    //game.children.bringToTop(top_group6);

    setDepth(top_group6, 7);

} else if (i == 8) {
    top_group7.add(obj);
    //game.children.bringToTop(top_group6);

    setDepth(top_group7, 8);

} else if (i == 9) {
    top_group8.add(obj);
    //game.children.bringToTop(top_group6);

    setDepth(top_group8, 9);

}
}

function setDepth(group, depth) {
  ////console.log("GROUP = ",group);

  var list = group.children.entries;

  for (var i = 0; i < list.length; i++) {
    list[i].setDepth(depth);
  }
}

function buttonVisibility(status) {
  if (status == true) {
    for (var i = 0; i < obj_but_list.length; i++) {
      obj_but_list[i].alpha = 1;
    }
  } else if (status == false) {
    for (var i = 0; i < obj_but_list.length; i++) {
      obj_but_list[i].alpha = 0;
    }
  }
}

function textVisibility(status) {
  if (status == true) {
    for (var i = 0; i < obj_text_list.length; i++) {
      obj_text_list[i].alpha = 1;
    }
  } else if (status == false) {
    for (var i = 0; i < obj_text_list.length; i++) {
      obj_text_list[i].alpha = 0;
    }
  }
}

function inputFieldVisibility(status) {
  if (status == true) {
    for (var i = 0; i < obj_input_list.length; i++) {
      obj_input_list[i].alpha = 1;
    }
  } else if (status == false) {
    for (var i = 0; i < obj_input_list.length; i++) {
      obj_input_list[i].alpha = 0;
    }
  }
}

function transliterateText(str, transLang) {
  var transLangStatus = true;
  var transStrResult = "";
  if (transLang == "hindi") {
    pramukhIME.addKeyboard(PramukhIndic, "hindi");
  } else if (transLang == "tamil") {
    pramukhIME.addKeyboard(PramukhIndic, "tamil");
  } else if (transLang == "telugu") {
    pramukhIME.addKeyboard(PramukhIndic, "telugu");
  } else if (transLang == "malayalam") {
    pramukhIME.addKeyboard(PramukhIndic, "malayalam");
  } else if (transLang == "kannada") {
    pramukhIME.addKeyboard(PramukhIndic, "kannada");
  } else if (transLang == "bengali") {
    pramukhIME.addKeyboard(PramukhIndic, "bengali");
  } else if (transLang == "marathi") {
    pramukhIME.addKeyboard(PramukhIndic, "marathi");
  } else if (transLang == "gujarati") {
    pramukhIME.addKeyboard(PramukhIndic, "gujarati");
  } else if (transLang == "punjabi") {
    pramukhIME.addKeyboard(PramukhIndic, "punjabi");
  } else {
    transLangStatus = false;
  }

  if (transLangStatus) {
    str = str ? str.toLowerCase() : "";
    transStrResult = pramukhIME.convert(str);
  } else {
    transStrResult = str;
  }

  //   //console.log("transStrResult - fn -: ",transStrResult," == ",transLang);

  return transStrResult;
}

function init() {
  setProductParams();
}

function call_fn(func) {
  var timer = game.time.addEvent({
    delay: 1000 * func.delay, // ms
    callback: function () {
      eval(func.fn);
    },
    callbackScope: this,
    loop: false,
  });

  AddEvent(timer);
}

function SetBGColor(color) {
  game.stage.backgroundColor = color;
}

function SetBGTile(bg_sprite) {
  var bg_tile = game.add.tileSprite(XRes / 2, YRes / 2, XRes, YRes, bg_sprite);
  obj_list.push(bg_tile);
  //bg_tile.setOrigin(0.5,0.5);
}

function StartPage(num) {
  cur_scr = num;
}
String.prototype.startsWith = function (str) {
  return this.indexOf(str) == 0;
};

function find(str, sub) {
  if (str.indexOf(sub) == -1) {
    return false;
  } else {
    return true;
  }
}

/*
 Debug Modules
 */

function render() {
  if (!PROD_ENV) {
    // Input debug info
    game.debug.inputInfo(32, 32);
    //game.debug.spriteInputInfo(sprite, 32, 130);
    // game.debug.spriteInputInfo(start_bg, 0, 0);
    game.debug.pointer(game.input.activePointer);
  }
}

function download_local_file(file) {

  //onedownaload
  //var file="PROHLT010039075_04 _Policy document.pdf";
  var furl = "assets/files/download/" + file;
  //  //console.log(furl);
  var ext = file.substr(file.lastIndexOf(".") + 1);
  if (ext !== undefined && ext !== "") {
    ext = ext.toLowerCase();
    var allowed_ext = {
      pdf: "application/pdf",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      vcf: "vcf",
    };

    if (allowed_ext[ext] !== undefined) {
      var x = new XMLHttpRequest();
      x.open("GET", furl, true);
      x.responseType = "blob";
      x.onload = function (e) {
        download(x.response, file, allowed_ext[ext]);
      };
      x.send();
    } else {
      return false;
    }
  } else {
    return false;
  }
}

function download_local_file1(file) {
  var file = "PROHLT010039075_04_ProposalDocuments_Health Card.pdf";
  var furl = "assets/files/download/" + file;
  //  //console.log(furl);
  var ext = file.substr(file.lastIndexOf(".") + 1);
  if (ext !== undefined && ext !== "") {
    ext = ext.toLowerCase();
    var allowed_ext = {
      pdf: "application/pdf",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };

    if (allowed_ext[ext] !== undefined) {
      var x = new XMLHttpRequest();
      x.open("GET", furl, true);
      x.responseType = "blob";
      x.onload = function (e) {
        download(x.response, file, allowed_ext[ext]);
      };
      x.send();
    } else {
      return false;
    }
  } else {
    return false;
  }
}

function download_pdf_url(furl) {
  if (furl) {
    furl = furl.startsWith("window.") ? eval(furl) : furl;
  }

  if (furl) {
    var file_name = window.product_slug + ".pdf";
    var x = new XMLHttpRequest();
    x.open("GET", furl, true);
    x.responseType = "blob";
    x.onload = function (e) {
      download(x.response, file_name, "application/pdf");
    };
    x.send();
  }
}

function open_url(url_link) {
  if (url_link !== undefined && url_link !== "") {
    window.open(url_link, "_blank");
  } else {
    return false;
  }
}

function initialize() {
  // Images
  if (window.user_profile_image) {
    imageToData(window.user_image_url);
  }
}

/*
    Lang Related functions
 */

function loadLangFlow(setLang, setFlow, setScreen) {
  init();

  sysLang = setLang ? setLang : sysLang;
  sysFlow = setFlow ? setFlow : sysFlow;

  load_scrn = setScreen ? setScreen : 2;

  var lang_assets_fpath =
    "./assets/product_assets/" +
    window.flow_slug +
    "/js/flow_assets_" +
    sysLang +
    "_" +
    sysFlow +
    ".js";

  var lang_flow_fpath =
    "./assets/product_assets/" +
    window.flow_slug +
    "/js/flow_" +
    sysLang +
    "_" +
    sysFlow +
    ".js";

  var scroller_fpath = "./assets/js/common/plugins/scroller/scroller.js";
  var product_scroller_fpath =
    "./assets/js/common/plugins/scroller/productScroller.js";
  // var video_scroller_fpath = './assets/js/common/plugins/scroller/videoScroller.js';
  var gallery_fpath = "./assets/js/common/plugins/gallery/gallery.js";
  var gallery_scroller_fpath =
    "./assets/js/common/plugins/scroller/galleryScroller.js";

  /*console.log(document.fonts);

    document.fonts.ready.then(function () {
      alert('All fonts in use by visible text have loaded.');
       alert('Uniform loaded? ' + document.fonts.check('Uniform'));  // true
    });*/

  $.getScript(scroller_fpath, function () {
    $.getScript(product_scroller_fpath, function () {
      $.getScript(gallery_fpath, function () {
        $.getScript(gallery_scroller_fpath, function () {
          console.log("Loaded Gallery");

          //  $.getScript(video_scroller_fpath,function(){
          $.getScript(lang_assets_fpath, function () {
            $.getScript(lang_flow_fpath, function () {
              $.when(langAssets()).then(function () {
                game.load.start();
              });
            });
          });
        });
      });
    });
  });
  //});

  // $.getScript(video_scroller_fpath,function(){
  // 	 $.getScript(lang_assets_fpath, function() {
  //                             $.getScript(lang_flow_fpath, function() {
  //                                 $.when(langAssets()).then(function() {
  //                                     game.load.start();
  //                                 });
  //                             });
  //                         });
  //      });
}

/*
Product Related Custom functions
 */
// let fdata;
function setProductParams() {
  if (window.flow_slug === "abhi_pivc") {
    window.p_POLICY_NAME = "Active Health";
    window.p_POLICY_NUMBER = "ABHI1234567";
    window.p_CUSTOMER_NAME = "Ramkumar G";
    window.p_MOBILE_NUMBER = "944414428";
    window.p_EMAIL = "ramkumar.g@gmail.com";
    window.p_DOB = "06-05-1991";
    window.p_GENDER = "Male";
    window.p_OCCUPATION = "Salaried";
    window.p_ANNUAL_INCOME = "Rs. 6,00,000";
    window.p_CITY_RESIDENCE = "Bangalore";
    window.p_HEIGHT = "180";
    window.p_WEIGHT = "80";
  }
}

function getGeoLocation() {
  //var lat;
  //console.log("Location Finished : fn ");
  if (navigator.geolocation) {
    //console.log("Location Finished : geolocation ");
    var lat = navigator.geolocation.getCurrentPosition(function (pos) {
      //console.log("Location Finished : geolocation - pos" + pos.coords.latitude);
      //lat = pos.coords.latitude;
      latitude_value = pos.coords.latitude;
      longitude_value = pos.coords.longitude;
      //return pos.coords.latitude;
    });
  }
}
//var x1;
var latitude_value, longitude_value;

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
    //console.log(latitude_value, longitude_value);
  } else {
  }
}

function showPosition(position) {
  latitude_value = position.coords.latitude + "";
  longitude_value = position.coords.longitude + "";
  //return position.coords.latitude+","+position.coords.longitude;
  ////console.log("POSITION = ",position.coords.latitude,position.coords.longitude);
  //console.log("POSITION = ", latitude_value, longitude_value);
}

function productInit() {
  getGeoLocation();
}

function downloadImageJPG(furl, fname) {
  var x = new XMLHttpRequest();
  x.open("GET", furl, true);
  x.responseType = "blob";
  x.onload = function (e) {
    download(x.response, fname, "image/jpeg");
  };
  x.send();
}

function open_video(file_name) {
  window.open(file_name, "_blank");
}

function open_screenshot(file_name) {
  window.open(file_name, "_blank");
}

function getScreenImgDataURL() {
  var phaserCanvas = document.getElementById(game_canvas_id);
  return phaserCanvas.toDataURL("image/jpeg", 1.0)
    ? phaserCanvas.toDataURL("image/jpeg", 1.0)
    : null;
}

// Custom Text Type
function typeCustomText(txt_anim_str) {
  let anim = JSON.parse(txt_anim_str);
  PlayTextAnim(anim);
}

// Reload Page
function reloadPage() {
  window.location.reload(true);
}

// Camera Error
function cameraAccessError() {
  let cameraStatus = camAccessStatus();

  if (!cameraStatus) {
    if (cameraErrorPageStatus) {
      setTimeout(function () {
        CleanUp();
        StartPage(cameraErrorPageNo);
        ShowScreen();
      }, 0);
    }
  }
}

var latitude_value, longitude_value;

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
    //console.log(latitude_value, longitude_value);
  } else {
  }
}

function showPosition(position) {
  latitude_value = position.coords.latitude + "";
  longitude_value = position.coords.longitude + "";

  //console.log("POSITION = ", latitude_value, longitude_value);
}

function click(x, y) {
  var ev = new MouseEvent("click", {
    view: window,
    bubbles: true,
    cancelable: true,
    screenX: x,
    screenY: y,
  });

  var el = document.elementFromPoint(x, y);

  el.dispatchEvent(ev);
}

function soundInit() {
  //console.log("fn : soundInit");
}

function audioReplay() {
  //console.log("fn : audioReplay");
  if (cur_sfx_list.length > 0) {
    currentSound = cur_sfx_list[0].play();
  }
}

//network type

function connectionType() {
  //console.log('CONNECTION TYPE');

  try {
    connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    //console.log(connection);

    type = connection.effectiveType;
    nettype = connection.effectiveType;
    netrtt = connection.rtt;
    netdown = connection.downlink;

    connection.addEventListener("change", updateConnectionStatus);
  } catch (e) {
    //console.log('Exception in connection type ', e);
  }
}

function updateConnectionStatus() {
  type = connection.effectiveType;
  nettype = connection.effectiveType;
  netrtt = connection.rtt;
  netdown = connection.downlink;
}

function playAudio(audio) {
  if (cur_sfx_list.length > 0) {
    cur_sfx_list[0].stop();
    cur_sfx_list.length = 0;
  }
  cur_sfx_list.push(game.sound.add(audio));
  cur_sfx_list[0].play();
}

function add_type_and_select_dropdown_area() {
  console.log(document.getElementById(game_canvas_id));
  var el = document.getElementById("area-div");

  console.log(el);

  var domElement = game.add.dom(377, 1143, el);

  var child = domElement.getChildByID("area-input");
  console.log(child);
  var style = child.style;
  style.width = "680px";
  style.height = "65px";
  style.fontSize = "45px";
  console.log(child.style);
  domElement.updateSize();

  domElement.setDepth(3);
  domElement.setOrigin(0, 0.5);

  obj_list.push(domElement);

  console.log(domElement);
}

function showInputField(ip_id) {
  getInputObject(ip_id).alpha = 1;
}

var img_canvas;
function addImageFromUrl(url, xpos, ypos, width, height) {
  img_canvas = game.add.rexCanvas(xpos, ypos, width, height);
  img_canvas.setDepth(3); //3
  img_canvas.setOrigin(0.5, 0.5);
  // img_canvas.setStrokeStyle("border-radius",'18px');
  //  img_canvas.css("border-radius","18px");

  img_canvas.fill("#f26421");

  var context = img_canvas.getContext();

  var img = new Image();
  img.addEventListener(
    "load",
    function () {
      context.drawImage(img, 0, 0, width, height);
    },
    false
  );
  img.src = url; // Set source path
}

function addImageToScroll(url) {
  console.log(url);
  var width = 900; //1080//1000
  var height = 300; //550

  var img_canvas = game.add.rexCanvas(0, 0, width, height);
  img_canvas.setDepth(3);
  img_canvas.setOrigin(0.5, 0.5);
  // img_canvas.setStyle(border-radius:50%);

  // img_canvas.fill("#FFFFFF");

  var context = img_canvas.getContext();

  var img = new Image();
  img.addEventListener(
    "load",
    function () {
      context.drawImage(img, 0, 0, width, height);
    },
    false
  );
  img.src = url; // Set source path

  return img_canvas;
}

function popup(sprite, duration) {
  var gameObject = getSpriteObject(sprite);
  gameObject.alpha = 1;
  //var duration=3000;

  game.plugins.get("rexscaleplugin").popup(gameObject, duration, "x");
}

function flash(gameObject) {
  var gameObject = getSpriteObject(gameObject);
  gameObject.alpha = 1;

  var flash = game.plugins.get("rexflashplugin").add(gameObject, {
    duration: 500,
    repeat: 2,
  });

  flash.flash();
}

function shake(gameObject) {
  var gameObject = getSpriteObject(gameObject);
  gameObject.alpha = 1;

  var shake = game.plugins.get("rexshakepositionplugin").add(gameObject, {
    mode: 1, // 0|'effect'|1|'behavior'
    duration: 500,
    magnitude: 10,
    magnitudeMode: 1, // 0|'constant'|1|'decay'
  });

  shake.shake();
}

var bg_music;
function playBG(file) {
  bg_music = game.sound.add(file);
  bg_music.play();
  bg_music.setVolume(0.2);
}

function submit_form() {
  open_url(
    "https://dev.anoorcloud.in/app_form/assets/pdf/Clover-eBrochure-25th-April.pdf"
  );
}

var views_text;
function views() {
  //alert("slug");
  var cururlset = window.location.href.trim();
  //console.log(cururlset)
  cururlset = cururlset.split("/");
  var finalslug = cururlset[cururlset.length - 1];

  var slug = window.location.search.substring(0);
  //alert(finalslug);
  var form = new FormData();
  form.append("slug", finalslug);
  var settings = {
    url: "https://benzvcard.sundarammotors.com/livebenzapi/api/updateCounter",
    method: "POST",
    timeout: 0,
    processData: false,
    mimeType: "multipart/form-data",
    contentType: false,
    data: form,
  };

  $.ajax(settings).done(function (response) {
    console.log("VIEWS = ", response);

    if (views_text) views_text.destroy();

    views_text = addTextToGame(
      response,
      155,
      45,
      fontFamilyLangArr[sysLang],
      "50px",
      "#000000",
      "center",
      1080,
      0.5,
      0.5,
      false
    );
  });
}

function animateLogo() {
  console.log(game);
  var logo = game.physics.add.sprite(220, 150, "mercsprite");
  logo.setScale(0.6);

  game.anims.create({
    key: "normal",
    frames: game.anims.generateFrameNumbers("mercsprite", {
      start: 1,
      end: 49,
    }),
    frameRate: 20,
    repeat: -1,
  });

  logo.anims.play("normal", true);
}
// var pattern = /^\(\d{3}\)\s*\d{3}(?:-|\s*)\d{4}$/
function phone_callback() {
  user_analytics("user_Analytics_contact");
  // window.open("tel:{pattern}"+' '+window.params.mobile);
  window.open("tel:" + window.params.mobile, "_self");
}

function mail_callback() {
  user_analytics("user_Analytics_email");
  window.open("mailto:" + window.params.mailId, "_self");
}
function address_callback() {
  user_analytics("user_Analytics_address");
  var map = window.params.address_link;
  //window.link = "https://www.google.com/maps/search/" + map;
  window.open(window.params.address_link, "_blank");
  //  window.open(window.params.location[0].link);
  // get_location(); location
}

function location_callback() {
  var locatemap = window.params.location.toLowerCase();
  window.link = "https://www.google.com/maps/search/" + locatemap;
  window.open(window.link, "_blank");
}

function website_callback() {
  window.open(window.params.webLink[0].link);
}

function website() {
  // goToPage(2);
  user_analytics("user_Analytics_website");
  window.open("https://www.lichousing.com/ ");
  //window.open("http://www.sunshineschool.in/");
}
// function facebook_callback() {
//   user_analytics("user_Analytics_facebook");
//   //alert(window.facebook_link);
//   //window.open(facebook_link);
//   window.open_url("https://www.facebook.com/lichousingloans/");
// }
// function instagram_callback() {
//   /* if(typeof(window.AMGInstagram_link)!='undefined' && window.AMGInstagram_link!=''){
// 		window.open(AMGInstagram_link);
// 	}else{
// 		 window.open(insta_link);
// 	} */
//   user_analytics("user_Analytics_instagram");
//   window.open_url(
//     "https://www.instagram.com/lichfl_official/?igshid=YmMyMTA2M2Y="
//   );
// }
function twitter_callback() {
  //window.open(twitter_link);
  user_analytics("user_Analytics_twitter");
  window.open_url("https://twitter.com/LIC_HFL?ref_src=twsrc%5Etfw");
}

// function linkedin_callback() {
//   //window.open(linkedin_link);
//   user_analytics("user_Analytics_linkedin");
//   window.open_url(
//     "https://www.linkedin.com/company/lic-housing-finance-limited/"
//   );
// }
//  function youtube_callback()
// {
//     window.open(youtube_link);
//  }
function enquiry_callback() {
  window.open(window.params.webLink[0].link);
}
function contactvcf() {
  user_analytics('user_Analytics_savecontact')
  window.open(window.params.contactVCF);
}

function download_local_file(file) {
  var furl = file;

  var file_name = file.substr(file.lastIndexOf("/") + 1);

  var ext = file.substr(file.lastIndexOf(".") + 1);

  if (ext !== undefined && ext !== "") {
    ext = ext.toLowerCase();

    var allowed_ext = {
      pdf: "application/pdf",

      doc: "application/msword",

      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

      vcf: "vcf",
    };

    if (allowed_ext[ext] !== undefined) {
      var x = new XMLHttpRequest();

      x.open("GET", furl, true);

      x.responseType = "blob";

      x.onload = function (e) {
        download(x.response, file_name, allowed_ext[ext]);
      };

      x.send();
    } else {
      return false;
    }
  } else {
    return false;
  }
}

var qr_img_canvas;
function addqrImageFromUrl(url, xpos, ypos, width, height) {
  qr_img_canvas = game.add.rexCanvas(xpos, ypos, width, height);
  // qr_img_canvas.setDepth(2);//3
  qr_img_canvas.setOrigin(0.5, 0.5);
  qr_img_canvas.setScale(0.48); //0.55
  // img_canvas.setStrokeStyle("border-radius",'18px');
  //img_canvas.setStyle("border-radius","18px")

  qr_img_canvas.fill("#ffff00");

  var context = qr_img_canvas.getContext();

  var img = new Image();
  img.addEventListener(
    "load",
    function () {
      context.drawImage(img, 0, 0, width, height);
    },
    false
  );
  img.src = url; // Set source path
}

// function qrcode()
// {
//   var  qr_image = window.params.qrcode;
//      addqrImageFromUrl(qr_image,875,680,500,500);//107,118
//     //window.open(window.params.qrcode!='');
// }

function addMenu() {
  addMenuScroller(540, 1788, 1080, 135, 0x000000, 0xd3d3d3, 0xd3d3d3);
}

function addAboutUs() {
  var content =
    "Our Specialities\nKnowledgeable team of professionals\nComplete client satisfaction\nAffordable pricing\nOn-time deliver/ execution\nReliable services\nLive In Touch With Our Customers\nA great experience with Happy clients\nLow Price Guarantee with best services\nSundaram Motors is a division of TVS & Sons Madurai, and has been in the automobile industry for over six decades and has a strong association with reputed automobile vehicle manufacturers and corporate suppliers. Sundaram Motors turnover exceeds ? 1800 crores and is involved in sales and service of cars, apart from after- market parts distribution. The division has 17 dealerships for cars, and a network of 148 parts distribution outlets.\n\nOver a time, the ambitious expansion of the parts distribution business has firmly established Sundaram Motors as one of the largest distributors of automobile components manufactured by some of the most prominent companies in the automobile ancillary industry in India. The network caters to over 35000 retailers in the country";
  addStaticContentScroller(
    540,
    850,
    800,
    1000,
    0x000000,
    0xd3d3d3,
    0xd3d3d3,
    content
  );
}

function addProducts() {
  addProductsScroller(540, 1200, 950, 1300, 0x000000, 0xd3d3d3, 0xd3d3d3);
}

function addVideos() {
  //alert("videos");
  // addVideosScroller(540,1000,950,1300,0x000000,0xd3d3d3,0xd3d3d3);//540,1000,950,1300
  // addVideosScroller(540,1000,950,1300,0xFFFFFF,0x015fa5,0xd3d3d3);
  addVideosScroller(540, 1000, 950, 1300, 0x015fa5, 0xd3d3d3);
  // addVideosScroller(540,1000,950,1600,0x000000,0xd3d3d3,0xd3d3d3);
  // addVideosScroller(540,1400,950,1300,0x000000,0xd3d3d3,0xd3d3d3);
}
function addVideos_offer() {
  //alert("videos");
  // addVideosScroller(540,1000,950,1300,0x000000,0xd3d3d3,0xd3d3d3);//540,1000,950,1300
  // addVideosScroller(540,1000,950,1300,0xFFFFFF,0x015fa5,0xd3d3d3);

  // addVideosScroller(540,1000,950,1600,0x000000,0xd3d3d3,0xd3d3d3);
  // addVideosScroller(540,1400,950,1300,0x000000,0xd3d3d3,0xd3d3d3);
  //addVideosScroller_new(540,1000,1350,1200,0xFFFFFF,0x015fa5,0x015fa5);
  addVideosScroller_new(540, 1000, 1050, 1200, 0xffffff, 0x015fa5, 0x015fa5);
}

function addGallery() {
  addImagesToGallery();
}

function addFeedback() {}

// function callHome()
// {
//    console.log('Home Called');
//    goToPage(2);
// }

// function callAboutUs()
// {
//    // goToPage(3);
// }

// function callProducts()
// {
//    // goToPage(4);
// }

function callVideos() {
  //goToPage(3);//5
}

// function callGallery()
// {
//    // goToPage(6);
// }

function callFeedback() {
  window.open(window.params.webLink[6].link);
}

var address;
function displayProfileDetails() {
  // var profile_name = window.params.fname;
  // if (window.params.fname != null) {
  //   if (profile_name.length >= 27) {
  //     getTextObject("P_PROFILE_NAME").setFontSize(43);
  //   }
  //   getTextObject("P_PROFILE_NAME").setText("" + profile_name);
  // } else {
  //   getTextObject("P_PROFILE_NAME").setText("" + window.params.fname);
  // }

  //getTextObject('P_DESIGNATION').setText(window.params.designation,28);
  getTextObject("P_PROFILE_NAME").setText(
    "" + window.params.fname + " " + window.params.lname + ""
  );
  getTextObject('P_DESIGNATION').setText(window.params.designation)
//  getTextObject("P_DEPARTMENT").setText(window.params.department);
  getTextObject("P_MOBILE").setText(window.params.mobile);
  getTextObject("P_MAIL").setText(wordWrap(window.params.mailId, 19));
  //getTextObject("P_OFFICE").setText(window.params.office);
 getTextObject("P_ADDRESS").setText(window.params.address);

  // getTextObject("P_BLOOD_GROUP").setText(window.params.bloodgroup);



  // getTextObject("P_LOCATION").setText(wordWrap(window.params.location, 10));

  // getTextObject('P_DESIGNATION').setText(wordWrap(window.params.designation,28));//34//32
  //  getTextObject('P_DESIGNATION').setText(window.params.designation,28);
  //  getTextObject('P_AGENCY_NAME').setText(window.params.agency_name);
  // getTextObject('P_MOBILE').setText(window.params.mobile);
  //
  //  getTextObject('BP_CODE').setText(window.params.bp_code);
  //  getTextObject('P_ADDRESS').setText(window.params.address);
  //getTextObject('P_LOCATION').setText(wordWrap(other_department_location,42));//38//45//46
  //  getTextObject('P_WEBSITE').setText(wordWrap(window.params.webLink[0].link,39));//32
  // getTextObject('P_LOCATION').setText(other_department_location);//38//45//46//42
  // getTextObject('P_WEBSITE').setText(window.params.webLink[0].link,20);//32//35
  // getTextObject('P_PROFILE_NAME').setText(window.params.fname);
  // getTextObject('P_COMPANY_NAME').setText(window.params.companyName);
  //getTextObject('P_LOCATION').setText(window.params.location[0]..data);
  //getTextObject('P_WEBSITE').setText(window.params.webLink[0].link);
}

function displayProfileDetails_ios() {
  if (window.params.fname != null && window.params.lname != null) {
    getTextObject("P_PROFILE_NAME").setText(
      "" + window.params.fname + " " + window.params.lname + ""
    );
  } else {
    getTextObject("P_PROFILE_NAME").setText("" + window.params.fname);
  }

  getTextObject("BP_CODE").setText(window.params.bp_code);
  getTextObject("P_DESIGNATION").setText(window.params.designation, 28);
}

function displayaddressdetails() {
  if (window.params.address) {
    // if (window.params.address.length >= 0  && window.params.address.length <= 125)
    if (window.params.address.length>120) {
      if (getTextObject(window.params.address)) {
        getTextObject(window.params.address).setFontSize(34);
        getTextObject(window.params.address).setWordWrapWidth(780);
        getTextObject(window.params.address).y = 1188;
      }
    }


    
    //else
    // {
    //   if (window.params.address.length >= 126) {
    //     if (getTextObject(window.params.address)) {
    //       getTextObject(address).setFontSize(38);
    //       getTextObject(address).y = 1140;
    //     }
    //   }
    // }
  }
}


//window.params.mailId.length. = 19
function testWhite(x) {
  var white = new RegExp(/^\s$/);
  return white.test(x.charAt(0));
}
//end of wordwrap

//wordwrap function
function wordWrap(str, maxWidth) {
  var newLineStr = "\n";
  done = false;
  res = '';
  while (str.length > maxWidth) {
      found = false;
      // Inserts new line at first whitespace of the line
      for (i = maxWidth - 1; i >= 0; i--) {
          if (testWhite(str.charAt(i))) {
              res = res + [str.slice(0, i), newLineStr].join('');
              str = str.slice(i + 1);
              found = true;
              break;
          }
      }
      // Inserts new line at maxWidth position, the word is too long to wrap
      if (!found) {
          res += [str.slice(0, maxWidth), newLineStr].join('');
          str = str.slice(maxWidth);
      }

  }

  return res + str;
}


function displaymaildetails() {
  if (window.params.mailId) {
    // if (window.params.address.length >= 0  && window.params.address.length <= 125)
    if (window.params.mailId.length>19) {
      if (getTextObject(window.params.mailId)) {
        getTextObject(window.params.mailId).setFontSize(34);
        //getTextObject(window.params.mailId).setWordWrapWidth(20);
         getTextObject(window.params.mailId).y = 1040;
      }
    }
  }
}


function displaydepartmentdetails() {
  if (window.params.department) {
    // if (window.params.department.length >= 0  &&
    // window.params.department.length <= 125)
    {
      if (getTextObject(window.params.department)) {
        getTextObject(window.params.department);

        //   getTextObject(window.params.department).text = getTextObject(window.params.department).text.split(' ');
        //getTextObject(window.params.department).text = getTextObject(window.params.department).text.charAt(0).toUpperCase() + getTextObject(window.params.department).text.slice(1).toLowerCase();
        getTextObject(window.params.department).text = toTitleCase(
          window.params.department
        );

        //  getTextObject(window.params.department).text = getTextObject(window.params.department).text.join(' ');
        // getTextObject(window.params.designation).setWordWrapWidth(650);
        // getTextObject(window.params.department).y = 1170;
        // getTextObject(window.params.department).setFontSize(38);
        // getTextObject(window.params.department).y = 1170;
      }
    }
  }
}

// function capitalizeFirstLetter() {
//   // Split the sentence into words
//   var words =  getTextObject(window.params.department).split(' ');

//   // Capitalize the first letter of each word
//   var capitalizedWords = words.map(word => getTextObject(window.params.department).text.charAt(0).toUpperCase() + getTextObject(window.params.department).text.slice(1).toLowerCase());

//   // Join the words back into a sentence
//   var capitalizedSentence = capitalizedWords.join(' ');

//   return capitalizedSentence;
// }

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function toTitleCase(txt) {
  return txt.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

//office name - designation
function empDesignation() {
  if (window.params.designation) {
    if (
      window.params.designation.length >= 18 &&
      window.params.designation.length <= 64
    ) {
      if (getTextObject(window.params.designation)) {
        getTextObject(window.params.designation).setFontSize(42);
        //getTextObject(window.params.designation).y = 400;
        getTextObject(window.params.designation).setWordWrapWidth(750);
        getTextObject(window.params.designation).text = getTextObject(
          window.params.designation
        ).text.toUpperCase();
      }
    } else {
      if (window.params.designation.length >= 65) {
        if (getTextObject(window.params.designation)) {
          getTextObject(window.params.designation).setFontSize(35);
          getTextObject(window.params.designation).y = 420;
          getTextObject(window.params.designation).text = getTextObject(
            window.params.designation
          ).text.toUpperCase();
        }
      }
    }
  }
}




//office name - region
// function officeName() {
//   if (window.params.office) {
//     if (window.params.office.length >= 22) {
//       if (getTextObject(window.params.office)) {
//         getTextObject(window.params.office).setFontSize(36);
//       }
//     }
//   }
// }

//office city - office
//   function officeCity(){
//     if(window.params.location){
//         if(window.params.location.length >= 11){ // && window.params.location.length <= 16
//           if(getTextObject(window.params.location)){
//             getTextObject(window.params.location).setFontSize(34);
//           }
//         }
// else{
// if(window.params.location.length >= 17){
//     if(getTextObject(window.params.location)){
//         getTextObject(window.params.location).setFontSize(27);
//        // getTextObject(window.params.location).setWordWrapWidth(550);
//     }
//     }
//     // }
//  }
// }

//wordwrap function
function wordWrap(str, maxWidth) {
  var newLineStr = "\n";
  done = false;
  res = "";
  while (str.length > maxWidth) {
    found = false;
    // Inserts new line at first whitespace of the line
    for (i = maxWidth - 1; i >= 0; i--) {
      if (testWhite(str.charAt(i))) {
        res = res + [str.slice(0, i), newLineStr].join("");
        str = str.slice(i + 1);
        found = true;
        break;
      }
    }
    // Inserts new line at maxWidth position, the word is too long to wrap
    if (!found) {
      res += [str.slice(0, maxWidth), newLineStr].join("");
      str = str.slice(maxWidth);
    }
  }

  return res + str;
}

function testWhite(x) {
  var white = new RegExp(/^\s$/);
  return white.test(x.charAt(0));
}
//end of wordwrap

// {
//   if (window.params.fname != null && window.params.lname != null) {
//     getTextObject("P_PROFILE_NAME").setText(
//       "" + window.params.fname + " " + window.params.lname + ""
//     );
//   } else {
//     getTextObject("P_PROFILE_NAME").setText("" + window.params.fname);
//   }

//   getTextObject("BP_CODE").setText(window.params.bp_code);
//   getTextObject("P_DESIGNATION").setText(window.params.designation, 28);
// }

function clearcall() {
  // var image = window.params.image;
  img_canvas.clear();
  img_canvas.destroy();
  //console.log(img_canvas);
}

//wordwrap function
function wordWrap(str, maxWidth) {
  var newLineStr = "\n";
  done = false;
  res = "";
  while (str.length > maxWidth) {
    found = false;
    // Inserts new line at first whitespace of the line
    for (i = maxWidth - 1; i >= 0; i--) {
      if (testWhite(str.charAt(i))) {
        res = res + [str.slice(0, i), newLineStr].join("");
        str = str.slice(i + 1);
        found = true;
        break;
      }
    }
    // Inserts new line at maxWidth position, the word is too long to wrap
    if (!found) {
      res += [str.slice(0, maxWidth), newLineStr].join("");
      str = str.slice(maxWidth);
    }
  }

  return res + str;
}

function testWhite(x) {
  var white = new RegExp(/^\s$/);
  return white.test(x.charAt(0));
}
//end of wordwrap

//social_media
window.facebook_link,
  window.insta_link,
  window.linkedin_link,
  window.youtube_link,
  window.twitter_link,
  window.AMGInstagram_link;

//console.log("GAME JS");

function media() {
  // get_location();
  // alert(window.params);
  for (var i = 0; i < window.params.socialLink.length; i++) {
    if (window.params.socialLink[i].data == "Facebook") {
      window.facebook_link = window.params.socialLink[i].link;
      //console.log("facebook_link"+facebook_link);
    } else if (window.params.socialLink[i].data == "Instagram") {
      window.insta_link = window.params.socialLink[i].link;
      // console.log(insta_link);
    } else if (window.params.socialLink[i].data == "LinkedIn") {
      window.linkedin_link = window.params.socialLink[i].link;
      //console.log(linkedin_link);
    } else if (window.params.socialLink[i].data == "AMG Instagram") {
      window.AMGInstagram_link = window.params.socialLink[i].link;
      //console.log(AMGInstagram_link);
    } else if (window.params.socialLink[i].data == "Twitter") {
      window.twitter_link = window.params.socialLink[i].link;
      //console.log(twitter_link);
    }
  }
}
//media();

//input field with whatsapp share
var yourMessage = window.cur_url;
var yourNumber = window.params.ugcNumber;

function handleWhatsappShare(e) {
  // const { value } = document.getElementById('whatsapp-input');
  value = "91" + getInputObject("number").text;
  //value = '91'+getInputObject("number").text;

  message = yourMessage;
  if (value.length < 10) {
    e.preventDefault();
    return;
  }
  window.open(
    "https://api.whatsapp.com/send?phone=" +
      value +
      "&text=%20" +
      window.cur_url
  );
  //  e.href = `https://wa.me/${iti.getNumber()}?text=${window.location.href}`;
}

function sendWhatsapp() {
  value = getInputObject("number").text;
  message = yourMessage;
  // var url     = "www.abcd.com/?name=" + name;
  var url = "https://api.whatsapp.com/send?phone="; // + value + '&text=%20' + message;
  var sMsg = encodeURIComponent(
    "hi this is " + value + " and my link is " + url
  );
  var whatsapp_url = "whatsapp://send?text=" + sMsg;
  window.location.href = whatsapp_url;
}

// end input field with whatsapp share

//whatsapp icon function
// https://api.whatsapp.com/send?phone=+{{ *YOURNUMBER* }}&text=%20{{ *YOUR MESSAGE* }}

// var yourMessage = "Got reference from your Digital vCard. Want to know more about your products and services.";
// var yourMessage = window.cur_url;
var yourNumber = window.params.ugcNumber;

function getLinkWhastapp() {
  user_analytics("user_Analytics_whatsapp");
  var text = "number:" + window.params.whatsapp_no;
  window.open(
    "https://api.whatsapp.com/send?phone=" + window.params.whatsapp_no,
    "_self" + "&text=%20"
  );
}

/*function getLinkWhastapp(number, message) {

  message = "Got reference from your Digital Interactive Card. Want to know more about your products and services."//.split(' ').join('%20')
  var text="number:"+number+"message:"+message;
  window.open('https://api.whatsapp.com/send?phone=' + window.params.ugcNumber,'_self' + '&text=%20' + message)
  
}
*/

// end whatsapp icon function

function click_mail() {
  // alert(mail);
  if (cur_scr == 4) {
    send.alpha = 1;
  } else cur_scr == "";
  {
    send.destroy();
  }
}
// function contactvcf() {
//   user_analytics("user_Analytics_savecontact");
//   window.open(window.params.contactVCF);
// }

function open_share() {
  user_analytics("user_Analytics_share_info");
  if (navigator.share) {
    navigator
      .share({
        title: window.finalslug,
        url: window.cur_url,
      })
      .then(() => {
        console.log("Thanks for sharing!");
      })
      .catch(console.error);
  } else {
  }
}

//share icon function

// var flagShare = 0;

function click_share_new() {
  // alert("hfhgf");

  if (flagShare == 0) {
    share_social_media_new();
    flagShare = 1;
  } else {
    if (flagShare == 1) {
      share.destroy();
      facebook.destroy();
      //  twitter.destroy();
      linkedin1.destroy();
      email.destroy();
      telegram.destroy();
      sms.destroy();
      app.destroy();
      flagShare = 0;
    }
  }
}

var share, facebook, twitter, linkedin1, email, telegram, sms, close, app;

function share_social_media_new() {
  //alert("gghh");
  //game.load.image('share_bg', 'assets/images/common/share_bg.png');
  share = game.add.sprite(430, 1675, "rbgg"); //500,700,700,900,620,1150//670,1385
  // share = game.add.sprite(785, 1405, 'rbg');//500,700,700,900,620,1150//670,1385
  facebook = game.add.sprite(660, 1686, "facebook").setInteractive(); //250,880//330,1140//550,1380
  //twitter = game.add.sprite(340, 1653, 'twitter_new').setInteractive();//400,880//480,1140//675,1180
  linkedin1 = game.add.sprite(370, 1687, "linkedin").setInteractive(); //555,880//635,1140//795,1380
  email = game.add.sprite(470, 1689, "mail_new").setInteractive(); //x=-200,700,880//780,1140//910,1380
  telegram = game.add.sprite(570, 1688, "telegram").setInteractive(); //1020,1380
  sms = game.add.sprite(190, 1684, "sms").setInteractive(); //x=-200,835,880//915,1140//1130
  //close = game.add.sprite(1045, 1312, 'close_icon2').setInteractive();//855,515,1005,295//975,955
  app = game.add.sprite(280, 1688, "app").setInteractive();

  share.setDepth(10); //10
  facebook.setDepth(10);
  // twitter.setDepth(11);
  linkedin1.setDepth(10);
  email.setDepth(11);
  telegram.setDepth(11);
  sms.setDepth(11);
  app.setDepth(11);
  //close.setDepth(11);
  //instagram.setDepth(11);
  //whatsapp.setDepth(11);
  console.log("facebook", facebook);

  share.setScale(0.72); //1.0,0.72
  facebook.setScale(1.4); //2.0
  // twitter.setScale(0.4);//.5
  linkedin1.setScale(1.4);
  email.setScale(1.7);
  telegram.setScale(1.6);
  sms.setScale(1.9);
  app.setScale(0.1);
  //close.setScale(1.0);//1.3
  // instagram.setScale(0.8);
  // whatsapp.setScale(2.0);

  // close.on('pointerdown', function (pointer) {
  //share.alpha=0;
  //  facebook.alpha=0;
  //  //instagram.alpha=0;
  //  twitter.alpha=0;
  //  linkedin.alpha=0;
  //  close.alpha=0;
  //  // whatsapp.alpha=0;
  //   email.alpha=0;
  //   telegram.alpha=0;

  // });

  // var yourNumber = window.params.ugcNumber;
  // var yourMessage = window.cur_url;

  facebook.on("pointerdown", function (pointer) {
    window.open("https://www.facebook.com/sharer.php?u=" + window.cur_url);
  });

  // instagram.on('pointerdown', function (pointer) {
  //
  // });
  // twitter.on('pointerdown', function (pointer) {

  //  window.open( 'https://twitter.com/intent/tweet?url='+window.cur_url);
  // });
  linkedin1.on("pointerdown", function (pointer) {
    window.open(
      "https://www.linkedin.com/shareArticle?mini=true&url=" + window.cur_url
    );
  });
  email.on("pointerdown", function (pointer) {
    // window.open("mailto:"+window.params.mailId);
    //window.open("mailto:?body=tisbody&subject=thisbethesubject") ;
    //window.open("mailto:?body=url="+window.cur_url) ;
    window.open("mailto:?body=" + window.cur_url, "_self");
  });

  telegram.on("pointerdown", function (pointer) {
    window.open("https://telegram.me/share/url?url=" + window.cur_url);
  });
  sms.on("pointerdown", function (pointer) {
    //window.open('sms:'+window.params.ugcNumber+'?body=','_self');
    //window.open('sms:'+window.params.ugcNumber+'?body=' +window.cur_url);
    //window.open('sms:'+window.params.ugcNumber,'_self');
    window.open("sms:?body=" + window.cur_url, +window.params.mobile);
  });
  //var message;
  //var yourMessage = window.cur_url;
  app.on("pointerdown", function (pointer) {
    //message = "Got reference from your Digital Interactive Card. Want to know more about your products and services."//.split(' ').join('%20')
    window.open(
      "https://api.whatsapp.com/send?phone=" + "&text=%20" + window.cur_url
    );
    //window.open('https://api.whatsapp.com/send?phone=' + value + '&text=%20' +  window.cur_url);
    //  e.href = `https://wa.me/${iti.getNumber()}?text=${window.location.href}`;
    // window.open("handleWhatsappShare()");
  });
}
var sent;
async function ClickOnMail_new() {
  sent = false;

  //alert("hai");
  //getTextObject("Please fill all the fields");

  name1 = getInputObject("name").text;

  phonenumber = getInputObject("phoneNumber").text;
  mail1 = getInputObject("email").text;
  // var pattern = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;

  msg1 = getInputObject("message").text;

  if (name1 == "" || phonenumber == "" || mail1 == "" || msg1 == "") {
    //alert("Please fill the fields");

    if (sent == false) {
      getTextObject("Please fill all the fields").alpha = 1;

      setTimeout(function () {
        getTextObject("Please fill all the fields").alpha = 0;
      }, 4000);
    }

    //getTextObject.alpha=1;
  } else {
    var mob_regex = /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[789]\d{9}$/;
    if (mob_regex.test(phonenumber)) {
      if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail1)) {
        //getTextObject("Please Wait").alpha=0;
        //getTextObject("Sending Email").alpha=1;
        //
        //
        // getTextObject("Please Wait").alpha=1;

        var result = await mailenquiry(
          window.mail1,
          window.params.mailId,
          window.name1,
          window.msg1,
          window.phonenumber
        );
      } else {
        getTextObject("Please provide valid email address").alpha = 1;

        setTimeout(function () {
          getTextObject("Please provide valid email address").alpha = 0;
        }, 4000);
      }
    } else {
      getTextObject("Please provide valid mobile number").alpha = 1;
      setTimeout(function () {
        getTextObject("Please provide valid mobile number").alpha = 0;
      }, 4000);
    }
  }
  //var result = await mailenquiry(window.params.mailId,window.mail1,window.msg1,window.name1,window.phonenumber);
  // var result = await mailenquiry(window.mail1,window.params.mailId,window.name1,window.msg1,window.phonenumber);
  // var

  //  text="name:"+name1+"\n"+"number:"+phonenumber+"\n"+"mail:"+mail1+"\n"+"message:"+msg1 ;
  // window.open('mailto:'+window.params.mailId+'?cc=&body='+encodeURIComponent(text));//crt
  //window.open('mailto:'+window.params.mailId+'?cc=amit.a@sundarammotors.com&body='+encodeURIComponent(text));//crt
}

function mailenquiry(from, to, name, msg, mobile) {
  // let device;
  // if(Phaser.Device.iOS == true)
  // {
  //   device="ios";
  //   console.log("device: "+device);
  // }
  // else
  // {
  //  device="";
  //   console.log("device: "+device);
  // }

  let form_save_script_url = "https://dev.anoorcloud.in/ifvcard/api/sendmail";

  // let videoBlodContent = videoBlod;
  // let sbil_key = (window.link_key)? window.link_key : '';
  // let sbil_device=device;

  let form = new FormData();
  form.append("from", from);
  form.append("to", to);
  form.append("name", name);
  form.append("msg", msg);
  form.append("mobile", mobile);

  $.ajax({
    type: "POST",
    dataType: "JSON",
    url: form_save_script_url,
    data: form,
    async: false,
    processData: false,
    contentType: false,
  })
    .done(function (response) {
      console.log(JSON.stringify(response));

      // console.log("Next screen : ",nxt_scrn);
      if (response.status == "success") {
        console.log("Video Saved Message : ", response.msg);
        // window.params.mailId='';
        // getInputObject('name1').text="";

        getTextObject("Email sent successfully").alpha = 1;
        sent = true;
        getSpriteObject("send_enquiry").input.enabled = false;

        //getTextObject("Please fill all the fields").alpha=0;
        //getTextObject("Sending Email").alpha=0;

        setTimeout(function () {
          getTextObject("Email sent successfully").alpha = 0;

          //getTextObject("Sending Email").alpha=0;
          getSpriteObject("send_enquiry").input.enabled = true;
        }, 1000);
        //break;

        getInputObject("name").text = "";
        getInputObject("phoneNumber").text = "";
        getInputObject("email").text = "";
        getInputObject("message").text = "";

        // window.mail1='';
        // window.msg1='';
        // window.name1='';
        // window.phonenumber='';
      }

      console.log("Video Saved Message done");
      // var n = mConnectProducts.includes(window.flow_slug);
      // if(n)

      // {
      //    goToPage(nxt_scrn);
      // }

      // if(nxt_scrn==8 || window.flow_slug=='sbilp_smart_samridhi' || window.flow_slug=='sbilm_smart_samridhi' || window.flow_slug=='sbilo_smart_samridhi' || window.flow_slug=='sbill_smart_samridhi')
      // {
      //     goToPage(nxt_scrn);
      // }

      // goToPage(nxt_scrn);

      // if(nxt_scrn==7 || window.flow_slug=='sbilo_ewealth_insurance')
      // {
      //     OtpAudio(window.flow_slug);
      // }
    })
    .fail(function (response) {
      console.log(JSON.stringify(response));
      //console.log("Next screen : ",nxt_scrn);
      if (response.status) {
        console.log("Video Saved Message : ", response.msg);
        getTextObject("Mail sending failed").alpha = 1;
        // getTextObject("Sending Email").alpha=0;
        // getTextObject("Email sent successfully").alpha=0;
      }
    });
}

// //input field with whatsapp share
// var yourMessage = window.cur_url;
// var yourNumber = window.params.ugcNumber;

// function handleWhatsappShare(e) {
//    // const { value } = document.getElementById('whatsapp-input');
// value = '91'+getInputObject("number").text;
//   //value = '91'+getInputObject("number").text;

//  message = yourMessage;
//     if (value.length < 10) {
//         e.preventDefault();
//         return;
//     }
//     window.open('https://api.whatsapp.com/send?phone=' + value + '&text=%20' +  window.cur_url);
//   //  e.href = `https://wa.me/${iti.getNumber()}?text=${window.location.href}`;
// }

// function sendWhatsapp(){
//     value = getInputObject("number").text;
//      message = yourMessage;
//     // var url     = "www.abcd.com/?name=" + name;
//         var url     = 'https://api.whatsapp.com/send?phone=';// + value + '&text=%20' + message;
//         var sMsg    = encodeURIComponent( "hi this is " + value + " and my link is " + url );
//         var whatsapp_url = "whatsapp://send?text=" + sMsg;
//         window.location.href = whatsapp_url;
//     }

// // end input field with whatsapp share

//window.open("mailto:"+window.params.mailId,'_self');
var name, phonenumber, mail, msg;

function ClickOnMail() {
  //alert("mail");
  send = game.add.sprite(550, 1800, "send_enq_2").setInteractive(); //550,1380

  // var text="name:"+name+"\n"+"number:"+number+"\n"+"mail:"+mail+"\n"+"message:"+message;
  //var text="name:"+name+"\n"+"number:"+number+"\n"+"message:"+message;

  //window.open('mailto:iliyas@sundarammotors.com?body='+encodeURIComponent(text).'&cc=hema@gmail.com');
  send.on("pointerdown", function (pointer) {
    // alert(document.getElementById("enquiryName").value) ;
    name = getInputObject("enquiryName").text;

    phonenumber = getInputObject("phoneNumber").text;
    mail = getInputObject("email").text;
    msg = getInputObject("message").text;

    send.setDepth(3);
    send.setScale(1); //1

    var text =
      "name:" +
      name +
      "\n" +
      "number:" +
      phonenumber +
      "\n" +
      "mail:" +
      mail +
      "\n" +
      "message:" +
      msg;
    //window.open('mailto:'+window.params.mailId+'?cc=amit.a@sundarammotors.com&body='+encodeURIComponent(text));//crt

    // window.open("mailto:"+window.params.mailId);
    //window.open("mailto:?body=tisbody&subject=thisbethesubject") ;
    //window.open("mailto:?body=url="+window.cur_url) ;
    //window.open("mailto:?body="+window.cur_url,'_self') ;
    //window.open('mailto:'+mail+'?cc=karthike@anoorcloud.com&body=tisbody&subject=Enquiry'+encodeURIComponent(text));
    //window.open('mailto:iliyas@sundarammotors.com?cc=hemavathymoorthy16@gmail.com&body='+encodeURIComponent(text));

    //window.open('mailto:karthike@anoorcloud.com?cc=hemavathymoorthy16@gmail.com&body='+encodeURIComponent(text));

    // window.open('mailto:'+mail+'?cc=amitchand@sundarammotors.com&body='+encodeURIComponent(text));//crt

    if (window.params.exactLocation == "Chennai") {
      // alert("chennai");
      window.open(
        "mailto:" +
          window.params.mailId +
          "?bcc=amit.a@sundarammotors.com&body=" +
          encodeURIComponent(text)
      );
    } else if (window.params.exactLocation == "COIMBATORE") {
      window.open(
        "mailto:" +
          window.params.mailId +
          "?bcc=marketingcbe@sundarammotors.com&body=" +
          encodeURIComponent(text)
      );
    } else {
      window.open(
        "mailto:" +
          window.params.mailId +
          "?bcc=panchajanya.c@sundarammotors.com&body=" +
          encodeURIComponent(text)
      );
    }
  });
  // window.open('mailto:iliyas@sundarammotors.com?body='+encodeURIComponent(text));
}

function image_shown() {

  if (window.params.image != "") {
    
    //if(getSpriteObject("profile_photo")){
    getSpriteObject("profile_photo").x = 520;
    getSpriteObject("profile_photo").y = 322;
    getSpriteObject("profile_photo").displayWidth = 410;
    getSpriteObject("profile_photo").displayHeight = 410;

    //     let scene; // Your Phaser.Scene object
    // let profile_photo; // Your sprite object

    // // Create a circular mask with a radius of 50%
    // let maskGraphics = scene.add.graphics();
    // maskGraphics.fillStyle(0xffffff); // Set the fill color to white
    // maskGraphics.fillCircle( "profile_photo.830",  "profile_photo.220",  "profile_photo.250 * 0.5"); // Use sprite's width as the diameter

    // // Apply the mask to the sprite
    // sprite.setMask(new Phaser.Display.Masks.GraphicsMask(scene, maskGraphics));

    // // Optionally, you can set the sprite's anchor and scale as in your original code
    // sprite.setOrigin(0.5, 0.5);
    // sprite.setScale(1.5);
    //}
  }
}
// Assuming you have a Phaser.Scene object and a sprite
// let scene; // Your Phaser.Scene object
// let profile_photo; // Your sprite object

// // Create a circular mask with a radius of 50%
// let maskGraphics = scene.add.graphics();
// maskGraphics.fillStyle(0xffffff); // Set the fill color to white
// maskGraphics.fillCircle( "profile_photo.830",  "profile_photo.220",  "profile_photo.250 * 0.5"); // Use sprite's width as the diameter

// // Apply the mask to the sprite
// sprite.setMask(new Phaser.Display.Masks.GraphicsMask(scene, maskGraphics));

// // Optionally, you can set the sprite's anchor and scale as in your original code
// sprite.setOrigin(0.5, 0.5);
// sprite.setScale(1.5);

function GetFriendlyName(pname) {
  if (pname != "" && pname != null) {
    pname = pname.trim();
    var op = pname.toString().replace(/ +/g, "_").toLowerCase();
    return op.replace(/[^\w\s]/gi, "_").toLowerCase();
  } else {
    return pname;
  }
}




function chatonwhatsapp() {

  //message = "I am interested in the products that Anur offers. I would like to connect to know more."//.split(' ').join('%20')
  //var text="number:"+number+"message:"+message;
  window.open('https://api.whatsapp.com/send?phone=' + 919115998000);
}

function appdownload() {

  window.open_url("https://play.google.com/store/apps/details?id=com.pmli.fusion");
}

function share() {
  window.open_url("localhost/pnb_dvc/");
}

// function facebook_callback() {

//   window.open_url("https://www.facebook.com/ambitfinvest");
// }

// function insta_callback() {

//   window.open_url("https://www.instagram.com/ambitfinvestofficial/?igshid=MzRlODBiNWFlZA%3D%3D");
// }

// function twitter_callback() {

//   window.open_url("https://twitter.com/iciciprulife");
// }

// function linkedin_callback() {

//   window.open_url("https://www.linkedin.com/company/ambit-private-limited/?originalSubdomain=in");
// }




//social media starts

function insta_callback() {
        
  window.location.href = 'https://www.instagram.com/ambitfinvestofficial/?igshid=MzRlODBiNWFlZA'
   
}

function facebook_callback() {

  window.location.href = 'https://www.facebook.com/ambitfinvest/'
  
}

function linkedin_callback() {

  window.location.href = 'https://www.linkedin.com/company/ambit-private-limited/'
  
}





function imageShow(x, y, width, height) {

  // addImageToSummary(image_url, x, y, width, height);
  addImageToSummary(window.params.image, x, y, width, height);
}

var img_canvas;

function addImageToSummary(url, xpos, ypos, width, height) {

  console.log("Image URL: ", url);
  if (url) {
      if (getSpriteObject('photo_bg')) {
          getSpriteObject('photo_bg').alpha = 0;
      }
      if (getSpriteObject('photo_bg_one')) {
        getSpriteObject('photo_bg_one').alpha = 0;
      }
  }

  if (url) {
      if (getSpriteObject('bg_photo')) {
          getSpriteObject('bg_photo').alpha = 0;
      }
      if (getSpriteObject('photo_bg_one')) {
        getSpriteObject('photo_bg_one').alpha = 0;
      }
  }

  img_canvas = game.add.rexCanvas(xpos, ypos, width, height);

  img_canvas.fill("#FFFFFF");
  img_canvas.setDepth(4); //5

  var context = img_canvas.getContext();

  var img = new Image();
  img.addEventListener('load', function() {

      context.drawImage(img, 0, 0, width, height);

  }, false);
  img.src = url; // Set source path

}

function clearcanvas(){

}




var image_url, otpValid = false,
    fileset = true;
var fileChooser;


function addFileUploadPlugin(sprite_id, x_pos, y_pos, w, h, type) {
  var width = w;
  var height = h;
  var x = x_pos;
  var y = y_pos;

  if (fileChooser) {
      console.log("If file chooser");
  } else {
      fileChooser = game.add.rexFileChooser({
          accept: 'image/*',
          multiple: false
      });
      //obj_list.push(fileChooser);
      console.log("Else File chooser: ", fileChooser);

      fileChooser
          .syncTo(getSpriteObject(sprite_id));
  }

  var canvas = game.add.rexCanvas(x, y, width, height);
  //canvas.fill("#FF0000");
  canvas.setOrigin(0.5, 0);
  canvas.fitTo = (function(parent) {
      //var newSize = FitTo(this, parent, true);
      this.setDisplaySize(width, height);
  }).bind(canvas);
  obj_list.push(canvas);

  var button = game.add.rectangle(x, y, width, height, "#FFFFFF").setStrokeStyle(2, "#FFFFFF");
  // var button = game.add.rectangle(x, y, width, height, "#FFFFFF").setStrokeStyle(2, "#FFFFFF");
  button.setOrigin(0.5, 0.5);
  button.alpha = 0;
  obj_list.push(button);

  // console.log(getSpriteObject(sprite_id));

  if (otpValid) {

      fileChooser
          .on('change', async function(gameObject) {
              console.log('File Upload', gameObject);
              var files = gameObject.files;
              window.upload_Image = '';

              if (files.length === 0) {
                  return;
              }
              image_url = URL.createObjectURL(files[0]);
              canvas.loadFromURLPromise(image_url)
                  .then(async function() {
                      console.log('Image loaded successfully');
                      // URL.revokeObjectURL(image_url);
                      canvas.fitTo(button);

                      window.uploadimage1 = canvas.getDataURL('image/jpeg');

                      var result = await call_ADD_IMAGE();
                      if (result.status) {
                        window.params.image = result.image;
                      }
                      goToPage(0);

                  });
              // goToPage(2);
          });
  }
}







function validateOtp() {
  //   var OTP = "1234";
  hideErrors();
  if (fileChooser) {
      fileChooser.alpha = 0;
  }


  const dateInput = getInputObject("in_date_1").text;
  var formattedDate; 
  if (dateInput) {
    // Format date from yyyy-mm-dd to dd/mm/yyyy
    const [year, month, day] = dateInput.split('-');
    formattedDate = `${day}/${month}/${year}`;
  }


  var curOTP_1 = formattedDate;
  // var curOTP_2 = getInputObject("in_otp_2").text;
  // var curOTP_3 = getInputObject("in_otp_3").text;
  // var curOTP_4 = getInputObject("in_otp_4").text;
  var result_curOTP = curOTP_1
  if (result_curOTP == '') {
      getTextObject("Please enter your Date of Birth").alpha = 1;
      otpValid = false;
      return false;


      //window.params.dob
  } else if (window.params.dob != curOTP_1 ) {
      getTextObject("Authentication Failed. Please check your details.").alpha = 1;
      otpValid = false;
      return false;
  } else {
      otpValid = true;


      fileChooser.alpha = 1;
      uploadCard();
      
      // fileChooser.alpha = 1;

      return true;
      //uploadCard();
  }
}



function init_otp_fields() {
  otp_1 = getInputObject('in_otp_1');
  otp_2 = getInputObject('in_otp_2');
  otp_3 = getInputObject('in_otp_3');
  otp_4 = getInputObject('in_otp_4');


  otp_1.on('focus',
      function(inputText, e) {
          otp_1.text = '';
      });
  otp_2.on('focus',
      function(inputText, e) {
          otp_2.text = '';
      });
  otp_3.on('focus',
      function(inputText, e) {
          otp_3.text = '';
      });
  otp_4.on('focus',
      function(inputText, e) {
          otp_4.text = '';
      });

  otp_1.on('textchange',
      function(inputText, e) {

          if (otp_1.text != '' || otp_1.text.length == 1) {
              otp_1.setBlur();
              otp_2.setFocus();
          }
      });

  otp_2.on('textchange',
      function(inputText, e) {

          if (otp_2.text != '' || otp_2.text.length == 1) {
              otp_2.setBlur();
              otp_3.setFocus();
          }
      });

  otp_3.on('textchange',
      function(inputText, e) {

          if (otp_3.text != '' || otp_3.text.length == 1) {
              otp_3.setBlur();
              otp_4.setFocus();
          }
      });

  otp_4.on('textchange',
      function(inputText, e) {

          if (otp_4.text != '' || otp_4.text.length == 1) {
              otp_4.setBlur();
              //otp4.setFocus();
          }
      });
}


function hideErrors() {
  getTextObject("Please enter your Date of Birth").alpha = 0;
  getTextObject("Authentication Failed. Please check your details.").alpha = 0;
  // getTextObject("OTP has been Resent to you").alpha = 0;
}



function uploadCard() {

  /*if (getSpriteObject("submit_btn"))
      getSpriteObject("submit_btn").input.enabled = false;*/

  
  if (img_canvas)
      img_canvas.alpha = 0;

  if (fileChooser){
      fileChooser.removeAllListeners();
  }
  
  addFileUploadPlugin('submit_btn', 150, 150, 386, 372, 'ID');
}


function hidetext() {

  if (getTextObject('Please enter your OTP')) {
      getTextObject('Please enter your OTP').alpha = 0;
  }
  if (getTextObject('Your Response Captured Successfully')) {
      getTextObject('Your Response Captured Successfully').alpha = 0;
  }

  if (getTextObject('Please Enter the First Name*')) {
      getTextObject('Please Enter the First Name*').alpha = 0;
  }

  if (getTextObject('Please Enter the Last Name*')) {
      getTextObject('Please Enter the Last Name*').alpha = 0;
  }

  if (getTextObject('Please Enter the DOB*')) {
      getTextObject('Please Enter the DOB*').alpha = 0;
  }

  if (getTextObject('Please Enter the Mobile Number*')) {
      getTextObject('Please Enter the Mobile Number*').alpha = 0;
  }

  if (getTextObject('Please Enter the MailID*')) {
      getTextObject('Please Enter the MailID*').alpha = 0;
  }

  if (getTextObject('Please Enter the City*')) {
      getTextObject('Please Enter the City*').alpha = 0;
  }

  if (getTextObject('Please Enter the Pincode*')) {
      getTextObject('Please Enter the Pincode*').alpha = 0;
  }

  if (getTextObject('Please Enter the State*')) {
      getTextObject('Please Enter the State*').alpha = 0;
  }

  if (getTextObject('Enter Valid DOB Format')) {
      getTextObject('Enter Valid DOB Format').alpha = 0;
  }

  if (getTextObject('Enter a Valid Email ID')) {
      getTextObject('Enter a Valid Email ID').alpha = 0;
  }

  if (getTextObject('Enter Valid Mobile Number')) {
      getTextObject('Enter Valid Mobile Number').alpha = 0;
  }
  if (getTextObject('Please Accept the Terms & Conditions')) {
      getTextObject('Please Accept the Terms & Conditions').alpha = 0;
  }

}

function allowinputs() {
  allowEmailOnly('email');
  allowMobileNumberOnly('phoneNumber');
}

function allowEmailOnly(inputId) {
  const emailInput = document.getElementById(inputId);

  if (emailInput) {
      emailInput.addEventListener('input', function(event) {
          const value = event.target.value;
          const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!regex.test(value)) {
              event.target.value = value.replace(/[^\w@.-]/g, '').substring(0, 50);
          }
      });
  }
}


function allowMobileNumberOnly(inputId) {
  const mobileInput = document.getElementById(inputId);

  if (mobileInput) {
      mobileInput.addEventListener('input', function(event) {
          const value = event.target.value;
          const regex = /^[0-9]{10}$/;

          if (!regex.test(value)) {
              event.target.value = value.replace(/\D/g, '').substring(0, 10);
          }
      });
  }
}

// function hide_personalErrors() {
//   personal_onscreen_msg();
//   const messages = [f_name_msg, l_name_msg, dob_msg, city_msg, pincode_msg, state_msg, mob_msg, mail_msg, dob_err_msg, mob_err_msg, mail_err_msg];
//   messages.forEach(message => {
//       getTextObject(message).alpha = 0;
//   });
// }

function dob_validation() {
  var datePicker = document.getElementById("dob");
  var selectedDate = new Date(datePicker.value);

  var currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0); // Set time to midnight for comparison

  if (selectedDate > currentDate) {
      // console.log("Error: Future date entered");
      return false;
  }
  var ageMilliseconds = currentDate - selectedDate;
  var ageDate = new Date(ageMilliseconds); // Convert milliseconds to date object

  var age = Math.abs(ageDate.getUTCFullYear() - 1200); // Get the year part of the age date
  // console.log("Age: " + age + " years");
  return age;
}


// Personal Screen API and Functions
let f_name_msg, l_name_msg, dob_msg, city_msg, pincode_msg, state_msg, mob_msg, mail_msg;
let dob_err_msg, mob_err_msg, mail_err_msg;

function personal_onscreen_msg() {
    if (sysLang == 'eng') {
        f_name_msg = "Please Enter the First Name*";
        l_name_msg = "Please Enter the Last Name*";
        dob_msg = "Please Enter the DOB*";
        city_msg = "Please Enter the City*";
        pincode_msg = "Please Enter the Pincode*";
        state_msg = "Please Enter the State*";
        mob_msg = "Please Enter the Mobile Number*";
        mail_msg = "Please Enter the MailID*";

        dob_err_msg = "Enter Valid DOB Format";
        mob_err_msg = "Enter Valid Mobile Number";
        mail_err_msg = "Enter a Valid Email ID";
    } else if (sysLang == 'hin') {
        f_name_msg = "Please Enter the First Name*";
        l_name_msg = "Please Enter the Last Name*";
        dob_msg = "Please Enter the DOB*";
        city_msg = "Please Enter the City*";
        pincode_msg = "Please Enter the Pincode*";
        state_msg = "Please Enter the State*";
        mob_msg = "Please Enter the Mobile Number*";
        mail_msg = "Please Enter the MailID*";

        dob_err_msg = "Enter Valid DOB Format";
        mob_err_msg = "Enter Valid Mobile Number";
        mail_err_msg = "Enter a Valid Email ID";

    }
}

function hide_personalErrors() {
    personal_onscreen_msg();
    const messages = [f_name_msg, l_name_msg, dob_msg, city_msg, pincode_msg, state_msg, mob_msg, mail_msg, dob_err_msg, mob_err_msg, mail_err_msg];
    messages.forEach(message => {
        getTextObject(message).alpha = 0;
    });
}

var udhayam_loan = false;
var parivahan_loan = false;
var vyapar_loan = false;

function udhayam(){
  udhayam_loan = true;
  goToPage(6);

}
function parivahan(){
  parivahan_loan = true;
  goToPage(7);
}
function vyapar(){
  vyapar_loan = true;
  goToPage(8);
}

var result_api;
async function submit() {
  const getInputElementValue = (id) => document.getElementById(id).value;
  // const setInputStyle = (id, style) => getInputObject(id).setStyle(style);

  const firstName = getInputElementValue("first_name");
  const lastName = getInputElementValue("last_name");
  const city = getInputElementValue("city");
  const mobileNumber = getInputElementValue("phoneNumber");
  const pincode = getInputElementValue("pincode");
  const state = getInputElementValue("state");
  const dobPicker = getInputElementValue("dob");
  const mailId = getInputElementValue("email");
  const flow_slug = window.finalslug;

 // const loan_name = 

  const result_firstName = firstName === "";
  const result_lastName = lastName === "";
  const result_city = city === "";
  const result_mobileNumber = mobileNumber === "" ? 'it_empty' : validateMobileNumber(mobileNumber);
  const result_pincode = pincode === "";
  const result_state = state === "";
  const result_dobPicker = dobPicker === "";
  const result_mailId = mailId === "" ? 'it_empty' : validateMailId(mailId);


  if(udhayam_loan == true){
    result_api = await call_ADD_CREATE_LOAN_ACT(firstName,lastName,city,mobileNumber,pincode,state,dobPicker,mailId,'Udayam Loan',flow_slug);
    udhayam_loan = false;
  }

  if(parivahan_loan == true){
    result_api = await call_ADD_CREATE_LOAN_ACT(firstName,lastName,city,mobileNumber,pincode,state,dobPicker,mailId,'Parivahan Loan',flow_slug);
    parivahan_loan =false;
  }

  if(vyapar_loan == true){
    result_api = await call_ADD_CREATE_LOAN_ACT(firstName,lastName,city,mobileNumber,pincode,state,dobPicker,mailId,'Vyapar Loan',flow_slug);
    vyapar_loan = false;
  }
  
  

  const addInputListener = (id, callback) => {
      document.getElementById(id).addEventListener('input', () => {
          hide_personalErrors();
          callback && callback(id);
      });
  };

  const handleInput = (id, style) => {
      // hide_personalErrors();
      // setInputStyle(id, style);
  };

  addInputListener("first_name"); //(id) => handleInput(id, 'border-bottom: 5px solid blue'));
  addInputListener("last_name");
  addInputListener("city"); // (id) => handleInput(id, 'border-bottom: 5px solid blue'));
  addInputListener("phoneNumber");
  addInputListener("pincode");
  addInputListener("state");
  addInputListener("dob");
  addInputListener("email"); //(id) => handleInput(id, 'border-bottom: 5px solid blue'));

  if (sysLang === "eng") {
      let flag = true;
      hide_personalErrors();
      var date_set = dob_validation();

      const showError = (message) => {
          getTextObject(message).alpha = 1;
          flag = false;
      };

      if (result_firstName) {
          showError(f_name_msg);
          // setInputStyle("first_name", 'border-bottom: 5px solid red; transition: 0.3s');
      } else if (result_lastName) {
          showError(l_name_msg);
          // setInputStyle("last_name", 'border-bottom: 5px solid red; transition: 0.3s');
      } else if (result_mailId == 'it_empty') {
          getTextObject(mail_msg).alpha = 1;
          getTextObject(mail_err_msg).alpha = 0;
          // getInputObject("mail_id").setStyle('border-bottom', '5px solid red', 'transition', '0.3s');
          flag = false;
      } else if (!result_mailId) {
          flag = false;
          if (getTextObject(mail_err_msg)) {
              getTextObject(mob_err_msg).alpha = 0;
              getTextObject(mail_err_msg).alpha = 1;
              // getInputObject("mail_id").setStyle('border-bottom', '5px solid red', 'transition', '0.3s');
          }
      } else if (result_dobPicker) showError(dob_msg);
      else if (date_set < 1) {
          showError(dob_err_msg);
          date_set = false;
      } else if (result_mobileNumber == 'it_empty') {
          getTextObject(mob_msg).alpha = 1;
          getTextObject(mob_err_msg).alpha = 0;
          // getInputObject("mob_num").setStyle('border-bottom', '5px solid red', 'transition', '0.3s');
          flag = false;
      } else if (!result_mobileNumber) {
          flag = false;
          if (getTextObject(mob_err_msg)) {
              getTextObject(mail_err_msg).alpha = 0;
              getTextObject(mob_err_msg).alpha = 1;
              // getInputObject("mob_num").setStyle('border-bottom', '5px solid red', 'transition', '0.3s');
          }
      } else if (result_city) showError(city_msg);
      else if (result_pincode) showError(pincode_msg);
      else if (result_state) showError(state_msg);

      else if (result_termandcondion == false) {
          flag = false;
          console.log("nousath", result_termandcondion);
          getTextObject("Please Accept the Terms & Conditions").alpha = 1;
      }

      if (date_set && getTextObject(dob_err_msg)) {
          getTextObject(dob_err_msg).alpha = 0;
      }
      if (result_mobileNumber && getTextObject(mob_err_msg)) {
          getTextObject(mob_err_msg).alpha = 0;
      }
      if (result_mailId && getTextObject(mail_err_msg)) {
          getTextObject(mail_err_msg).alpha = 0;
      }
      if (result_termandcondion && getTextObject("Please Accept the Terms & Conditions")) {
          getTextObject("Please Accept the Terms & Conditions").alpha = 0;
      }

      if (flag) {
          getTextObject(mail_err_msg).alpha = 0;
          getTextObject(mob_err_msg).alpha = 0;
          getTextObject("Please Accept the Terms & Conditions").alpha = 0;

          fade_in('Your Response Captured Successfully', 1000, 'text');

          fade_out('Your Response Captured Successfully', 4200, 'text');

      }
  }
}

var result_termandcondion = false;

function checkTermsAndcondions(buttonchoose) {
  if (buttonchoose == 1) {
      getSpriteObject('check').alpha = 1;
      result_termandcondion = true;
  } else if (buttonchoose == 0) {
      getSpriteObject('check').alpha = 0;
      result_termandcondion = false;
  }

}


function dob_reset(){
  getInputObject('in_date_1').text = ""
  hideErrors();
}


function validateMobileNumber(mobileNumber) {
  var mobileRegex = /^\d{10}$/;
  if (mobileRegex.test(mobileNumber)) {
      return true;
  } else {
      return false;
  }
}

function validateMailId(mailid) {
  var emailidRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (mailid.match(emailidRegex)) {
      return true;
  } else {
      return false;
  }
}

function validateDob(dob) {
  var pattern = /^(\d{1,2})-(\d{1,2})-(\d{4})$/;

  if (!pattern.test(dob)) {
      return false;
  }
  var [day, month, year] = dob.split("-").map(Number);
  var maxDayOfMonth = new Date(year, month, 0).getDate();
  if (day > maxDayOfMonth || day === 0 || month > 12 || month === 0) {
      return false;
  }
  return true;
}

function dob_validation() {
  var datePicker = document.getElementById("dob");
  var selectedDate = new Date(datePicker.value);

  var currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0); // Set time to midnight for comparison

  if (selectedDate > currentDate) {
      // console.log("Error: Future date entered");
      return false;
  }
  var ageMilliseconds = currentDate - selectedDate;
  var ageDate = new Date(ageMilliseconds); // Convert milliseconds to date object

  var age = Math.abs(ageDate.getUTCFullYear() - 1200); // Get the year part of the age date
  // console.log("Age: " + age + " years");
  return age;
}


function fade_in(obj, duration, type) {

  try {
      var gameObject;

      if (type == 'text') {
          console.log('here');
          gameObject = getTextObject(obj);
      } else if (type == 'sprite') {
          gameObject = getSpriteObject(obj);
      }
      gameObject.alpha = 1;
      var alpha_incr = 1 / duration;

      var total_duration = 10;
      var fade_interval = setInterval(function() {


          if (total_duration >= duration)
              clearInterval(fade_interval);
          else {
              total_duration += 10;
              gameObject.alpha += (alpha_incr * 10);
          }
      }, 10);
  } catch (e) {

  }
}

function fade_out(obj, duration, type) {

  try {
      var gameObject;

      if (type == 'text') {
          console.log('here');
          gameObject = getTextObject(obj);
      } else if (type == 'sprite') {
          gameObject = getSpriteObject(obj);
      }
      gameObject.alpha = 1;
      var alpha_incr = 1 / duration;

      var total_duration = 10;
      var fade_interval = setInterval(function() {


          if (total_duration >= duration)
              clearInterval(fade_interval);
          else {
              total_duration -= 10;
              gameObject.alpha -= (alpha_incr * 10);
          }
      }, 10);
  } catch (e) {

  }
}



//window.params.mailId.length. = 19

function testWhite(x) {
  var white = new RegExp(/^\s$/);
  return white.test(x.charAt(0));
}
//end of wordwrap

//wordwrap function
function wordWrap(str, maxWidth) {
  var newLineStr = "\n";
  done = false;
  res = '';
  while (str.length > maxWidth) {
      found = false;
      // Inserts new line at first whitespace of the line
      for (i = maxWidth - 1; i >= 0; i--) {
          if (testWhite(str.charAt(i))) {
              res = res + [str.slice(0, i), newLineStr].join('');
              str = str.slice(i + 1);
              found = true;
              break;
          }
      }
      // Inserts new line at maxWidth position, the word is too long to wrap
      if (!found) {
          res += [str.slice(0, maxWidth), newLineStr].join('');
          str = str.slice(maxWidth);
      }

  }

  return res + str;
}


// //Region(Office)
// function regiondirection(){
//    if(GetFriendlyName(window.params.region).includes('south_eastern') == true){
//       open_url('https://maps.app.goo.gl/3tggputSTy8YCGLQ9');
//    }
//    else if(GetFriendlyName(window.params.region).includes('south_central') == true){   //bangalore
//     open_url('https://maps.app.goo.gl/pnaj1R4R9xLiKAqN8');
//    }
//    else if(GetFriendlyName(window.params.region).includes('southern') == true){
//     open_url('https://maps.app.goo.gl/KZe8qZD6Kifm5qhWA');
//    }
//    else if(GetFriendlyName(window.params.region).includes('north_central') == true){
//     open_url('https://maps.app.goo.gl/eKy1XE4hDUhGst836');
//    }
//    else if(GetFriendlyName(window.params.region).includes('northen') == true){
//     open_url('https://maps.app.goo.gl/qnCTg6rfvij7fSPW8');
//    }
//    else if(GetFriendlyName(window.params.region).includes('east_central') == true){
//     open_url('https://maps.app.goo.gl/x3FmzHv7rrJ78rdx8');
//    }
//    else if(GetFriendlyName(window.params.region).includes('eastern') == true){
//     open_url('https://maps.app.goo.gl/7MdCaQYwzRQC4USt5');
//    }
//    else if(GetFriendlyName(window.params.region).includes('western') == true){   //mumbai
//     open_url('https://maps.app.goo.gl/xFkhn5C3zxCPB8xT7');
//    }
//    else if(GetFriendlyName(window.params.region).includes('corporate') == true){
//     open_url('https://maps.app.goo.gl/xFkhn5C3zxCPB8xT7');
//    }
//    else if(GetFriendlyName(window.params.region).includes('central') == true){
//     open_url('https://maps.app.goo.gl/bHxUn338mz1eYrCD9');
//    }

//    else{
//     return false;
//    }
// }

// Orientation Exp
const orientation =
  screen.msOrientation || screen.orientation || screen.mozOrientation || {};

////console.log("orientation : ",orientation);
//orientation.lock('portrait').catch(function(error) {
////console.log("Orientation Error : ", error);
//}
//);
