// Tab Tool cua trang May TK (L6, 25/12/2026). Dung chung $, xhr, KENH, CF, GOC, CF_GOC cua index.html.
// Chi gui cac lenh "tool ..." co san; may tra "TOOL CHO|OK|LOI|TT: ... [tt tong_dat=1 ... claude=1]".
(function () {
  if (!/^tk-/.test(KENH)) return;                  // chi may thu ky co cac tool nay
  var DS = [
    ['tong_dat', 'Tống đạt', [['xuat_excel', 'Xuất Excel']]],
    ['soan_van_ban', 'Soạn văn bản', [['may_tp', 'Nhận / gửi máy TP']]],
    ['but_luc', 'Bút lục', [['chay_nang', 'Chạy việc nặng']]],
    ['giao_an', 'Giao án', [['cap_nhat', 'Lấy dữ liệu từ tool khác']]],
    ['tro_ly', 'Trợ lý nhập liệu', [['quet_nguon', 'Đọc nguồn mới'], ['doc_lich', 'Đọc lại lịch']]],
    ['zalo_inbox', 'ZaloInbox', [['doc_ngay', 'Đọc ngay'], ['xem', 'Kết quả đọc']]],
    ['lich', 'Lịch chung', [['xem', 'Xem tình trạng']]]
  ];
  var TT = {}, BAN = false, MOC = 0, HAN = 0, LUOT = 0, DA_HOI = false, GOI = null, CU = [], CHAC = '', CHON = '', CUCHON = 0, HOI = null, TD = {}, IM = 0;
  function iso(lui) { var d = new Date(Date.now() - lui * 864e5 + 7 * 36e5); return d.toISOString().slice(0, 10); }   // gio Viet Nam
  var TU = iso(7), DEN = iso(0);
  function ten(ma) { for (var i = 0; i < DS.length; i++) if (DS[i][0] === ma) return DS[i][1]; return ma; }
  var css = document.createElement('style');
  css.textContent =
    '#tk{width:100%;text-align:left;display:block;border:0;border-left:8px solid #c7c7cc;border-radius:18px;padding:12px 16px;font-size:15px;line-height:1.4;margin-bottom:12px;background:#fff;color:#1c1c1e;-webkit-appearance:none}' +
    '#tk b{display:block;font-size:18px}#tk.ok{border-left-color:#22a04b}#tk.loi{border-left-color:#d92d20;background:#fff5f5}#tk.cho{border-left-color:#f79009}' +
    '#tk small{display:block;font-size:12px;color:#2563eb;margin-top:4px}' +
    '#tk{padding:9px 14px;margin-bottom:9px;font-size:14px}#tk b{font-size:16px}#tk small{display:inline;margin:0 0 0 6px}' +
    '#dsTool{display:flex;flex-wrap:wrap;justify-content:space-between}#dsTool button{border:0;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;font-weight:600;color:#1c1c1e}' +
    '#dsTool button:disabled{opacity:.45}' +
    '#dsTool .t{width:32%;height:70px;margin-bottom:8px;border-radius:14px;background:#fff;font-size:14px;line-height:1.2;text-align:center;padding:0 4px;box-shadow:0 2px 8px rgba(0,0,0,.05);border:2px solid transparent}' +
    '#dsTool .t small{display:block;font-size:11px;font-weight:500;color:#6b7280;margin-top:4px}#dsTool .t small i{display:inline-block;width:8px;height:8px;border-radius:4px;background:#c7c7cc;margin-right:5px}' +
    '#dsTool .t.m small{color:#067647}#dsTool .t.m small i{background:#22a04b}#dsTool .t.x{border-color:#2563eb;background:#eef4ff}#dsTool .t.v small{color:#b54708}#dsTool .t.v small i{background:#f79009}' +
    '.b{width:100%;height:210px;background:#dbe4fb;border-radius:16px;padding:9px 10px 0;display:flex;flex-wrap:wrap;justify-content:space-between;align-content:flex-start;overflow-y:auto}.b h3{width:100%;margin:0 2px 8px;font-size:15px}.b .g{width:100%;text-align:center;color:#4b5563;font-size:14px;margin-top:80px}' +
    '.b h3 span{font-size:12px;font-weight:500;color:#1d4ed8;margin-left:8px}.b h3{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dsTool .b button.n3{width:32%;font-size:13px}' +
    '#dsTool .t.c small{color:#1d4ed8}#dsTool .t.c small i{background:#2563eb}#dsTool .t.l small{color:#b42318}' +
    '#dsTool .b button{width:48.8%;min-height:46px;margin-bottom:9px;border-radius:12px;background:#fff;color:#3730a3;font-size:14px;padding:4px 6px}#dsTool .b button small{display:block;font-size:11px;font-weight:500;opacity:.8}' +
    '#dsTool .b button.mo{background:#2563eb;color:#fff}#dsTool .b button.dg{background:#fee4e2;color:#b42318}#dsTool .b button.r{width:100%}#dsTool .b button.chac{background:#d92d20;color:#fff}' +
    '.ng{width:100%;display:flex;align-items:center;margin-bottom:9px;font-size:14px}.ng label{position:relative;flex:1;height:42px;line-height:42px;margin:0 6px;border-radius:10px;background:#fff;color:#1c1c1e;font-size:15px;text-align:center;overflow:hidden}.ng label:last-child{margin-right:0}.ng input{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;border:0;opacity:0;font-size:16px}' +
    '.b select{width:48.8%;height:46px;margin-bottom:9px;border:0;border-radius:12px;background:#fff;font-size:16px;padding:0 6px;color:#1c1c1e}.p{width:100%;font-size:14px;margin:0 2px 9px;line-height:1.4}';
  document.head.appendChild(css);
  function chu(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  function hien(lop, dau, than) {
    $('tk').className = lop;
    $('tk').innerHTML = '<b>' + chu(dau) + '</b>' + chu(than || '') + '<small>Chạm để cập nhật</small>';
  }
  function conHan() {                               // so ngay chac chan con dang nhap (co the het som hon ngay ghi toi 3 ngay)
    var h = TT.han; if (h === undefined || h === '0' || h === 'mat') return null;
    return Math.floor((new Date(+h.slice(0, 4), +h.slice(4, 6) - 1, +h.slice(6)) - new Date()) / 864e5) - 3;
  }
  function sapHet() { var c = conHan(); return TT.han === 'mat' || (c !== null && c <= 7); }
  function bangClaude(k) {
    var h = TT.han, cl = TT.claude;
    var s = h === 'mat' ? 'Đã hết đăng nhập, phải đăng nhập lại tại máy.' : conHan() === null ? 'Hạn đăng nhập: chưa rõ.' :
      'Hạn đăng nhập: ' + h.slice(6) + '/' + h.slice(4, 6) + '/' + h.slice(0, 4) + (sapHet() ? '. Nên đăng nhập lại tại máy trước khi đi xa.' : '.');
    if (cl === 2) s += ' Đang chờ tự mở lại kết nối.';
    return '<p class="p">' + s + '</p>' + (cl === 1 ? '' : '<button class="mo r" data-l="tool claude"' + k + '>Bật Claude</button>');
  }
  // viec nang: bam lan 1 doi thanh "Bam lan nua", lan 2 moi hoi va gui -> 2 lan xac nhan
  function nutChac(lenh, nhan, phu, k, rong) {
    var c = CHAC === lenh;
    return '<button data-c="' + lenh + '" data-n="' + nhan + '" class="' + (rong ? 'r' : '') + (c ? ' chac' : '') + '"' + k + '>' + nhan + (c || phu ? '<small>' + (c ? 'Bấm lần nữa để làm' : phu) + '</small>' : '') + '</button>';
  }
  // tien do: td_<ma>=<tt>,<viec>,<pt>,<xong>,<tong>,<con giay>,<loi>,<yymmddHHMM> (-1 = khong ro)
  var VIEC = { ban_nhe: 'Tạo bản nhẹ', doc_chu: 'Đọc chữ', trich: 'Trích nội dung', trich_nang: 'Trích nặng', word: 'Đọc tệp Word', scan: 'Đọc chữ tệp scan', zalo: 'Đọc tin' };
  function tienDo(ma) {
    var a = (TD[ma] || '').split(','); if (a.length < 8) return null;
    return { tt: a[0], viec: VIEC[a[1]] || 'Đang chạy', pt: +a[2], xong: +a[3], tong: +a[4], con: +a[5], loi: +a[6], luc: a[7] };
  }
  function gioTD(s) {                               // hom nay chi ghi gio
    return s.slice(6, 8) + ':' + s.slice(8, 10) + (s.slice(0, 6) === iso(0).slice(2).replace(/-/g, '') ? '' : ' ngày ' + s.slice(4, 6) + '/' + s.slice(2, 4));
  }
  function chuTD(ma) {                              // 1 dong ngan canh ten tool
    var d = tienDo(ma); if (!d) return '';
    var dv = ma === 'zalo_inbox' ? ' hội thoại' : d.viec === VIEC.scan || d.viec === VIEC.word ? ' tệp' : ' việc', loi = d.loi > 0 ? ', ' + d.loi + ' lỗi' : '';
    if (d.tt === 'chay') return d.viec + (d.tong > 0 ? ' ' + d.xong + '/' + d.tong : d.xong > 0 ? ' ' + d.xong + dv : '') +
      (d.con >= 0 ? ', còn ~' + (d.con >= 5400 ? Math.round(d.con / 3600) + ' giờ' : Math.max(1, Math.round(d.con / 60)) + ' phút') : '') + loi;
    if (d.tt === 'cho') return d.tong + ' việc chờ lúc máy rảnh';
    if (d.tt === 'xong') return 'Xong ' + gioTD(d.luc) + ', ' + d.xong + dv + loi;
    if (d.tt === 'dung') return 'Tạm dừng ' + gioTD(d.luc) + ', ' + d.xong + (d.tong > 0 ? '/' + d.tong : '') + dv + loi;
    if (d.tt === 'mat') return 'Mất tín hiệu từ ' + gioTD(d.luc);
    return 'Dừng vì lỗi ' + gioTD(d.luc);
  }
  function bang(t, k) {
    var m = TT[t[0]], h = '', n = [];
    if (t[0] === 'zalo_inbox') {
      h += '<div class="ng">Từ<label><span>' + nd(TU) + '</span><input type="date" id="zTu" value="' + TU + '"></label>đến<label><span>' + nd(DEN) + '</span><input type="date" id="zDen" value="' + DEN + '"></label></div>';
      n.push('<button data-k="1"' + k + '>Đọc khoảng ngày này</button>');
    }
    t[2].forEach(function (v) { n.push('<button data-l="tool viec ' + t[0] + ' ' + v[0] + '"' + k + '>' + v[1] + '</button>'); });
    if (!m && t[0] !== 'lich') {
      var moEm = '<button class="mo" data-l="tool mo ' + t[0] + '"' + k + '>Mở</button><button class="mo" data-l="tool em ' + t[0] + '" data-h="Đóng ' + (t[0] === 'tro_ly' ? '' : 'Chrome, ') + 'Edge và các tool khác rồi mở ' + t[1] + '?"' + k + '>Mở cho êm</button>';
      if (n.length === 3) return moEm + h + n.join('').replace(/<button data/g, '<button class="n3" data');       // ZaloInbox: 3 nut 1 hang cho vua khung
      h = moEm + h;
    } else if (!m) n.unshift('<button class="mo" data-l="tool mo ' + t[0] + '"' + k + '>Mở</button>');
    else if (t[0] !== 'lich') n.push('<button class="dg" data-l="tool dong ' + t[0] + '" data-h="Đóng ' + t[1] + '?"' + k + '>Đóng</button>');
    if (n.length % 2) n[0] = n[0].replace('<button class="', '<button class="r ').replace('<button data', '<button class="r" data');   // le nut: nut dau rong ca hang
    return h + n.join('');
  }
  function bangCN(k) {
    var xem = '<button' + (GOI && GOI.length ? '' : ' class="r"') + ' data-l="tool goi"' + k + '>' + (GOI ? 'Xem lại' : 'Xem gói mới và bản cũ') + '</button>', h = '';
    if (!GOI) return xem;
    h += '<p class="p">' + (GOI.length ? 'Gói mới: ' + GOI.map(function (g) { return ten(g[0]) + ' L' + g[2]; }).join(', ') : 'Không có gói mới.') + '</p>';
    if (GOI.length) h += nutChac('tool capnhat ' + GOI.map(function (g) { return g[0] + ':' + g[2]; }).join(','), 'Cài các gói này', '', k);
    h += xem;
    if (CU.length) {                                // ban cu: 1 o chon + 1 nut, nhieu tool cung khong dai them
      var c = CU[CUCHON] || CU[0];
      h += '<select id="cuChon"' + k + '>' + CU.map(function (x, i) { return '<option value="' + i + '"' + (x === c ? ' selected' : '') + '>' + ten(x[0]) + '</option>'; }).join('') + '</select>' +
        nutChac('tool quaylai ' + c[0] + ':' + c[2], 'Quay về L' + c[2], 'đang L' + c[1] + ', cất ' + c[3].slice(6) + '/' + c[3].slice(4, 6), k).replace('data-n="', 'data-n="' + ten(c[0]) + ': ');
    }
    return h;
  }
  function ve() {
    var k = BAN ? ' disabled' : '', cl = TT.claude, h = '';
    var o = [['claude', 'Claude']].concat(DS, [['cap_nhat', 'Cập nhật tool']]), t0 = null;
    o.forEach(function (t) {                        // 9 o xep 3 x 3; nut cua o dang chon hien o khung co dinh ben duoi
      var m = TT[t[0]], lop = m === 1 ? ' m' : '', phu = m === undefined ? 'Chưa rõ' : m ? 'Đang mở' : 'Đang đóng';
      if (t[0] === 'claude') { phu = cl === undefined ? 'Chưa rõ' : cl === 1 ? 'Đang chạy' : cl === 2 ? 'Mất nối' : 'Đang tắt'; if (cl === 2) lop = ' v'; if (sapHet()) { lop = ' v'; phu = TT.han === 'mat' ? 'Hết đăng nhập' : 'Sắp hết hạn'; } }
      if (tienDo(t[0])) { var d = tienDo(t[0]); if (d.tt === 'chay') { lop = ' c'; phu = d.pt >= 0 ? 'Đang chạy ' + d.pt + '%' : 'Đang chạy'; } else if (m && d.tt === 'cho') phu = 'Chờ máy rảnh'; else if (d.tt === 'loi' || d.tt === 'mat') { lop += ' l'; phu = d.tt === 'mat' ? 'Mất tín hiệu' : 'Dừng vì lỗi'; } }
      if (t[0] === 'cap_nhat') phu = GOI ? (GOI.length ? GOI.length + ' gói mới' : 'Không có gói') : 'Gói mới, bản cũ';
      if (CHON === t[0]) t0 = t;
      h += '<button class="t' + lop + (CHON === t[0] ? ' x' : '') + '" data-o="' + t[0] + '">' + t[1] + '<small>' + (t[0] === 'cap_nhat' ? '' : '<i></i>') + phu + '</small></button>';
    });
    h += '<div class="b">' + (HOI ? bangHoi('') : !t0 ? '<div class="g">Chạm một ô để hiện nút</div>' : '<h3>' + t0[1] + '<span>' + chuTD(t0[0]) + '</span></h3>' + (t0[0] === 'claude' ? bangClaude(k) : t0[0] === 'cap_nhat' ? bangCN(k) : bang(t0, k))) + '</div>';
    $('dsTool').innerHTML = h;
  }
  function nd(s) { return s.slice(8) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4); }
  function bangHoi(k) {                             // tool dang hoi: nut tra loi + dem nguoc, thay cho khung nut
    var md = HOI.nut.filter(function (n) { return n[0] === HOI.md; })[0], con = Math.max(0, Math.ceil((HOI.het - Date.now()) / 1000));
    return '<h3>' + chu(HOI.ten) + ' đang hỏi</h3><p class="p">' + chu(HOI.chu) + '</p>' +
      HOI.nut.map(function (n, i) { return '<button class="' + (n[0] === HOI.md ? 'mo' : '') + (HOI.nut.length % 2 && !i ? ' r' : '') + '" data-l="tool traloi ' + HOI.so + ' ' + n[0] + '"' + k + '>' + chu(n[1]) + '</button>'; }).join('') +
      '<p class="p">Tự chọn <b>' + chu(md ? md[1] : '') + '</b> sau <b id="dem">' + con + '</b> giây.</p>';
  }
  setInterval(function () { if (HOI && $('dem')) $('dem').textContent = Math.max(0, Math.ceil((HOI.het - Date.now()) / 1000)); }, 500);
  function xong(lop, dau, than) { BAN = false; hien(lop, dau, than); ve(); }

  function hoc(s) {                                 // -> phan chu, da bo [tt ...]
    var m = /\[tt ([^\]]*)\]/.exec(s);
    if (m) TD = {};
    if (m) m[1].split(' ').forEach(function (x) { var p = x.split('='); if (/^td_/.test(p[0])) { TD[p[0].slice(3)] = p[1]; return; } TT[p[0]] = p[0] === 'han' ? p[1] : parseInt(p[1], 10); });
    var g = /\[goi ([^\]]*)\] \[cu ([^\]]*)\]/.exec(s), tach = function (x) { return x ? x.split(',').map(function (y) { return y.split(':'); }) : []; };
    if (g) { GOI = tach(g[1]); CU = tach(g[2]); }
    return s.replace(/\s*\[(tt|goi|cu) [^\]]*\]/g, '');
  }
  function doc(luot) {
    if (luot !== LUOT) return;
    var url = CF ? CF_GOC + '/tl?c=' + CF + '&since=' + MOC : GOC + KENH + '-tl/json?poll=1&since=' + MOC;
    xhr('GET', url, null, function (t) {
      if (luot !== LUOT) return;
      var tin = [], cho = '', kq = '', hoiTin = '';
      try {
        if (CF) tin = JSON.parse(t).tin.map(function (m) { return m.noidung; });
        else t.split('\n').forEach(function (d) { if (d) { var m = JSON.parse(d); if (m.event === 'message') tin.push(m.message); } });
      } catch (e) {}
      tin.forEach(function (s) {
        s = s.replace(/^\d\d:\d\d\s+/, '');
        if (/^TOOL CHO: /.test(s)) cho = s.slice(10); else if (/^TOOL HOI: /.test(s)) hoiTin = s; else if (/^TOOL (OK|LOI)/.test(s) || (/^TOOL TT/.test(s) && doc.hoiTT)) { kq = s; hoiTin = ''; }
      });
      if (hoiTin && !kq) {                          // hoi: hien nut, van nghe tiep de nhan ket qua tu bam khi het gio
        var q = null; try { q = JSON.parse(hoc(hoiTin).slice(10)); } catch (e) {}
        if (q && (!HOI || HOI.so !== q.so) && doc.daHoi !== q.so) {
          doc.daHoi = q.so; HOI = q; HOI.het = Date.now() + q.giay * 1000; HAN = Date.now() + 200000;
          hien('cho', q.ten + ' đang hỏi', 'Chọn ở khung dưới'); ve();
        }
        if (Date.now() < HAN) { setTimeout(function () { doc(luot); }, 2000); return; }
        HOI = null; xong('loi', 'Chưa thấy kết quả', 'Chạm để hỏi lại máy.'); return;
      }
      if (kq) {
        HOI = null;
        var c = hoc(kq);
        if (/^TOOL TT/.test(c)) {
          var n = DS.filter(function (x) { return TT[x[0]]; }).length;
          xong('ok', 'Máy đang bật', n + '/' + DS.length + ' tool đang mở');
        } else if (/^TOOL OK/.test(c)) xong('ok', 'Xong', c.replace(/^TOOL OK:\s*/, ''));
        else xong('loi', 'Chưa làm được', c.replace(/^TOOL LOI:\s*/, ''));
        return;
      }
      if (cho) { if (!doc.daCho) { doc.daCho = true; HAN = Date.now() + (/^Đang (cập nhật|quay lại)/.test(cho) ? 1500000 : /^Đang dọn máy/.test(cho) ? 330000 : 200000); } hien('cho', cho, 'Chờ máy báo kết quả'); }
      if (Date.now() < HAN) { setTimeout(function () { doc(luot); }, 2000); return; }
      if (cho) xong('loi', 'Chưa thấy kết quả', 'Máy đã nhận lệnh nhưng chưa báo xong. Chạm để hỏi lại.');
      else xong('loi', 'Máy không trả lời', 'Máy đã tắt, mất mạng, hoặc chưa cài bản có tab Tool.');
    }, function (e) {
      if (luot !== LUOT) return;
      if (Date.now() < HAN) setTimeout(function () { doc(luot); }, 4000); else { HOI = null; xong('loi', 'Chưa đọc được', e); }
    });
  }
  function gui(lenh) {
    if (BAN && !HOI) return;
    CHAC = ''; if (/^tool (capnhat|quaylai)/.test(lenh)) GOI = null;      // xong phai xem lai danh sach
    HOI = null; BAN = true; LUOT++; doc.daCho = false; doc.daHoi = 0; doc.hoiTT = lenh === 'tool'; HAN = Date.now() + 20000;
    var luot = LUOT;
    MOC = CF ? 0 : Math.floor(Date.now() / 1000) - 3;
    hien('cho', lenh === 'tool' ? 'Đang hỏi máy…' : 'Đang gửi lệnh…'); ve();
    xhr('POST', CF ? CF_GOC + '/lenh?c=' + CF : GOC + KENH, lenh, function (t) {
      if (CF) { try { MOC = JSON.parse(t).id || 0; } catch (e) {} }
      setTimeout(function () { doc(luot); }, 1500);
    }, function (e) { xong('loi', 'Chưa gửi được', e); });
  }
  // tu hoi lai moi 30 giay khi dang xem tab Tool va co viec dang chay; khong khoa nut, khong doi o tren cung
  function tuHoi() {
    var chay = Object.keys(TD).some(function (m) { return /^(chay|cho|mat)/.test(TD[m]); }), a = document.activeElement;
    if (BAN || HOI || CHAC || !chay || document.hidden || $('trangTool').style.display === 'none' || (a && /^(INPUT|SELECT)$/.test(a.tagName))) return;
    if (Date.now() - IM < 29000) return;
    IM = Date.now(); var luot = LUOT, lan = 0, moc = Math.floor(Date.now() / 1000) - 3;
    function nghe() {
      if (luot !== LUOT || ++lan > 6) return;       // chi vua bam nut khac: thoi, nhuong lenh do
      xhr('GET', CF ? CF_GOC + '/tl?c=' + CF + '&since=' + moc : GOC + KENH + '-tl/json?poll=1&since=' + moc, null, function (t) {
        if (luot !== LUOT) return;
        var kq = '';
        try {
          (CF ? JSON.parse(t).tin.map(function (m) { return m.noidung; }) : t.split('\n').filter(Boolean).map(function (d) { return JSON.parse(d).message || ''; })).forEach(function (s) {
            s = s.replace(/^\d\d:\d\d\s+/, ''); if (/^TOOL TT/.test(s)) kq = s;
          });
        } catch (e) {}
        if (kq) { hoc(kq); a = document.activeElement; if (!CHAC && !(a && /^(INPUT|SELECT)$/.test(a.tagName))) ve(); } else setTimeout(nghe, 2500);
      }, function () {});
    }
    xhr('POST', CF ? CF_GOC + '/lenh?c=' + CF : GOC + KENH, 'tool', function (t) {
      if (CF) { try { moc = JSON.parse(t).id || 0; } catch (e) {} }
      setTimeout(nghe, 2500);
    }, function () {});
  }
  setInterval(tuHoi, 5000);
  function chon(tool) {
    $('trangTool').style.display = tool ? '' : 'none'; $('trangMay').style.display = tool ? 'none' : '';
    $('tabTool').className = tool ? 'chon' : ''; $('tabMay').className = tool ? '' : 'chon'; $('loi').innerHTML = '';
    if (tool && !DA_HOI) { DA_HOI = true; gui('tool'); }
  }
  $('trangTool').innerHTML = '<button id="tk"></button><div id="dsTool"></div>';
  $('trangTool').onclick = function (e) {
    var b = e.target; while (b && b !== this && b.tagName !== 'BUTTON') b = b.parentNode;
    if (!b || b === this || b.disabled) return;
    if (b.id === 'tk') { gui('tool'); return; }
    var oo = b.getAttribute('data-o');
    if (oo) {
      CHON = oo; CHAC = ''; ve();
      if (CHON === 'cap_nhat' && !GOI) gui('tool goi');
      return;
    }
    if (b.getAttribute('data-k')) {
      if (!TU || !DEN || TU > DEN) { hien('loi', 'Chưa gửi', 'Chọn từ ngày trước hoặc bằng đến ngày.'); return; }
      gui('tool viec zalo_inbox khoang ' + TU + ' ' + DEN); return;
    }
    var c = b.getAttribute('data-c');
    if (c) {
      if (CHAC !== c) { CHAC = c; ve(); return; }
      if (confirm(b.getAttribute('data-n') + '?\nCác tool đang mở trên máy sẽ tự đóng rồi mở lại.')) gui(c); else { CHAC = ''; ve(); }
      return;
    }
    var hoi = b.getAttribute('data-h');
    if (!hoi || confirm(hoi)) gui(b.getAttribute('data-l'));
  };
  $('trangTool').addEventListener('change', function (e) { var i = e.target.id; if ((i === 'zTu' || i === 'zDen') && e.target.value) { if (i === 'zTu') TU = e.target.value; else DEN = e.target.value; e.target.parentNode.firstChild.textContent = nd(e.target.value); } if (e.target.id === 'cuChon') { CUCHON = +e.target.value; CHAC = ''; ve(); } });
  $('tabMay').onclick = function () { chon(false); }; $('tabTool').onclick = function () { chon(true); };
  hien('', 'Chưa hỏi máy'); ve(); $('tab').style.display = ''; $('tieude').style.display = 'none'; $('tabMay').innerHTML = 'Máy thư ký'; document.body.style.paddingBottom = '12px';
})();
