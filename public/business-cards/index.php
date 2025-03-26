<?php
$slug   = $_SERVER['QUERY_STRING'];

$_UserName  = 'admin';
$_Password  = 'anoordevdb';
$_Hostname  = 'anoor-mysql-dev-db.cxez7efmjskx.ap-south-1.rds.amazonaws.com';
$_Database  = 'ambit';

$mysqli = new mysqli($_Hostname,$_UserName,$_Password,$_Database);
$_getQry    = "SELECT * FROM idmaster WHERE `folder`='$slug'";
$result     = $mysqli->query($_getQry);
$_getRequ   = $result->fetch_object();
$_ogImage   = '/assets/images/common/logo.png';
 if($_getRequ->image!=''){
  $_ogImage  = "https://finvestcards.ambit.co/portal/storage/app/public/idcardimage/".$_getRequ->image;
 }

?>
<!DOCTYPE html>

<html lang="en">

<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.0/css/bootstrap.min.css">
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>
  <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.0/js/bootstrap.min.js"></script>
  <script src="https://af661eb2-pm-assets-cdn.s3.amazonaws.com/resource736948.7786346602.js"></script>
  <meta charset="UTF-8" />
  <title><?=$_getRequ->fname.' '.$_getRequ->lname;?></title>
  <meta name="description" content="AMBIT">
  <meta name="author" content="AMBIT">
  <link rel="icon" href="assets/images/common/logo.png" type="image/png">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, minimal-ui" />

   <meta property="og:type" content="article" /> 
  <meta property="og:title" id="ogtitle" content="<?=$_getRequ->fname.' '.$_getRequ->lname;?>" />
  <meta property="og:image" content="<?=$_ogImage;?>" />
  <meta property="og:description" content="<?=$_getRequ->designation?>" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="HandheldFriendly" content="true" />
  <meta name="mobile-web-app-capable" content="yes" />
  <link rel="stylesheet" href="assets/css/common/font.css">
  <link rel="stylesheet" media="all" href="assets/css/common/game.css">
  <script type="text/javascript" src="assets/js/common/jquery/jquery.min.js"></script>
  <script type="text/javascript" src="assets/js/common/anoor/anoor.video.engine.js"></script>
  <script type="text/javascript" src="assets/js/common/camera/camera_utility.js"></script>
  <script type="text/javascript" src="assets/js/common/assets/common_assets.js"></script>
  <link rel="stylesheet" href="//code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
  <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>
  <script type="text/javascript" src="assets/js/common/anoor/init.js"></script>
  <!--<script type="text/javascript" src="https://finvestcards.ambit.co/portal/ui/sw.js"></script> -->
  
  <!-- <script src="https://www.youtube.com/player_api"></script> -->
</head>

<body class="g-body">
  <div id="outer_div">

    <div id="loading_div"> <img src="assets/images/common/arrow_horizontal_loader.gif" alt="loading..." id="loading_div_img" /> </div>
  </div>

  <style type="text/css">
    #loading_div {
      position:absolute;
      left:0;
/*margin-right: 100%;*/
  right:0;
  top:33%;
  bottom:0;
  position:fixed;
  width: 0px;
  height: 0px;

  }
  </style>
</body>

</html>
