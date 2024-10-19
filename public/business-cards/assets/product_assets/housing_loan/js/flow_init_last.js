/*
 Animation Flow
 PageByPage
 */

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
// {
//         "sprite": "back_new",
//         "x": 0,
//         "y": 0,
//         "loop": false,
//         "timing": 0,
//         "delay": 0,
//         "toTopObj": 0,
//         "anchor": [0,0],
//         "scale":1.0,


//         // "alpha":1
//     },

        // {
        // "sprite": "next",
        // "x": 590,//550
        // "y": 100,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "scale": 0.4,
        //  "onClickFn": "goToPage(1)",

        // },
//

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
         "onClickFn": "phone_callback(\'+91 9920231514 \')"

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
         "onClickFn": "mail_callback('shiladitya.basu@indiafirstlife.com')",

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
        "onClickFn": "open_url(\'https://dev.anoorcloud.in/IndiaFirst_dvc/assets/pdf/Shiladitya_Basu_IndiaFirst.vcf\')"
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
         "onClickFn": "click_share()",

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
        {
                "sprite": "video_icon", //5
                "x": 830, //700,100
                "y": 1193, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
              "onClickFn": "web()"
            }

],



 //  "text_animations":
 // [

 //  ],



        "text_animations": [

            {
                "text": [{
                    "content": "+91 9920231514"
                }],
                "sx": 130,
                "sy": 1050,
                "x": 130,
                "y": 1050,
                "size": 25,
                //"weight": "bold",
                "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 0,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 1,
                "wordWrapWidth": 700,
                "onClickFn": "phone_callback(\'+91 9920231514 \')"
                // "disappear": 5.5
            },

            {
                "text": [{
                    "content": "shiladitya.basu@indiafirstlife.com"
                }],
                "sx": 340,
                "sy": 1050,
                "x": 340,
                "y": 1050,
                "size": 26,
                "weight": "italic",
                "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "justify",
                "alpha": 0,
                "onClickFn": "mail_callback('shiladitya.basu@indiafirstlife.com')"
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
                "alpha": 0,
                "onClickFn": "web()"

            },

            {
                "text": [{
                    "content": "IndiaFirst Life Insurance Company Ltd,\n12th and 13th Floor, North C Wing, Tower 4, Nesco IT Park,\nNesco Center, Western Express Highway, Goregaon East,\nMumbai - 400063."
                }],
                "sx": 70,
                "sy": 1350,
                "x": 70,
                "y": 1350,
                "size": 25,
                "weight": "italic",
                "fontFamily":"Whitney-BlackItalic",
                "color": "#5D5E61",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0,
                "onClickFn": "location_callback(location)"
            },




        ],



    "functions": [
    // {
    //     "fn": "set_verified_on()",
    //     "delay": 0
    //     //  "fn": "on_click()",
    //     // "delay": 0


    //   },
     {

                "fn": "SetBGTile('bg')",
                "delay": 0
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
        "x": 100    ,//550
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
        // {
        // "sprite": "name",
        // "x": 80    ,//550
        // "y": 695,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "scale": 0.1,
        // // "onClickFn": "goToPage(0)",

        // },
        // {
        // "sprite": "contact",
        // "x": 80    ,//550
        // "y": 940,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "scale": 0.1,
        // // "onClickFn": "goToPage(0)",

        // },
        // {
        // "sprite": "mail1",
        // "x": 86    ,//550
        // "y": 1165,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "scale": 0.1,
        // "onClickFn": "goToPage(0)",

        //},
        // {
        // "sprite": "feedback",
        // "x": 86    ,//550
        // "y": 1440,//1440
        // "loop": false,
        // "timing": 0,
        // "delay": 0,
        // "toTopObj": 2,
        // "anchor": [0.5, 0.5],
        // "scale": 0.1,
        // // "onClickFn": "goToPage(0)",

        // },


            // {
            //     "sprite": "home", //5
            //     "x": -200, //700,100//250//150
            //     "y": 650, //1660
            //     "loop": false,
            //     "timing": 0,
            //     "delay": 3,
            //     "toTopObj": 2,
            //     "anchor": [0, 0.5],
            //     "scale": 1.5,
            //     //"onClickFn": "goToPage(3)"
            // },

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
        "x": 85,//550
        "y": 1830,//1440
        "loop": false,
        "timing": 0,
        "delay": 2,
        "toTopObj": 2,
        "anchor": [0.5, 0.5],
        "scale": 0.4,
         "onClickFn": "goToPage(0)",

        },
            // {
            //     "sprite": "video_screen", //5
            //     "x": -200, //700,100//250//150
            //     "y": 650, //1660
            //     "loop": false,
            //     "timing": 0,
            //     "delay": 3,
            //     "toTopObj": 2,
            //     "anchor": [0, 0.5],
            //     "scale": 1.5,
            //     //"onClickFn": "goToPage(3)"
            // },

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

                "fn": "SetBGTile('video_screen')",
                "delay": 0
            },

            {
                "fn":"addVideos()",
                "delay":0
            }

        ],

        // "sound_list": [{
        //     "sound": ["welcome"]
        // }],

        "name": "video_screen",
        "timing": -1, //10
        "index": 2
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
