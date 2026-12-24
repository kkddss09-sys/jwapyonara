// 좌표나라 게시판 글 목록 공통 도구 (site/board/_board/list.js)
// 글 목록 한 줄/카드 그리기, 더 보기 불러오기, 일반 게시판(단가표·이야기·후기·카드뉴스) 공통 화면 조립을 담당하는 파일입니다.

(function (window) {
  'use strict';

  var ZW_BOARD = window.ZW_BOARD = window.ZW_BOARD || {};

  function renderPostItem(post, boardType, onOpen) {
    var core = ZW_BOARD.core;
    var metaInfo = core.getBoardMeta(boardType) || {};
    var allowExcel = Boolean(metaInfo.allowExcel || boardType === 'danga');

    var item = document.createElement('div');
    item.className = 'bd-item';
    item.setAttribute('role', 'button');
    item.tabIndex = 0;

    var imgs = Array.isArray(post.image_paths) ? post.image_paths : [];
    if (imgs.length > 0) {
      var thumbUrl = core.getPublicUrl(imgs[0]);
      if (thumbUrl) {
        var thumb = document.createElement('img');
        thumb.className = 'bd-thumb';
        thumb.src = thumbUrl;
        thumb.alt = '첨부 사진 미리보기';
        thumb.loading = 'lazy';
        item.appendChild(thumb);
      }
    }

    var body = document.createElement('div');
    body.className = 'bd-item-body';

    var title = document.createElement('div');
    title.className = 'bd-item-title';
    title.textContent = post.title || '(제목 없음)';

    var meta = document.createElement('div');
    meta.className = 'bd-item-meta';

    var sAuthor = document.createElement('span');
    sAuthor.textContent = core.maskAuthor(post.author_name);
    var sDate = document.createElement('span');
    sDate.textContent = core.formatDate(post.created_at);

    meta.appendChild(sAuthor);
    meta.appendChild(sDate);
    if (imgs.length > 0) {
      var sImg = document.createElement('span');
      sImg.textContent = '📷 사진 ' + imgs.length;
      meta.appendChild(sImg);
    }

    body.appendChild(title);
    body.appendChild(meta);
    item.appendChild(body);

    if (allowExcel && post.file_path) {
      var fUrl = core.getPublicUrl(post.file_path);
      if (fUrl) {
        var act = document.createElement('div');
        act.className = 'bd-item-actions';
        var dl = document.createElement('a');
        dl.className = 'bd-btn small primary';
        dl.href = fUrl;
        dl.setAttribute('download', post.file_name || '단가표.xlsx');
        dl.target = '_blank';
        dl.rel = 'noopener';
        dl.textContent = '엑셀 받기';
        dl.addEventListener('click', function (ev) {
          ev.stopPropagation();
        });
        act.appendChild(dl);
        item.appendChild(act);
      }
    }

    item.addEventListener('click', function () {
      if (onOpen) onOpen(post);
    });
    item.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        if (onOpen) onOpen(post);
      }
    });

    return item;
  }

  function runPostBoard(container, boardType, opts) {
    if (!container) return;
    opts = opts || {};
    var core = ZW_BOARD.core;
    var auth = ZW_BOARD.auth;
    var detail = ZW_BOARD.detail;
    var write = ZW_BOARD.write;
    var state = core.state;
    var settings = ZW_BOARD.settings || {};
    var pageSize = settings.PAGE_SIZE || 20;
    var metaInfo = core.getBoardMeta(boardType) || {};
    var isGallery = Boolean(metaInfo.gallery || boardType === 'cardnews');
    var novelTags = boardType === 'novel' ? ZW_BOARD.novelTags : null;

    container.innerHTML = '';

    var authSlot = document.createElement('div');
    var writeSlot = document.createElement('div');
    var detailSlot = document.createElement('div');
    var listCard = document.createElement('section');
    listCard.className = 'card';

    var listHead = document.createElement('div');
    listHead.style.display = 'flex';
    listHead.style.justifyContent = 'space-between';
    listHead.style.alignItems = 'center';
    listHead.style.marginBottom = '12px';

    var listTitle = document.createElement('h2');
    listTitle.style.margin = '0';
    listTitle.textContent = metaInfo.listTitle || ({
      danga: '등록된 단가표 목록',
      story: '이야기 글 목록',
      novel: '웹소설 글 목록',
      review: '후기 글 목록',
      cardnews: '카드뉴스 목록'
    }[boardType] || '글 목록');

    var refreshBtn = document.createElement('button');
    refreshBtn.type = 'button';
    refreshBtn.className = 'bd-btn small';
    refreshBtn.textContent = '새로고침';

    // 글쓰기 버튼(2026-10-25 사용자 요청): 목록을 먼저 보여 주고, 글쓰기 영역은 이 버튼을 눌러야 열린다
    var writeBtn = document.createElement('button');
    writeBtn.type = 'button';
    writeBtn.className = 'bd-btn small primary';
    writeBtn.textContent = '글쓰기';
    writeBtn.setAttribute('aria-expanded', 'false');

    var headBtns = document.createElement('div');
    headBtns.style.display = 'flex';
    headBtns.style.gap = '8px';
    headBtns.appendChild(writeBtn);
    headBtns.appendChild(refreshBtn);

    listHead.appendChild(listTitle);
    listHead.appendChild(headBtns);

    var listBox = document.createElement('div');
    listBox.className = 'bd-list' + (isGallery ? ' bd-gallery' : '');

    var listStatus = document.createElement('p');
    listStatus.className = 'note';
    listStatus.style.textAlign = 'center';
    listStatus.style.margin = '18px 0';

    var moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'bd-btn';
    moreBtn.style.width = '100%';
    moreBtn.style.display = 'none';
    moreBtn.textContent = '더 보기 (' + pageSize + '개씩)';

    listCard.appendChild(listHead);
    var genreFilter = null;
    if (novelTags) {
      var filterField = document.createElement('div');
      filterField.className = 'field';
      var filterLabel = document.createElement('label');
      filterLabel.setAttribute('for', 'bdNovelFilter');
      filterLabel.textContent = '장르 골라 보기';
      genreFilter = document.createElement('select');
      genreFilter.id = 'bdNovelFilter';
      genreFilter.className = 'bd-select';
      var allOption = document.createElement('option');
      allOption.value = '';
      allOption.textContent = '전체';
      genreFilter.appendChild(allOption);
      novelTags.genres.forEach(function (genre) {
        var option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
      });
      filterField.appendChild(filterLabel);
      filterField.appendChild(genreFilter);
      listCard.appendChild(filterField);
    }
    listCard.appendChild(listBox);
    listCard.appendChild(listStatus);
    listCard.appendChild(moreBtn);

    container.appendChild(authSlot);
    container.appendChild(writeSlot);
    container.appendChild(detailSlot);
    container.appendChild(listCard);

    writeSlot.style.display = 'none';
    function setWriteOpen(open, scroll) {
      writeSlot.style.display = open ? '' : 'none';
      writeBtn.textContent = open ? '글쓰기 닫기' : '글쓰기';
      writeBtn.setAttribute('aria-expanded', String(open));
      if (open && scroll) { try { writeSlot.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
    }
    writeBtn.addEventListener('click', function () { setWriteOpen(writeSlot.style.display === 'none', true); });

    var offset = 0;
    var requestSerial = 0;
    var listLoading = false;
    var activePostId = null;

    function openPostDetail(post) {
      activePostId = post.id;
      function show(fullPost) {
        if (activePostId !== post.id) return;
        detail.renderPostDetail(fullPost, boardType, detailSlot, function () {
          activePostId = null;
        }, function () {
          activePostId = null;
          loadPosts(true);
        });
      }
      if (boardType !== 'novel') { show(post); return; }
      detailSlot.textContent = '글을 불러오는 중입니다…';
      state.sb.from('posts')
        .select('id, board, user_id, author_name, title, body, image_paths, file_path, file_name, report_count, hidden, created_at')
        .eq('id', post.id).eq('board', boardType).maybeSingle()
        .then(function (res) {
          if (activePostId !== post.id) return;
          if (res && res.error) throw res.error;
          if (!res || !res.data) { detailSlot.textContent = '글이 삭제되었거나 볼 수 없습니다.'; return; }
          show(res.data);
        }).catch(function (err) {
          if (activePostId === post.id) detailSlot.textContent = core.friendlyError(err, boardType);
        });
    }

    function loadPosts(reset) {
      if (novelTags && listLoading && !reset) return;
      var serial = novelTags ? ++requestSerial : 0;
      var selectedGenre = novelTags ? genreFilter.value : '';
      if (reset) {
        offset = 0;
        listBox.innerHTML = '';
      }
      if (novelTags) listLoading = true;
      listStatus.style.display = 'block';
      listStatus.textContent = '글 목록을 불러오는 중입니다…';
      moreBtn.style.display = 'none';

      var query = state.sb.from('posts')
        .select(boardType === 'novel'
          ? 'id, board, user_id, author_name, title, image_paths, file_path, file_name, report_count, hidden, created_at'
          : 'id, board, user_id, author_name, title, body, image_paths, file_path, file_name, report_count, hidden, created_at')
        .eq('board', boardType)
        .eq('hidden', false);
      if (novelTags && selectedGenre) query = query.like('title', '[' + selectedGenre + ']%');
      query
        .order('created_at', { ascending: false })
        .range(offset, offset + pageSize - 1)
        .then(function (res) {
          if (novelTags && serial !== requestSerial) return;
          if (novelTags) listLoading = false;
          if (res && res.error) throw res.error;
          var rows = (res && res.data) ? res.data : [];
          rows.forEach(function (r) {
            listBox.appendChild(renderPostItem(r, boardType, openPostDetail));
          });
          offset += rows.length;

          if (offset === 0) {
            listStatus.style.display = 'block';
            listStatus.textContent = novelTags && selectedGenre ? '이 장르의 글이 아직 없습니다' : '아직 올라온 글이 없습니다.';
          } else {
            listStatus.style.display = 'none';
          }
          if (rows.length === pageSize) {
            moreBtn.style.display = 'inline-flex';
          } else {
            moreBtn.style.display = 'none';
          }
        })
        .catch(function (err) {
          if (novelTags && serial !== requestSerial) return;
          if (novelTags) listLoading = false;
          listStatus.style.display = 'block';
          listStatus.textContent = core.friendlyError(err, boardType);
        });
    }

    refreshBtn.addEventListener('click', function () { loadPosts(true); });
    moreBtn.addEventListener('click', function () { loadPosts(false); });
    if (genreFilter) genreFilter.addEventListener('change', function () { loadPosts(true); });

    function redrawAll() {
      auth.renderAuthBar(authSlot, function () {
        auth.refreshUserPermissions().then(redrawAll);
      });
      write.renderWriteSection(writeSlot, boardType, opts, function () {
        if (genreFilter) genreFilter.value = '';
        loadPosts(true);
        // 글이 올라가면 안내 문구를 잠깐 보여 준 뒤 글쓰기 영역을 닫고 목록 맨 위로 돌아간다
        setTimeout(function () { setWriteOpen(false, false); try { listCard.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 1500);
      });
      if (activePostId) {
        detailSlot.innerHTML = '';
        activePostId = null;
      }
    }

    redrawAll();
    loadPosts(true);
  }

  ZW_BOARD.list = {
    renderPostItem: renderPostItem,
    runPostBoard: runPostBoard
  };
})(window);
