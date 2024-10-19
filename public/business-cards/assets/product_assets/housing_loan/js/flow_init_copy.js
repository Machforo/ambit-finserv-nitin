/*
 Animation Flow
 PageByPage
 */
//alert();
var l_green = '#92d050';
var d_green ='#50af31';
var white = '#FFFFFF';
var black = '#000000';
var blue='#0070c0';

window.stage = {
  "screens": []
};


window.common_screens = [
{
     "sprite_animations": [

{
        "sprite": "photo_frame",//
        "x": 198,//335
        "y": 210,//230,435
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 3,//5
        "anchor": [0.5, 0.5],
        "scale": 0.47,//0.8//0.46

    },

    {
        "sprite": "phone",
        "x": 222,//550
        "y": 910,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
        // "onClickFn": "phone_callback(\'+91 9920231514 \')"
         "onClickFn": "phone_callback()"

        },

         {
        "sprite": "mail",
        "x": 520,//550
        "y": 910,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
        // "onClickFn": "mail_callback('shiladitya.basu@indiafirstlife.com')",
         "onClickFn": "mail_callback()"

        },



         {
        "sprite": "web",
        "x": 160,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "web()",

        },
         {
        "sprite": "location",
        "x": 353,//550
        "y": 1193,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "location_callback(location)",
          //"onClickFn": "location_callback()",

        },
         {
        "sprite": "insta",
        "x": 700,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "open_url(\'https://instagram.com/indiafirst_life?utm_medium=copy_link\')"

        },
         {
        "sprite": "fb",
        "x": 340,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "open_url(\'https://www.facebook.com/indiafirstlife')"

        },
         {
        "sprite": "twitter",
        "x": 520,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "open_url(\'https://twitter.com/IndiaFirst_Life\')"

        },

        {
        "sprite": "linkk",
        "x": 880,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "open_url(\'https://www.linkedin.com/company/indiafirst-life-insurance-company-limited\')"

        },
        {
        "sprite": "save",
        "x": 830,//550
        "y": 910,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn":"contactvcf()"
       // "onClickFn": "open_url(\'https://dev.anoorcloud.in/IndiaFirst_dvc/assets/pdf/Shiladitya_Basu_IndiaFirst.vcf\')"
         //"onClickFn": "open_url(\'C:\xampp\htdocs\IndiaFirst_dvc\assets\Indiafirstvcf.vcf\')"

        },

        {
        "sprite": "share",
        "x": 170,//550
        "y": 1520,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "click_share_new()",

        },

        {
        "sprite": "whatsapp",
        "x": 450,//550
        "y": 1520,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "getLinkWhastapp()",

        },
             {
        "sprite": "enquiry",
        "x": 700,//550
        "y": 1520,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 0.9,
         "onClickFn": "goToPage(1)",

        },
        // {
        // "sprite": "qr",
        // "x": 900,//550
        // "y": 1520,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "alpha":1,
        // "scale": 0.5,
        //  "onClickFn": "qrcode()",

        // },
        {
                "sprite": "video_icon", //5//know about
                "x": 830, //700,100
                "y": 1193, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                "onClickFn": "goToPage(2)"
              // "onClickFn": "web()"
            }

],






        "text_animations": [
  {
                "text": [{
                    "content": "P_PROFILE_NAME"
                }],
                "sx": 70,//640//70
                "sy": 430,//410
                "x": 70,//740
                "y": 430,
                "size": 50,//50
                "weight": "normal",
                 "fontFamily":"Calibri-Bold",
                "color": white,
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "wordWrap": true,
                "wordWrapWidth":700,//520
                "align": "left",//center
                "alpha": 1


     },
     {
                "text": [{
                   // "content": "hgjhgj"
                     "content": "P_DESIGNATION"
                }],
                "sx": 70,//730
                "sy": 480,//600//500
                "x": 70,//730
                "y": 480,//600
                "size": 32,//36
                "weight": "normal",
                "fontFamily":"Calibri",
                "color": white,
                "tween_type": "Elastic.easeOut",
                "timing": 0,
                "delay": 0,
                "anchor": [0, 0.5],
               // "wordWrap": true,
                "wordWrapWidth":700,//300
                "align": "left",
                "alpha": 1

               // "fontStyle":"italic"
     },

            {
                "text": [{
                    "content": "P_MOBILE"
                }],
                "sx": 130,//130//100
                "sy": 1050,//1050
                "x": 130,
                "y": 1050,
                "size": 25,
                "weight": "italic",
                "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 0,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 1,
                "wordWrapWidth": 700,
                  "onClickFn": "phone_callback()"
               // "onClickFn": "phone_callback(\'+91 9920231514 \')"
                // "disappear": 5.5
            },

            {
                "text": [{
                     "content": "P_MAIL"
                   // "content": "hjhjf"
                }],
                "sx": 370,//420//340
                "sy": 1050,//1050
                "x": 370,
                "y": 1050,
                "size": 26,
                "weight": "italic",
                "fontFamily":"Whitney-BlackItalic",
                 // "color": "RED",
                 "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                //"align": "justify",
                "alpha": 1,
                 "onClickFn": "mail_callback()"
                //"onClickFn": "mail_callback('shiladitya.basu@indiafirstlife.com')"
            },

            {
                "text": [{
                    "content": "click here"
                }],
                "sx": 765,
                "sy": 1330,
                "x": 765,
                "y": 1330,
                "size": 28,
                "weight": "italic",
                "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "justify",
                "alpha": 1,
                "onClickFn": "goToPage(2)"

            },

               {
                "text": [{
                    "content": "IndiaFirst Life Insurance Company Ltd,\n12th and 13th Floor, North C Wing, Tower 4, Nesco IT Park,\nNesco Center, Western Express Highway, Goregaon East,\nMumbai - 400063."
                }],
                "sx": 70,//70//400
                "sy": 1350,//1350//1360
                "x": 70,
                "y": 1350,
                "size": 25,
                "weight": "italic",
                //"fontFamily":"",
                 "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],//0.5,0.5
                "align": "center",
                //  "wordWrap": true,
                // "wordWrapWidth":900,
                // "align": "justify",
                "alpha": 1,
                "onClickFn": "location_callback(location)"
            },




        ],



    "functions": [

     {
              "fn": "SetBGTile('bg_new1')",
                "delay": 0
            },
              {
        "fn":"displayProfileDetails()",
        "delay":0
      },
      {
        "fn":"qrcode()",
        "delay":0
      },





    ],

    "name": "Start",
    "timing": -1,
    "index": 0
  },
 {
        "sprite_animations": [

    {
        "sprite": "previous",
        "x": 80    ,//550//100
        "y": 1760,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 0.4,
         "onClickFn": "goToPage(0)",

        },

         {
        "sprite": "send_enquiry",
        "x": 520    ,//550
        "y": 1760,//1440
        "loop": false,
        "timing": 0,
        "delay": 0,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 1.0,
         "onClickFn": "ClickOnMail_new()"

        },


        ],

        "text_animations": [

//          {
//                 "text": [{
//                     "content": "Name "
//                 }],
//                 "sx": 160,
//                 "sy": 580,//430//530
//                 "x": 160,
//                 "y": 580,
//                 "size": 50,
//                 "weight": "normal",
//                 "color": black,
//                 "tween_type": "Elastic.easeOut",
//                 "timing": 500,
//                 "delay": 0,
//                 "anchor": [0, 0.5],
//                 "align": "center",
//                 "alpha": 1,
//                 "fontFamily":"Corporate-S-Regular",
//                 //"fontStyle":"bold"
//      },

//      {
//                 "text": [{
//                     "content": "Phone No"
//                 }],
//                 "sx": 160,
//                 "sy": 820,//430//900
//                 "x": 160,
//                 "y": 820,
//                 "size": 50,
//                 "weight": "normal",
//                 "color": black,
//                 "tween_type": "Elastic.easeOut",
//                 "timing": 500,
//                 "delay": 0,
//                 "anchor": [0, 0.5],
//                 "align": "center",
//                 "alpha": 1,
//                 "fontFamily":"Corporate-S-Regular",
//                 //"fontStyle":"bold"
//      },

// {
//                 "text": [{
//                     "content": "Email "
//                 }],
//                 "sx": 160,
//                 "sy": 1050,//430//1100
//                 "x": 160,
//                 "y": 1050,
//                 "size": 50,
//                 "weight": "normal",
//                 "color": black,
//                 "tween_type": "Elastic.easeOut",
//                 "timing": 500,
//                 "delay": 0,
//                 "anchor": [0, 0.5],
//                 "align": "center",
//                 "alpha": 1,
//                 "fontFamily":"Corporate-S-Regular",
//                 //"fontStyle":"bold"
//      },

// {
//                 "text": [{
//                     "content": " Message "
//                 }],
//                 "sx": 155,
//                 "sy": 1280,//430//1300
//                 "x": 155,
//                 "y": 1280,
//                 "size": 50,
//                 "weight": "normal",
//                 "color": black,
//                 "tween_type": "Elastic.easeOut",
//                 "timing": 500,
//                 "delay": 0,
//                 "anchor": [0, 0.5],
//                 "align": "center",
//                 "alpha": 1,
//                 "fontFamily":"Corporate-S-Regular",
//                 //"fontStyle":"bold"
//      },


         ],

      "input_animations": [

 { "text": [{ "content":"" }], "placeHolder": " ", "placeHolderColor":"#ffffff","key": "name", "sx": 90, "sy": 700, "x": 90, "y": 700, "size": 40, "weight": "bold", "width": 904, "height":118, "backgroundColor": "#ffffff", "fill": "#00427E ","fontFamily":"Corporate-S-Regular","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text"},
     { "text": [{ "content":"" }], "placeHolder": " ", "placeHolderColor":"#ffffff","key": "phoneNumber", "sx": 90, "sy": 938, "x": 90, "y": 938, "size": 40, "weight": "bold", "width": 904, "height":118, "backgroundColor": "#ffffff", "fill": "#00427E","fontFamily":"Corporate-S-Regular","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"number","borderColor":"red"},

     { "text": [{ "content":"" }], "placeHolder": " ", "placeHolderColor":"#ffffff","key": "email", "sx": 90, "sy": 1170, "x": 90, "y": 1170, "size": 40, "weight": "bold", "width": 904, "height":118, "backgroundColor": "#ffffff", "fill": "#00427E","fontFamily":"Corporate-S-Regular","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","borderColor":"red"},

   { "text": [{ "content":"" }], "placeHolder": " ", "placeHolderColor":"#00427E","key": "message", "sx": 89, "sy": 1398, "x": 89, "y": 1398, "size": 40, "weight": "bold", "width": 904, "height":178, "backgroundColor": "#ffffff", "fill": "#00427E","fontFamily":"Corporate-S-Regular","tween_type": "Elastic.easeOut", "timing": 200, "delay": 0, "anchor": [0, 0], "padding": 10, "align":"left", "type":"text","borderColor":"red"},


     ],


        "functions": [

            {

                "fn": "SetBGTile('enquiry_form')",
                "delay": 0
            },
            {
                "fn":"clearcall()",
                "delay":0
            },

            //  {

            //     "fn": "ClickOnMail()",
            //     "delay": 0
            // },




],

        // "sound_list": [{
        //     "sound": ["welcome"]
        // }],

        "name": "housing_3",
        "timing": -1, //10
        "index": 1
    },


    {
        "sprite_animations": [


            {
        "sprite": "previous",
        "x": 65,//550/85
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 2,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 0.4,
         "onClickFn": "goToPage(0)",

        },
         {
                "sprite": "view_more", //5
                "x": 880, //700,100//250//150//580
                "y": 1120, //1660
                "loop": false,
                "timing": 0,
                "delay": 3,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.3,
                "onClickFn": "goToPage(3)"
            },
            {
                "sprite": "corporate_Video_Button", //5
                "x": 275, //700,100//250//150
                "y": 170, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"onClickFn": "goToPage(3)"
            },

            {
                "sprite": "Brand_Campaign", //5
                "x": 820, //700,100//250//150
                "y": 170, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"alpha":
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Protection_Plan", //5
                "x": 275, //700,100//250//150
                "y": 710, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"alpha": 0
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Benefits_Plan", //5
                "x": 820, //700,100//250//150
                "y": 710, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
               // "alpha": 0
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Testimonial", //5
                "x": 275, //700,100//250//150
                "y": 1350, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
              //  "alpha": 0
                //"onClickFn": "goToPage(3)"
            },
             {
                "sprite": "Testimonial_1", //5
                "x": 820, //700,100//250//150
                "y": 1350, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
               // "alpha": 0
                //"onClickFn": "goToPage(3)"
            },

        ],

        "text_animations": [



        ],

        "input_animations": [




        ],

        "functions": [

            {

                "fn": "SetBGTile('Video_CTA_new')",
                "delay": 0
            },

            {
                "fn":"addVideos()",
                "delay":0
            },
{
                "fn":"clearcall()",
                "delay":0
            },

        ],

        // "sound_list": [{
        //     "sound": ["welcome"]
        // }],

        "name": "video_screen",
        "timing": -1, //10
        "index": 2
    },

     {
        "sprite_animations": [


            {
        "sprite": "previous",
        "x": 65,//550/85
        "y": 1680,//1440//1830
        "loop": false,
        "timing": 0,
        "delay": 2,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 0.4,
         "onClickFn": "goToPage(2)",

         },


          {
                "sprite": "guranteed_monthly_plan", //5
                "x": 275, //700,100//250//150
                "y": 230, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"onClickFn": "goToPage(3)"
            },

            {
                "sprite": "Brand_Campaign", //5
                "x": 820, //700,100//250//150
                "y": 230, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"alpha":
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Protection_Plan", //5
                "x": 275, //700,100//250//150
                "y": 740, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                //"alpha": 0
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Benefits_Plan", //5
                "x": 820, //700,100//250//150
                "y": 740, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
               // "alpha": 0
                //"onClickFn": "goToPage(3)"
            },
              {
                "sprite": "Testimonial", //5
                "x": 275, //700,100//250//150
                "y": 1250, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
              //  "alpha": 0
                //"onClickFn": "goToPage(3)"
            },
             {
                "sprite": "Testimonial_1", //5
                "x": 820, //700,100//250//150
                "y": 1250, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
               // "alpha": 0
                //"onClickFn": "goToPage(3)"
            },

        //     {
        //         "sprite": "view_more", //5
        //         "x": 200, //700,100//250//150
        //         "y": 650, //1660
        //         "loop": false,
        //         "timing": 0,
        //         "delay": 3,
        //         "toTopObj": 2,
        //         "anchor": [0, 0.5],
        //         "scale": 1.5,
        //         "onClickFn": open_url();
        //     },

            // {
            //     "sprite": "logo", //5
            //     "x": 400, //700,100//250//150
            //     "y": 1300, //1660
            //     "loop": false,
            //     "timing": 0,
            //     "delay": 0,
            //     "toTopObj": 2,
            //     "anchor": [0.5, 0.5],
            //     "scale": 3,
            //     "alpha": 0
            //     //"onClickFn": "goToPage(3)"
            // },

        ],

        "text_animations": [



        ],

        "input_animations": [




        ],

        "functions": [

            {

                "fn": "SetBGTile('Our_Offerings_BG')",
                "delay": 0
            },

            {
                "fn":" addVideos_offer()",
                "delay":0
            },
{
                "fn":"clearcall()",
                "delay":0
            },

        ],

        // "sound_list": [{
        //     "sound": ["welcome"]
        // }],

        "name": "video_screen_new",
        "timing": -1, //10
        "index": 3
    },


];





for (var i = 0; i < window.common_screens.length; i++) {
  window.stage.screens.push(window.common_screens[i]);
}

function set_verified_on()
{

}

// function on_click(){




// }
