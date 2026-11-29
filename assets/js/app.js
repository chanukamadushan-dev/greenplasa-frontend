function btnSaveProduct() {

    let requestBody = {

        name: document.getElementById("txtProductName").value,
        category: document.getElementById("txtCategory").value,
        description: document.getElementById("txtDescription").value,
        price: parseFloat(document.getElementById("unitPrice").value),
        active: document.getElementById("checkIsActive").checked
    }

    console.log(requestBody);

    fetch("http://localhost:8080/product/create", {
        method: "POST",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    })
        .then(res => res.json())
        .then(data => {
            console.log(data)

        })

}


document.getElementById("btnSaveProduct").addEventListener("click", btnSaveProduct);
document.getElementById("btnClearFields").addEventListener("click", () => {
    document.getElementById("txtProductName").value = "";
    document.getElementById("txtCategory").value = "";
    document.getElementById("txtDescription").value = "";
    document.getElementById("unitPrice").value = "";
    document.getElementById("checkIsActive").checked = false;
}
);