var address;
address = window.params.address;
/*
 Animation Flow
 PageByPage
 */
//alert();
var l_green = "#92d050";
var d_green = "#50af31";
var white = "#FFFFFF";
var black = "#000000";
var blue = "#0070c0";

window.stage = {
  screens: [],
};

window.common_screens = [
  {
    sprite_animations: [
      {
        sprite: "profile_photo",
        x: 840, //550
        y: 230, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 3,
        anchor: [0.5, 0.5],
        scale: 1,
        //"onClickFn": "open_share()",
      },
      {
        sprite: "qr_image",
        x: 900, //550
        y: 1780, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 0.2,
        alpha: 1,
      },
      {
        "sprite": "square",
        "x": 830,//550
        "y": 230,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1,
        //"onClickFn": "open_share()",
      },

      {
        sprite: "contact_icon",
        x: 30, //550
        y: 560, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1,
        onClickFn: "phone_callback(),user_analytics('user_Analytics_contact')",
      },

      {
        sprite: "email_icon",
        x: 30, //550
        y: 720, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1,
        onClickFn: "mail_callback(),user_analytics('user_Analytics_email')",
      },

      {
        sprite: "office_icon",
        x: 30, //550
        y: 880, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1,
        // onClickFn: "regiondirection()",
      },

      {
        sprite: "location_icon",
        x: 780, //550
        y: 880, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        //"onClickFn": "location_callback()"
      },

      {
        sprite: "address_icon",
        x: 30, //550
        y: 1040, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1,
        onClickFn: "address_callback(),user_analytics('user_Analytics_address')",
      },

      {
        sprite: "whatsapp_icon",
        x: 150, //550
        y: 1350, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "getLinkWhastapp(),user_analytics('user_Analytics_whatsapp')",
      },

      {
        sprite: "website_icon",
        x: 350, //550
        y: 1340, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "website(),user_analytics('user_Analytics_website')",   // need to check
      },

      {
        sprite: "homy_app_icon",
        x: 530, //550
        y: 1350, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn:
          "open_url('https://play.google.com/store/apps/details?id=application.lichfl.online&hl=en_IN&gl=US'),user_analytics('user_Analytics_homy_app')", // need to check
      },

      {
        sprite: "reality_assist_icon",
        x: 710, //550
        y: 1350, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "open_url('https://realtyassist.lichousing.com/'),user_analytics('user_Analytics_reality_assist')",  // need to check
      },

      {
        sprite: "share_info_icon",
        x: 910, //550
        y: 1350, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "open_share(),user_analytics('user_Analytics_share_info')",
      },

      {
        sprite: "know_eligibility_icon",
        x: 200,
        y: 1570,
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "open_url('https://www.lichousing.com/loan-eligibility'),user_analytics('user_Analytics_know_eligibility')",   //need to check
      },

      {
        sprite: "apply_online_icon",
        x: 540, //550
        y: 1570, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn:
          "open_url('https://online.lichousing.com/Online_app/index.php'),user_analytics('user_Analytics_apply_online')",    //need to check
      },

      {
        sprite: "save_contact_icon",
        x: 700, //550
        y: 1570, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1,
        onClickFn: "contactvcf(),user_analytics('user_Analytics_contactvcf')",
      },

      {
        sprite: "facebook_icon",
        x: 100, //550
        y: 1810, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "facebook_callback(),user_analytics('user_Analytics_facebook')",
      },

      {
        sprite: "instagram_icon",
        x: 270, //550
        y: 1810, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "instagram_callback(),user_analytics('user_Analytics_instagram')",
      },

      {
        sprite: "twitter_icon",
        x: 455, //550
        y: 1810, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "twitter_callback(),user_analytics('user_Analytics_twitter')",
      },

      {
        sprite: "linkedin_icon",
        x: 630, //550
        y: 1810, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1,
        onClickFn: "linkedin_callback(),user_analytics('user_Analytics_linkedin')",
      },

      /* {
        "sprite": "info_popup",
        "x": 540,
        "y": 960,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 5,
        "anchor": [0.5, 0.5],
        "scale": 1,
        "alpha": 0,
        //"onClickFn": "disagreepopup()"
    },

    {
        "sprite": "submit_btn",
        "x": 540,
        "y": 1850,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 5,
        "anchor": [0.5, 0.5],
        "scale": 1,
        "alpha": 0,
        "onClickFn": "submit_validation()"
    }, */
    ],

    text_animations: [
      {
        text: [
          {
            content: "P_PROFILE_NAME",
          },
        ],
        sx: 120, //640//70
        sy: 310, //410
        x: 120, //740
        y: 310,
        size: 50, //50
        weight: "bold",
        fontFamily: "Roboto",
        color: "#155A9F",
        tween_type: "Elastic.easeOut",
        timing: 500,
        delay: 0,
        anchor: [0, 0.5],
        wordWrap: true,
        wordWrapWidth: 550, //520    //added to server
        align: "left", //center
        alpha: 1,
      },

      {
        text: [
          {
            content: window.params.designation,
          },
        ],
        sx: 120, //730
        sy: 400, //600//500
        x: 120, //730
        y: 400, //600
        size: 40, //36
        weight: "normal",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        wordWrap: true,
        wordWrapWidth: 600, //300  //added to server
        align: "left",
        alpha: 1,
      },

      {
        text: [
          {
            content: "P_MOBILE",
          },
        ],
        sx: 190, //130//100
        sy: 590, //1050
        x: 190,
        y: 590,
        size: 38,
        weight: "normal",
        fontFamily: "Roboto",
        color: "#000",
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        align: "center",
        alpha: 1,
        wordWrapWidth: 700,
        onClickFn: "phone_callback(),user_analytics('user_Analytics_contact')",
      },

      {
        text: [
          {
            content: "P_MAIL",
          },
        ],
        sx: 190, //420//340
        sy: 740, //1050
        x: 190,
        y: 750,
        size: 38,
        weight: "normal",
        fontFamily: "Roboto",
        color: "#000",
        tween_type: "Elastic.easeOut",
        timing: 500,
        delay: 0,
        anchor: [0, 0.5],
        align: "center",
        alpha: 1,
        onClickFn: "mail_callback(),user_analytics('user_Analytics_email')",
      },

      {
        text: [
          {
            content: "P_OFFICE",
          },
        ],
        sx: 190, //420//340
        sy: 900, //1050
        x: 190,
        y: 900,
        size: 38,
        weight: "normal",
        fontFamily: "Roboto",
        color: "#000",
        tween_type: "Elastic.easeOut",
        timing: 500,
        delay: 0,
        anchor: [0, 0.5],
        align: "left",
        wordWrap: true,
        wordWrapWidth: 600,
        alpha: 1,
        // onClickFn: "regiondirection()",
      },

      {
        text: [
          {
            content: "P_LOCATION",
          },
        ],
        sx: 800, //420//340
        sy: 900, //1050
        x: 800,
        y: 900,
        size: 38, ///changed
        weight: "normal",
        fontFamily: "Roboto",
        color: "#000",
        tween_type: "Elastic.easeOut",
        timing: 100,
        delay: 0,
        anchor: [0, 0.5],
        align: "left",
        // wordWrap: true,
        // wordWrapWidth: 60,
        alpha: 1,
        // "onClickFn": "location_callback()"
      },

      {
        text: [
          {
            content: address,
          },
        ],
        sx: 190, //420//340
        sy: 1095, //1050
        x: 190,
        y: 1095,
        size: 38,
        weight: "normal",
        fontFamily: "Roboto",
        color: "#000",
        tween_type: "Elastic.easeOut",
        timing: 500,
        delay: 0,
        anchor: [0, 0.5],
        align: "justify",
        alpha: 1,
        wordWrap: true,
        wordWrapWidth: 800,
        onClickFn: "address_callback(),user_analytics('user_Analytics_address')",
        //onClickFn: "address_callback()",
      },

      /*{
      "text": [{
            "content": "P_AGENCY_NAME"
      }],
      "sx": 40,//730
      "sy": 440,//600//500
      "x": 40,//730
      "y": 440,//600
      "size": 32,//36
      "weight": "bold",
      "fontFamily":"Roboto",
      "color": black,
      "tween_type": "Elastic.easeOut",
      "timing": 0,
      "delay": 0,
      "anchor": [0, 0.5],
      "wordWrapWidth":480,//300
      "align": "left",
      "alpha": 1
},

    {
      "text": [{
            "content": "BP Code :"
      }],
      "sx": 40,//730
      "sy": 330,//600//500
      "x": 40,//730
      "y": 330,//600
      "size": 32,//36
      "weight": "bold",
      "fontFamily":"Roboto",
      "color": black,
      "tween_type": "Elastic.easeOut",
      "timing": 0,
      "delay": 0,
      "anchor": [0, 0.5],
      "wordWrapWidth":700,//300
      "align": "left",
      "alpha": 1
},
    {
      "text": [{
            "content": "BP_CODE"
      }],
      "sx": 195,//730
      "sy": 330,//600//500
      "x": 195,//730
      "y": 330,//600
      "size": 32,//36
      "weight": "bold",
      "fontFamily":"Roboto",
      "color": black,
      "tween_type": "Elastic.easeOut",
      "timing": 0,
      "delay": 0,
      "anchor": [0, 0.5],
      "wordWrapWidth":700,//300
      "align": "left",
      "alpha": 1
},

      

      


      {
        "text": [{
              "content": "P_ADDRESS"
        }],
        "sx": 220,//420//340
        "sy": 1100,//1050
        "x": 220,
        "y": 1100,
        "size": 38,
        "weight": "bold",
        "fontFamily":"Roboto",
        "color": "#fff",
        "tween_type": "Elastic.easeOut",
        "wordWrapWidth": 800,
        "align": "left",
        "timing": 500,
        "delay": 0,
        "anchor": [0, 0.5],
        "alpha": 1,
        "onClickFn": "location_callback()",
    }, */
    ],

    functions: [
      {
        fn: "SetBGTile('bg_lic')",
        delay: 0,
      },
      {
        fn: "displayProfileDetails()",
        delay: 0,
      },
      {
        fn: "displayaddressdetails()",
        delay: 0,
      },
      {
        fn: "image_shown()",
        delay: 0,
      },
      {
        fn: "officeName()",
        delay: 0,
      },

      // {
      //   fn: "officeCity()",
      //   delay: 0,
      // },
      {
        fn: "empDesignation()",
        delay: 0,
      },
      // {
      //   "fn":"qrcode()",
      //   "delay":0
      // },
    ],

    name: "Start",
    timing: -1,
    index: 0,
  },

  {
    sprite_animations: [
      {
        sprite: "home_icn",
        x: 550,
        y: 1740,
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0, 0.5],
        scale: 1.0,
        onClickFn: "goToPage(0)",
      },

      {
        sprite: "profile_photo",
        x: 840, //550
        y: 230, //1440
        loop: false,
        timing: 0,
        delay: 0,
        toTopObj: 2,
        anchor: [0.5, 0.5],
        scale: 1.0,
        //"onClickFn": "open_share()",
      },
    ],

    text_animations: [
      {
        text: [
          {
            content: "P_PROFILE_NAME",
          },
        ],
        sx: 40, //640//70
        sy: 180, //410
        x: 40, //740
        y: 180,
        size: 50, //50
        weight: "bold",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 500,
        delay: 0,
        anchor: [0, 0.5],
        wordWrap: true,
        wordWrapWidth: 700, //520
        align: "left", //center
        alpha: 1,
      },

      {
        text: [
          {
            content: "P_DESIGNATION",
          },
        ],
        sx: 40, //730
        sy: 270, //600//500
        x: 40, //730
        y: 270, //600
        size: 32, //36
        weight: "bold",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        wordWrapWidth: 700, //300
        align: "left",
        alpha: 1,
      },
      {
        text: [
          {
            content: "P_AGENCY_NAME",
          },
        ],
        sx: 40, //730
        sy: 430, //600//500
        x: 40, //730
        y: 430, //600
        size: 32, //36
        weight: "bold",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        wordWrapWidth: 480, //300
        align: "left",
        alpha: 1,
      },

      {
        text: [
          {
            content: "BP Code :",
          },
        ],
        sx: 40, //730
        sy: 330, //600//500
        x: 40, //730
        y: 330, //600
        size: 32, //36
        weight: "bold",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        wordWrapWidth: 700, //300
        align: "left",
        alpha: 1,
      },
      {
        text: [
          {
            content: "BP_CODE",
          },
        ],
        sx: 195, //730
        sy: 330, //600//500
        x: 195, //730
        y: 330, //600
        size: 32, //36
        weight: "bold",
        fontFamily: "Roboto",
        color: black,
        tween_type: "Elastic.easeOut",
        timing: 0,
        delay: 0,
        anchor: [0, 0.5],
        wordWrapWidth: 700, //300
        align: "left",
        alpha: 1,
      },
    ],

    input_animations: [],

    functions: [
      {
        fn: "SetBGTile('ios_pwa')",
        delay: 0,
      },

      {
        fn: "displayProfileDetails_ios()",
        delay: 0,
      },
    ],

    name: "IOS_Homescrn",
    timing: -1, //10
    index: 1,
  },
];

for (var i = 0; i < window.common_screens.length; i++) {
  window.stage.screens.push(window.common_screens[i]);
}

function set_verified_on() {}

// function on_click(){

// }
