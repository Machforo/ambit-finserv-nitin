var videoList=new Array();
//videoList.push('fKlNUarOnxc');
//  videoList.push('ERKNb7lenwI');
// videoList.push('NdSkK9ECrzk');
// videoList.push('VCHi8CNXC3k');
// videoList.push('VCHi8CNXC3k');
// videoList.push('VCHi8CNXC3k');
// videoList.push('VCHi8CNXC3k');
// videoList.push('VCHi8CNXC3k');

videoList=window.params.youtube;
//videoList.push('./assets/images/common/product/3.jpeg');
//videoList.push('./assets/images/common/product/4.jpeg');

 function addVideosScroller(x_pos,y_pos,width,height,COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK)
 {
	var scroller_panel = game.rexUI.add.scrollablePanel({

		x: x_pos,//540
        y: y_pos,//1000
        width: width,//950
        height: height,//1400

        scrollMode: 0,

       background: game.rexUI.add.roundRectangle(0, 0, 0, 0, 0, COLOR_PRIMARY),

		slider: {
            track: game.rexUI.add.roundRectangle(0,20, 10, 150, 10, COLOR_DARK),
            thumb: game.rexUI.add.roundRectangle(0, 0, 20, 10, 10, COLOR_LIGHT),
        },

		panel: {
        child: createVideosPanel(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK),
		},

		space: {
            left: 10,
            right: 10,
            top: 10,
            bottom: 20,

            panel: 10,
        }

	}).layout();


	obj_list.push(scroller_panel);

	//return scroller_panel;

	x = 540;
	y = 380;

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
            top: 50,
            bottom: 20,
            item: 100 }
    //     space: {
    //         left: -50,
    //         right: 40,
    //         top: 20,
    //         bottom: 20,
    //         item: 100 }
     });

    for(var i=0;i<videoList.length;i++)
    {
       sizer.add(createVideo(COLOR_PRIMARY,COLOR_LIGHT,COLOR_DARK,videoList[i]),
        { align: 'center',
        padding:
        {
            left: 0, right: 0, top: 50, bottom: 60} });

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

    youtubePlayer = game.add.rexYoutubePlayer(x, y, 800, 400, config);
    youtubePlayer.setOrigin(0.5,0);
    youtubePlayer.setDepth(4);//4

    obj_list.push(youtubePlayer);

    return youtubePlayer;
}

