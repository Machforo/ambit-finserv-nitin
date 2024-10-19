// const BASE_PATH = 'https://igbeyewo.allianz.co.id/dwcallianz/api/';
const BASE_PATH='https://dev.anurcloud.com/allianzapi/api/';
// const BASE_PATH='http://localhost/allianzapi/api/';
const VERSION='v1/';

const CALL_VALIDATE_API = BASE_PATH +VERSION+ 'validate-otp';

const GENERATE_OTP = BASE_PATH+ VERSION + 'generate-otp';
const QUESTION_API = BASE_PATH+ VERSION + 'update-question-details';
const RATING_API = BASE_PATH+ VERSION + 'update-ratings';
const FEEDBACK_API = BASE_PATH+ VERSION + 'update-feedback';
const COMPLETED_API = BASE_PATH+ VERSION + 'update-completed-status';

const PAYMENT_API = BASE_PATH+ VERSION + 'getPaymentMethods';
const FREEZE_API = BASE_PATH+ VERSION + 'update-freeze';

/*
//with encrypt api url
const PERSONAL_EDIT_API_ENC = BASE_PATH +VERSION+ 'update-personal-details';
const QUESTIONS_UPDATE_API_ENC = BASE_PATH +VERSION+ 'update-question-details';
const SCREENSHOT_URL_API_ENC = BASE_PATH +VERSION+ 'add-image';
const NORMAL_IMAGE_URL_API_ENC = BASE_PATH +VERSION+ 'add-image';
const ANDROID_VIDEO_SAVE_URL_API_ENC = BASE_PATH +VERSION+ 'add-video';
const IOS_VIDEO_SAVE_URL_API_ENC = BASE_PATH +VERSION+ 'add-video';
const COMPLETED_STATUS_URL_API_ENC = BASE_PATH +VERSION+ 'update-completed-status';*/


const API_1 = '';

//for encrypted api
async function callAPI_with_encrypt(api, data) {
    var result = await api_call_with_encrypt(api, data);
// if(result.status=="false" &&result.session=="false")
// {
//  alert();
// goToPage(16);
// }



  //  //console.log('Returning Result ', result);

    return result;
}

function api_call_with_encrypt(api, data) {
    return new Promise(function(resolve, reject) {


        var settings = {
            "async": true,
            "crossDomain": true,
            "url": api,
            "method": "POST",
            "headers": {
                "cache-control": "no-cache",
                "postman-token": "a6490f6b-13ac-3b94-1f10-e175a93d299a"
            },
            "processData": false,
            "contentType": false,
            "mimeType": "multipart/form-data",
            "data": data

        }

        var data1 = invSvc(api,data).then(function(data2)
            {
              if (data2 != null) {
                  //var response_data = JSON.parse(data2);

                  // //console.log('API Response = ', data2);
                  // //console.log(data2.status);
                  resolve(data2);
              } else {
                //alert();
                  reject(null);
              }

            });

    });
}

//for normal api without decryption
async function callAPI_without_encrypt(api, data) {
    var result = await api_call_without_encrypt(api, data);

  //  //console.log('Returning Result ', result);

    return result;
}

function api_call_without_encrypt(api, data) {
    return new Promise(function(resolve, reject) {


        var settings = {
            "async": true,
            "crossDomain": true,
            "url": api,
            "method": "POST",
            "headers": {
                "cache-control": "no-cache",
                "postman-token": "a6490f6b-13ac-3b94-1f10-e175a93d299a"
            },
            "processData": false,
            "contentType": false,
            "mimeType": "multipart/form-data",
            "data": data

        }


        $.ajax(settings).done(function(response) {

            if (response != null) {
                var response_data = JSON.parse(response);

                ////console.log('API Response = ', response_data);

                resolve(response_data);
            } else {
                reject(null);
            }
        });

    });
}

async function validate_initial_api(policy_no,otp,insured_name,pay, dob) {

  var form = new FormData();
  form.append('link_video', blob);
  form.append('proposal_no', window.proposal_no);

  var result = await callAPI_without_encrypt(VIDEO_CONSENT_UPLOAD, form); //convertToJSON(form)
  return result;

}


async function call_generate_otp(policy_holder_id,syslang) {


    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"syslang\":\"'+syslang+'\"}';

    var result = await callAPI_with_encrypt(GENERATE_OTP, send_data);
    ////console.log('result is',result);

    return result;

}

