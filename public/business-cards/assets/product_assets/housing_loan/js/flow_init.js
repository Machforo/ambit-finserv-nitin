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
        "sprite": "add_home_screen",
        "x": 130,
        "y": 100,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1,   
        "onClickFn":"install_pwa()"         
   }, 

   {
        "sprite": "mail_icon",
        "x": 130, //550
        "y": 985, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0, 0.5],
        "scale": 1,
        "onClickFn": "mail_callback()"
    },

    {
        "sprite": "contact_icon",
        "x": 130, //550
        "y": 855, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0, 0.5],
        "scale": 1,
        "onClickFn": "phone_callback()"
    },

    {
        "sprite": "adres_icon",
        "x": 130, //550
        "y": 1140, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0, 0.5],
        "scale": 1,
        "onClickFn": "address_callback()"
    },

   {
        "sprite": "our_product",
        "x": 320, //550
        "y": 1700, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1,
        "onClickFn": "goToPage(2)" 
    },

    {
        "sprite": "save_contact",
        "x": 570, //550
        "y": 1700, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0, 0.5],
        "scale": 1,
        "onClickFn": "contactvcf()",
       // "onClickFn": "download_local_file(\'https://dev.anurcloud.com/ambit/ui/assets/pdf/amit_pawar.vcf\')"
       // "onClickFn": "download_local_file(\'https://dev.anurcloud.com/public_html/ambit/ui/assets/pdf/amit_pawar.vcf\')"
       
    },

    {
        "sprite": "share_contact",
        "x": 730, //550
        "y": 1445, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1,
        "onClickFn": "open_share()"
    },

    {
        "sprite": "whatsapp_chat",
        "x": 350, //550
        "y": 1445, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1,
        "onClickFn": "chatonwhatsapp()"
    }, 

    {
        "sprite": "facebook",
        "x": 830, //550
        "y": 1860, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.6,
        "onClickFn": "facebook_callback()"
    },

    {
        "sprite": "instagram",
        "x": 930, //550
        "y": 1860, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.6,
        "onClickFn": "insta_callback()"
    },
    {
      "sprite": "linkedin",
      "x": 1030, //550
      "y": 1860, //1440
      "loop": false,
      "timing": 0,
      "delay": 0,
      "toTopObj": 2,
      "anchor": [0.5, 0.5],
      "scale": 1.6,
      "onClickFn": "linkedin_callback()"
  },
    
    {
        "sprite": "upload_btn",
        "x": 540, //550
        "y": 515, //1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 9, //5,
        "anchor": [0.5, 0.5],
        "scale": 1,
         "onClickFn": "goToPage(9)"
    },

    // {
    //     "sprite": "photo_bg",
    //     "x": 542, //550
    //     "y": 318, //1440
    //     "loop": false,
    //     "timing": 0,
    //     "delay": 0,
    //     "toTopObj": 7, //5,
    //     "anchor": [0.5, 0.5],
    //     "scale": 1.1,
    //     //  "onClickFn": "goToPage(11)"
    // },


    {
        "sprite": "bg_frame",
        "x": 318,
        "y": 103,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 0,
        "anchor": [0, 0],
        "scale": 1,
        "alpha": 1,
        // "onClickFn": "goToPage(2)"
    },
    // {
    //   "sprite": "profile_photo",
    //   "x": 540, //550
    //   "y": 330, //1440
    //   "loop": false,
    //   "timing": 0,
    //   "delay": 0,
    //   "toTopObj": 7,
    //   "anchor": [0.5, 0.5],
    //   "scale": 0.8,
    //   //"onClickFn": "open_share()",
    // },
    {
        "sprite": "bg_framebox",
        "x": 318,
        "y": 103,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 7, //10,
        "anchor": [0, 0],
        "scale": 1,
        "alpha": 1, 
        // "onClickFn": "validateOtp()"
    },

    {
     "sprite": "qr_image",
     "x": 830, //550
      "y": 940, //1440
      "loop": false,
      "timing": 0,
      "delay": 0,
      "toTopObj": 2,
      "anchor": [0.5, 0.5],
      "scale": 0.6,
      "alpha": 1,
    },


    ],

    "text_animations": [
      {
        "text": [
          {
            "content": "P_PROFILE_NAME",
          },
        ],
        "sx": 540, //640//70
        "sy": 620, //410
        "x": 540, //740
        "y": 620,
        "size": 50, //50
        "weight": "normal",
        "fontFamily": "Jost-Bold",
        "color": "#FF0000",
        "tween_type": "Elastic.easeOut",
        "timing": 500,
        "delay": 0,
        "anchor": [0.5, 0.5],
        "wordWrap": true,
        "wordWrapWidth": 600, //520    //added to server
        "align": "center", //center
        "alpha": 1,
      },
      
     
      {
        "text": [
          {
            "content": "P_DESIGNATION",
          },
        ],
        "sx": 540, //640//70
        "sy": 680, //410
        "x": 540, //740
        "y": 680,
        "size": 38, //50
        "weight": "normal",
        "fontFamily": "Jost-Bold",
        "color": "black",
        "tween_type": "Elastic.easeOut",
        "timing": 0,
        "delay": 0,
        "anchor": [0.5, 0.5],
        "wordWrap": true,
        "wordWrapWidth": 700, //520    //added to server
        "align": "center", //center
        "alpha": 1,
      },

     

      {
        "text": [
          {
            "content": "P_MOBILE",
          },
        ],
        "sx": 250, //130//100
        "sy": 880, //1050
        "x": 250,
        "y": 880,
        "size": 38,
        "weight": "normal",
        "fontFamily": "Jost-Bold",
        "color": "#000",
        "tween_type": "Elastic.easeOut",
        "timing": 0,
        "delay": 0,
        "anchor": [0, 0.5],
        "align": "center",
        "alpha": 1,
        "wordWrapWidth": 700,
        "onClickFn": "phone_callback()",
      },

      {
        "text": [
          {
            "content": "P_MAIL",
          },
        ],
        "sx": 250, //420//340
        "sy": 1020, //1050
        "x": 250,
        "y": 1020,
        "size": 38,
        "weight": "normal",
        "fontFamily": "Jost-Bold",
        "color": "#000",
        "tween_type": "Elastic.easeOut",
        "timing": 100,
        "delay": 0,
        "anchor": [0, 0.5],
        "align": "left",
        "wordWrap": true,
        "wordWrapWidth": 700,
        "alpha": 1,
        "onClickFn": "mail_callback()",
      },


      {
        "text": [
          {
            "content": "P_ADDRESS",
          },
        ],
        "sx": 240, //420//340
        "sy": 1175, //1050
        "x": 240,
        "y": 1175,
        "size": 38, ///changed
        "weight": "normal",
        "fontFamily": "Jost-Bold",
        "color": "#000",
        "tween_type": "Elastic.easeOut",
        "timing": 100,
        "delay": 0,
        "anchor": [0, 0.5],
        "align": "left",
        "wordWrap": true,
        "wordWrapWidth": 780,
        "alpha": 1,
        "onClickFn": "address_callback()"
      },



    ],

    "functions": [
      {
        "fn": "SetBGTile('bg_ambit')",
        "delay": 0,
      },
     
      {
        "fn": "displayProfileDetails()",
        "delay": 0,
      },
      {
        "fn": "displaymaildetails()",
        "delay": 0,
      },
      // {
      //   fn: "capitalizeFirstLetter()",
      //   delay: 0,
      // },
      {
        "fn": "displayaddressdetails()",
        "delay": 0,
      },
      {
    
        "fn": "clearcanvas()",
        "delay": 0
    },
    {

        "fn": "hidetext()",
        "delay": 0
    },
    

    {"fn": "imageShow(535,320,386,372)", "delay": 0 }, //imageShow(535,280,20,20)
     ],

    "name": "Start",
    "timing": -1,
    "index": 0,
  },

  {
   "sprite_animations": [
      {
        "sprite": "home_icn",
        "x": 550,
        "y": 1740,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0, 0.5],
        "scale": 1.0,
        "onClickFn": "goToPage(0)",
      },

      // {
      //   sprite: "profile_photo",
      //   x: 840, //550
      //   y: 230, //1440
      //   loop: false,
      //   timing: 0,
      //   delay: 0,
      //   toTopObj: 2,
      //   anchor: [0.5, 0.5],
      //   scale: 1.0,
      //   //"onClickFn": "open_share()",
      // },
    //   {
    //     "sprite": "photo_bg",
    //     "x": 542, //550
    //     "y": 314, //1440
    //     "loop": false,
    //     "timing": 0,
    //     "delay": 0,
    //     "toTopObj": 7, //5,
    //     "anchor": [0.5, 0.5],
    //     "scale": 1.1,
    //     //  "onClickFn": "goToPage(11)"
    // },

      {
        "sprite": "bg_frame",
        "x": 318,
        "y": 103,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 0,
        "anchor": [0, 0],
        "scale": 1,
        "alpha": 1,
        // "onClickFn": "goToPage(2)"
    },
    {
      "sprite": "profile_photo",
      "x": 540, //550
      "y": 330, //1440
      "loop": false,
      "timing": 0,
      "delay": 0,
      "toTopObj": 7,
      "anchor": [0.5, 0.5],
      "scale": 0.8,
      //"onClickFn": "open_share()",
    },

    {
        "sprite": "bg_framebox",
        "x": 318,
        "y": 103,
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 7, //10,
        "anchor": [0, 0],
        "scale": 1,
        "alpha": 1, 
        // "onClickFn": "validateOtp()"
    },


    ],

   "text_animations": [
     

      
    ],

    "input_animations": [],

    "functions": [
      {
        "fn": "SetBGTile('ios_pwa')",
        "delay": 0,
      },

      {
        "fn": "imageShow(535,320,386,372)", "delay": 0 
      },

      // {
      //   "fn": "displayProfileDetails_ios()",
      //   "delay": 0,
      // },
    ],

    "name": "IOS_Homescrn",
    "timing": -1, //10
    "index": 1,

  },



  {
    "sprite_animations": [

      //   {
      //     "sprite": "photo_bg_one",
      //     "x": 525, //550
      //     "y": 240, //1440
      //     "loop": false,
      //     "timing": 0,
      //     "delay": 0,
      //     "toTopObj": 7, //5,
      //     "anchor": [0.5, 0.5],
      //     "scale": 1.1,
      //     //  "onClickFn": "goToPage(11)"
      // },
      // {
      //   "sprite": "profile_photo",
      //   "x": 520, //550
      //   "y": 240, //1440
      //   "loop": false,
      //   "timing": 0,
      //   "delay": 0,
      //   "toTopObj": 7,
      //   "anchor": [0.5, 0.5],
      //   "scale": 0.5,
      //   //"onClickFn": "open_share()",
      // },

      //   {
      //       "sprite": "bg_frame_one",
      //       "x": 410,
      //       "y": 126,
      //       "loop": false,
      //       "timing": 0,
      //       "delay": 0,
      //       "toTopObj": 2,
      //       "anchor": [0, 0],
      //       "scale": 1,
      //       "alpha": 1,
      //       // "onClickFn": "goToPage(2)"
      //   },

        {
            "sprite": "bg_framebox_one",
            "x": 354,//398
            "y": 0,
            "loop": false,
            "timing": 0,
            "delay": 0,
            "toTopObj": 8, //10,
            "anchor": [0, 0],
            "scale": 1,
            "alpha": 1, 
            // "onClickFn": "validateOtp()"
        },

        {
          "sprite": "vyapar_apply_now_btn",
          "x": 580,
          "y": 850,//1650,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "vyapar()"
      },

        {
          "sprite": "apply_now_btn",   //udhay_form
          "x": 580,
          "y": 1250,//850,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 3,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "udhayam()"//"goToPage(6)"
      },


        {
            "sprite": "pari_apply_now_btn",
            "x": 580,
            "y": 1650,//1250,
            "loop": false,
            "timing": 0,
            "delay": 0,
            "toTopObj": 2,
            "anchor": [0, 0],
            "scale": 1,
            "onClickFn": "parivahan()"
        },

      


        {
          "sprite": "vyapar",
          "x": 80,
          "y": 530,//1330,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "goToPage(5)"
      },

        {
            "sprite": "udyam",
            "x": 80,
            "y": 930, //530,
            "loop": false,
            "timing": 0,
            "delay": 0,
            "toTopObj": 2,
            "anchor": [0, 0],
            "scale": 1,
            "onClickFn": "goToPage(3)"
        },

        {
          "sprite": "parivahan",
          "x": 80,
          "y": 1330,//930,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "goToPage(4)"
      },

     

        {
            "sprite": "home_icn_",
            "x": 900,
            "y": 225,
            "loop": false, 
            "timing": 0,
            "delay": 0,
            "toTopObj": 2,
            "anchor": [0, 0],
            "scale": 1,
            "onClickFn": "goToPage(0)"
        }, 
        

    ],

    "text_animations": [

    ],

    "input_animations": [

    ],

    "functions": [

        {

            "fn": "SetBGTile('bg_product')",
            "delay": 0
        },
        
        {

            "fn": "hidetext()",
            "delay": 0
        },
        {

            "fn": "clearcanvas()",
            "delay": 0
        },
        

        {
            "fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
            "delay": 0 
        },

        // {

        //     "fn": "cleanup()",
        //     "delay": 0
        // },



    ],

    // "sound_list": [{
    //     "sound": ["news_bgv"]
    // }],

    "name": "Our Product",
    "timing": -1, //10
    "index": 2
},





