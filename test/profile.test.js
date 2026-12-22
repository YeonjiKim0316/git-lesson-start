// 3일차에 써요. 내 포트폴리오를 공개하기 전에 확인하는 검사예요.
const test = require("node:test");
const assert = require("node:assert/strict");
const { profile } = require("../app.js");

test("이름을 내 이름으로 바꿨다", () => {
  assert.notEqual(profile.name, "○○○");
});

test("좋아하는 것을 두 개 이상 썼다", () => {
  assert.ok(profile.likes.length >= 2);
});

test("GitHub 주소가 https://github.com/ 으로 시작한다", () => {
  assert.ok(profile.github.startsWith("https://github.com/"));
});

test("전화번호가 들어 있지 않다", () => {
  assert.doesNotMatch(JSON.stringify(profile), /01\d[- ]?\d{3,4}[- ]?\d{4}/);
});