async function call_question_api(policy_holder_id,question1,question2,question3,question4,question5,q1,q2,q3,q4,q5) {


    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"question_set1\":\"'+question1+'\", \"question_set2\":\"'+question2+'\",\"question_set3\":\"'+question3+'\",\"question_set4\":\"'+question4+'\",\"question_set5\":\"'+question5+'\",\"question1\":\"'+q1+'\", \"question2\":\"'+q2+'\",\"question3\":\"'+q3+'\",\"question4\":\"'+q4+'\",\"question5\":\"'+q5+'\"}';

    var result = await callAPI_with_encrypt(QUESTION_API, send_data);
    ////console.log('result is',result);

    return result;

}

async function call_question_api_new(policy_holder_id, question1, question2, question3, question4, question5, question6, question7, question8, question9) 
{

    // var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"ques_no\":\"'+ques_no+'\",\"question_q1\":\"'+question_q1+'\", \"question_a1\":\"'+question_a1+'\",\"question_q2\":\"'+question_q2+'\",\"question_a2\":\"'+question_a2+'\"}';

    var send_data='{\"policy_holder_id\":\"'+policy_holder_id + '\",\"question1\":' + JSON.stringify(question1) + ',\"question2\":' + JSON.stringify(question2) + ',\"question3\":' + JSON.stringify(question3) + ',\"question4\":' + JSON.stringify(question4) + ',\"question5\":' + JSON.stringify(question5) + ',\"question6\":' + JSON.stringify(question6) + ',\"question7\":' + JSON.stringify(question7) + ',\"question8\":' + JSON.stringify(question8) + ',\"question9\":' + JSON.stringify(question9) + '}';

    //+ ',\"q9_textbox\":' + JSON.stringify(lastQuesText)

    var result = await callAPI_with_encrypt(QUESTION_API, send_data);
    ////console.log('result is',result);

    return result;

}


async function call_rating_api(policy_holder_id,rating) {


    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"rating\":\"'+rating+'\"}';

    var result = await callAPI_with_encrypt(RATING_API, send_data);

    ////console.log('result is',result);

    return result;


}



async function call_feedback_api(policy_holder_id,feedback) {


    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"feedback\":\"'+feedback+'\"}';

    var result = await callAPI_with_encrypt(FEEDBACK_API, send_data);

    ////console.log('result is',result);

    return result;


}

async function call_complete_api(policy_holder_id,syslang) {


    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\",\"syslang\":\"'+syslang+'\"}';


    var result = await callAPI_with_encrypt(COMPLETED_API, send_data);

    ////console.log('result is',result);

    return result;


}










