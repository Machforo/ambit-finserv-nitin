/*
 Custom Assets
 */

// Define Paths
var CUSTOM_IMG_PATH = "./assets/images/custom/";
var PRODUCT_PATH = "./assets/product_assets/" + window.flow_slug + "/";
var PRODUCT_IMG_PATH = PRODUCT_PATH + "images/";
var COMMON_PRODUCT_IMG_PATH = "./assets/images/common/product/";
var COMMON_PRODUCT_LANG_IMG_PATH = COMMON_PRODUCT_IMG_PATH + "eng/";
var PRODUCT_SCENE_AUDIO_PATH = PRODUCT_PATH + "audio/eng/scenes/";

var COMMON_JS_PATH = "./assets/js/common/";

var TYPE_COMMON_AUDIO_PATH = "./assets/audio/product/eng/common/";
var TYPE_SCENE_AUDIO_PATH_EN = "./assets/audio/product/eng/scenes/";
var TYPE_SCENE_AUDIO_PATH_TA = "./assets/audio/product/tam/scenes/";

var COMMON_IMG_PATH = "./assets/images/common/product/";
var COMMON_LANG_IMG_PATH = COMMON_IMG_PATH + "eng/";

function customAssets() {
  //Loading Images
  load_assets_init_images();

  //Loading Sprites
  load_assets_init_sprites();

  //Loading Audios
  load_assets_init_audios();
}

