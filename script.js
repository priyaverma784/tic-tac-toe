document.addEventListener("DOMContentLoaded", () => {

  let boxes = document.querySelectorAll(".box");
  let restartgame = document.querySelector("#res_button");
  let new_button = document.querySelector("#New_button");
  let msg_container = document.querySelector(".msg-container");
  let msg = document.querySelector("#msg");

  let playO = true;
  let gameOver = false;

  const winpatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const restgame = () => {
    playO = true;
    gameOver = false;
    msg_container.classList.add("hide");

    boxes.forEach((box) => {
      box.innerText = "";
      box.disabled = false;
    });
  };

  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      if (gameOver || box.innerText !== "") return;

      if (playO) {
        box.innerText = "O";
        playO = false;
      } else {
        box.innerText = "X";
        playO = true;
      }
      box.disabled = true;
      checkWinner();
    });
  });

  const disableBoxes = () => {
    boxes.forEach((box) => box.disabled = true);
  };

  const ShowWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msg_container.classList.remove("hide");
    gameOver = true;
    disableBoxes();
  };

  const checkWinner = () => {
    for (let pattern of winpatterns) {
      let [a, b, c] = pattern;
      let v1 = boxes[a].innerText;
      let v2 = boxes[b].innerText;
      let v3 = boxes[c].innerText;

      if (v1 && v1 === v2 && v2 === v3) {
        ShowWinner(v1);
      }
    }
  };

  restartgame.addEventListener("click", restgame);
  new_button.addEventListener("click", restgame);

});
