async function RandomUserApiCalling() {
    reponse = await fetch("https://randomuser.me/api/", {
        method: "GET"
    })
    console.log(reponse.json())
    return await reponse.json()
}