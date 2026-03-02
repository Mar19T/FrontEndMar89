async function fetchUsersData() {
    // Fetch the resource and get a Response (status, headers, body stream)
    const response = await fetch("data/users.json");
    // Parse the response object to JSON
    const data = await response.json();
    // Verify the code is working by logging the data to the console
    console.log(data);
    displayUsers(data);
}

// Call the function to run the fetch request
fetchUsersData();

// Function to handle the DOM output
function displayUsers(userArray) {
    const container = document.getElementById("user-container");
    let htmlOutput = "";

    // Loop through each user in the array
    userArray.forEach(user => {
        /* Build the HTML string using the compound assignment operator 
        and template literals.
        Line breaks added for readability */
        htmlOutput += `
            <p>
            <b>${user.firstName} ${user.lastName}</b>
            <p>Age: ${user.age}</p>
            Active: ${user.isActive ? "Yes" : "No"}
            </p>
        `;
    });

    /* Output the final HTML to the "products-container"
    DIV element on the web page */
    container.innerHTML = htmlOutput;
}