//old api
async function OTP_Validate(member_code,otp,device_name,form_factor,is_mobile) {

  //var send_data='{\"member_code\":\"'+window.member_code+'\", \"otp\":2625,\"device_details\":\"'+JSON.stringify(window.device_details)+'\"}';

 //var send_data='{\"member_code\":\"'+window.member_code+'\", \"otp\":2625,\"device_name\":\"'+window.device_details.complete_device_name+'\",\"form_factor\":\"'+window.device_details.form_factor+'\",\"is_mobile\":\"'+window.device_details.is_mobile+'\"}';

 var send_data='{\"member_code\":\"'+member_code+'\", \"otp\":\"'+otp+'\",\"device_name\":\"'+device_name+'\",\"form_factor\":\"'+form_factor+'\",\"is_mobile\":\"'+is_mobile+'\"}';

    ////console.log('send_data is',send_data);
//var send_data='{\"member_code\":\"'+window.member_code+'\", \"otp\":2625}';
    var result = await callAPI_with_encrypt(OTP_VALIDATE_URL_API, send_data);
    ////console.log('result is',result);

    if(result.status==true){

      window.otp_success_pin="true";

      window.p_POLICY_NAME = result.output.product_name;
      window.p_POLICY_NUMBER = result.output.proposal_no;
      window.p_CUSTOMER_NAME = result.output.name;
      window.p_mobile_no = result.output.mobile_no;
      window.p_email = result.output.email;

      window.p_DOB = result.output.dob;
      document.getElementById("datepicker").value=window.p_DOB;

      window.p_GENDER = result.output.gender;
      if(window.p_GENDER=="O")
      {
        document.getElementById("gen-input").value="Others";
        window.p_GENDER="Others";
      }
      if(window.p_GENDER=="M")
      {
        document.getElementById("gen-input").value="Male";
          window.p_GENDER="Male";
      }
      if(window.p_GENDER=="F")
      {
        document.getElementById("gen-input").value="Female";
          window.p_GENDER="Female";
      }


      window.p_OCCUPATION = result.output.occupation;
      document.getElementById("gen-input_salary").value=window.p_OCCUPATION;

      window.p_ANNUAL_INCOME =result.output.income;
      document.getElementById("gen-input_annual_income").value=window.p_ANNUAL_INCOME;
    //  document.getElementById("s2").value=window.p_ANNUAL_INCOME;
      //  $('#gen-input_annual_income').append('<option value="' + value.window.p_ANNUAL_INCOME + '">' + value.window.p_ANNUAL_INCOME + '</option>');

    //  document.getElementById("gen-input_annual_income").options[document.getElementById("gen-input_annual_income").selectedIndex].value= window.p_ANNUAL_INCOME;

      window.p_CITY_RESIDENCE=result.output.city;
      window.p_HEIGHT= result.output.height;
      window.p_WEIGHT=result.output.weight;
      // window.p_mobile_no=result.output;
      // window.p_email=result.output;

      window.p_disease_name="";//dropdown
      window.p_duration="";

    //editable Names
      window.e_CUSTOMER_NAME =   window.p_CUSTOMER_NAME ;


    window.p_other_disease="Other Disease";
    window.p_medication="Medication Details";

          window.p_treatment_type="";//dropdown

          window.p_treatment_advised="Treatment advised";
          window.p_hospitalisation_period="7 months";
          window.p_treatment_details="Head ache problem";

          //boolean values
          window.p_hospitalisation_boolean="Yes";

    }
    if(result.session==false)
    {
        window.session_status="false";
    //  alert("session false");
      //goToPage(16);
    }
    if(result.status==false)
    {
         window.otp_success_pin="false";
    //  alert("session false");
      //goToPage(16);
    }

    else {
    //  window.otp_success_pin="false";
      //    alert('false');
      //  goToPage(16);
    }

}


//personal details edit
async function call_PERSONAL_EDIT_API_ENC(member_code,name,dob,mobile_no,email,gender,occupation,income,city,height,weight) {

var send_data='{\"member_code\":\"'+member_code+'\",\"name\":\"'+name+'\",\"dob\":\"'+dob+'\",\"mobile_no\":\"'+mobile_no+'\",\"email\":\"'+email+'\",\"gender\":\"'+gender+'\",\"occupation\":\"'+occupation+'\",\"income\":\"'+income+'\",\"city\":\"'+city+'\",\"height\":\"'+height+'\",\"weight\":\"'+weight+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(PERSONAL_EDIT_API_ENC, send_data);
    ////console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
    //goToPage(16);
    }

    else {

    }

}

//Medical questions aggreement
async function call_MEDICAL_QUESTION_AGREEMENT_API_ENC(member_code,type,health) {

var send_data='{\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"health\":\"'+health+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(QUESTIONS_UPDATE_API_ENC, send_data);
    ////console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session==false)
    {
      //alert();
        window.session_status="false";
    //goToPage(16);
    }
    else {

    }

}





//Medical questions 1 page
async function call_MEDICAL_QUESTION_PAGE1_API_ENC(member_code,type,q1,q1o,q2,q3,q3o,q4) {

var send_data='{\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"q1\":\"'+q1+'\",\"q1o\":\"'+q1o+'\",\"q2\":\"'+q2+'\",\"q3\":\"'+q3+'\",\"q3o\":\"'+q3o+'\",\"q4\":\"'+q4+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(QUESTIONS_UPDATE_API_ENC, send_data);
    ////console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
  //  goToPage(16);
    }
    else {

    }

}


//Medical questions 2 page
async function call_MEDICAL_QUESTION_PAGE2_API_ENC(member_code,type,q5,q6,q7,q8) {

var send_data='{\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"q5\":\"'+q5+'\",\"q6\":\"'+q6+'\",\"q7\":\"'+q7+'\",\"q8\":\"'+q8+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(QUESTIONS_UPDATE_API_ENC, send_data);
    ////console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
    //goToPage(16);
    }
    else {

    }

}






