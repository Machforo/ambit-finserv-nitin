/*
 Animation Flow
 PageByPage
 */
window.stage = {
    "screens": []
};

window.common_screens = [

    {
        "sprite_animations": [


        ],

        "text_animations": [

            {
                "text": [{
                    "content": "Agent Link is InActive"
                }],
                "sx": 540,
                "sy": 960,
                "x": 540,
                "y": 960,
                "size": 60,
                "weight": "bold",
                "color": "#ffffff",
                "tween_type": "Elastic.easeOut",
                "timing": 500,
                "delay": 0,
                "anchor": [0.5, 0.5],
                "align": "center",
                "alpha": 1,
                "wordWrapWidth":800

            },  

        ],

        "functions": [{
                "fn": "init()",
                "delay": 0
            },
            {
                "fn": "SetBGTile('blurred_bg')",
                "delay": 0
            },

            
        ],

        "name": "Start",
        "timing": -1,
        "index": 0
    },

   

];

for (var i = 0; i < window.common_screens.length; i++) {
    window.stage.screens.push(window.common_screens[i]);
}




