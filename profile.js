// profile.js - a short information card about me 

const firstName= "დიმიტრი";

const lastName= "დარასელია";

const birthPlace= "ქალაქ ზუგდიდში";

let currentPlace= "ქალაქ თბილისში";

let age= 31;

let studyingPlace = '"10x-ში"';

let coveredLectures = 1;

let isStudent = true;

let isMarried = false;

//Now it is time to change our variable coveredLectures

coveredLectures = coveredLectures + 1 ;

let profileInformation = `მე მქვია ${firstName} ${lastName}. 

დავიბადე ${birthPlace} და ვცხოვრობ ${currentPlace}.

ვარ ${age} წლის. ვსწავლობ ${studyingPlace}.

გავიარე ${coveredLectures} ლექცია.`

console.log(profileInformation)

console.log(isStudent);

console.log(isMarried);

console.log(typeof firstName);

console.log(typeof age);

console.log(typeof isStudent);





