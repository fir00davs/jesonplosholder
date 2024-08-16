async function createPostList(posts) {
    let lisetContainer = document.querySelector('.post__list')
    for (let i = 0; i < posts.length; i++) {
        let thisPost = posts[i]
        let postContainer = document.createElement('div')
        postContainer.classList.add('post__item')
        postContainer.setAttribute('data-idPost', thisPost.id)

        let postTitle = document.createElement('h3')
        postTitle.innerText = thisPost.title
        postContainer.appendChild(postTitle)
        postContainer.setAttribute('data-idPost', thisPost.id)


        let postBody = document.createElement('p')
        postBody.innerText = thisPost.body
        postContainer.appendChild(postBody)
        postContainer.setAttribute('data-idPost', thisPost.id)
 
        lisetContainer.appendChild(postContainer)
    }
}
async function createCommentList(comments) {
    let commentContainerContainer = document.querySelector('.comment__list')
    for (let i = 0; i < comments.length; i++) {
        let thisComment = comments[i]
        let commentContainer = document.createElement('div')
        commentContainer.classList.add('comment__item')

        let commentTitle = document.createElement('h3')
        commentTitle.innerText = thisComment.name
        commentContainer.appendChild(commentTitle)

        let commentBody = document.createElement('p')
        commentBody.innerText = thisComment.body
        commentContainer.appendChild(commentBody)

       commentContainerContainer.appendChild(commentContainer)
    }
}
