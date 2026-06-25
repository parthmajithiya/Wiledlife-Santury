// This function runs when details.html loads
window.onload = function loadMemberForms() {
    // 1. Get the container where the forms will be placed
    const container = document.getElementById('formsContainer');
    
    // 2. Get the total number of members saved from index.html
    const totalMembers = parseInt(localStorage.getItem("totalMembers")) || 1;

    // 3. Create a variable to hold all the new HTML code
    let allMemberForms = "";

    // 4. Use a FOR loop to create the forms for every member
    for (let i = 1; i <= totalMembers; i++) {
        allMemberForms += `
            <div class="member-entry" style="border-bottom: 1px solid #ccc; padding: 15px 0; text-align: left;">
                <p style="color: #2e7d32; font-weight: bold; margin: 0 0 5px 0;">Details for Member ${i}:</p>
                <input type="text" placeholder="Full Name" required style="width: 100%; margin-bottom: 5px;">
                <input type="text" placeholder="ID Number (Aadhar/Voter)" style="width: 100%; margin-bottom: 5px;">
                <input type="tel" placeholder="Phone Number" style="width: 100%;">
            </div>
        `;
    }

    // 5. Put all the generated forms into the container at once
    if (container) {
        container.innerHTML = allMemberForms;
    }
}