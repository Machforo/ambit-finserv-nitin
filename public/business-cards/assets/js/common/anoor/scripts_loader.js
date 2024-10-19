// var screens_otp = './assets/js/common/screens/otp_details.js';
// var screens_policy = './assets/js/common/screens/policy_details.js';
// var screens_survey = './assets/js/common/screens/survey_details.js';
// var screens_rating = './assets/js/common/screens/rating_details.js';
// var scroller_fpath = './assets/js/common/plugins/scroller/policyScroller.js';


var scroller1_fpath='./assets/js/common/plugins/scroller/new_lead_scroller.js';
var scroller2_fpath='./assets/js/common/plugins/scroller/followup_scroller.js';
var scroller3_fpath='./assets/js/common/plugins/scroller/all_leads_scroller.js';

function loadScripts() {
    //console.log('Loading Scripts');

    // $.getScript(screens_otp, function() {
        $.getScript(scroller1_fpath, function() {
        $.getScript(scroller2_fpath, function() {
        $.getScript(scroller3_fpath, function() {

            // $.getScript(screens_policy, function() {
            //     $.getScript(screens_survey, function() {
            //         $.getScript(screens_rating, function() {

            //         });
            //     });
            // });

        });
        });
        });
    // });
}
 