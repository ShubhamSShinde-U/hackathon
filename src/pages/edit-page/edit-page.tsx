import { useEffect, useState } from "react";
import Goal from "../../components/goal/goal";
import TextImage from "../../components/text-image/text-image";
import "./edit-page.scss";
import { onCreatePostService, onGetPostService } from "../../services/post.service";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
// import TextImage from "../../components/text-image/text-image";

// interface book{
//   hero:string,
//   mainMemory:string
//   submemory:Record<string,string>[],
//   img:string,
//   imgText:string,
//   text:string
// }

interface prop{
  readonly:boolean | undefined
}
function EditPage({readOnly=false}:prop) {
  
  const [goal, setGoal] = useState<string>("");
  const [subGoal, setSubGoal] = useState<any>([
    {
      id: new Date().toString(),
      subGoal: "",
    },
  ]);
  const [achievement,setAchievement]=useState<string>("")
  const [imgText,setImgText]=useState<string>("")
  const [img, setImg] = useState<any>(null)
  const [text,setText] =useState<string>("")
  // const location= useLocation()
  const [searchParam] = useSearchParams()
  const id = searchParam.get("id")

  const onSave =async()=>{
    const paylo ={
      goal:goal,
      subGoal:subGoal,
      achievement:achievement,
      imgText: imgText,
      text:text
    }
    await onCreatePostService({endpoint:"http://localhost:5000/api/posts/create",payload:paylo});
    alert("Saved")
  }

  const onImgChange=async(img:File)=>{
     const formData = new FormData();
  formData.append("image", img);

  const res = await fetch("http://localhost:5000/api/upload", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  setImg(data?.url)
  
  }

  useEffect(()=>{
    if(id ){
      const fetchPost =async()=>{
        const postData = await onGetPostService({endpoint:"http://localhost:5000/api/posts/fetchOne",payload:{
          postId:id
        }})
        console.log(postData);
        // setPosts(postData.posts)

        setGoal(postData.post.goal);
        setAchievement(postData.post.achievement)
        setImg(postData.post.img)
        setImgText(postData.post.imgText)
        setSubGoal(postData.post.subGoal)
        setText(postData.post.text)
      }
      fetchPost()
    }
    
  },[])
  
  return (
    <div className="edit-page-wrapper">
      {!id  && <div className="save" onClick={()=>{onSave()}}>Save</div>}
      <div className="edit-page-container">
        
        
         <div className="achievement-wrapper">
          <input
            className="achievement-title"
            placeholder="today I have done...."
            onChange={(e:any)=>{setAchievement(e.target.value)}}
            value={achievement}
            
          />

          {/* <div clsfassName="achievement-desc">What a Achievement ✨</div> */}
        </div>
        <TextImage imgText={imgText} setIMGText={setImgText} img={img} onImgChange={onImgChange}/>
        <Goal goal={goal} setGoal={setGoal} subGoal={subGoal}  setSubGoal={setSubGoal}/>
        
        
        <textarea
        
        id="textarea"
        value={text}
        onChange={(e) => {setText(e.target.value)}}
        
      ></textarea>
      </div>
      {/* <input /> */}
    </div>
  );
}

export default EditPage;
