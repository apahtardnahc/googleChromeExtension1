async function fetchData() {
    // const res = await fetch("https://random-d.uk/api/v2/random");

    fetch('https://random-d.uk/api/v2/random')
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error))

    // const record = await res.json();

    // console.log(record);

    let image = document.getElementsByClassName("image1");
    image.src = ""
}

await fetchData();