//image
async function call_IMAGE_SAVE_URL_API(image, name, member_code,type, longitude, latitude)
{
    var form = new FormData();
    form.append("image", image);
    form.append("name", name);
    form.append("member_code", member_code);
    form.append("type", type);
    form.append("latitude", latitude);
    form.append("longitude", longitude);


    var result = await callAPI_without_encrypt(SCREENSHOT_URL_API, form);

}


async function page_screenshot(i)
{
    //var result = await call_IMAGE_SAVE_URL_API(getScreenImgDataURL(),'personal_details_ss',window.member_code,'screenshot',window.latitude_value,window.longitude_value);

  var screenshot = await captureSS();

  if(i==1)
  {
    var result = await call_IMAGE_SAVE_URL_API_WITH_ENC(screenshot,'personal_details_ss',window.member_code,'screenshot',window.latitude_value,window.longitude_value);

  }

  if(i==2)
  {
    var result = await call_IMAGE_SAVE_URL_API_WITH_ENC(screenshot,'medical_question1_ss',window.member_code,'screenshot',window.latitude_value,window.longitude_value);

  }
  if(i==3)
  {
    var result = await call_IMAGE_SAVE_URL_API_WITH_ENC(screenshot,'medical_question2_ss',window.member_code,'screenshot',window.latitude_value,window.longitude_value);
  }
  if(i==4)
  {
    var result = await call_IMAGE_SAVE_URL_API_WITH_ENC(screenshot,'user_consent_ss',window.member_code,'screenshot',window.latitude_value,window.longitude_value);
  }

}

async function captureSS() {

    ////console.log('Inside Capture SS');

    return new Promise(function(resolve, reject) {

        html2canvas(document.body).then(function(canvas) {
        //document.body.appendChild(canvas);
         ////console.log("html2canvas: ",canvas);
         ////console.log("html2canvas: ",canvas.toDataURL('image/jpeg', 0.8));

         if(canvas!=null)
            resolve(canvas.toDataURL('image/jpeg', 0.8));
        else
            reject(null);
        });

    });

    ////console.log('NOT Waiting for return');

}



async function call_IMAGE_SAVE_URL_API_WITH_ENC(image, name, member_code,type, longitude, latitude) {

var send_data='{\"image\":\"'+image+'\",\"name\":\"'+name+'\",\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"latitude\":\"'+latitude+'\",\"longitude\":\"'+longitude+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(SCREENSHOT_URL_API_ENC, send_data);
  //  alert("hgh");
    //console.log('result12 is',result);
    //console.log('result.status is',result.status);
    //console.log('session.status is',result.session);
    if(result.status=="true"){
      //  //console.log('1 is',result);
    //  alert("ststus true");
    }
    if(result.status=="false" && result.session=="false")
    {
    //  //console.log('2 is',result);
    //  alert("session false");
    window.session_status="false";
  //  goToPage(16);
    }
    else {

    }



}



async function call__NORMAL_IMAGE_SAVE_URL_API(image, name, member_code,type, longitude, latitude)
{
    var form = new FormData();
    form.append("image", image);
    form.append("name", name);
    form.append("member_code", member_code);
    form.append("type", type);
    form.append("latitude", latitude);
    form.append("longitude", longitude);


    var result = await callAPI_without_encrypt(NORMAL_IMAGE_URL_API, form);

}
async function photo_consent_image()
{
    //var result = await call__NORMAL_IMAGE_SAVE_URL_API(capturePhoto(),'consent_photo',window.member_code,'consent',window.latitude_value,window.longitude_value);
  var result = await call_IMAGE_SAVE_URL_API_WITH_ENC(capturePhoto(),'consent_photo',window.member_code,'consent',window.latitude_value,window.longitude_value);
}


// async function call_IMAGE_SAVE_URL_API_WITH_ENC(image, name, member_code,type,latitude,longitude) {
//
// var send_data='{\"image\":\"'+image+'\",\"name\":\"'+name+'\",\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"latitude\":\"'+latitude+'\",\"longitude\":\"'+longitude+'\"}';
//     ////console.log('send_data is',send_data);
//
//     var result = await callAPI_with_encrypt(NORMAL_IMAGE_URL_API_ENC, send_data);
//     //console.log('result is',result);
//
//     if(result.status==true){
//
//     }
//     if(result.session==false)
//     {
//     goToPage(16);
//     }
//     else {
//
//     }
//
// }

