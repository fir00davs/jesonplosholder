getaAllPosts().then(posts => {
    createPostList(posts)
})
    .catch(err => {
        console.log(err)
    })

document.getElementById('postList').addEventListener('click', e => {
    let idPost = Number(e.target.getAttribute('data-idPost'))
    FindComment(idPost)
    .then(comments => {
        createCommentList(comments)
    })
        .catch(err => {
            alert(err.message)
        })
})
