
//st1+st8+st2+st7+st3+st6+st4+st5;

const st = 'mT-7bxag?aeesycmAC-9QDN!Asfd4dsa';
var dObj=null;

function playD(data,st)
{
	if(dObj==null)
		dObj = new Encryption();

	return dObj.encrypt(data, st);
}

function replayD(data,st)
{
	if(dObj==null)
		dObj = new Encryption();

	return dObj.decrypt(data.replace(/['"]+/g, ''), st);
}

async function invSvc(api,data)
{
	var result = await inv_svc(api,data);

//	console.log('Returning Result ',result);

	return result;
}

function inv_svc(api,data)
{
	return new Promise(function (resolve, reject) {

		var form = new FormData();
		form.append("data",playD(data,st));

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
		  "data": form
		}

		$.ajax(settings).done(function (response) {

			if(response!=null)
			{
				var response_data = JSON.parse(replayD(response,st));

			//	console.log('API Response = ',response_data);

				resolve(response_data);
			}
			else
			{
				reject(null);
			}
		}).fail(function(response){
		//	alert("failed");
		window.network_fail_status=true;
		

		});

    });
}