{
  "sprite_animations": 
  [
      {
          "sprite": "apply_now_btn_",
          "x": 340,
          "y": 1750,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "udhayam()"//"goToPage(6)"
      },

    //   {
    //     "sprite": "photo_bg_one",
    //     "x": 525, //550
    //     "y": 240, //1440
    //     "loop": false,
    //     "timing": 0,
    //     "delay": 0,
    //     "toTopObj": 7, //5,
    //     "anchor": [0.5, 0.5],
    //     "scale": 1.1,
    //     //  "onClickFn": "goToPage(11)"
    // },
    // {
    //   "sprite": "profile_photo",
    //   "x": 520, //550
    //   "y": 240, //1440
    //   "loop": false,
    //   "timing": 0,
    //   "delay": 0,
    //   "toTopObj": 7,
    //   "anchor": [0.5, 0.5],
    //   "scale": 0.5,
    //   //"onClickFn": "open_share()",
    // },

    //   {
    //       "sprite": "bg_frame_one",
    //       "x": 410,
    //       "y": 126,
    //       "loop": false,
    //       "timing": 0,
    //       "delay": 0,
    //       "toTopObj": 2,
    //       "anchor": [0, 0],
    //       "scale": 1,
    //       "alpha": 1,
    //       // "onClickFn": "goToPage(2)"
    //   },

      {
          "sprite": "bg_framebox_one",
          "x": 354,//398
          "y": 0,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 8, //10,
          "anchor": [0, 0],
          "scale": 1,
          "alpha": 1, 
          // "onClickFn": "validateOtp()"
      },

      {
          "sprite": "more_info_btn",
          "x": 100,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "open_url('https://finvest.ambit.co/loans/udyam-loan/overview')"
      },

      {
          "sprite": "video_btn",
          "x": 600,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          //"onClickFn": "goToPage(2)"
      },
      
      {
          "sprite": "home_icn_",
          "x": 900,
          "y": 225,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "goToPage(0)"
      },

  ],

  "text_animations": [

      

  ],

  "input_animations": [

  ],

  "functions": [

      {

          "fn": "SetBGTile('bg_udyam')",
          "delay": 0
      },

      {
          "fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
          "delay": 0 
      },


  ],

  // "sound_list": [{
  //     "sound": ["news_bgv"]
  // }],

  "name": "Udyam",
  "timing": -1, //10
  "index": 3
},

