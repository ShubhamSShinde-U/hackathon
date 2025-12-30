import { useEffect, useRef } from "react";
import "./text-image.scss";
function TextImage({imgText,setIMGText,img="img/kate-darmody-ogNUiqIYQ-I-unsplash.jpg",onImgChange}:any) {
  const ref = useRef<HTMLTextAreaElement>(null);
 

  
  // const [showOve rlay, setOverlay] = useState<boolean>(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const onImgPick =()=>{
    inputRef?.current?.click()
  }

  const MAX_SIZE = 1 * 1024 * 1024; // 1MB

 function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      // setError("Please select an image file");
      alert("Please select an image file")
      return;
    }

    if (file.size > MAX_SIZE) {
      // setError("Image must be smaller than 1MB");
      alert("Image must be smaller than 1MB ")
      return;
    }

    // setError("");
    const url = URL.createObjectURL(file);
    console.log(url,"sacgv");
    onImgChange(file)
    // setPreview(url);
  }

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = ref.current.scrollHeight + "px";
    }
  }, [imgText]);

  return (
    <div className="text-image-wrapper">
      <textarea
        ref={ref}
        id="autoText"
        value={imgText}
        onChange={(e) => setIMGText(e.target.value)}
        
      ></textarea>

      <div className="img" onClick={()=>{onImgPick()}}>
          <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleChange}
      />
        <img alt={""} src={img ??"img/kate-darmody-ogNUiqIYQ-I-unsplash.jpg"} height={300} />{" "}
      </div>

      
    </div>
  );
}

export default TextImage;
