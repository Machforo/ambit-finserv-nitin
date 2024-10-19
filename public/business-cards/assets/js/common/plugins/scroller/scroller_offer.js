
//var scroller_panel_new;
var videoList_new=new Array();

 for(var i=0;i<window.params.youtube[1].data.length;i++)
    {
      videoList_new.push(window.params.youtube[1].data[i].link);
      // createVideo_new(x,y,videoList_new[i]);
       // y = y+500;
      //  y = y+400;
    }

  // videoList_new.push('FiVJdJbZl-o');
  // videoList_new.push('OyDLsuOJbTc');
  // videoList_new.push('mXh9J9kZtMI');
  //  videoList_new.push('dKhMfvnANuA');
//videoList_new.push('./assets/images/common/product/3.jpeg');
//videoList_new.push('./assets/videos/About_Us/1.mp4');

function addVideosScroller_new(x_pos,y_pos,width,height,COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK)
{
  // var   scroller_panel_new = game.rexUI.add.scrollablePanel({

  //       x: x_pos,//540
  //       y: y_pos,//1000
  //       width: width,//950
  //       height: height,//1400

  //       scrollMode: 0,

  //      // background: game.rexUI.add.roundRectangle(0, 0, 0, 0, 0, COLOR_PRIMARY),

  //       slider: {
  //           track: game.rexUI.add.roundRectangle(0, 0, 20, 10, 13, COLOR_DARK),
  //           thumb: game.rexUI.add.roundRectangle(0, 0, 10, 10, 18, COLOR_LIGHT),
  //       },

  //       panel: {
  //       child: createVideosPanel_new(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK),
  //       },
  //     space: {
  //           left: 50,
  //           right: 8,
  //           top: 50,
  //           bottom: 10,

  //           panel: 10,
  //       }
  //       // space: {
  //       //     left: 10,
  //       //     right: 10,
  //       //     top: 10,
  //       //     bottom: 10,

  //       //     panel: 10,
  //       // }

  //   }).layout();


  //   obj_list.push(scroller_panel_new);

  //   return scroller_panel_new;

   // x = 640;//540
   // y=0;
   // y = 500;//220//280
//y=0;
//z=450;
    // for(var i=0;i<videoList_new.length;i++)
    // {
       //  if(i%2==0)//even
       //      x = 250;//150
       //  else//odd
       //      x = 830;//640//840

       //  if(i%2==0)

       //   //y = y+500;//200
       // y = y+600;

       // if(z%2==0)//even
       //      z = 250;//150
       //  else//odd
       //      z = 840;//640

        // if(i==0 || i==1)
        //     y = 220;
        // else if(i==2 || i==3)
        //     y = 760;
        // else
        //     y = 1400;

    //  x = 540;//540
    // y = 400;//220//280//480

    // for(var i=0;i<videoList_new.length;i++)
    // {

    //    createVideo_new(x,y,videoList_new[i]);
    //    // y = y+500;
    //     y = y+400;
    // }
    //
    x = 640;//540
   // y=0;
   // y = 500;//220//280
y=0;
//z=450;
    for(var i=0;i<videoList_new.length;i++)
    {
        if(i%2==0)//even
            x = 270;//150//250
        else//odd
            x = 810;//640//840//830

        if(i%2==0)

         //y = y+500;//200
       y = y+200;//500//300

       // if(z%2==0)//even
       //      z = 250;//150
       //  else//odd
       //      z = 840;//640

        if(i==0 || i==1)
            y = 280;//220//420
        else if(i==2 || i==3)
            y = 790;//760//860
        else
            y = 1300;//1300

        createVideo_new(x,y,videoList_new[i]);


    }
}

function createVideosPanel_new(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK)
{
    var sizer = game.rexUI.add.sizer({
        orientation: 'y',
        space: {
            left: 10,
            right: 10,
            top: 20,
            bottom: 20,
            item: 100 }
            //  space: {
            // left: -50,
            // right: 40,
            // top: 50,
            // bottom: 50,
            // item: 300 }
    });

    for(var i=0;i<videoList_new.length;i++)
    {
       console.log(i+","+videoList_new[i]);
       sizer.add(createVideo(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK,videoList_new[i]), { align: 'center',padding: {left: 50, right: 10, top: 80, bottom: 50} });
       sizer.addSpace();
    }

    sizer.layout();

    console.log(sizer);
    return sizer;
}

function createVideo_new(x,y,id)
{
    var config = {

        videoId: id,
        autoPlay: false,
        controls: true,
        keyboardControl: true,
        modestBranding: true,
        loop: false,
    };

    // youtubePlayer = game.add.rexYoutubePlayer(x, y, 800, 400, config);//750,400
     youtubePlayer = game.add.rexYoutubePlayer(x, y, 480, 300, config);//750,400//600,300
    youtubePlayer.setOrigin(0.5,0);
    youtubePlayer.setDepth(3);
    //youtubePlayer.setPosition(300, 600);

    obj_list.push(youtubePlayer);

    return youtubePlayer;
}


