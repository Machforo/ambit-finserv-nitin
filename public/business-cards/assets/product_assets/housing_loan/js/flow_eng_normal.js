window.stage.screens = [];


for (var i = 0; i < window.common_screens.length; i++) {
    window.stage.screens.push(window.common_screens[i]);
}


var screens_eng = [{

        "functions": [{
                "fn": "SetBGTile('start_plain')",
                "delay": 0
            },
            {
                "fn": "langAssetsRest()",
                "delay": 0
            },

        ],
        "name": "Assets Loading",
        "timing": -1,
        "index": 2
    },

    {
        "sprite_animations": [


            //  {
            //     "sprite": "video_icon", //5
            //     "x": 1400, //700,100
            //     "y": 600, //1660
            //     "loop": false,
            //     "timing": 0,
            //     "delay": 0,
            //     "toTopObj": 2,
            //     "anchor": [0.5, 0],
            //     "scale": 1,
            //     "onClickFn":"goToPage(3)"
            // },    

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
            }
            
            // /* {
            //    "fn":"moveTo(\'agent_1\',280,1400)",//450,1400,0.5
            //    "delay":0
            //  },*/
            // {
            //     "fn": "moveTo(\'agent_notepad\',900,600)", //450,1400,0.5
            //     "delay": 1
            // },

            // {
            //     "fn": "moveTo(\'home\',130,650)", //450,1400,0.5
            //     "delay": 3
            // },

            // {
            //     "fn": "fadein(\'logo\',3000)", //450,1400,0.5
            //     "delay": 4
            // },



        ],

        // "sound_list": [{
        //     "sound": ["welcome"]
        // }],

        "name": "video_screen",
        //"timing": 0, //10
        "index": 3
    },


    {
        "sprite_animations": [

            {
                "sprite": "agent_think", //5
                "x": 700, //700,100//-550,850
                "y": 1300, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.5,
                //"onClickFn": "goToPage(3)"
            },
            {
                "sprite": "house1", //5
                "x": 150, //700,100//550
                "y": 500, //1660//750
                "loop": false,
                "timing": 600, //2000
                "delay": 4, //4
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 2.5,
            },
            {
                "sprite": "img", //5
                "x": 80, //700,100
                "y": 900, //1660//550
                "loop": false,
                "timing": 500, //1000
                "delay": 2, //2
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 2.5,
                //"onClickFn": "goToPage(3)"
            },

            {
                "sprite": "house", //5
                "x": 650, //700,100
                "y": 900, //1660
                "loop": false,
                "timing": 700, //0
                "delay": 6, //6
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 2.5,
                //"onClickFn": "goToPage(3)"
            },
            {
                "sprite": "car", //5
                "x": 650, //700,100
                "y": 500, //1660
                "loop": false,
                "timing": 800, //0
                "delay": 8, //8
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 2.5,
                //"onClickFn": "goToPage(3)"
            },



        ],

        "text_animations": [



        ],

        "input_animations": [


        ],

        "functions": [

            {

                "fn": "SetBGTile('3_bg')",
                "delay": 0
            },
            {
                "fn": "moveTo(\'agent_think\',540,1300)", //850,700//300//1400//200,1300
                "delay": 0
            },

            //Red Circles
            {
                "fn": "getCircle(270,1030,30,0xf47677)", //810,900//710,900
                "delay": 1.5
            },
            {
                "fn": "getCircle(310,1070,15,0xf47677)", //810,900//710,900
                "delay": 1
            },

            //Yellow Circles
            {
                "fn": "getCircle(370,640,30,0xfcdb51)", //810,900//710,900
                "delay": 3.5
            },
            {
                "fn": "getCircle(410,680,15,0xfcdb51)", //810,900//710,900
                "delay": 3
            },

            //Blue Circles
            {
                "fn": "getCircle(850,1050,30,0x80bdc2)", //810,900//710,900
                "delay": 5.5
            },
            {
                "fn": "getCircle(810,1090,15,0x80bdc2)", //810,900//710,900
                "delay": 5
            },

            //Green Circles
            {
                "fn": "getCircle(780,640,30,0xc5df34)", //810,900//710,900
                "delay": 7.5
            },
            {
                "fn": "getCircle(740,680,15,0xc5df34)", //810,900//710,900
                "delay": 7
            },



        ],

        "sound_list": [{
            "sound": ["dreams"]
        }],

        "name": "housing_4",
        "timing": 10, //10
        "index": 2
    },

    {
        "sprite_animations": [


            {
                "sprite": "logo", //5
                "x": 20, //700,100
                "y": 100, //1660
                "loop": false,
                "timing": 0.5,
                "delay": 0.5,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 1.0,
                //"onClickFn": "goToPage(3)"
            },
            {
                "sprite": "Digital", //5
                "x": 660, //700,100//660
                "y": 100, //1660//100
                "loop": false,
                "timing": 0.5,
                "delay": 0.5,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.8,
                //"onClickFn": "goToPage(3)"
            },


            {
                "sprite": "family", //5
                "x": -800, //700,100//8//-500
                "y": 1000, //1660//970//600
                "loop": false,
                "timing": 0,
                "delay": 3,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 1.0,

                //"onClickFn": "goToPage(3)"
            },

            {
                "sprite": "TV", //5
                "x": 1090, //700,100//200
                "y": 1640, //1660//1640
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 1.0,
                //"onClickFn": "goToPage(3)"
            },

            {
                "sprite": "photo1", //5
                "x": 150,
                "y": 500,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                "alpha": 0
            },

            {
                "sprite": "photo2",
                "x": 900,
                "y": 600,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.0,
                "alpha": 0
            },

            {
                "sprite": "lights",
                "x": 540,
                "y": 263,
                "loop": false,
                "timing": 0,
                "delay": 8,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 0.8,
                "alpha": 1
            },

            {
                "sprite": "dark_bg",
                "x": 540,
                "y": 0,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0],
                "scale": 1,
                "alpha": 1,
                "fadeout": 8
            },

        ],

        "text_animations": [


        ],

        "functions": [

            {

                "fn": "SetBGTile('room')",
                "delay": 0
            },
            {
                "fn": "moveTo(\'family\',30,950)", //850,700//40,950
                "delay": 3
            },
            {
                "fn": "moveTo(\'TV\',240,1640)", //200,1640
                "delay": 1
            },
           
            {
                "fn": "popup(\'photo1\',500)",
                "delay": 5
            },

            {
                "fn": "popup(\'photo2\',500)",
                "delay": 5.5
            },



        ],

        "sound_list": [{
            "sound": ["newhouse"]
        }],

        "name": "housing_5",
        "timing":12, //11
        "index": 3
    },

    {
        "sprite_animations": [

            {
                "sprite": "loan_product",
                "x": 540,
                "y": 300,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "loan_ac_no",
                "x": 540,
                "y": 450,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "loan_sanctioned",
                "x": 540,
                "y": 600,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "loan_disbursed",
                "x": 540,
                "y": 750,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "disbursement",
                "x": 540,
                "y": 900,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "insurance_cover",
                "x": 540,
                "y": 1050,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "loan_tenure",
                "x": 540,
                "y": 1200,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "emi",
                "x": 540,
                "y": 1350,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "date_of_emi",
                "x": 540,
                "y": 1500,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },

            {
                "sprite": "repayment_mode",
                "x": 540,
                "y": 1650,
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 5,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "alpha": 0,
            },


            {
                "sprite": "next", //5
                "x": 980, //700,100
                "y": 1820, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.2,
                "onClickFn": "goToPage(6)"
            },

            {
                "sprite": "agent_up", //5
                "x": 540, //700,100
                "y": 650, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0],
                "scale": 1.5,
                "fadeout": 5.5
            },



        ],

        "text_animations": [

            {
                "text": [{
                    "content": "For your convenience and quick reference, we summarise some of the important details"
                }],
                "sx": 400,
                "sy": 500,
                "x": 400,
                "y": 500,
                "size": 50,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "justify",
                "alpha": 1,
                "wordWrapWidth": 700,
                "disappear": 5.5
            },

            {
                "text": [{
                    "content": "Housing Loan"
                }],
                "sx": 580,
                "sy": 300,
                "x": 580,
                "y": 300,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "00000257"
                }],
                "sx": 580,
                "sy": 450,
                "x": 580,
                "y": 450,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 10.5,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "₹ 17,49,600"
                }],
                "sx": 580,
                "sy": 600,
                "x": 580,
                "y": 600,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 16.5,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "₹ 17,49,600"
                }],
                "sx": 580,
                "sy": 750,
                "x": 580,
                "y": 750,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 24,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "30-Sep-2019"
                }],
                "sx": 580,
                "sy": 900,
                "x": 580,
                "y": 900,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 30,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "₹ 0"
                }],
                "sx": 580,
                "sy": 1050,
                "x": 580,
                "y": 1050,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 35.5,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "30 Years"
                }],
                "sx": 580,
                "sy": 1200,
                "x": 580,
                "y": 1200,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 39.5,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "₹ 11,652"
                }],
                "sx": 580,
                "sy": 1350,
                "x": 580,
                "y": 1350,
                "size": 43,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 43,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "1st of every month"
                }],
                "sx": 580,
                "sy": 1500,
                "x": 580,
                "y": 1500,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 48,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "ECS"
                }],
                "sx": 580,
                "sy": 1650,
                "x": 580,
                "y": 1650,
                "size": 40,
                "weight": "bold",
                "color": "#FFFFFF",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 53,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },


        ],

        "functions": [

            {

                "fn": "SetBGTile('3_bg')",
                "delay": 0
            },

            //animateSprite(x,y,sprite_name,scale,frame_start,frame_end,frame_rate,repeat)
            {

                "fn": "animateSprite(200,500,\'stopwatch\',1,0,20,40,-1,5.5)",
                "delay": 0
            },

            {

                "fn": "popup_box('loan_product',1000)",
                "delay": 5.5
            },

            {

                "fn": "popup_box('loan_ac_no',1000)",
                "delay": 9
            },

            {

                "fn": "popup_box('loan_sanctioned',1000)",
                "delay": 15
            },

            {

                "fn": "popup_box('loan_disbursed',1000)",
                "delay": 21.5
            },

            {

                "fn": "popup_box('disbursement',1000)",
                "delay": 28.5
            },

            {

                "fn": "popup_box('insurance_cover',1000)",
                "delay": 34
            },

            {

                "fn": "popup_box('loan_tenure',1000)",
                "delay": 38
            },

            {

                "fn": "popup_box('emi',1000)",
                "delay": 41.5
            },

            {

                "fn": "popup_box('date_of_emi',1000)",
                "delay": 46.5
            },

            {

                "fn": "popup_box('repayment_mode',1000)",
                "delay": 51.5
            },



        ],

        "sound_list": [{
            "sound": ["loan_items"]
        }],

        "name": "housing_6",
        "timing": -1, //-1
        "index": 4
    },

    {
        "sprite_animations": [

            {
                "sprite": "docu", //5
                "x": 540, //700,100
                "y": 300, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0],
                "scale": 1,
                //"fadeout":5.5      
            },

            {
                "sprite": "agent_nq", //5
                "x": 540, //700,100
                "y": 700, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0],
                "scale": 1.5,
                "fadeout": 7
            },

            {
                "sprite": "box", //5
                "x": 540, //700,100
                "y": 700, //1660
                "loop": false,
                "timing": 0,
                "delay": 7,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
                
            },

            {
                "sprite": "box", //5
                "x": 540, //700,100
                "y": 900, //1660
                "loop": false,
                "timing": 0,
                "delay": 7,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "onClickFn":"open_url(\'https://dev.anoorcloud.in/Aadhar_Housing/assets/downloads/Provisional.pdf\')"
                
            },

            {
                "sprite": "box", //5
                "x": 540, //700,100
                "y": 1100, //1660
                "loop": false,
                "timing": 0,
                "delay": 7,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
                "onClickFn":"open_url(\'https://dev.anoorcloud.in/Aadhar_Housing/assets/downloads/Repayment_Schedule.pdf\')"
                
            },

            {
                "sprite": "box", //5
                "x": 540, //700,100
                "y": 1300, //1660
                "loop": false,
                "timing": 0,
                "delay": 7,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1,
                
            },

             {
                "sprite": "next", //5
                "x": 980, //700,100
                "y": 1820, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.2,
                "onClickFn": "goToPage(7)"
            },


        ],

        "text_animations": [

        {
                "text": [{
                    "content": "DOWNLOADS"
                }],
                "sx": 540,
                "sy": 500,
                "x": 540,
                "y": 500,
                "size": 50,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7.5,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "Most Important Terms & Conditions (MITC)"
                }],
                "sx": 540,
                "sy": 700,
                "x": 540,
                "y": 700,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 0
            },

             {
                "text": [{
                    "content": "Provisional Income Tax Certificate"
                }],
                "sx": 540,
                "sy": 900,
                "x": 540,
                "y": 900,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 0
            },

              {
                "text": [{
                    "content": "Loan Repayment Schedule"
                }],
                "sx": 540,
                "sy": 1100,
                "x": 540,
                "y": 1100,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 0
            },

             {
                "text": [{
                    "content": "Copy of Loan Agreement"
                }],
                "sx": 540,
                "sy": 1300,
                "x": 540,
                "y": 1300,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 7,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 0
            },




        ],

        "functions": [

            {

                "fn": "SetBGTile('3_bg')",
                "delay": 0
            },

            //scaledown(sprite,duration,scale)

             {

                "fn": "scaledown(\'docu\',1000,0.5)",
                "delay": 6.5
            },


        ],

        "sound_list": [{
            "sound": ["downloads"]
        }],
        "name": "housing_7",
        "timing": -1, //-1
        "index": 5
    },

    {
        "sprite_animations": [

           
            {
                "sprite": "agent_notepad", //5
                "x": 850, //700,100
                "y": 600, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0],
                "scale": 1,
                //"fadeout": 7
            },           


        ],

        "text_animations": [

          {
                "text": [{
                    "content": "EMI COMMENCEMENT"
                }],
                "sx": 540,
                "sy": 300,
                "x": 540,
                "y": 300,
                "size": 50,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 1
            },

            {
                "text": [{
                    "content": "Your EMI will commence immediately from the next month following disbursal of your loan."
                }],
                "sx": 100,
                "sy": 475,
                "x": 100,
                "y": 475,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "justify",
                "alpha": 1,
                "wordWrapWidth":900
            },

            {
                "text": [{
                    "content": "Pre-EMI at simple interest rate will be charged on the loan amount disbursed from the date of disbursement until the end of the month."
                }],
                "sx": 100,
                "sy": 1200,
                "x": 100,
                "y": 1200,
                "size": 40,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0, 0.5],
                "align": "justify",
                "alpha": 1,
                "wordWrapWidth":600
            },

       
        ],

        "functions": [

            {

                "fn": "SetBGTile('3_bg')",
                "delay": 0
            },

            {

                "fn": "animateSprite(400,800,\'emi_calendar\',1.5,0,30,20,-1,15)",
                "delay": 0
            },

          
        ],

        "sound_list": [{
            "sound": ["emi"]
        }],
        "name": "housing_8",
        "timing": 14, //14
        "index": 6
    },

    {
        "sprite_animations": [

           
            {
                "sprite": "agent_notepad", //5
                "x": 850, //700,100
                "y": 600, //1660
                "loop": false,
                "timing": 0,
                "delay": 0,
                "toTopObj": 2,
                "anchor": [0.5, 0],
                "scale": 1,
                //"fadeout": 7
            },    

             {
                "sprite": "phone-call", //5
                "x": 50, //700,100
                "y": 400, //1660
                "loop": false,
                "timing": 0,
                "delay": 4,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.3,
                "onClickFn":"phone_callback(\'180030042020\')"
                //"fadeout": 7
            }, 

              {
                "sprite": "message", //5
                "x": 50, //700,100
                "y": 500, //1660
                "loop": false,
                "timing": 0,
                "delay": 8,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.3,
                "onClickFn":"mail_callback(\'customercare@aadharhousing.com\')"
                //"fadeout": 7
            }, 

             {
                "sprite": "office-building", //5
                "x": 50, //700,100
                "y": 600, //1660
                "loop": false,
                "timing": 0,
                "delay": 12,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.3
                ,
                //"fadeout": 7
            },    

             {
                "sprite": "clock", //5
                "x": 50, //700,100
                "y": 700, //1660
                "loop": false,
                "timing": 0,
                "delay": 24,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.3,
                //"fadeout": 7
            },   

            {
                "sprite": "website", //5
                "x": 50, //700,100
                "y": 1100, //1660
                "loop": false,
                "timing": 0,
                "delay": 36,
                "toTopObj": 2,
                "anchor": [0, 0.5],
                "scale": 0.3,
                "onClickFn":"open_url(\'www.aadharhousing.com\')"
                //"fadeout": 7
            },     

            {
                "sprite": "ty", //5
                "x": 540, //700,100
                "y": 1700, //1660
                "loop": false,
                "timing": 0,
                "delay": 40,
                "toTopObj": 2,
                "anchor": [0.5, 0.5],
                "scale": 1.2,               
                //"fadeout": 7
            }, 


        ],

        "text_animations": [

          {
                "text": [{
                    "content": "LOAN DISBURSEMENT"
                }],
                "sx": 540,
                "sy": 300,
                "x": 540,
                "y": 300,
                "size": 50,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 1
            },

             {
                "text": [{
                    "content": "1800 3004 2020"
                }],
                "sx": 150,
                "sy": 400,
                "x": 150,
                "y": 400,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 4,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0,
                "onClickFn":"phone_callback(\'180030042020\')"
            },

             {
                "text": [{
                    "content": "customercare@aadharhousing.com"
                }],
                "sx": 150,
                "sy": 500,
                "x": 150,
                "y": 500,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 8,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0,
                "onClickFn":"mail_callback(\'customercare@aadharhousing.com\')"
            },

             {
                "text": [{
                    "content": "Visit Your Home Branch"
                }],
                "sx": 150,
                "sy": 600,
                "x": 150,
                "y": 600,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 12,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "Branch Timings"
                }],
                "sx": 150,
                "sy": 700,
                "x": 150,
                "y": 700,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 24,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "Monday to Friday"
                }],
                "sx": 150,
                "sy": 800,
                "x": 150,
                "y": 800,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 26,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "9:00 AM to 6:00 PM"
                }],
                "sx": 150,
                "sy": 850,
                "x": 150,
                "y": 850,
                "size": 35,
                "weight": "bold",
                "color": "#000000",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 28,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

             {
                "text": [{
                    "content": "Saturday"
                }],
                "sx": 150,
                "sy": 950,
                "x": 150,
                "y": 950,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 30,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },
            {
                "text": [{
                    "content": "9:30 AM to 2:00 PM"
                }],
                "sx": 150,
                "sy": 1000,
                "x": 150,
                "y": 1000,
                "size": 35,
                "weight": "bold",
                "color": "#000000",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 32,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0
            },

            {
                "text": [{
                    "content": "www.aadharhousing.com"
                }],
                "sx": 150,
                "sy": 1100,
                "x": 150,
                "y": 1100,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 36,
                "anchor": [0, 0.5],
                "align": "center",
                "alpha": 0,
                "onClickFn":"open_url(\'www.aadharhousing.com\')"
            },

          /*   {
                "text": [{
                    "content": "You can send your disbursement request preferably 15 days prior to your requirement.\n\nOur Customer Service executives will be glad to assist you."
                }],
                "sx": 120,
                "sy": 1150,
                "x": 120,
                "y": 1150,
                "size": 35,
                "weight": "bold",
                "color": "#353d86",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 14,
                "anchor": [0, 0],
                "align": "justify",
                "alpha": 0,
                "wordWrapWidth":600,
                "disappear":9
            },*/


        

       
        ],

        "functions": [

            {

                "fn": "SetBGTile('3_bg')",
                "delay": 0
            },   

            {

                "fn": "animateSprite(400,900,\'send_email\',1.5,0,36,15,-1,9)",
                "delay": 14
            },      

          
        ],

        "sound_list": [{
            "sound": ["disbursement"]
        }],
        "name": "housing_9",
        "timing": -1, //11
        "index": 7
    },




];



for (var i = 0; i < screens_eng.length; i++) {
    window.stage.screens.push(screens_eng[i]);
}