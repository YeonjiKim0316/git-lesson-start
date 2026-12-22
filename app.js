// 여기만 고쳐요: 따옴표 안의 글자를 내 내용으로 바꿔요.
const profile = {
  name: "○○○",
  intro: "한 줄 소개를 여기에 써요.",
  likes: [
    "첫 번째",
    "두 번째",
  ],
  learned: [
    "Markdown으로 글 꾸미기",
  ],
  works: [
    "이 포트폴리오",
  ],
  github: "https://github.com/내아이디",
};

// 여기부터는 그대로 둬요: 위 내용을 화면에 넣어요.
function fillList(selector, items) {
  const list = document.querySelector(selector);
  for (const item of items) {
    const row = document.createElement("li");
    row.textContent = item;
    list.append(row);
  }
}

if (typeof document !== "undefined") {
  document.title = `${profile.name}의 포트폴리오`;
  document.querySelector("#name").textContent = profile.name;
  document.querySelector("#intro").textContent = profile.intro;
  document.querySelector("#github").href = profile.github;
  fillList("#likes", profile.likes);
  fillList("#learned", profile.learned);
  fillList("#works", profile.works);
  document.querySelector("#theme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// 테스트에서도 같은 내용을 볼 수 있게 내보내요.
if (typeof module !== "undefined") module.exports = { profile };