{
  "sprite_animations": 
  [
      {
          "sprite": "pari_apply_now_btn_",
          "x": 340,
          "y": 1750,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "parivahan()"
      },

    //   {
    //     "sprite": "photo_bg_one",
    //     "x": 525, //550
    //     "y": 240, //1440
    //     "loop": false,
    //     "timing": 0,
    //     "delay": 0,
    //     "toTopObj": 7, //5,
    //     "anchor": [0.5, 0.5],
    //     "scale": 1.1,
    //     //  "onClickFn": "goToPage(11)"
    // },

      // {
      //     "sprite": "bg_frame_one",
      //     "x": 410,
      //     "y": 126,
      //     "loop": false,
      //     "timing": 0,
      //     "delay": 0,
      //     "toTopObj": 2,
      //     "anchor": [0, 0],
      //     "scale": 1,
      //     "alpha": 1,
      //     // "onClickFn": "goToPage(2)"
      // },
      // {
      //   "sprite": "profile_photo",
      //   "x": 520, //550
      //   "y": 240, //1440
      //   "loop": false,
      //   "timing": 0,
      //   "delay": 0,
      //   "toTopObj": 7,
      //   "anchor": [0.5, 0.5],
      //   "scale": 0.5,
      //   //"onClickFn": "open_share()",
      // },
      {
          "sprite": "bg_framebox_one",
          "x": 354,//398
          "y": 0,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 8, //10,
          "anchor": [0, 0],
          "scale": 1,
          "alpha": 1, 
          // "onClickFn": "validateOtp()"
      },

      {
          "sprite": "more_info_btn",
          "x": 100,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "open_url('https://finvest.ambit.co/loans/parivahan-loan/overview')"
      },

      {
          "sprite": "video_btn",
          "x": 600,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          //"onClickFn": "goToPage(2)"
      },
      
      {
          "sprite": "home_icn_",
          "x": 900,
          "y": 225,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "goToPage(0)"
      },

  ],

  "text_animations": [

  ],

  "input_animations": [

  ],

  "functions": [

      {

          "fn": "SetBGTile('bg_Parivahan')",
          "delay": 0
      },
      {
          "fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
          "delay": 0 
      },

  ],

  // "sound_list": [{
  //     "sound": ["news_bgv"]
  // }],

  "name": "Parivahan",
  "timing": -1, //10
  "index": 4
},

