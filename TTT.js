
let bodyd = document.body;

let start_btn = document.getElementById("start");

let images_div = document.getElementById("images_container");

let game_div = document.getElementById("game_container");

let nav = document.getElementById("game_nav");

let internal_divs = document.querySelectorAll(".internal_divs");

let arr=new Array(9).fill("");

let again = document.getElementById("again");

again.addEventListener("click",()=>{
  setTimeout(()=>{
    location.reload();
  },500)
})

let nums = [1,2];

let players = document.getElementsByClassName("players_div");
let player1 = players[0];
let player2 = players[1];

let note = document.getElementById("note_div");

setTimeout(()=>{
    bodyd.style.transform = "scale(0.8)";
},500)

start_btn.addEventListener("click",()=>{
  nav.style.display="none";
  images_div.style.display="none";
  bodyd.style.transform = "scale(0.9)";
  game_div.style.display="flex";
  game_div.style.flexWrap="wrap";
  game_div.style.alignItems="center";
  game_div.style.justifyContent="center";
  game_div.style.gap="1vw";
  game_div.style.zIndex="-1";
  note.style.display="flex";
  note.style.flexDirection="column";
  note.style.alignItems="center";
  note.style.justifyContent="center";
  note.style.gap="0.5vw";
   setTimeout(()=>{
     player1.style.transform="scale(1)";
     player2.style.transform="scale(1)";
   },500)
    
    setTimeout(()=>{
        internal_divs.forEach(res=>{
            res.style.transform="scale(1)";
        })
    },1000)

    let random = nums[Math.floor(Math.random() * nums.length)];

    let currentplayer;
    
    setTimeout(()=>{
        if(random===1){
            currentplayer='X';
            player1.style.border="3px solid white";
        }else{
            currentplayer='O';
            player2.style.border="3px solid white";
        }
    },1400)

    internal_divs.forEach(res=>{
            res.addEventListener("click",()=>{
                if(res.textContent!=="") return;

                res.style.transform="rotateY(180deg)";

                if(currentplayer==='X'){
                   res.textContent='X';
                   res.style.fontSize="4vw";
                   if(res.textContent==='X'){
                    res.style.color="red";
                   }else{
                    res.style.color="blue";
                   }
                   currentplayer='O';
                   player1.style.border="none";
                   player2.style.border="5px solid white";
                }else{
                    res.textContent='O';
                    res.style.fontSize="4vw";
                    if(res.textContent==='O'){
                        res.style.color="blue";
                    }else{
                        res.style.color="red";
                    }
                    currentplayer='X';
                    player2.style.border="none";
                    player1.style.border="5px solid white";
                }
            })
        })

        let board = document.getElementById("dummy_container");
        let marks = 0;

        let inside_board = document.getElementById("score_board");
        inside_board.textContent=`Score:${marks}`;
        
        let btn = document.getElementById("btn");
        btn.addEventListener("click",()=>{
          setTimeout(()=>{
            location.reload();
          },500)
        })

        let childs = game_div.children;

        let child1 = childs[0];
        let child2 = childs[1];
        let child3 = childs[2];
        let child4 = childs[3];
        let child5 = childs[4];
        let child6 = childs[5];
        let child7 = childs[6];
        let child8 = childs[7];
        let child9 = childs[8];

    child1.addEventListener("click",()=>{
        arr[0] = child1.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child2.addEventListener("click",()=>{
        arr[1] = child2.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child3.addEventListener("click",()=>{
        arr[2] = child3.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child4.addEventListener("click",()=>{
        arr[3] = child4.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child5.addEventListener("click",()=>{
        arr[4] = child5.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child6.addEventListener("click",()=>{
        arr[5] = child6.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child7.addEventListener("click",()=>{
        arr[6] = child7.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child8.addEventListener("click",()=>{
        arr[7] = child8.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })
    child9.addEventListener("click",()=>{
        arr[8] = child9.textContent;
        document.dispatchEvent(new CustomEvent("changed",{detail:[...arr]}))
    })

    let winner = document.getElementById("images_container_gifs");

    document.addEventListener("changed",(e)=>{
        const arr = e.detail;

        console.log(arr);
        
        
        if(arr[0]!=="" && arr[0]===arr[1] && arr[1]===arr[2]){
            board.style.transform="translateY(-45vw)";
            marks+=100;
            let p;
          if(arr[0]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
            return;
        }
        
        if(arr[0]!=="" && arr[0]===arr[3] && arr[3]===arr[6]){
            board.style.transform="translateY(-45vw)";
            marks+=100;
            let p;
          if(arr[0]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
            return;
        }
        
        if( arr[0]!=="" && arr[0]===arr[4] && arr[4]===arr[8]){
           board.style.transform="translateY(-45vw)";
           marks+=100;
           let p;
          if(arr[0]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
           return;
       }

       if(arr[1]!== "" && arr[1]===arr[4] && arr[4]===arr[7]){
          board.style.transform="translateY(-45vw)";
          marks+=100;
          let p;
          if(arr[1]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
          return;
       }

       if(arr[2]!=="" && arr[2]===arr[5] && arr[5]===arr[8]){
          board.style.transform="translateY(-45vw)";
          marks+=100;
          let p;
          if(arr[2]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
          return;
       }

       if(arr[2]!=="" && arr[2]===arr[4] && arr[4]===arr[6]){
          board.style.transform="translateY(-45vw)";
          marks+=100;
          let p;
          if(arr[2]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
          return;
       }

       if(arr[3]!=="" && arr[3]===arr[4] && arr[4]===arr[5]){
          board.style.transform="translateY(-45vw)";
          marks+=100;
          let p;
          if(arr[3]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
          return;
       }

       if(arr[6]!=="" && arr[6]===arr[7] && arr[7]===arr[8]){
          board.style.transform="translateY(-45vw)";
          marks+=100;
          let p;
          if(arr[6]==="X"){
            p="Player1❌"
          }else{
            p="Player2⭕";
          }
          inside_board.innerHTML=`<h3>Winner:${p}</h3> Score:${marks}`;
          player1.style.display="none";
          player2.style.display="none";
          game_div.style.display="none";
          setTimeout(()=>{
            winner.style.transform="scale(1)";
          },150)
          bodyd.style.transform="scale(1)";
          note.style.display="none";
          return;
       }
    })
})











