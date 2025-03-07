//const BASE_PATH_DATA='https://dev1.anurcloud.com/ambit/portal/api/';
//const BASE_PATH_DATA='https://dev.anurcloud.com/ambit/api/';   //old
const BASE_PATH_DATA='https://finvestcards.ambit.co/portal/api/';     //new
  
//API PATH ASSIGN AND DEFINE
const UPDATE_LEAD_COUNT = BASE_PATH_DATA +'lead_count';
const FETCH_LEAD_DETAILS = BASE_PATH_DATA+'getleadlist';
const ADD_NEW_LEAD = BASE_PATH_DATA+'addlead';
const ADD_NEW_LEAD_EXCEL = BASE_PATH_DATA+'importlead';
const ADD_LEAD_FOLLOWUP = BASE_PATH_DATA+'addlead_follow_up';
const ADD_LEAD_NOTES = BASE_PATH_DATA+'addlead_notes';

const ADD_CREATE_LOAN_ACT = BASE_PATH_DATA+'create_loan_act'

//06-03-3025
const ADD_IMAGE = BASE_PATH_DATA+'addImage'


//for encrypted api
async function callAPI_with_encrypt(api, data) {
    var result = await api_call_with_encrypt(api, data);
// if(result.status=="false" &&result.session=="false")
// {
//  alert();
// goToPage(16);
// }
// console.log('Returning Result ', result);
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
  //console.log('Returning Result ', result);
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


//API CALL FUNCTIONS


/* async function validate_initial_api(policy_no,otp,insured_name,pay, dob) {

  var form = new FormData();
  form.append('link_video', blob);
  form.append('proposal_no', window.proposal_no);

  var result = await callAPI_without_encrypt(VIDEO_CONSENT_UPLOAD, form); //convertToJSON(form)
  return result;

} */


async function call_UPDATE_LEAD_COUNT() {

var form = new FormData();
form.append('slug', window.url_slug);
  
var result = await callAPI_without_encrypt(UPDATE_LEAD_COUNT, form);

  window.new_leads = result.new_lead;
  window.pending_followup = result.pending_lead;
  window.all_leads = result.all_lead;

  return result;
}

async function call_LEADS_LIST(lead_status) {


  var form = new FormData();
    form.append('slug', window.url_slug);
    form.append('lead_status', lead_status);
  
  var result = await callAPI_without_encrypt(FETCH_LEAD_DETAILS, form);
  console.log("Update Result:", result);
  return result;
  }

// async function call_API_LEAD_DETAILS() {
//   var send_data = '{"slug":"' +'angel-monica'+'"}';
//   var fetchData = await callAPI_without_encrypt(FETCH_LEAD_DETAILS, send_data);
// console.log(fetchData.name);
//   document.getElementById("if_addlead_name").value = fetchData.name;
//   document.getElementById("if_addlead_emailid").value = fetchData.email;
//   document.getElementById("if_addlead_phone_no").value = fetchData.phonenumber;
//   document.getElementById("dd_addlead_status").value = fetchData.status;
//   document.getElementById("dd_addlead_product").value = fetchData.product;
// }


async function call_ADD_LEAD_DETAILS() {

  const getInputElementValue = (id) => document.getElementById(id).value;
    const updated_lead_name = getInputElementValue("if_addlead_name");
    const updated_lead_email = getInputElementValue("if_addlead_emailid");
    const updated_lead_phoneNo = getInputElementValue("if_addlead_phone_no");
    const updated_lead_status = getInputElementValue("gen-input_leadStatus");
    const updated_lead_product = getInputElementValue("gen-input_leadProduct");
  
  var send_data='{\"slug\":\"'+window.url_slug+'\",\"name\":\"'+updated_lead_name+'\", \"email\":\"'+updated_lead_email+'\",\"phonenumber\":\"'+updated_lead_phoneNo+'\",\"status\":\"'+updated_lead_status+'\",\"product\":\"'+updated_lead_product+'"}';

  var result = await callAPI_without_encrypt(ADD_NEW_LEAD, send_data);
  console.log("Update Result:", result);
  return result;
}

async function call_ADD_LEAD_EXCEL_DETAILS() {
    
    var form = new FormData();
    form.append('slug', window.url_slug);
    form.append('importer', window.add_lead_excel);
    
    var result = await callAPI_without_encrypt(ADD_NEW_LEAD_EXCEL, form);
    console.log("Update Result:", result);
    return result;
  }

async function call_ADD_LEAD_FOLLOWUP() {

const getInputElementValue = (id) => document.getElementById(id).value;
    const updated_followup_task = getInputElementValue("if_followup_task");
    const updated_followup_detail = getInputElementValue("if_followup_details");
    const updated_followup_date = getInputElementValue("if_followup_date");
    const updated_followup_time = getInputElementValue("if_followup_time");

    var send_data='{\"id\":\"'+'2'+'\",\"slug\":\"'+window.url_slug+'\",\"\"follow_up_taskname\":\"'+updated_followup_task+'\", \"follow_up_task_details\":\"'+updated_followup_detail+'\",\"follow_up_date\":\"'+updated_followup_date+'\",\"follow_up_time\":\"'+updated_followup_time+'"}';

    var result = await callAPI_without_encrypt(ADD_LEAD_FOLLOWUP, send_data);
    console.log("Update Result:", result);
    return result;
}

async function call_ADD_LEAD_NOTES() {

const getInputElementValue = (id) => document.getElementById(id).value;
    const updated_notes_details = getInputElementValue("if_addlead_name");

var send_data='{\"id\":\"'+'2'+'\",\"slug\":\"'+window.url_slug+'\",\"\"follow_up_taskname\":\"'+updated_notes_details+'\"}';

var result = await callAPI_without_encrypt(ADD_LEAD_NOTES, send_data);
console.log("Update Result:", result);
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


async function call_ADD_CREATE_LOAN_ACT(firstname,lastname,city,mobile,pincode,state,dob,email,loan_name,folder) {
    
  var form = new FormData();
  form.append('firstname', firstname);
  form.append('lastname', lastname);
  form.append('city', city);
  form.append('mobile', mobile);
  form.append('pincode', pincode);
  form.append('state', state);
  form.append('dob', dob);
  form.append('email', email);
  form.append('loan_name', loan_name);
  form.append('flow_slug', folder);


  
  var result = await callAPI_without_encrypt(ADD_CREATE_LOAN_ACT, form);
  console.log("Update Result:", result);
  return result;
}

async function call_ADD_IMAGE(){
  var form = new FormData();

  //reg_img
  //image_type
  form.append('reg_img', window.uploadimage1); //window.uploadimage1
 // form.append('image_type', content-type);  //content-type
  form.append('slug', folder);

  var result = await callAPI_without_encrypt(ADD_IMAGE, form);
  console.log("Update Result:", result);
  return result;
}