function load_assets_init_images() {
      game.load.image("bg_ambit", IMG_COM_PATH + "bg_ambit.jpg");
      // game.load.image('bg_photo', IMG_COM_PATH+'bg_photo.png');
   
      //  game.load.image("bg_photo", window.params.image);
      //  game.load.image("qr_image", window.params.qrcode);
   
   
         game.load.image('contact_icon', IMG_COM_PATH+'contact_icon.png');
         game.load.image('mail_icon', IMG_COM_PATH+'mail_icon.png'); 
         game.load.image('adres_icon', IMG_COM_PATH+'adres_icon.png');
         game.load.image('add_home_screen', IMG_COM_PATH+'add_home_screen.png');
         game.load.image('our_product', IMG_COM_PATH+'our_product.png');
         game.load.image('save_contact', IMG_COM_PATH+'save_contact.png');
         // game.load.image('qr', IMG_COM_PATH+'qr.png'); 
         game.load.image('whatsapp_chat', IMG_COM_PATH+'whatsapp_chat.png');
         game.load.image('facebook', IMG_COM_PATH+'facebook.png');
         game.load.image('instagram', IMG_COM_PATH+'instagram.png');
         //game.load.image('twitter', IMG_COM_PATH+'twitter.png');
         game.load.image('linkedin', IMG_COM_PATH+'linkedin.png');
         game.load.image('call', IMG_COM_PATH+'call.png');
         game.load.image('share_contact', IMG_COM_PATH+'share_contact.png');
         game.load.image('website', IMG_COM_PATH+'website.png');
         game.load.image('home_icn', IMG_COM_PATH+'home_icn.png');
         game.load.image('home_icn_', IMG_COM_PATH+'home_icn_.png');
         game.load.image('ios_pwa', IMG_COM_PATH+'ios_pwa.png');
         game.load.image('upload_btn', IMG_COM_PATH+'upload_btn.png');
         game.load.image('bg_frame', IMG_COM_PATH+'bg_frame.png');
         game.load.image('bg_framebox', IMG_COM_PATH+'bg_framebox.png');
   
   
   
   
         //Our Product
         game.load.image('photo_bg', IMG_COM_PATH+'photo_bg.png');
         game.load.image('bg_product', IMG_COM_PATH+'bg_product.jpg');
         game.load.image('apply_now_btn', IMG_COM_PATH+'apply_now_btn.png');
         game.load.image('pari_apply_now_btn', IMG_COM_PATH+'pari_apply_now_btn.png');
         game.load.image('vyapar_apply_now_btn', IMG_COM_PATH+'vyapar_apply_now_btn.png');
         game.load.image('parivahan', IMG_COM_PATH+'parivahan.png');
         game.load.image('udyam', IMG_COM_PATH+'udyam.png');
         game.load.image('vyapar', IMG_COM_PATH+'vyapar.png');
         game.load.image('check', IMG_COM_PATH+'check.png');
         game.load.image('uncheck', IMG_COM_PATH+'uncheck.png');
         game.load.image('photo_bg_one', IMG_COM_PATH+'photo_bg_one.png');
         game.load.image('bg_frame_one', IMG_COM_PATH+'bg_frame_one.png');
         game.load.image('bg_framebox_one', IMG_COM_PATH+'bg_framebox_one.png');
   
   
   
         //Udyam Description
   
         game.load.image('bg_udyam', IMG_COM_PATH+'bg_udyam.jpg');
         game.load.image('apply_now_btn_', IMG_COM_PATH+'apply_now_btn_.png');
         game.load.image('more_info_btn', IMG_COM_PATH+'more_info_btn.png');
         game.load.image('video_btn', IMG_COM_PATH+'video_btn.png'); 
   
   //Parivahan Description
   
         game.load.image('bg_Parivahan', IMG_COM_PATH+'bg_Parivahan.jpg');
         game.load.image('pari_apply_now_btn_', IMG_COM_PATH+'pari_apply_now_btn_.png'); 
         game.load.image('more_info_btn', IMG_COM_PATH+'more_info_btn.png');
         game.load.image('video_btn', IMG_COM_PATH+'video_btn.png'); 
   
   //Vyapar Description
   
         game.load.image('bg_Vyapar', IMG_COM_PATH+'bg_Vyapar.jpg');
         game.load.image('vyapar_apply_now_btn_', IMG_COM_PATH+'vyapar_apply_now_btn_.png');
         game.load.image('more_info_btn', IMG_COM_PATH+'more_info_btn.png');
         game.load.image('video_btn', IMG_COM_PATH+'video_btn.png'); 
   
   //Udyam Form
   
         game.load.image('udyam_form', IMG_COM_PATH+'udyam_form.jpg');
         game.load.image('save_continue', IMG_COM_PATH+'save_continue.png');
         game.load.image('udyam_home_icn', IMG_COM_PATH+'udyam_home_icn.png');
   
   //Parivahan Form
   
         game.load.image('parivahan_form', IMG_COM_PATH+'parivahan_form.jpg');
         game.load.image('save_continue', IMG_COM_PATH+'save_continue.png');
         game.load.image('pari_home_icn', IMG_COM_PATH+'pari_home_icn.png');
   
   //Vyapar Form     
   
         game.load.image('vyapar_form', IMG_COM_PATH+'vyapar_form.jpg');
         game.load.image('save_continue', IMG_COM_PATH+'save_continue.png');
         game.load.image('vyapar_home_icn', IMG_COM_PATH+'vyapar_home_icn.png');
   
   //otp screen
         game.load.image('bg_otp', IMG_COM_PATH+'bg_otp.jpg');
         game.load.image('reset_btn', IMG_COM_PATH+'reset_btn.png');
         game.load.image('submit_btn', IMG_COM_PATH+'submit_btn.png');
      //game.load.image('otp_box', IMG_COM_PATH+'otp_box.png');

  // game.load.image("frame", IMG_COM_PATH + "frame.png");
  // game.load.image("frame_box", IMG_COM_PATH + "frame_box.png");
  // game.load.image("contact_icon", IMG_COM_PATH + "contact_icon.png");
  // game.load.image("email_icon", IMG_COM_PATH + "email_icon.png");
  // game.load.image("office_icon", IMG_COM_PATH + "office_icon.png");
  // game.load.image("location_icon", IMG_COM_PATH + "location_icon.png");
  // game.load.image("address_icon", IMG_COM_PATH + "address_icon.png");

 // game.load.image("blood_group_icon", IMG_COM_PATH + "blood_group_icon.png");
  
  // game.load.image("whatsapp_icon", IMG_COM_PATH + "whatsapp_icon.png");
  // game.load.image("website_icon", IMG_COM_PATH + "website_icon.png");
  // game.load.image("homy_app_icon", IMG_COM_PATH + "homy_app_icon.png");
  // game.load.image(
  //   "reality_assist_icon",
  //   IMG_COM_PATH + "reality_assist_icon.png"
  // );
  // game.load.image("share_info_icon", IMG_COM_PATH + "share_info_icon.png");

  // game.load.image(
  //   "know_eligibility_icon",
  //   IMG_COM_PATH + "know_eligibility_icon.png"
  // );
  // game.load.image("apply_online_icon", IMG_COM_PATH + "apply_online_icon.png");
  // game.load.image("save_contact_icon", IMG_COM_PATH + "save_contact_icon.png");

  // game.load.image("facebook_icon", IMG_COM_PATH + "facebook_icon.png");
  // game.load.image("instagram_icon", IMG_COM_PATH + "instagram_icon.png");
  // game.load.image("twitter_icon", IMG_COM_PATH + "twitter_icon.png");
  // game.load.image("linkedin_icon", IMG_COM_PATH + "linkedin_icon.png");
  game.load.image("profile_photo", window.params.image);
  game.load.image("qr_image", window.params.qrcode);
}

function load_assets_init_sprites() {}

function load_assets_init_audios() {}
