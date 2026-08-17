/**
 * 변수 선언하기
 * 1) var - 더이상 쓰지 않는다.
 * 2) let
 * 3) const
 * 이해를 위해 실습은 var로
 */
var name = '김은재';
console.log(name)

// let과 var로 선언하면 값을 추후 변경 가능0
name = '김은재1';
console.log(name)

// const로 선언한 변수는 수정 불가능
const age = 26;
age = 24;