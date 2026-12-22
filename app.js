// 여기만 고쳐요: 따옴표 안의 글자를 내 내용으로 바꿔요.
const profile = {
  name: "길동",
  intro: "천천히, 꾸준히 배우는 중이에요.",
  likes: [
    "산책",
    "커피",
  ],
  learned: [
    "Markdown으로 글 꾸미기",
    "브랜치 나누기",
    "Pull Request 보내기",
  ],
  works: [
    { name: "이 포트폴리오", link: "https://github.com/octocat/github-lesson" },
  ],
  github: "https://github.com/octocat",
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

function fillLinks(selector, items) {
  const list = document.querySelector(selector);
  for (const item of items) {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = item.name;
    link.href = item.link;
    row.append(link);
    list.append(row);
  }
}

if (typeof document !== "undefined") {
  document.title = `${profile.name}의 포트폴리오`;
  document.querySelector("#name").textContent = profile.name;
  document.querySelector("#intro").textContent = profile.intro;
  document.querySelector("#photo").src = `${profile.github}.png?size=160`;
  document.querySelector("#github").href = profile.github;
  fillList("#likes", profile.likes);
  fillList("#learned", profile.learned);
  fillLinks("#works", profile.works);
  document.querySelector("#theme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// 테스트에서도 같은 내용을 볼 수 있게 내보내요.
if (typeof module !== "undefined") module.exports = { profile };
