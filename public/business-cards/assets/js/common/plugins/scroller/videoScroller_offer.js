

var videoList=new Array();

 videoList.push('mXh9J9kZtMI');
 videoList.push('FiVJdJbZl-o');
 videoList.push('TCnSZwFW0JQ');
 videoList.push('OyDLsuOJbTc');
//videoList.push('dKhMfvnANuA');
// videoList.push('qSC-UzJeJOM');
// videoList.push('7_l6YHhQs_4');
// videoList.push('1xhHVywCPCg');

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
    //         thumb: game.rexUI.add.roundRectangle(0, 0, 0, 10, 8, COLOR_LIGHT),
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

    //return scroller_panel;

   // x = 640;//540
   // y=0;
   // y = 500;//220//280
//y=0;
//z=450;
    // for(var i=0;i<videoList.length;i++)
    // {
    //     if(i%2==0)//even
    //         x = 250;//150
    //     else//odd
    //         x = 830;//640//840

    //     if(i%2==0)

    //      //y = y+500;//200
    //    y = y+600;

    //    // if(z%2==0)//even
    //    //      z = 250;//150
    //    //  else//odd
    //    //      z = 840;//640

    //     if(i==0 || i==1)
    //         y = 220;
    //     else if(i==2 || i==3)
    //         y = 760;
    //     else
    //         y = 1400;
    //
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
        orientation: 'y',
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

    youtubePlayer = game.add.rexYoutubePlayer(x, y, 450, 300, config);//750,400
    youtubePlayer.setOrigin(0.5,0);
    youtubePlayer.setDepth(3);

    obj_list.push(youtubePlayer);

    return youtubePlayer;
}


