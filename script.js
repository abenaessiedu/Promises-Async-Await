function let request;

document
    .getElementById("myBtn")
    .addEventListener("click", testRequest);

document
    .getElementById("myBtn2")
    .addEventListener("click", testRequest2);

document
    .getElementById("myBtn3")
    .addEventListener("click", testRequest3);


// XMLHttpRequest Example    
function testRequest() {
    request = new XMLHttpRequest();

    if (!request) {
        alert("Failed to create an XMLHttpRequest Object.");
        return false;
    }

    let inputVal = document.getElementById("myInput").value;

    // GET Request
    if (inputVal === "") {
        // HTML
        request.open("GET", "test.html");
        // XML
        // request.open("GET", "test.xml");

        request.send();

        // POST Request (we have data to send!)
    } else {
        request.open("POST", "https://jsonplaceholder.typicode.com/todos");
        request.setRequestHeader(
            "Content-Type",
            "application/x-www-form-urlencoded"
        );
        let encodedVal = encodeURIComponent(inputVal);
        request.send(`data=${encodedVal}`);
    }
    // the alert response function that we run when the request state changes 
    request.onreadystatechange = alertResponse;
}

function alertResponse() {

    if (request.readyState === XMLHttpRequest.DONE) {
        if (request.status === 200 || request.status === 201) {
            // HTML
            console.log(`XMLHttpRequest (${request.status === 200 ? 'GET' : 'POST'})`)
            alert(request.responseText);
            // XML
            // const xmlDoc = request.responseXML;
            // const book = xmlDoc.querySelector("book");

            // for (let data of book.children) {
            //     console.log(data.textContent)
            // }

        } else {
            alert("The request returned a status other than 200 OK: " + request.status);
        }
    }
}






// FETCH Example
async function testRequest2() {
    let inputVal = document.getElementById("myInput").value;

    // GET Request (the "!" operator is another way to check for an empty string)
    if (!inputVal) {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await response.json();
        console.log('fetch (GET Request):', data);

        // POST Request (we have data to send!)
    } else {
        let requestBody = { data: inputVal };

        const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
            method: 'POST',
            body: JSON.stringify(requestBody),
            headers: {
                'Content-Type': 'application/json',
            }
        });

        // format the data as an object
        const data = await response.json();

        console.log("fetch (POST Request):", data);

        // format the data as text
        // const textData = await response.text();

        // alert(textData);

    }
}







// AXIOS Example
async function testRequest3() {
    let inputVal = document.getElementById("myInput").value;

    // GET Request
    if (!inputVal) {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
        console.log('axios (GET Request):', response.data);

        // POST Request (we have data to send!)
    } else {
        let requestBody = { data: inputVal };

        // axios takes a third argument just like fetch, but we don't need it here (axios is doing some of the work for us)
        const response = await axios.post('https://jsonplaceholder.typicode.com/todos', requestBody);

        console.log('axios (POST Request):', response.data);
    }
}

// AXIOS Interceptors

// axios.interceptors.request.use(request => {
//   console.log('Request sent.');
//   return request;
// });

// axios.interceptors.response.use(response => {
//   console.log('Response received.');
//   return response;
// });