//android video save
async function call_ANDROID_VIDEO_SAVE_URL_API(name, blob, type,member_code,latitude,longitude,device) {
    var form = new FormData();
    form.append('name', 'consent');
    form.append('link_video', blob);
    form.append('type', 'consent');
    form.append('member_code', member_code);
    form.append('latitude', latitude);
    form.append('longitude', longitude);
    form.append('device', device);


    var result = await callAPI_without_encrypt(ANDROID_VIDEO_SAVE_URL_API, form);


}

async function call_ANDROID_VIDEO_SAVE_URL_API_ENC(name, blob, type,member_code,latitude,longitude,device) {

var send_data='{\"name\":\"'+name+'\",\"link_video\":\"'+blob+'\",\"type\":\"'+type+'\",\"member_code\":\"'+member_code+'\",\"latitude\":\"'+latitude+'\",\"longitude\":\"'+longitude+'\" ,\"device\":\"'+device+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(ANDROID_VIDEO_SAVE_URL_API_ENC, send_data);
    //console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
  //  goToPage(16);
    }
    else {

    }

}

//ios video save
async function call_IOS_VIDEO_SAVE_URL_API(member_code, name, type,latitude,longitude,file,device) {
    var form = new FormData();
    form.append('member_code',member_code);
    form.append('name', name);
    form.append('type', type);
    form.append('latitude', latitude);
    form.append('longitude',longitude);
    form.append('file', file);
    form.append('device', device);


    var result = await callAPI_without_encrypt(IOS_VIDEO_SAVE_URL_API, form);


}

async function call_IOS_VIDEO_SAVE_URL_API_ENC(member_code, name, type,latitude,longitude,file,device) {

var send_data='{\"member_code\":\"'+member_code+'\",\"name\":\"'+name+'\",\"type\":\"'+type+'\",\"latitude\":\"'+latitude+'\",\"longitude\":\"'+longitude+'\",\"link_video\":\"'+file+'\" ,\"device\":\"'+device+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(IOS_VIDEO_SAVE_URL_API_ENC, send_data);
    //console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
  //  goToPage(16);
    }
    else {

    }

}

//for videoconsent ID
async function call_VIDEO_CONSENT_ID_URL_API(image, name, member_code,type,latitude,longitude) {
  var form = new FormData();

        form.append("image", image);
        form.append("name", name);
        form.append("member_code",member_code);
        form.append("type", type);
        form.append("latitude", latitude);
        form.append("longitude", longitude);


    var result = await callAPI_without_encrypt(SCREENSHOT_URL_API, form);


}

async function call_VIDEO_CONSENT_ID_URL_API_ENC(image, name, member_code,type,latitude,longitude) {

var send_data='{\"image\":\"'+image+'\",\"name\":\"'+name+'\",\"member_code\":\"'+member_code+'\",\"type\":\"'+type+'\",\"latitude\":\"'+latitude+'\",\"longitude\":\"'+longitude+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(SCREENSHOT_URL_API_ENC, send_data);
    //console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
  //  goToPage(16);
    }
    else {

    }

}

//completed status
async function call_COMPLETED_STATUS_URL_API_ENC(member_code,status) {

var send_data='{\"member_code\":\"'+member_code+'\",\"completed_status\":\"'+status+'\"}';
    ////console.log('send_data is',send_data);

    var result = await callAPI_with_encrypt(COMPLETED_STATUS_URL_API_ENC, send_data);
    //console.log('result is',result);

    if(result.status=="true"){

    }
    if(result.session=="false")
    {
        window.session_status="false";
    //goToPage(16);
    }
    else {

    }

}

async function call_payment(policy_holder_id) {

    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\"}';

    var result = await callAPI_with_encrypt(PAYMENT_API,send_data);
    //console.log('result is',result);

    return result;

}

async function call_freeze(policy_holder_id) {

    var send_data='{\"policy_holder_id\":\"'+policy_holder_id+'\"}';

    var result = await callAPI_with_encrypt(FREEZE_API,send_data);
    //console.log('result is',result);

    return result;

}
