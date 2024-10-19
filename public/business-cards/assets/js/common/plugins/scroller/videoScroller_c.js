

var videoList=new Array();


videoList.push('qSC-UzJeJOM');
videoList.push('7_l6YHhQs_4');
videoList.push('HNadJidKPZc');
videoList.push('fKlNUarOnxc');

// videoList.push('WV_5eadqVE8');
// videoList.push('-4zsY28t76k');
// videoList.push('i6XG-226CBE');
// videoList.push('1xhHVywCPCg');

//videoList=window.params.youtube;
//videoList.push('./assets/images/common/product/3.jpeg');
//videoList.push('./assets/images/common/product/4.jpeg');

function addVideosScroller(x_pos,y_pos,width,height,COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK)
{
    // var scroller_panel = game.rexUI.add.scrollablePanel({

    //     x: x_pos,//540
    //     y: y_pos,//1000
    //     width: width,//950
    //     height: height,//1400

    //     scrollMode: 0,

    //    // background: game.rexUI.add.roundRectangle(0, 0, 0, 0, 0, COLOR_PRIMARY),

    //     slider: {
    //         track: game.rexUI.add.roundRectangle(0, 0, 10, 3, 10, COLOR_DARK),
    //         thumb: game.rexUI.add.roundRectangle(0, 0, 0, 10, 18, COLOR_LIGHT),
    //     },

    //     panel: {
    //     child: createVideosPanel(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK),
    //     },

    //     space: {
    //         left: 10,
    //         right: 10,
    //         top: 10,
    //         bottom: 10,

    //         panel: 10,
    //     }

    // }).layout();


    // obj_list.push(scroller_panel);

    // //return scroller_panel;

    x = 540;//540
    y = 380;//220//280

    for(var i=0;i<videoList.length;i++)
    {

       createVideo(x,y,videoList[i]);
       y = y+500;
    }
}

function createVideosPanel(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK)
{
    var sizer = game.rexUI.add.sizer({
        orientation: 'x',
        space: {
            left: 10,
            right: 10,
            top: 20,
            bottom: 20,
            item: 100 }
    });

    for(var i=0;i<videoList.length;i++)
    {
       sizer.add(createVideo(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK,videoList[i]), { align: 'center',padding: {left: 0, right: 0, top: 0, bottom: 0} });
       sizer.addSpace();
    }

    sizer.layout();

    console.log(sizer);
    return sizer;
}

function createVideo(x,y,id)
{
    var config = {

        videoId: id,
        autoPlay: false,
        controls: true,
        keyboardControl: true,
       modestBranding: true,
        loop: false,
    };

    // var youtubePlayer = game.add.rexYoutubePlayer(0, 0, 250, 500 {
    //         videoId: 'qSC-UzJeJOM',
    //          autoPlay: false,
    //          controls: true,
    //     keyboardControl: true,
    //     })
    //         .on('ready', function () {
    //             youtubePlayer.setPosition(250, 500);
    //         })



//             var youtubePlayer1 = game.add.rexYoutubePlayer(0, 0, 470, 400, {
//             videoId: '7_l6YHhQs_4',
//             autoPlay: false,
//             controls: true,
//         keyboardControl: true,
//         })
//             .on('ready', function () {
//                 youtubePlayer1.setPosition(800, 500);
//             })



//         //     var youtubePlayer2 = game.add.rexYoutubePlayer(0, 0,  470, 400, {
//         //     videoId: 'mXh9J9kZtMI',
//         //     autoPlay: false,
//         //     controls: true,
//         // keyboardControl: true,
//         // })
//         //     .on('ready', function () {
//         //         youtubePlayer2.setPosition(250, 1150);
//         //     })


//         //      var youtubePlayer3 = game.add.rexYoutubePlayer(0, 0,  470, 400, {
//         //     videoId: 'TCnSZwFW0JQ',
//         //     autoPlay: false,
//         //     controls: true,
//         // keyboardControl: true,
//         // })
//         //     .on('ready', function () {
//         //         youtubePlayer3.setPosition(800, 1150);
//         //     })



//              var youtubePlayer4 = game.add.rexYoutubePlayer(0, 0,  470, 400, {
//             videoId: 'HNadJidKPZc',
//             autoPlay: false,
//             controls: true,
//         keyboardControl: true,
//         })
//             .on('ready', function () {
//                 youtubePlayer2.setPosition(250, 1620);
//             })


//              var youtubePlayer5 = game.add.rexYoutubePlayer(0, 0,  470, 400, {
//             videoId: 'fKlNUarOnxc',
//             autoPlay: false,
//             controls: true,
//         keyboardControl: true,
//         })
//             .on('ready', function () {
//                 youtubePlayer3.setPosition(800, 1620);
//             })

// //600,450

    youtubePlayer = game.add.rexYoutubePlayer(x, y, 750, 400, config);
    youtubePlayer.setOrigin(0.5,0.5);
    youtubePlayer.setDepth(4);
     youtubePlayer.setPosition(200, 300);

    obj_list.push(youtubePlayer);

    return youtubePlayer;
}


