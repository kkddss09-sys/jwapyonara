// 입력: 장르, 제목, 전체 제목 길이. 출력: 장르 목록, 말머리 붙인 제목, 입력 가능한 제목 길이.
(function (root) {
  'use strict';
  var genres = ['현대판타지', '로맨스판타지', '무협', '괴담·미스터리', '동화', 'SF', '추리', '스릴러·공포', '현대로맨스', '정통 판타지', '대체역사', '학원·청춘', '수필', '산문', '일기', '여행기', '기타'];
  function prefix(genre) { return genres.indexOf(genre) < 0 ? '' : '[' + genre + '] '; }
  function remaining(genre, max) { return max - prefix(genre).length; }
  function title(genre, value) { return prefix(genre) + value; }
  var api = { genres: genres, prefix: prefix, remaining: remaining, title: title };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) {
    root.ZW_BOARD = root.ZW_BOARD || {};
    root.ZW_BOARD.novelTags = api;
  }
})(typeof window !== 'undefined' ? window : null);
