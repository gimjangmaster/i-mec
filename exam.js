document.addEventListener("DOMContentLoaded", ()=>{
    const exam = document.getElementById('exam')
    let data = {
     e1 : document.getElementById('1-o'),
     e2 : document.getElementById('2-o'),
     e3 : document.getElementById('3-o'),
     e4 : document.getElementById('4-o'),
     e5 : document.getElementById('5-o')
    }
    const img = document.getElementById("img");
    let l = Number(localStorage.getItem("data"));
    let t = Number(localStorage.getItem("ddata"))+1;
    let n = 0;
    let Done = 0;
    let identify = true;
    const vvlaue = JSON.parse(localStorage.getItem('value'))
    const consist = JSON.parse(localStorage.getItem('consist'))
    const remover = document.getElementById('remover')




    const damm = {
        l1t1: {
            
            n1:{
            이미지: 'https://cdnstatic.tencentcs.com/edgeone/pages/assets/1793625201263-tp5g.png',
            정답: '2',
            해설: 'https://cdnstatic.tencentcs.com/edgeone/pages/assets/1793625373284-vOKF.png'
            }
            ,
            n2:{
            이미지: 'https://constant-chocolate-qhnoezlr.edgeone.dev/file.png',
            정답: '1',
            해설: 'https://cdnstatic.tencentcs.com/edgeone/pages/assets/1793625373284-vOKF.png'
            }
        
        },
        l1t2: {
            n1:{
            이미지: 'https://terrible-fuchsia-njuiha7e.edgeone.dev/file.png',
            정답: '5',
            해설: 'https://current-pink-3f11qcwp.edgeone.dev/file.png'
            }
        },
        l2t1: {
            n1:{
            이미지: 'https://cdnstatic.tencentcs.com/edgeone/pages/assets/1793626529900-dJ6s.png',
            정답: '4',
            해설: 'https://zeroth-tomato-5iquryah.edgeone.dev/file.png'
            }
        },
        l2t2: {
            n1:{
            이미지: 'https://enormous-cyan-5em7rlzt.edgeone.dev/file.png',
            정답: '5',
            해설: 'https://conventional-sapphire-abyua6hp.edgeone.dev/file.png'
            }
        } ,

        l3t1: {
            n1:{
            이미지: 'https://useful-peach-hqkkfaql.edgeone.dev/file.png',
            정답: '2',
            해설: 'https://adverse-harlequin-imn8c9lp.edgeone.dev/file.png'
            }
        },
        l3t2: {
            n1:{
            이미지: 'https://novel-azure-kixqqbpx.edgeone.dev/file.png',
            정답: '4',
            해설: 'https://resonant-magenta-o6eijver.edgeone.dev/file.png'
            }
        }
        
    }

    let nen = Object.keys(damm[`l${l}t${t}`]).length
    
    n = Number(Math.floor(Math.random() * nen)) + 1
    
    console.log(l, t, n)
    
    img.src = damm[`l${l}t${t}`][`n${n}`].이미지;
    

    let correct = Number(damm[`l${l}t${t}`][`n${n}`].정답);
    let answer = 0;
    let tr = false;


    data.e1.addEventListener('click', (event)=>{
        answer = 1;
        tr = true;
        func()
    })
    data.e2.addEventListener('click', (event)=>{
        answer = 2;
        tr = true;
        func()
    })
    data.e3.addEventListener('click', (event)=>{
        answer = 3;
        
        tr = true;
        func()
    })
    data.e4.addEventListener('click', (event)=>{
        answer = 4;
        tr = true;
        func()
    })
    data.e5.addEventListener('click', (event)=>{
        answer = 5;
        tr = true;
        func()
    })

    
    function func(){
    if (identify){
    if (tr){
        if (correct == answer){
            Done = true;
            
            vvlaue[l-1][t-1] = true
            
                let nuumber = `${l}${t}${n}`
                consist.push(nuumber)
            localStorage.setItem('suc', Number(localStorage.getItem('suc'))+1)

        }
        else{
            Done = false;
            localStorage.setItem('suc', 0)
        }
    

    }

    remover.classList.remove('ss');
    data[`e${correct}`].classList.add('f');
    data[`e${answer}`].classList.add('c');
    console.log('집')
    identify = false
    localStorage.setItem("try", Done)
    localStorage.setItem("value", JSON.stringify(vvlaue))
     localStorage.setItem("consist", JSON.stringify(consist))
    const box = document.getElementById("box");

        box.innerHTML += `<br><section class = "top-grid"><article class="panel">
                <div class="ju-fl" id = "exam">
                    <img  width="90%" object-fit:contain id="ddd" ></img>
                </div></article></section>
                <section class="select">
        <article class="panel">
        
        <div id="chchange">
            <h1>
                확인
            </h1>
        </div>
        </article>
    </section>
                `
        const ddd = document.getElementById('ddd')
        const chchange = document.getElementById('chchange')
        ddd.src = damm[`l${l}t${t}`][`n${n}`].해설;
         chchange.addEventListener('click', (event)=>{
            window.location.replace('index.html')
        })
    }
    }

    
       
    







    

































})