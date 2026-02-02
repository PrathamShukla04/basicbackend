require('dotenv').config();
const express = require('express')
const app = express()
const port = 3000

const GithubData={
  "login": "PrathamShukla",
  "id": 32485340,
  "node_id": "MDQ6VXNlcjMyNDg1MzQw",
  "avatar_url": "https://avatars.githubusercontent.com/u/32485340?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/PrathamShukla",
  "html_url": "https://github.com/PrathamShukla",
  "followers_url": "https://api.github.com/users/PrathamShukla/followers",
  "following_url": "https://api.github.com/users/PrathamShukla/following{/other_user}",
  "gists_url": "https://api.github.com/users/PrathamShukla/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/PrathamShukla/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/PrathamShukla/subscriptions",
  "organizations_url": "https://api.github.com/users/PrathamShukla/orgs",
  "repos_url": "https://api.github.com/users/PrathamShukla/repos",
  "events_url": "https://api.github.com/users/PrathamShukla/events{/privacy}",
  "received_events_url": "https://api.github.com/users/PrathamShukla/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2017-10-03T12:39:39Z",
  "updated_at": "2017-10-03T12:39:39Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
  res.send('Welcome to Twitter!');
})

app.get('/login',(req,res)=>{
    res.send('<h1>This is login</h1>');
})

app.get('/github',(req,res)=>{
res.json(GithubData);
})


app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}` );
})

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })
