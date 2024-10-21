var session_key = "mT-7bxag?aeesycmAC-9QDN!Asfd4dsa";
$(document).ready(function () {
  $("#loading_div").show();
  window.cur_url = window.location.href.trim();

  //console.log(window.location.href.trim());
  var cururlset = window.location.href.trim();

  cururlset = cururlset.split("/");
  var finalslug = cururlset[cururlset.length - 1];

  window.finalslug = finalslug;
  //var slug = window.location.search.substring(1);
  var slug = finalslug;
  api_call(slug);

  window.geo_latitude = 0;
  window.geo_longitude = 0;
  window.geo_location = "";
  window.app_view = false;

  window.isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  window.product = "housing_loan";
  window.product_slug = "housing_loan";
  window.flow_slug = "housing_loan";
});

function api_call(slug) {
  $.getScript(s1_path, function () {
    $.getScript(s2_path, function () {
      $.getScript(s3_path, function () {
        


        var obj = new Object();
        obj.slug = slug;
        var encrypt_data = playD(JSON.stringify(obj), session_key);

        var form = new FormData();
        form.append("data", encrypt_data);

        var settings = {
          //url: "https://dev.anurcloud.com/ambit/api/getIdMasterDataById",   //old
          url: "https://finvestcards.ambit.co/portal/api/getIdMasterDataById",   //new
          method: "POST",
          timeout: 0,
          processData: false,
          mimeType: "multipart/form-data",
          contentType: false,
          data: form,
        };

        $.ajax(settings).done(function (data) {
          data = replayD(data, session_key);
          window.params = JSON.parse(data);
          //window.params=JSON.parse(data);
          window.folder_name = window.params.folder
            ? window.params.folder
            : null;
          window.first_name = window.params.fname ? window.params.fname : "";
          window.last_name = window.params.lname ? window.params.lname : "";
          window.slug = window.params.final_slug
            ? window.params.final_slug
            : "";
          window.image = window.params.image ? window.params.image : " ";
          window.id = window.params.id ? window.params.id : " ";
          window.folder = window.params.folder ? window.params.folder : "";

          create_manifest();
          if (
            window.slug == "" ||
           // cur_url == "https://dev.anurcloud.com/ambit/ui/" 
           cur_url == "https://finvestcards.ambit.co/business-cards/" 
          ) {
            window.product = "completed";
            window.product_slug = "completed";
            window.flow_slug = "completed";
            load_game_js("completed");
           } 

          else if((window.params.status) == 'InActive'){
            window.product = "inactive";
            window.product_slug = "inactive";
            window.flow_slug = "inactive";
            load_game_js("inactive");
           }
         else {
            load_game_js("housing_loan");
          }
           $.getScript(api_path, function () {
        }); 
      });
    });
  });
});
}

function load_game_js(slug) {
  //console.log('Load Game JS');
  $.getScript(
    "./assets/product_assets/" + slug + "/js/flow_assets_init.js",
    function () {
      // Load card workflow js
      $.getScript(
        "./assets/product_assets/" + slug + "/js/flow_init.js",
        function () {
          $("#loading_div").hide();
          $.getScript("./sw.js", function () {});
          $.getScript("./assets/js/common/anoor/game.js", function () {});
        }
      );
    }
  );
}

