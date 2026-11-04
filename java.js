if (!sessionStorage.getItem("visited")) {
    localStorage.clear();

    sessionStorage.setItem("visited", "true");
}

const img = document.querySelector('img')
let lol = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaYD1ojFTCp7nOYmf6eXv7RVCKjga5fRm2aPLedU02Mg&s=1'
localStorage.setItem('img', lol);

img.src = localStorage.getItem('img');




img.addEventListener('click', (event)=>{
  lol = prompt('사용할 프로필의 이미지 링크를 입력하세요.');
  if (lol === null) {
    
  }
  else{
  localStorage.setItem('img', lol);
  img.src = localStorage.getItem('img');
  }
})







let currentLevel = 1;
  
  
  
  const levelData = {
    1: {
      duration: "",
      note: "개념 문제를 풀어보고 기본 개념을 익혀봐요.",
      target: 50,
      goals: [
        { title: "대수 - 개념", desc: "모의고사 대수 10~13번 문제", tag: "exp 100" },
        { title: "미적분1 - 개념", desc: "모의고사 미적분1 10~13번 문제", tag: "exp 100" },
        { title: "확률과 통계 - 개념", desc: "모의고사 확률과 통계 10~13번 문제", tag: "exp 100" }
      ]
    },
    2: {
      duration: "",
      note: "유형 문제를 풀어 익힌 개념을 활용해봐요.",
      target: 75,
      goals: [
        { title: "대수 - 유형", desc: "모의고사 대수 14~17", tag: "exp 100" },
        { title: "미적분1 - 유형", desc: "모의고사 미적분1 14~17", tag: "exp 100" },
        { title: "확률과 통계 - 유형", desc: "모의고사 확률과 통계 14~17", tag: "exp 100" }
      ]
    },
    3: {
      duration: "",
      note: "심화 문제를 풀어보고 나의 실력을 증명해봐요.",
      target: 100,
      goals: [
        { title: "대수 - 심화", desc: "모의고사 대수 18~20", tag: "exp 100" },
        { title: "미적분1 - 심화", desc: "모의고사 미적분1 18~20", tag: "exp 100" },
        { title: "확률과 통계 - 심화", desc: "모의고사 확률과 통계 18~20", tag: "exp 100" }
      ]
    }
  };
  if (!localStorage.getItem('value')){
  localStorage.setItem('value', JSON.stringify([[false, false, false],[false, false, false],[false, false, false]]))
  }
  let v = 0;
  let vv = 0;
  let skill = 35;
  const completed = new Set();
  const goalList = document.getElementById("goalList");
  

  document.getElementById("today").textContent = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric", month: "long", day: "numeric", weekday: "short"
  }).format(new Date());

  function goalKey(level, index) { return `${level}-${index}`; }

  function renderGoals() {
    const data = levelData[currentLevel];
    document.getElementById("goalHeading").textContent = `${currentLevel}단계 목표`;
    document.getElementById("goalSubheading").textContent = `${data.duration} 동안 달성할 목표 3개`;
    document.getElementById("levelNote").textContent = data.note;

    goalList.innerHTML = "";
    data.goals.forEach((goal, index) => {
      const key = goalKey(currentLevel, index);
      const isDone = completed.has(key);
      const balue = JSON.parse(localStorage.getItem('value'))
      console.log(balue)
      const row = document.createElement("label");
      
      
      row.className = `goal${isDone ? " done" : ""}`;
      row.innerHTML = `<label id = "cli" class = 'flex '>
        <input id = "${index}" class="check" type="checkbox"   ${balue[currentLevel -1][index] ? "checked" : ""} aria-label="${goal.title}" value = '${index}' disabled>
        <span class="goal-copy"><strong>${goal.title}</strong><p>${goal.desc}</p></span>
        <span class="goal-tag">${goal.tag}</span>
        </label>
        `;
      



      row.classList.add("flex");
      row.classList.add("a");

      row.querySelector("#cli").addEventListener("click", (event) => {
        v = currentLevel
        vv = row.querySelector('input').value
        localStorage.setItem("data", v)
        localStorage.setItem("ddata", vv)
        
        window.location.replace('1-1.html')
        
        


        if (event.target.checked) {
          completed.add(key);
        }
        else completed.delete(key);
        
        renderGoals();
        updateSummary();
      });
      for (let i = 0; i < 3; i++) {
        for (let z = 0; i < 3; i++) {
          if(balue[i][z]){
            completed.add(goalKey(i+1, z));
          }
          else{
            completed.delete(goalKey(i+1, z));
          }
        }
      }
      goalList.appendChild(row);
    });
    const count = data.goals.filter((_, i) => completed.has(goalKey(currentLevel, i))).length;
    document.getElementById("progressText").textContent = `${count} / 3 완료`;
    document.getElementById("goalBar").style.width = `${count / 3 * 100}%`;
    document.querySelectorAll(".level-btn").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.level) === currentLevel);
    });
  }

  


  function updateSummary() {
    const total = completed.size;
    const xp = total * 100;
    const level = Math.min(3, Math.floor(xp / 300) + 1);
    const levelXp = xp % 300;
    document.getElementById("xpText").textContent = `${levelXp} / 300 EXP`;
    document.getElementById("xpBar").style.width = `${levelXp / 300 * 100}%`;
    document.getElementById("levelChip").textContent = `Lv. ${level} · ${level === 1 ? "시작 단계" : level === 2 ? "성장 단계" : "도전 단계"}`;
    document.getElementById("completedMini").textContent = `${total}개`;
    document.getElementById("sumGoals").textContent = `${total} / 9`;
    document.getElementById("sumXP").textContent = `${xp} EXP`;
    document.getElementById("sumStreak").textContent = `${total > 0 ? Math.min(total, 7) : 0}일`;
    document.getElementById("streak").textContent = total > 0 ? Math.min(total, 7) : 0;
    document.getElementById("sumNext").textContent = total >= 9 ? "MAX" : `${300 - (xp % 300 || (xp > 0 ? 300 : 0)) || 300} EXP`;
    document.getElementById("nextCaption").textContent = total >= 9 ? "모든 퀘스트를 완료했어요!" : "다음 레벨까지 남은 경험치";
  }

  document.querySelectorAll(".level-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentLevel = Number(btn.dataset.level);
      renderGoals();
    });
  });


  renderGoals();
  updateSummary();
