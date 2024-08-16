async function getaAllPosts() {
    let res = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!res.ok) {
        throw new Error('Network response was not ok')
    }
    let data = await res.json()
    return data
}
async function FindPost(idPost) {
    if (typeof idPost !== 'number') {
        throw new Error('idPost must be a number')
    }
    let res = await fetch('https://jsonplaceholder.typicode.com/posts?userId=' + idPost)
    if (!res.ok) {
        throw new Error('Network response was not ok')
    }
    let data = await res.json()
    return data
}
async function FindComment(idPost) {
    if (typeof idPost !== 'number') {
        throw new Error('idPost must be a number')
    }
    let res = await fetch('https://jsonplaceholder.typicode.com/posts/' + idPost + '/comments')
    if (!res.ok) {
        throw new Error('Network response was not ok')
    }
    let data = await res.json()
    return data
}