function create_manifest() {
  const manifest = {
    name: window.folder_name,
    short_name: window.first_name,
    start_url: window.slug,
    display: "standalone",
    background_color: "#FF0000",
    icons: [
      {
        //src: 'https://dev.anurcloud.com/ambit/ui/assets/images/common/logo1.png',
        src: window.image,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };

  const stringManifest = JSON.stringify(manifest);
  const blob = new Blob([stringManifest], {
    type: "application/manifest+json",
  });

  // Check if the createObjectURL method is available
  const manifestURL =
    window.URL && window.URL.createObjectURL
      ? window.URL.createObjectURL(blob)
      : window.webkitURL.createObjectURL(blob);

  const linkElement = document.createElement("link");
  linkElement.rel = "manifest";
  // console.log('https://dev.anurcloud.com/ambit/ui/assets/scripts/manifest.php?slug='+window.slug+'&name='+window.first_name +" " + window.last_name);
  linkElement.href =
   // "https://dev.anurcloud.com/ambit/ui/assets/scripts/manifest.php?slug=" +  //old
   "https://finvestcards.ambit.co/business-cards/assets/scripts/manifest.php?slug=" +  //new
    window.slug +
    "&name=" +
    window.first_name +
    " " +
    window.last_name;
  document.head.appendChild(linkElement);

  register_service_worker();
}

function register_service_worker() {
  var sw = "sw.js";
  var reg = "";

  if (
    window.slug ==
   // "https://dev.anurcloud.com/ambit/ui/prakash_singh_rautela"
   "https://finvestcards.ambit.co/business-cards/prakash_singh_rautela"
  ) {
    sw = "psr/sw.js";
    reg = "/ambit/ui/psr/";
  } else if (
    //window.slug == "https://dev.anurcloud.com/ambit/ui/sunil_singh"
    window.slug == "https://finvestcards.ambit.co/business-cards/sunil_singh"
  ) {
    sw = "sunil_singh/sw.js";
    reg = "/sunil_singh/";
  }

  console.log("hello " + sw);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register(sw, { scope: reg })
      .then((registration) => {
        console.log("Service Worker Registered " + registration);
        console.log(registration);
        // Assuming you have access to the service worker registration object
        //registration.active.postMessage({ slug: 'ambit_'+window.id });
        setup_beforeinstallprompt_listener();
      })
      .catch((error) => {
        console.error("Service Worker Registration Error:", error);
      });
  }
}

function setup_beforeinstallprompt_listener() {
  window.addEventListener("beforeinstallprompt", (e) => {
    //console.log('beforeinstallprompt');
    e.preventDefault();
    deferredPrompt = e;
  });
}

// Code to handle install prompt on desktop
let deferredPrompt;

function prompt_pwa() {
  if (deferredPrompt !== undefined) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === "accepted") {
        //console.log('User accepted the A2HS prompt');
      } else {
        //console.log('User dismissed the A2HS prompt');
      }
      deferredPrompt = null;
    });
  } else {
    alert("Already installed");
  }
}

var isSet = 1;
var mobile_type = "";
function install_pwa() {
  user_analytics("user_Analytics_addhomescreen");
  if (isSet == 1) {
    console.log(mobile_type);
    if (mobile_type == "ios") {
      goToPage(1);
      //console.log('mobile_type:');
    }
    // if('undefined')
    //     {
    //         goToPage(3);
    //         console.log('mobile_type:');

    //     }
    else if (mobile_type == "android") {
      prompt_pwa();
    } else {
      prompt_pwa();
    }
  } else {
    alert("installed");
  }
}

function user_analytics(value) {
  var obj = new Object();
  obj.slug = window.folder;
  obj.type = value;
  var encrypted_data = playD(JSON.stringify(obj), session_key);

  /*var encrypted_data = JSON.parse(encrypted_data);
  console.log(encrypted_data);*/

  var form = new FormData();

  form.append("data", encrypted_data);

  //form.append("type",encrypted_data.value);

  var settings = {
    //url: "https://dev.anurcloud.com/ambit/api/user_Analytics",    //old
    url: "https://finvestcards.ambit.co/portal/api/user_Analytics",  //new

    method: "POST",

    timeout: 0,

    processData: false,

    mimeType: "multipart/form-data",

    contentType: false,

    data: form,
  };

  $.ajax(settings).done(function (data) {
    data = replayD(data, session_key);
  });
}

var s1_path = "./assets/js/common/security/file1c.js";
var s2_path = "./assets/js/common/security/file2e.js";
var s3_path = "./assets/js/common/security/file3s.js";
var api_path = "./assets/js/common/anoor/api_helper.js";


