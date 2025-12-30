import { useEffect, useState } from "react";
import "./home.scss";
import { onGetPostService } from "../../services/post.service";
import { useNavigate } from "react-router-dom";
import { formatDate } from "../../helper";

function Home() {
const [posts,setPosts] = useState<[]>([]);
const navigate = useNavigate()


useEffect(()=>{
  const fetchPost =async()=>{
  const postData = await onGetPostService({endpoint:"http://localhost:5000/api/posts/fetch",payload:{}})
  console.log(postData);
  setPosts(postData.posts)
}
   fetchPost();
},[])
  if(posts?.length == 0)
  return (
    <div className="no-book">
      <div className="no-book-title">Start day 01</div>
      <div className="creare" onClick={()=>{navigate("/edit")}}>Create</div>
    </div>
  );
  return (
    <div className="home-wrapper">
      <div className="header">
        <div className="title">Day To Remember</div>
        <div className="newBook" onClick={()=>{navigate("/edit")}}>Create New</div>
      </div>
      <div className="all-book">
        {posts?.map((post:any)=>{
          return <div className="my-book"  onClick={()=>{navigate(`/edit?id=${post?.id}`)}}>
          <div className="my-book-title">
            {post?.data?.achievement}
          </div>
            <div className="my-book-time">{ formatDate(post?.createdAt)??""}</div>
        </div>
        })}

       
      </div>
    </div>
  );
}

export default Home;