{
  "sprite_animations": 
  [
      {
          "sprite": "vyapar_apply_now_btn_",
          "x": 340,
          "y": 1750,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "vyapar()"
      },

    //   {
    //     "sprite": "photo_bg_one",
    //     "x": 525, //550
    //     "y": 240, //1440
    //     "loop": false,
    //     "timing": 0,
    //     "delay": 0,
    //     "toTopObj": 7, //5,
    //     "anchor": [0.5, 0.5],
    //     "scale": 1.1,
    //     //  "onClickFn": "goToPage(11)"
    // },
    // {
    //   "sprite": "profile_photo",
    //   "x": 520, //550
    //   "y": 240, //1440
    //   "loop": false,
    //   "timing": 0,
    //   "delay": 0,
    //   "toTopObj": 7,
    //   "anchor": [0.5, 0.5],
    //   "scale": 0.5,
    //   //"onClickFn": "open_share()",
    // },

    //   {
    //       "sprite": "bg_frame_one",
    //       "x": 410,
    //       "y": 126,
    //       "loop": false,
    //       "timing": 0,
    //       "delay": 0,
    //       "toTopObj": 2,
    //       "anchor": [0, 0],
    //       "scale": 1,
    //       "alpha": 1,
    //       // "onClickFn": "goToPage(2)"
    //   },

      {
          "sprite": "bg_framebox_one",
          "x": 354,//398
          "y": 0,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 8, //10,
          "anchor": [0, 0],
          "scale": 1,
          "alpha": 1, 
          // "onClickFn": "validateOtp()"
      },

      {
          "sprite": "more_info_btn",
          "x": 100,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "open_url('https://finvest.ambit.co/loans/vyapar-loan/overview')"
      },

      {
          "sprite": "video_btn",
          "x": 600,
          "y": 1600,
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          //"onClickFn": "goToPage(2)"
      },
      
      {
          "sprite": "home_icn_",
          "x": 900,
          "y": 225, 
          "loop": false,
          "timing": 0,
          "delay": 0,
          "toTopObj": 2,
          "anchor": [0, 0],
          "scale": 1,
          "onClickFn": "goToPage(0)"
      },

  ],

  "text_animations": [

  ],

  "input_animations": [

  ],

  "functions": [

      {

          "fn": "SetBGTile('bg_Vyapar')",
          "delay": 0
      },
      {

          "fn": "hidetext()",
          "delay": 0
      },
      {
          "fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
          "delay": 0 
      },

  ],

  // "sound_list": [{
  //     "sound": ["news_bgv"]
  // }],

  "name": "Vyapar",
  "timing": -1, //10
  "index": 5
},

{
  "sprite_animations": 
  [

{
  "sprite": "udyam_home_icn",
  "x": 900,
  "y": 225,
  "loop": false,
  "timing": 0,
  "delay": 0,
  "toTopObj": 2,
  "anchor": [0, 0],
  "scale": 1,
  "onClickFn": "goToPage(3)" 
},

// {
//   "sprite": "photo_bg_one",
//   "x": 525, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7, //5,
//   "anchor": [0.5, 0.5],
//   "scale": 1.1,
//   //  "onClickFn": "goToPage(11)"
// },

// {
//   "sprite": "profile_photo",
//   "x": 520, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7,
//   "anchor": [0.5, 0.5],
//   "scale": 0.5,
//   //"onClickFn": "open_share()",
// },
// {
//     "sprite": "bg_frame_one",
//     "x": 410,
//     "y": 126,
//     "loop": false,
//     "timing": 0,
//     "delay": 0,
//     "toTopObj": 2,
//     "anchor": [0, 0],
//     "scale": 1,
//     "alpha": 1,
//     // "onClickFn": "goToPage(2)"
// },

{
    "sprite": "bg_framebox_one",
    "x": 354,//398
    "y": 0,
    "loop": false,
    "timing": 0,
    "delay": 0,
    "toTopObj": 8, //10,
    "anchor": [0, 0],
    "scale": 1,
    "alpha": 1, 
    // "onClickFn": "validateOtp()"
},

{
  "sprite": "uncheck",
  "x": 120,
  "y": 1410,
  "loop": false,
  "timing": 0,
  "delay": 0,
  "toTopObj": 2,
  "anchor": [0, 0],
  "scale": 1,
  "onClickFn": "checkTermsAndcondions(1)" 
},

{
  "sprite": "check",
  "x": 120,
  "y": 1410,
  "loop": false,
  "timing": 0,
  "delay": 0,
  "toTopObj": 2,
  "anchor": [0, 0],
  "scale": 1,
  "alpha": 0,
  "onClickFn": "checkTermsAndcondions(0)"
},

{
  "sprite": "save_continue",
  "x": 250,
  "y": 1750,
  "loop": false,
  "timing": 0,
  "delay": 0,
  "toTopObj": 2,
  "anchor": [0, 0],
  "scale": 1,
  "onClickFn": "submit()" 
},



],

"text_animations": [

{
  "text": [{
      "content": "Your Response Captured Successfully"
  }],
  "sx": 540,
  "sy": 1720,
  "x": 540,
  "y": 1720, 
  "size": 35,
  "weight": "bold",
  "color": "#000000",
  "tween_type": "Elastic.easeOut",
  "timing": -1, 
  "delay": 0,
  "anchor": [0.5, 0.5],
  "align": "justify",
  "alpha": 0,
  //"wordWrapWidth": 700,
},

{
  "text": [{
      "content": "Please Enter the First Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Last Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the DOB*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Please Enter the Mobile Number*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the MailID*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the City*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Pincode*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the State*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Enter Valid DOB Format"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter a Valid Email ID"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter Valid Mobile Number"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Accept the Terms & Conditions"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 42,
  "weight": "bold",
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "timing": 500,
  "delay": 0,
  "anchor": [0.5, 0],
  "align": "center",
  "alpha": 0
},

],

"input_animations": [ 

{ "text": [{ "content":"" }], "placeHolder":"Enter Your First Name", "key": "first_name", "sx": 100, "sy": 860, "x": 100, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

{ "text": [{ "content":"" }], "placeHolder":"Enter Your Last Name", "key": "last_name", "sx": 560, "sy": 860, "x": 560, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }], "placeHolder":"Enter Your DOB", "key": "dob", "sx": 560, "sy": 1000, "x": 560, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"date","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your E-Mail ID", "key": "email", "sx": 100, "sy": 1000, "x": 100, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your Number", "key": "phoneNumber", "sx": 100, "sy": 1142, "x": 100, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your City", "key": "city", "sx": 560, "sy": 1142, "x": 560, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your PIN", "key": "pincode", "sx": 100, "sy": 1285, "x": 100, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your State", "key": "state", "sx": 560, "sy": 1285, "x": 560, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},


],

"functions": [

{

  "fn": "SetBGTile('udyam_form')",
  "delay": 0
},
{

  "fn": "allowinputs()",
  "delay": 0
},
{
  "fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
  "delay": 0 
},

],

// "sound_list": [{
//     "sound": ["news_bgv"]
// }],

"name": "Udyam Form",
"timing": -1, //10
"index": 6
},

{
"sprite_animations": 
[

{
"sprite": "pari_home_icn",
"x": 900,
"y": 225, 
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "goToPage(4)" 
},

// {
//   "sprite": "photo_bg_one",
//   "x": 525, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7, //5,
//   "anchor": [0.5, 0.5],
//   "scale": 1.1,
//   //  "onClickFn": "goToPage(11)"
// },
// {
//   "sprite": "profile_photo",
//   "x": 520, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7,
//   "anchor": [0.5, 0.5],
//   "scale": 0.5,
//   //"onClickFn": "open_share()",
// },

// {
//     "sprite": "bg_frame_one",
//     "x": 410,
//     "y": 126,
//     "loop": false,
//     "timing": 0,
//     "delay": 0,
//     "toTopObj": 2,
//     "anchor": [0, 0],
//     "scale": 1,
//     "alpha": 1,
//     // "onClickFn": "goToPage(2)"
// },

{
    "sprite": "bg_framebox_one",
    "x": 354,//398
    "y": 0,
    "loop": false,
    "timing": 0,
    "delay": 0,
    "toTopObj": 8, //10,
    "anchor": [0, 0],
    "scale": 1,
    "alpha": 1, 
    // "onClickFn": "validateOtp()"
},

{
"sprite": "uncheck",
"x": 120,
"y": 1410,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "checkTermsAndcondions(1)" 
},

{
"sprite": "check",
"x": 120,
"y": 1410,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"alpha": 0,
"onClickFn": "checkTermsAndcondions(0)"
},
{
"sprite": "save_continue",
"x": 250,
"y": 1750,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "submit()"
},

],

"text_animations": [

{
  "text": [{
      "content": "Your Response Captured Successfully"
  }],
  "sx": 540,
  "sy": 1720,
  "x": 540,
  "y": 1720, 
  "size": 35,
  "weight": "bold",
  "color": "#000000",
  "tween_type": "Elastic.easeOut",
  "timing": -1, 
  "delay": 0,
  "anchor": [0.5, 0.5],
  "align": "justify",
  "alpha": 0,
  //"wordWrapWidth": 700,
},
{
  "text": [{
      "content": "Please Enter the First Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Last Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the DOB*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Please Enter the Mobile Number*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the MailID*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the City*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Pincode*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the State*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Enter Valid DOB Format"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter a Valid Email ID"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter Valid Mobile Number"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Accept the Terms & Conditions"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 42,
  "weight": "bold",
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "timing": 500,
  "delay": 0,
  "anchor": [0.5, 0],
  "align": "center",
  "alpha": 0
},

],

"input_animations": [

{ "text": [{ "content":"" }], "placeHolder":"Enter Your First Name", "key": "first_name", "sx": 100, "sy": 860, "x": 100, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

{ "text": [{ "content":"" }], "placeHolder":"Enter Your Last Name", "key": "last_name", "sx": 560, "sy": 860, "x": 560, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }], "placeHolder":"Enter Your DOB", "key": "dob", "sx": 560, "sy": 1000, "x": 560, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"date","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your E-Mail ID", "key": "email", "sx": 100, "sy": 1000, "x": 100, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your Number", "key": "phoneNumber", "sx": 100, "sy": 1142, "x": 100, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your City", "key": "city", "sx": 560, "sy": 1142, "x": 560, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your PIN", "key": "pincode", "sx": 100, "sy": 1285, "x": 100, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your State", "key": "state", "sx": 560, "sy": 1285, "x": 560, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

],

"functions": [

{

"fn": "SetBGTile('parivahan_form')",
"delay": 0
},
{

"fn": "allowinputs()",
"delay": 0
},
{

"fn": "hidetext()",
"delay": 0
},
{
"fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
"delay": 0 
},
],

// "sound_list": [{
//     "sound": ["news_bgv"]
// }],

"name": "Parivahan Form",
"timing": -1, //10
"index": 7
},

{
"sprite_animations": 
[

{
"sprite": "vyapar_home_icn", 
"x": 900,
"y": 225, 
"loop": false,
"timing": 0,    
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "goToPage(5)" 
},

// {
//   "sprite": "photo_bg_one",
//   "x": 525, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7, //5,
//   "anchor": [0.5, 0.5],
//   "scale": 1.1,
//   //  "onClickFn": "goToPage(11)"
// },

// {
//     "sprite": "bg_frame_one",
//     "x": 410,
//     "y": 126,
//     "loop": false,
//     "timing": 0,
//     "delay": 0,
//     "toTopObj": 2,
//     "anchor": [0, 0],
//     "scale": 1,
//     "alpha": 1,
//     // "onClickFn": "goToPage(2)"
// },

// {
//   "sprite": "profile_photo",
//   "x": 520, //550
//   "y": 240, //1440
//   "loop": false,
//   "timing": 0,
//   "delay": 0,
//   "toTopObj": 7,
//   "anchor": [0.5, 0.5],
//   "scale": 0.5,
//   //"onClickFn": "open_share()",
// },
{
    "sprite": "bg_framebox_one",
    "x": 354,//398
    "y": 0,
    "loop": false,
    "timing": 0,
    "delay": 0,
    "toTopObj": 8, //10,
    "anchor": [0, 0],
    "scale": 1,
    "alpha": 1, 
    // "onClickFn": "validateOtp()"
},

{
"sprite": "uncheck",
"x": 120,
"y": 1410,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "checkTermsAndcondions(1)" 
},

{
"sprite": "check",
"x": 120,
"y": 1410,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"alpha": 0,
"onClickFn": "checkTermsAndcondions(0)"
},
{
"sprite": "save_continue",
"x": 250,
"y": 1750,
"loop": false,
"timing": 0,
"delay": 0,
"toTopObj": 2,
"anchor": [0, 0],
"scale": 1,
"onClickFn": "submit()"
},

],

"text_animations": [

{
  "text": [{
      "content": "Your Response Captured Successfully"
  }],
  "sx": 540,
  "sy": 1720,
  "x": 540,
  "y": 1720, 
  "size": 35,
  "weight": "bold",
  "color": "#000000",
  "tween_type": "Elastic.easeOut",
  "timing": -1, 
  "delay": 0,
  "anchor": [0.5, 0.5],
  "align": "justify",
  "alpha": 0,
  //"wordWrapWidth": 700,
},
{
  "text": [{
      "content": "Please Enter the First Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Last Name*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the DOB*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Please Enter the Mobile Number*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the MailID*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the City*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the Pincode*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Enter the State*"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},

{
  "text": [{
      "content": "Enter Valid DOB Format"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter a Valid Email ID"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -3,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 500,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Enter Valid Mobile Number"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 38,
  "weight": "bold",
  "lineSpacing": -1,
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "delay": 0,
  "wordWrap": true,
  "wordWrapWidth": 900,
  "align": "center",
  "anchor": [0.5, 0],
  "alpha":0
},
{
  "text": [{
      "content": "Please Accept the Terms & Conditions"
  }],
  "sx": 540,
  "sy": 1500, 
  "x": 540,
  "y": 1500, 
  "size": 42,
  "weight": "bold",
  "color": "#FF0000",
  "tween_type": "Elastic.easeOut",
  "timing": 500,
  "delay": 0,
  "anchor": [0.5, 0],
  "align": "center",
  "alpha": 0
},

],

"input_animations": [

{ "text": [{ "content":"" }], "placeHolder":"Enter Your First Name", "key": "first_name", "sx": 100, "sy": 860, "x": 100, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

{ "text": [{ "content":"" }], "placeHolder":"Enter Your Last Name", "key": "last_name", "sx": 560, "sy": 860, "x": 560, "y": 860, "size": 30, "weight": "bold", "width": 405, "height":70,"backgroundColor": "transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }], "placeHolder":"Enter Your DOB", "key": "dob", "sx": 560, "sy": 1000, "x": 560, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"date","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your E-Mail ID", "key": "email", "sx": 100, "sy": 1000, "x": 100, "y": 1000, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},
  
      { "text": [{ "content":"" }],  "placeHolder":"Enter Your Number", "key": "phoneNumber", "sx": 100, "sy": 1142, "x": 100, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your City", "key": "city", "sx": 560, "sy": 1142, "x": 560, "y": 1142, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your PIN", "key": "pincode", "sx": 100, "sy": 1285, "x": 100, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

      { "text": [{ "content":"" }],  "placeHolder":"Enter Your State", "key": "state", "sx": 560, "sy": 1285, "x": 560, "y": 1285, "size": 30, "weight": "bold", "width": 405, "height":70, "backgroundColor":"transparent","fontFamily":"Helvetica","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","fill": "#000000"},

],

"functions": [

{

"fn": "SetBGTile('vyapar_form')",
"delay": 0
},
{

"fn": "allowinputs()",
"delay": 0
},
{

"fn": "hidetext()",
"delay": 0
},
{
"fn": "imageShow(520,242,224,224)", //imageShow(x,y,width,height)
"delay": 0 
},

],

// "sound_list": [{
//     "sound": ["news_bgv"]
// }],

"name": "Vyapar Form",
"timing": -1, //10
"index": 8
},

{
"sprite_animations": [

  {
      "sprite": "reset_btn",
      "x": 350,
      "y": 1160,
      "loop": false,
      "timing": 0,
      "delay": 0,
      "toTopObj": 2,
      "anchor": [0, 0],
      "scale": 1,
      "onClickFn": "dob_reset()"
  },

  {
    "sprite": "submit_btn",
    "x": 350,
    "y": 1290,
    "loop": false,
    "timing": 0,
    "delay": 0,
    "toTopObj": 2,
    "anchor": [0, 0],
    "scale": 1,
    "onClickFn": "validateOtp()"//"otp_file_chooser()" //"validateOtp()"
},

  // {
  //     "sprite": "otp_box",
  //     "x": 160,
  //     "y": 950,
  //     "loop": false,
  //     "timing": 0,
  //     "delay": 0,
  //     "toTopObj": 2,
  //     "anchor": [0, 0],
  //     "scale": 1,
  //     // "onClickFn": "validateOtp()"
  // },

  {
      "sprite": "home_icn_",
      "x": 900,
      "y": 150,
      "loop": false, 
      "timing": 0,
      "delay": 0,
      "toTopObj": 2,
      "anchor": [0, 0],
      "scale": 1,
      "onClickFn": "goToPage(0)"
  }, 

  
],

"text_animations": [

{
      "text": [{
          "content": ""
      }],
      "sx": 90,
      "sy": 330,
      "x": 90,
      "y": 330,
      "size": 50,
      "weight": "bold",
      "color": white,
      "tween_type": "Elastic.easeOut",
      "timing": 500,
      "delay": 0,
      "anchor": [0, 0.5],
      "align": "justify",
      "alpha": 0,
      "wordWrapWidth": 700,
      //"disappear": 5.5
  },
  {
      "text": [{
          "content": "Please enter your Date of Birth"
      }],
      "sx": 540,
      "sy":1110,
      "x": 540,
      "y": 1110,
      "size": 40,
      "weight": "bold",
      "color": black,
      "tween_type": "Elastic.easeOut",
      "timing": 500,
      "delay": 0,
      "anchor": [0.5, 0.5],
      "align": "justify",
      "alpha": 0,
      "wordWrapWidth": 700,
      //"disappear": 5.5
  },
  {
      "text": [{
          "content": "Authentication Failed. Please check your details."
      }],
      "sx": 540,
      "sy": 1090,
      "x": 540,
      "y": 1090,
      "size": 40,
      "weight": "bold",
      "color": black,
      "tween_type": "Elastic.easeOut",
      "timing": 500,
      "delay": 0,
      "anchor": [0.5, 0.5],
      "align": "justify",
      "alpha": 0,
      "wordWrapWidth": 900,
      //"disappear": 5.5
  },




],
input_animations: [ 

  {
    "text": [{
        "content": ""
    }],
    "placeHolder": " ",
    "key": "in_date_1",
    "sx": 540,
    "sy": 960,
    "x": 540,
    "y": 960,
    "size": 46,
    "weight": "normal",
    "width": 500,
    "height":100,
    "backgroundColor": white,
    "fill": "#000000",
    "tween_type": "Elastic.easeOut",
    "timing": 200,
    "delay": 0,
    "anchor": [0.5, 0.5],
    "padding": 40,
    "align": "center",
     "type":"date"
   // "type":"dateInput"
}, 

 {
    "text": [{
        "content": ""
    }],
    "placeHolder": " ",
    "key": "in_otp_2",
    "sx": 375,
    "sy": 1015,
    "x": 375,
    "y": 1015,
    "size": 46,
    "weight": "normal",
    "width": 100,
    "height":100,
    "backgroundColor": white,
    "fill": "#000000",
    "tween_type": "Elastic.easeOut",
    "timing": 200,
    "delay": 0,
    "anchor": [0, 0.5],
    "padding": 40,
    "align": "center",
    "type":"text",
    "alpha":0
}, 

  {
    "text": [{
        "content": ""
    }],
    "placeHolder": " ",
    "key": "in_otp_3",
    "sx": 580,
    "sy": 1015,
    "x": 580,
    "y": 1015,
    "size": 46,
    "weight": "normal",
    "width": 100,
    "height":100,
    "backgroundColor": white,
    "fill": "#000000",
    "tween_type": "Elastic.easeOut",
    "timing": 200,
    "delay": 0,
    "anchor": [0, 0.5],
    "padding": 40,
    "align": "center",
    "type":"text",
    "alpha":0
}, 

  {
    "text": [{
        "content": ""
    }],
    "placeHolder": " ",
    "key": "in_otp_4",
    "sx": 795,
    "sy": 1015,
    "x": 795,
    "y": 1015,
    "size": 46,
    "weight": "normal",
    "width": 100,
    "height":100,
    "backgroundColor": white,
    "fill": "#000000",
    "tween_type": "Elastic.easeOut",
    "timing": 200,
    "delay": 0,
    "anchor": [0, 0.5],
    "padding": 40,
    "align": "center",
    "type":"text",
    "alpha":0
}, 
],      



"functions": [{
      "fn": "init()",
      "delay": 0
  },
  // {
  //     "fn": "init_otp_fields()",
  //     "delay": 0 
  //   }, 

    {
      "fn": "hideErrors()",
      "delay": 0
  }, 
  
  {
      "fn": "uploadCard()",
      "delay": 0
  },  
  {

      "fn": "SetBGTile('bg_otp')",
      "delay": 0
  }, 

],


"name": "otp screen",
"timing": -1,
"index": 9
},




];

for (var i = 0; i < window.common_screens.length; i++) {
  window.stage.screens.push(window.common_screens[i]);
}

function set_verified_on() {}

// function on_click(){

// }
