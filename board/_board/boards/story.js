// 입력: ctx.page(story/review/novel), ctx.list. 출력: 해당 게시판 목록·글쓰기 화면.

(function (window) {
  'use strict';

  var ZW_BOARD = window.ZW_BOARD = window.ZW_BOARD || {};

  function runStoryLikeBoard(ctx) {
    var boardType = ctx.page;
    ctx.list.runPostBoard(ctx.container, boardType, ctx.options);
  }

  if (typeof ZW_BOARD.register === 'function') {
    ZW_BOARD.register('story', runStoryLikeBoard);
    ZW_BOARD.register('review', runStoryLikeBoard);
    ZW_BOARD.register('novel', runStoryLikeBoard);
  }
})(window);
