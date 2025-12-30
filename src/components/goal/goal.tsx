
import "./goal.scss";

function Goal({goal,setGoal,subGoal,setSubGoal}:any) {
  

  const addSubTask = () => {
    if (subGoal.length < 5) {

      setSubGoal((prev: any) => {
        return [
          ...prev,
          {
            id: new Date().toString(),
            subGoal: "",
          },
        ];
      });
    }
  };
  const removeSubTask=(id:string)=>{
    const newSubTask = subGoal.filter((sub:any)=>sub.id!=id);
    setSubGoal([...newSubTask]);
  }

  return (
    <div className="goal-setting">
      <div className="goal-title">Future Goal</div>
      <div className="goal-title">
        <input
          placeholder="My goal is.."
          onChange={(e) => {
            setGoal(e.target.value);
           
          }}
          value={goal}
        />
      </div>

      {subGoal.map((goal: any, index: number) => {
        return (
          <div className="goal-sub-goal">
            <span></span>{" "}
            <input placeholder="To full fill main goal I need.." />
            {subGoal.length == index + 1 && subGoal.length < 3 && (
              <div
                className="add-sub"
                onClick={() => {
                  addSubTask();
                }}
              >
                +
              </div>
            )}
            {
              index != 0 && <div
                className="remove-sub"
                onClick={() => {
                 removeSubTask(goal.id);
                }}
              >
                +
              </div>
            }
          </div>
        );
      })}
    </div>
  );
}

export default Goal;
