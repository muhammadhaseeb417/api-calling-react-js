async function RandomUserApiCalling() {
    const reponse = await fetch("https://randomuser.me/api/", {
        method: "GET"
    })
    return await reponse.json()
}

export default RandomUserApiCalling