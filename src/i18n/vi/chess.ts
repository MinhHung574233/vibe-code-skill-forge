/** Vietnamese strings: chess. Key = the exact English source string. */
export const chess: Record<string, string> = {
  // ---- screens ---------------------------------------------------------------------------------
  Chess: 'Cờ vua',
  Practice: 'Luyện tập',
  Play: 'Chơi',
  Puzzles: 'Thế cờ',
  Openings: 'Khai cuộc',
  Lines: 'Các biến',
  Train: 'Rèn luyện',
  'Game in progress': 'Ván đang chơi',
  '{level} engine, you play {color}, {n} moves played.':
    'Máy mức {level}, bạn chơi quân {color}, đã đi {n} nước.',
  'Resume game': 'Tiếp tục ván',
  'Puzzle rating': 'Điểm hạng thế cờ',
  '{n} rated': '{n} lần tính điểm',
  'Play rating': 'Điểm hạng khi chơi',
  '{n} rated games': '{n} ván tính điểm',
  'Puzzles solved': 'Thế cờ đã giải',
  'Puzzle streak': 'Chuỗi thế cờ',
  day: 'ngày',
  days: 'ngày',
  'SkillForge ratings are only comparable with themselves. They are not FIDE or online ratings.':
    'Điểm hạng của SkillForge chỉ so sánh được với chính nó. Đây không phải điểm hạng FIDE hay điểm hạng trực tuyến.',
  'Record against the engine: {wins} won, {draws} drawn, {losses} lost.':
    'Thành tích với máy: thắng {wins}, hòa {draws}, thua {losses}.',
  '{n} tactics, picked near your rating': '{n} bài chiến thuật, chọn gần với điểm hạng của bạn',
  'Play the engine': 'Chơi với máy',
  'Three levels, coach mode, undo and resign': 'Ba mức, có chế độ hướng dẫn, hoàn tác và xin thua',
  '{n} lines to drill': '{n} biến để luyện',

  // ---- play ------------------------------------------------------------------------------------
  'New game': 'Ván mới',
  'Engine level': 'Mức của máy',
  Easy: 'Dễ',
  Medium: 'Trung bình',
  Hard: 'Khó',
  'Looks two moves ahead and sometimes plays a slightly weaker move. Good for learning.':
    'Nhìn trước hai nước và đôi khi đi một nước hơi yếu. Phù hợp để học.',
  'Searches several moves deep for up to 0.7 seconds a move. Punishes simple blunders.':
    'Tính sâu vài nước, tối đa 0,7 giây mỗi nước. Trừng phạt những sai lầm đơn giản.',
  'Searches as deep as it can in 1.4 seconds a move. It is a hobby-grade engine, not a master.':
    'Tính sâu hết mức có thể trong 1,4 giây mỗi nước. Đây chỉ là máy cờ nghiệp dư, không phải kiện tướng.',
  'You play': 'Bạn chơi quân',
  'Your colour': 'Màu quân của bạn',
  White: 'Trắng',
  Black: 'Đen',
  Random: 'Ngẫu nhiên',
  'Start game': 'Bắt đầu ván',
  'The engine runs on this device, so it works offline. Finished games with at least {n} of your moves change your play rating and earn XP.':
    'Máy cờ chạy ngay trên thiết bị này nên dùng được khi không có mạng. Ván đã kết thúc có ít nhất {n} nước đi của bạn sẽ thay đổi điểm hạng khi chơi và nhận XP.',
  'Replace the game in progress?': 'Thay thế ván đang chơi?',
  'Starting a new game discards the unfinished one. It will not be rated.':
    'Bắt đầu ván mới sẽ bỏ ván chưa xong. Ván đó sẽ không được tính điểm.',
  'Start new game': 'Bắt đầu ván mới',
  'The game could not be saved. Check storage space in Settings and try again.':
    'Không thể lưu ván cờ. Hãy kiểm tra dung lượng lưu trữ trong Cài đặt rồi thử lại.',
  'The engine stopped unexpectedly. Resign or start a new game.':
    'Máy cờ bị dừng đột ngột. Hãy xin thua hoặc bắt đầu ván mới.',
  'Your move': 'Đến lượt bạn',
  'Engine is thinking…': 'Máy đang suy nghĩ…',
  'Check. Your move': 'Chiếu. Đến lượt bạn',
  'Check. Engine to move': 'Chiếu. Đến lượt máy',
  '{level} engine · you play {color}': 'Máy mức {level} · bạn chơi quân {color}',
  Material: 'Chênh lệch quân',
  Even: 'Cân bằng',
  'Game board': 'Bàn cờ ván chơi',
  'You won': 'Bạn đã thắng',
  'You lost': 'Bạn đã thua',
  Draw: 'Hòa',
  'by resignation': 'do xin thua',
  'by checkmate': 'bằng chiếu hết',
  'by stalemate': 'do hòa cờ (hết nước đi)',
  'by threefold repetition': 'do lặp lại thế cờ ba lần',
  'by fifty-move rule': 'theo luật 50 nước',
  'by insufficient material': 'do không đủ quân để chiếu hết',
  'by {reason}': 'bởi {reason}',
  'Play rating {value} ({delta})': 'Điểm hạng khi chơi {value} ({delta})',
  'Not rated: games need at least {n} of your moves.':
    'Không tính điểm: ván cần có ít nhất {n} nước đi của bạn.',
  Moves: 'Các nước đi',
  'No moves yet': 'Chưa có nước đi',
  Undo: 'Hoàn tác',
  Resign: 'Xin thua',
  'Resign this game?': 'Xin thua ván này?',
  'It counts as a loss.': 'Ván này sẽ tính là thua.',
  'Promote pawn to': 'Phong cấp tốt thành',
  Queen: 'Hậu',
  Rook: 'Xe',
  Bishop: 'Tượng',
  Knight: 'Mã',

  // ---- board (spoken names) --------------------------------------------------------------------
  '{square}, white pawn': '{square}, tốt trắng',
  '{square}, white knight': '{square}, mã trắng',
  '{square}, white bishop': '{square}, tượng trắng',
  '{square}, white rook': '{square}, xe trắng',
  '{square}, white queen': '{square}, hậu trắng',
  '{square}, white king': '{square}, vua trắng',
  '{square}, black pawn': '{square}, tốt đen',
  '{square}, black knight': '{square}, mã đen',
  '{square}, black bishop': '{square}, tượng đen',
  '{square}, black rook': '{square}, xe đen',
  '{square}, black queen': '{square}, hậu đen',
  '{square}, black king': '{square}, vua đen',
  '{square}, empty': '{square}, ô trống',
  selected: 'đã chọn',
  capture: 'bắt quân',
  'legal move': 'nước đi hợp lệ',
  'king in check': 'vua đang bị chiếu',
  hint: 'gợi ý',
  'Chess board': 'Bàn cờ',

  // ---- puzzles ---------------------------------------------------------------------------------
  'Solved! Well spotted.': 'Đã giải! Bạn nhìn ra rất tốt.',
  'Solved. Try the next one without help.': 'Đã giải. Hãy thử bài tiếp theo mà không cần trợ giúp.',
  'That is not the move. Try again.': 'Đó chưa phải nước đúng. Hãy thử lại.',
  'Correct. Keep going.': 'Chính xác. Tiếp tục nào.',
  'Here is the solution. It will not count as solved.':
    'Đây là đáp án. Bài này sẽ không được tính là đã giải.',
  'find mate in {n}': 'tìm nước chiếu hết trong {n} nước',
  'win material': 'thắng quân',
  '{color} to move: {goal}': '{color} đi: {goal}',
  'Difficulty {n}': 'Độ khó {n}',
  'Your rating': 'Điểm hạng của bạn',
  'Puzzle board': 'Bàn cờ thế cờ',
  'Practice, no XP': 'Luyện tập, không có XP',
  'The idea wins {gain} pawns of material once the opponent has replied.':
    'Ý tưởng này thắng được quân trị giá {gain} tốt sau khi đối thủ đáp lại.',
  'Next puzzle': 'Thế cờ tiếp theo',
  Hint: 'Gợi ý',
  'More hint': 'Gợi ý thêm',
  'Show solution': 'Xem đáp án',
  'Hints and a shown solution count against the first attempt at a puzzle.':
    'Gợi ý và đáp án đã xem sẽ bị tính vào lần thử đầu tiên của thế cờ.',
  'Mate in 1': 'Chiếu hết trong 1 nước',
  'Mate in 2': 'Chiếu hết trong 2 nước',
  'Mate in 3': 'Chiếu hết trong 3 nước',
  'Back rank': 'Hàng cuối',
  'Smothered mate': 'Chiếu hết ngạt',
  'Arabian mate': 'Chiếu hết kiểu Ả Rập',
  'Ladder mate': 'Chiếu hết bậc thang',
  Battery: 'Bộ đôi quân (battery)',
  Fork: 'Đòn đôi',
  Pin: 'Ghim',
  Skewer: 'Xiên',
  'Hanging piece': 'Quân bị treo',
  'Discovered attack': 'Tấn công lộ (discovered attack)',

  // ---- openings screens ------------------------------------------------------------------------
  'Play the main line move by move. The app plays the other side and tells you when you leave the book.':
    'Đi theo biến chính từng nước một. Ứng dụng đi bên còn lại và báo khi bạn đi ra ngoài sách khai cuộc.',
  'Sound, commonly played lines, not a complete repertoire.':
    'Các biến vững, được chơi phổ biến, không phải bộ khai cuộc đầy đủ.',
  '{eco} · you play {color} · {n} moves': '{eco} · bạn chơi quân {color} · {n} nước',
  '{eco} · you play {color}': '{eco} · bạn chơi quân {color}',
  'That is not the book move here. Try again, or use a hint.':
    'Đây không phải nước trong sách khai cuộc. Hãy thử lại hoặc dùng gợi ý.',
  'Shown from the book. Play it next time without help.':
    'Nước này lấy từ sách khai cuộc. Lần sau hãy tự đi không cần trợ giúp.',
  'Line complete': 'Hoàn thành biến',
  'Your move {done} of {total}': 'Nước của bạn {done}/{total}',
  'Opponent is moving…': 'Đối thủ đang đi…',
  'Opening board': 'Bàn cờ khai cuộc',
  'Moves so far': 'Các nước đã đi',
  'No mistakes or hints. Nicely drilled.': 'Không sai lầm, không gợi ý. Luyện rất tốt.',
  '{n} slip or hint this time. Run it again to make it automatic.':
    '{n} lần sai hoặc dùng gợi ý lần này. Hãy luyện lại để đi thật tự nhiên.',
  '{n} slips or hints this time. Run it again to make it automatic.':
    '{n} lần sai hoặc dùng gợi ý lần này. Hãy luyện lại để đi thật tự nhiên.',
  'Drill again': 'Luyện lại',
  'Show move': 'Xem nước đi',
  'The ideas': 'Các ý tưởng',

  // ---- opening: Italian Game -------------------------------------------------------------------
  'Italian Game (Giuoco Pianissimo)': 'Khai cuộc Ý (Giuoco Pianissimo)',
  'A calm, classical plan: develop quickly, castle, and prepare a central break with d4.':
    'Kế hoạch điềm tĩnh, cổ điển: triển khai quân nhanh, nhập thành và chuẩn bị đột phá trung tâm bằng d4.',
  'The bishop on c4 eyes f7, Black’s weakest square.':
    'Tượng ở c4 nhắm vào f7, ô yếu nhất của Đen.',
  'c3 and d3 build a solid centre; d4 comes later when it is prepared.':
    'c3 và d3 tạo trung tâm vững chắc; d4 sẽ đến sau khi đã chuẩn bị xong.',
  'Castle early and keep the e4 pawn protected with Re1.':
    'Nhập thành sớm và giữ tốt e4 được bảo vệ bằng Re1.',
  'Claim the centre and open lines for the bishop and queen.':
    'Chiếm trung tâm và mở đường cho tượng và hậu.',
  'Attack e5 while developing a knight.': 'Tấn công e5 đồng thời triển khai một mã.',
  'Aim at f7, which only the king defends.': 'Nhắm vào f7, ô chỉ có vua bảo vệ.',
  'Prepare d4 to build a strong pawn centre.': 'Chuẩn bị d4 để xây dựng trung tâm tốt vững mạnh.',
  'The quiet version: keep the centre solid and manoeuvre.':
    'Phiên bản điềm tĩnh: giữ trung tâm vững và cơ động quân.',
  'Castle early; the king is safer and the rook joins the game.':
    'Nhập thành sớm; vua an toàn hơn và xe tham gia ván cờ.',
  'Protects e4 and watches the e-file.': 'Bảo vệ e4 và kiểm soát cột e.',
  'Keep the bishop on the a2-g8 diagonal, out of reach of ...b5.':
    'Giữ tượng trên đường chéo a2-g8, ngoài tầm của ...b5.',
  'Stops ...Bg4, which would pin the knight on f3.': 'Ngăn ...Bg4, nước sẽ ghim mã ở f3.',
  'The knight heads for f1 and g3 or for c4.': 'Mã hướng tới f1 rồi g3, hoặc tới c4.',

  // ---- opening: Ruy Lopez ----------------------------------------------------------------------
  'Ruy Lopez (Closed, Chigorin)': 'Ruy Lopez (Thế đóng, Chigorin)',
  'White pressures the knight that guards e5 and builds slowly for a central break.':
    'Trắng gây sức ép lên mã bảo vệ e5 và xây dựng từ từ để đột phá trung tâm.',
  'Bb5 attacks the defender of e5; the threat is rarely carried out, the pressure is the point.':
    'Bb5 tấn công quân bảo vệ e5; đe dọa này hiếm khi được thực hiện, mục đích chính là tạo sức ép.',
  'Re1 supports e4, so ...Nxe4 is never a free pawn.':
    'Re1 bảo vệ e4, nên ...Nxe4 không bao giờ là ăn tốt miễn phí.',
  'c3 and d4 are the plan; the bishop retreats to c2 or b3 and keeps its diagonal.':
    'Kế hoạch là c3 và d4; tượng lùi về c2 hoặc b3 và giữ đường chéo của mình.',
  'Pressure on the knight that defends e5.': 'Gây sức ép lên mã đang bảo vệ e5.',
  'Keep the tension; there is no need to trade the bishop yet.':
    'Giữ căng thẳng; chưa cần đổi tượng lúc này.',
  'Protects e4 so that ...Nxe4 is no longer a threat.':
    'Bảo vệ e4 để ...Nxe4 không còn là mối đe dọa.',
  'The bishop keeps its long-term diagonal toward f7.': 'Tượng giữ đường chéo lâu dài hướng về f7.',
  'Prepare d4 and give the bishop a retreat on c2.': 'Chuẩn bị d4 và tạo chỗ lùi c2 cho tượng.',
  'Takes g4 away from Black’s bishop before the centre opens.':
    'Lấy ô g4 khỏi tượng của Đen trước khi trung tâm được mở.',
  'The central break White has been preparing.': 'Cú đột phá trung tâm mà Trắng đã chuẩn bị.',

  // ---- opening: Queen’s Gambit Declined --------------------------------------------------------
  'Queen’s Gambit Declined': 'Gambit Hậu từ chối (Queen’s Gambit Declined)',
  'White offers a c-pawn to pull Black’s centre pawn away, then builds pressure on d5.':
    'Trắng đưa tốt c ra để kéo tốt trung tâm của Đen đi chỗ khác, rồi tạo sức ép lên d5.',
  'The “gambit” is not a real sacrifice: after ...dxc4 White regains the pawn with Bxc4.':
    'Gambit này không phải hy sinh thật: sau ...dxc4 Trắng lấy lại tốt bằng Bxc4.',
  'Nc3 and Bg5 pile pressure on d5 and pin the knight on f6.':
    'Nc3 và Bg5 dồn sức ép lên d5 và ghim mã ở f6.',
  'The rook comes to the half-open c-file once Black plays ...c6.':
    'Xe đến cột c nửa mở khi Đen đi ...c6.',
  'Take space in the centre; the pawn is protected by the queen.':
    'Chiếm không gian ở trung tâm; tốt được hậu bảo vệ.',
  'Challenge d5 and fight for the centre.': 'Thách thức d5 và tranh giành trung tâm.',
  'Pin the f6 knight against the queen and add pressure on d5.':
    'Ghim mã f6 với hậu và tăng sức ép lên d5.',
  'Solid: supports d4 and opens the bishop on f1.':
    'Vững chắc: bảo vệ d4 và mở đường cho tượng ở f1.',
  'Rook to the c-file, where the play will be.': 'Xe lên cột c, nơi cuộc chơi sẽ diễn ra.',
  'The pawn is regained and White’s pieces are active.':
    'Đã lấy lại tốt và quân Trắng hoạt động tích cực.',
  'Trade the bishop that was cramping Black’s position.': 'Đổi tượng đang bó hẹp thế cờ của Đen.',

  // ---- opening: London System ------------------------------------------------------------------
  'London System': 'Hệ thống London',
  'A set-up you can play against almost anything: bishop out, solid pawns, simple plans.':
    'Một thế trận có thể chơi chống lại hầu như mọi cách: đưa tượng ra, tốt vững chắc, kế hoạch đơn giản.',
  'Develop the dark-squared bishop to f4 before closing the diagonal with e3.':
    'Đưa tượng ô đen ra f4 trước khi đóng đường chéo bằng e3.',
  'c3 and Nbd2 make a compact structure; Ne5 is the favourite outpost.':
    'c3 và Nbd2 tạo thế trận gọn chắc; Ne5 là tiền đồn được ưa thích.',
  'If Black attacks the bishop, retreat it to g3 instead of giving it up.':
    'Nếu Đen tấn công tượng, hãy lùi nó về g3 thay vì bỏ nó.',
  'Get the bishop outside the pawn chain before playing e3.':
    'Đưa tượng ra ngoài chuỗi tốt trước khi đi e3.',
  'Support d4 against ...c5 and ...Nc6 pressure.': 'Bảo vệ d4 trước sức ép của ...c5 và ...Nc6.',
  'Keeps the c-pawn on c3 and prepares Ngf3.': 'Giữ tốt c ở c3 và chuẩn bị Ngf3.',
  'Offer a trade only on your terms; the bishop stays on the diagonal.':
    'Chỉ đề nghị đổi quân theo điều kiện của bạn; tượng vẫn ở trên đường chéo.',
  'A strong outpost, supported by the d4 pawn.': 'Một tiền đồn mạnh, được tốt d4 hỗ trợ.',
  'Bolster the knight and claim more space.': 'Củng cố mã và chiếm thêm không gian.',

  // ---- opening: English Opening ----------------------------------------------------------------
  'English Opening (Reversed Sicilian)': 'Khai cuộc Anh (Sicilian đảo ngược)',
  'White plays a flank pawn first and fights for the centre from the side.':
    'Trắng đi tốt cánh trước và tranh trung tâm từ bên cạnh.',
  'c4 controls d5 without committing a centre pawn.':
    'c4 kiểm soát d5 mà không phải dùng tốt trung tâm.',
  'After ...e5 this is a Sicilian with an extra tempo for White.':
    'Sau ...e5, đây là thế Sicilian với thêm một nhịp cho Trắng.',
  'A kingside fianchetto with g3 and Bg2 keeps the king safe and the long diagonal open.':
    'Fianchetto cánh vua với g3 và Bg2 giữ vua an toàn và đường chéo dài luôn mở.',
  'Control d5 from the flank.': 'Kiểm soát d5 từ cánh.',
  'Prepare the fianchetto: the bishop will aim at the queenside.':
    'Chuẩn bị fianchetto: tượng sẽ nhắm về cánh hậu.',
  'Pressure on d5 and the long diagonal.': 'Gây sức ép lên d5 và đường chéo dài.',
  'Prepare b4 and take b4 away from Black’s pieces.':
    'Chuẩn bị b4 và không cho quân Đen dùng ô b4.',
  'Expand on the queenside.': 'Mở rộng ở cánh hậu.',

  // ---- opening: Sicilian Najdorf ---------------------------------------------------------------
  'Sicilian Defence, Najdorf': 'Phòng thủ Sicilian, biến Najdorf',
  'Black fights for the centre with a flank pawn and gets a sharp, unbalanced game.':
    'Đen tranh trung tâm bằng một tốt cánh và có ván cờ sắc bén, mất cân bằng.',
  '...c5 trades a wing pawn for White’s centre pawn, so the structure is asymmetrical.':
    '...c5 đổi một tốt cánh lấy tốt trung tâm của Trắng, nên cấu trúc tốt bất đối xứng.',
  '...a6 is the Najdorf move: it stops Nb5 and Bb5+ and prepares ...b5 or ...e5.':
    '...a6 là nước đặc trưng của Najdorf: ngăn Nb5 và Bb5+ và chuẩn bị ...b5 hoặc ...e5.',
  '...e5 kicks the d4 knight; Black accepts a hole on d5 for a firm centre.':
    '...e5 đuổi mã ở d4; Đen chấp nhận một lỗ hổng ở d5 để có trung tâm vững.',
  'Fight for d4 from the side and unbalance the game.':
    'Tranh d4 từ bên cạnh và làm ván cờ mất cân bằng.',
  'Supports ...Nf6 and ...cxd4 without blocking the bishop.':
    'Hỗ trợ ...Nf6 và ...cxd4 mà không chặn tượng.',
  'Hit the e4 pawn and develop.': 'Tấn công tốt e4 và triển khai quân.',
  'The Najdorf: stops Nb5 and Bb5+, and prepares ...e5 or ...b5.':
    'Najdorf: ngăn Nb5 và Bb5+, đồng thời chuẩn bị ...e5 hoặc ...b5.',
  'Drive the knight away and take space in the centre.':
    'Đuổi mã đi và chiếm không gian ở trung tâm.',
  'Watch d5 and prepare ...Nbd7 and ...Be7.': 'Canh ô d5 và chuẩn bị ...Nbd7 và ...Be7.',
  'Develop the last minor piece; Black is ready for ...b5 and ...Rc8.':
    'Triển khai quân nhẹ cuối cùng; Đen sẵn sàng cho ...b5 và ...Rc8.',

  // ---- opening: French Defence -----------------------------------------------------------------
  'French Defence (Steinitz)': 'Phòng thủ Pháp (Steinitz)',
  'Black builds a solid pawn chain and undermines White’s centre from the base.':
    'Đen xây chuỗi tốt vững chắc và phá trung tâm của Trắng từ gốc.',
  '...d5 challenges e4 at once; the price is a passive bishop on c8.':
    '...d5 thách thức e4 ngay lập tức; cái giá là tượng ở c8 bị thụ động.',
  'After e5 Black attacks the chain at its base with ...c5 and ...Nc6.':
    'Sau e5, Đen tấn công chuỗi tốt tại gốc bằng ...c5 và ...Nc6.',
  '...cxd4 and ...Bc5 give the pieces active squares.':
    '...cxd4 và ...Bc5 mang lại những ô hoạt động cho quân.',
  'Prepare ...d5 with a solid structure.': 'Chuẩn bị ...d5 với cấu trúc vững chắc.',
  'Challenge the centre immediately.': 'Thách thức trung tâm ngay lập tức.',
  'The knight must move; from d7 it also supports ...c5.':
    'Mã phải di chuyển; từ d7 nó cũng hỗ trợ ...c5.',
  'Hit the base of the pawn chain at d4.': 'Đánh vào gốc chuỗi tốt tại d4.',
  'Pressure on the d4 knight and a good diagonal for the bishop.':
    'Gây sức ép lên mã ở d4 và có đường chéo tốt cho tượng.',

  // ---- opening: Caro-Kann ----------------------------------------------------------------------
  'Caro-Kann Defence (Classical)': 'Phòng thủ Caro-Kann (Cổ điển)',
  'Black supports d5 with a pawn and develops the c8 bishop before locking it in.':
    'Đen bảo vệ d5 bằng một tốt và triển khai tượng c8 trước khi bị nhốt lại.',
  '...c6 prepares ...d5 without blocking the c8 bishop, the opening’s main idea.':
    '...c6 chuẩn bị ...d5 mà không chặn tượng c8, đây là ý tưởng chính của khai cuộc.',
  'After ...dxe4 the bishop goes to f5 or g6 outside the pawn chain.':
    'Sau ...dxe4, tượng ra f5 hoặc g6, ngoài chuỗi tốt.',
  'Black ends up with a very solid structure and no weak pawns.':
    'Đen có cấu trúc rất vững chắc và không có tốt yếu.',
  'Prepare ...d5 and keep the light-squared bishop free.':
    'Chuẩn bị ...d5 và giữ tượng ô trắng được tự do.',
  'Develop the bishop outside the pawn chain before ...e6.':
    'Triển khai tượng ra ngoài chuỗi tốt trước ...e6.',
  'Stops Ng5 and makes h7 available to the bishop if White plays h5.':
    'Ngăn Ng5 và dành ô h7 cho tượng nếu Trắng đi h5.',
  'Trade the bishop that eyed Black’s kingside.': 'Đổi tượng đang nhắm vào cánh vua của Đen.',

  // ---- opening: King’s Indian ------------------------------------------------------------------
  'King’s Indian Defence (Classical)': 'Phòng thủ Ấn Độ của Vua (Cổ điển)',
  'Black lets White build a big centre, then attacks it with pieces and pawn breaks.':
    'Đen để Trắng xây trung tâm lớn, rồi tấn công nó bằng quân và các cú đột phá tốt.',
  'The g7 bishop is the key piece; its diagonal grows as the centre closes.':
    'Tượng ở g7 là quân then chốt; đường chéo của nó mở rộng khi trung tâm bị đóng.',
  'After ...e5 and d5 Black plays ...Ne7 and the ...f5 break on the kingside.':
    'Sau ...e5 và d5, Đen đi ...Ne7 và đột phá ...f5 ở cánh vua.',
  'It is a sharp, committal opening: White usually attacks on the queenside.':
    'Đây là khai cuộc sắc bén, đã chọn là phải theo đến cùng: Trắng thường tấn công ở cánh hậu.',
  'Prepare to fianchetto the bishop.': 'Chuẩn bị fianchetto tượng.',
  'Strike at the big centre.': 'Tấn công vào trung tâm lớn.',
  'Reroute the knight toward the kingside break.':
    'Đưa mã sang đường khác, hướng tới cú đột phá ở cánh vua.',
  'The thematic break: Black attacks on the kingside.':
    'Cú đột phá đặc trưng: Đen tấn công ở cánh vua.',

  // ---- opening: Scandinavian -------------------------------------------------------------------
  'Scandinavian Defence': 'Phòng thủ Scandinavian (Bắc Âu)',
  'Black challenges e4 at once and recaptures with the queen.':
    'Đen thách thức e4 ngay lập tức và bắt lại bằng hậu.',
  '...d5 forces matters on move one; after exd5 Qxd5 the queen comes out early.':
    '...d5 buộc ván cờ vào thế căng ngay nước đầu; sau exd5 Qxd5 hậu ra sớm.',
  'Black keeps tempo by moving the queen away from Nc3 to a5.':
    'Đen giữ nhịp bằng cách đưa hậu tránh Nc3 sang a5.',
  'Develop the bishop to f5 before playing ...e6.': 'Đưa tượng ra f5 trước khi đi ...e6.',
  'Challenge the e4 pawn immediately.': 'Thách thức tốt e4 ngay lập tức.',
  'Step off the d-file; from a5 the queen pins the c3 knight against the king’s side.':
    'Rời khỏi cột d; từ a5 hậu ghim mã c3 về phía vua.',
  'Bring the bishop out before closing the diagonal with ...e6.':
    'Đưa tượng ra trước khi đóng đường chéo bằng ...e6.',

  // ---- coach mode ------------------------------------------------------------------------------
  'Coach mode': 'Chế độ hướng dẫn',
  'After each move the engine checks it, explains why it is good or bad, and shows a better move. You can take moves back. Coach games are for learning and do not change your play rating.':
    'Sau mỗi nước đi, máy sẽ kiểm tra, giải thích vì sao nước đó tốt hay chưa tốt và chỉ cho bạn nước đi tốt hơn. Bạn có thể đi lại. Ván có hướng dẫn chỉ để học nên không làm thay đổi điểm hạng khi chơi.',
  Coach: 'Hướng dẫn',
  'Checking your move…': 'Đang kiểm tra nước đi của bạn…',
  'Take the move back, or continue': 'Hãy đi lại nước vừa rồi, hoặc tiếp tục',
  'The coach could not check this move. You can keep playing.':
    'Không kiểm tra được nước đi này. Bạn cứ tiếp tục chơi.',
  'The coach could not find a good move. Try again.': 'Chưa tìm được nước đi tốt. Bạn hãy thử lại.',
  'Coach games are for learning, so they do not change your play rating.':
    'Ván có hướng dẫn chỉ để học nên không làm thay đổi điểm hạng khi chơi.',
  'Show me a good move': 'Cho tôi một nước đi tốt',
  'Take back and try again': 'Đi lại nước này',
  Continue: 'Tiếp tục',
  'Game review': 'Nhìn lại ván cờ',
  'Accuracy: {n}%': 'Độ chính xác: {n}%',
  'Where you lost the most': 'Những nước bạn mất nhiều nhất',
  'Move {n}: you played {played}. A better move was {best}.':
    'Nước thứ {n}: bạn đã đi {played}. Nước tốt hơn là {best}.',
  'Accuracy is SkillForge’s own figure: how close your moves were to the engine’s choice, from 0 to 100. It is not a rating.':
    'Độ chính xác là chỉ số riêng của SkillForge: các nước đi của bạn gần với lựa chọn của máy đến mức nào, từ 0 đến 100. Đây không phải điểm hạng.',
  pawn: 'tốt',
  knight: 'mã',
  bishop: 'tượng',
  rook: 'xe',
  queen: 'hậu',
  king: 'vua',
  'Best move': 'Nước đi hay nhất',
  'Good move': 'Nước đi tốt',
  Inaccuracy: 'Thiếu chính xác',
  Mistake: 'Sai lầm',
  Blunder: 'Sai lầm nặng',
  'This allows mate in {n}. The engine would reply {reply}.':
    'Nước này cho phép chiếu hết sau {n} nước. Máy sẽ đáp lại bằng {reply}.',
  'Your {piece} on {square} can be captured by {reply}.':
    'Quân {piece} của bạn ở {square} có thể bị ăn bằng {reply}.',
  'You missed mate in {n}.': 'Bạn đã bỏ lỡ nước chiếu hết sau {n} nước.',
  'You missed a chance to win a {piece}.': 'Bạn đã bỏ lỡ cơ hội ăn một quân {piece}.',
  'This gives up about {pawns} pawns of advantage compared with {move}.':
    'Nước này làm mất khoảng {pawns} tốt lợi thế so với {move}.',
  '{move} gives mate in {n}.': '{move} chiếu hết sau {n} nước.',
  '{move} gives check and wins a {piece}.': '{move} chiếu tướng và ăn một quân {piece}.',
  '{move} wins a {piece}.': '{move} ăn được một quân {piece}.',
  'In the engine’s main line, {move} comes out about {pawns} pawns ahead.':
    'Theo biến chính của máy, {move} giúp bạn hơn khoảng {pawns} tốt.',
  'The engine agrees with your move.': 'Máy đồng ý với nước đi của bạn.',
  'A solid move. The engine slightly prefers {move}.':
    'Một nước đi chắc chắn. Máy hơi thích {move} hơn.',
  'A better move was {move}.': 'Nước đi tốt hơn là {move}.',
  'Try {move}.': 'Hãy thử {move}.',
  'It is the engine’s top choice in this position.':
    'Đây là lựa chọn hàng đầu của máy ở thế cờ này.',

  // ---- how to beat Hard ------------------------------------------------------------------------
  'How to beat Hard': 'Cách thắng mức Khó',
  'Hard searches up to 12 half-moves ahead and stops after 1.4 seconds. It sees short tactics well, so beat it with sound play and patience.':
    'Mức Khó tìm trước tối đa 12 nửa nước đi (mỗi lượt của một bên là một nửa nước) và dừng sau 1,4 giây. Máy thấy các chiến thuật ngắn rất rõ, nên hãy thắng bằng lối chơi chắc chắn và sự kiên nhẫn.',
  'Before every move, look for pieces that can be captured for free: yours and its.':
    'Trước mỗi nước đi, hãy tìm những quân có thể bị ăn miễn phí: của bạn và của máy.',
  'Play a sound opening. Hard has no opening book, so it can drift into poor positions.':
    'Hãy chơi một khai cuộc chắc chắn. Mức Khó không có sách khai cuộc nên có thể rơi vào thế cờ kém.',
  'When you are ahead in material, trade pieces. Fewer pieces mean fewer tricks.':
    'Khi bạn hơn quân, hãy đổi quân. Càng ít quân thì càng ít cạm bẫy.',
  'Try to reach endgames, especially ones with a passed pawn. Hard has no endgame tables and may play them loosely.':
    'Hãy cố đưa ván cờ về tàn cuộc, nhất là khi có tốt thông. Mức Khó không có bảng tàn cuộc nên có thể chơi chưa chặt.',
  'Closed positions with locked pawns reward long plans, which a fixed-depth search can miss.':
    'Thế cờ đóng với các tốt chặn nhau thưởng cho kế hoạch dài hơi, thứ mà một máy tìm kiếm độ sâu cố định có thể bỏ sót.',
  'Turn on Coach mode and practise on Medium first. Move to Hard when most of your moves are Best or Good.':
    'Hãy bật chế độ hướng dẫn và luyện ở mức Trung bình trước. Khi phần lớn nước đi của bạn là hay nhất hoặc tốt thì hãy chuyển sang mức Khó.',

  // ---- saving a finished game, opening progress ------------------------------------------------
  'Game not saved yet': 'Ván chưa được lưu',
  'This game is over, but its result has not been saved yet.':
    'Ván này đã kết thúc nhưng kết quả chưa được lưu.',
  'Try saving again': 'Thử lưu lại',
  'Discard the unsaved game?': 'Bỏ ván chưa lưu?',
  'Starting a new game discards the finished game that has not been saved. Its result and XP will be lost.':
    'Bắt đầu ván mới sẽ bỏ ván đã kết thúc nhưng chưa lưu. Kết quả và XP của ván đó sẽ mất.',
  'Your result is kept on this device. Try again now, or come back to it later.':
    'Kết quả của bạn vẫn được giữ trên thiết bị này. Hãy thử lại ngay, hoặc quay lại sau.',
  'Completed · {n} run': 'Đã hoàn thành · {n} lượt',
  'Completed · {n} runs': 'Đã hoàn thành · {n} lượt',
  'best: no mistakes': 'tốt nhất: không sai nước nào',
  'best: {n} slip or hint': 'tốt nhất: {n} lần sai hoặc gợi ý',
  'best: {n} slips or hints': 'tốt nhất: {n} lần sai hoặc gợi ý',
  '{done} of {total} lines completed.': 'Đã hoàn thành {done}/{total} biến.',
  'Progress saved on this device.': 'Đã lưu tiến độ trên thiết bị này.',
  'Your progress could not be saved.': 'Không lưu được tiến độ của bạn.',
  'Your puzzle progress could not be loaded. Go back and try again.':
    'Không tải được tiến độ thế cờ của bạn. Hãy quay lại và thử lại.',

  // ---- practice positions, themes, today's practice, play from an opening ----------------------
  'Practice positions': 'Tình huống luyện tập',
  '{n} exercises: checkmates, pawn endings, winning a won game':
    '{n} bài tập: chiếu hết, tàn cuộc tốt, thắng ván cờ đã hơn quân',
  'Short exercises that each teach one skill. Play them out against the engine, with the coach if you want it. Nothing here changes your ratings.':
    'Các bài tập ngắn, mỗi bài dạy một kỹ năng. Bạn chơi tiếp với máy, có thể bật chế độ hướng dẫn nếu muốn. Mục này không làm thay đổi điểm hạng của bạn.',
  '{done} of {total} positions completed.': 'Đã hoàn thành {done}/{total} tình huống.',
  'Completed · best: {n} move': 'Đã hoàn thành · tốt nhất: {n} nước',
  'Completed · best: {n} moves': 'Đã hoàn thành · tốt nhất: {n} nước',
  'Basic checkmates': 'Chiếu hết cơ bản',
  'Pawn endgames': 'Tàn cuộc tốt',
  'Convert an advantage': 'Biến lợi thế thành chiến thắng',
  'Your goal': 'Mục tiêu của bạn',
  'Material lead now: {lead} (goal: {goal}).': 'Hiện bạn hơn quân: {lead} (mục tiêu: {goal}).',
  'You play {color}.': 'Bạn chơi quân {color}.',
  '{used} of {max} moves used': 'Đã đi {used}/{max} nước',
  'Position board': 'Bàn cờ tình huống',
  'Move {n} of {max}': 'Nước {n}/{max}',
  'Goal reached': 'Đạt mục tiêu',
  'Not this time': 'Lần này chưa được',
  'Progress saved on this device. Your best is {n} moves.':
    'Đã lưu tiến độ trên thiết bị này. Kỷ lục của bạn là {n} nước.',
  'Next position': 'Tình huống tiếp theo',
  'Start over': 'Làm lại từ đầu',
  'Try again': 'Thử lại',
  'The coach checks each of your moves and shows a better one when you slip.':
    'Chế độ hướng dẫn kiểm tra từng nước đi của bạn và chỉ ra nước tốt hơn khi bạn đi sai.',
  'A new level applies from the engine’s next move.':
    'Mức mới được áp dụng từ nước đi kế tiếp của máy.',
  'The idea': 'Ý tưởng',
  'The engine stopped unexpectedly. Use Start over to try again.':
    'Máy dừng đột ngột. Hãy chọn “Làm lại từ đầu” để thử lại.',
  'Checkmate the enemy king in at most {n} moves.':
    'Chiếu hết vua đối phương trong tối đa {n} nước.',
  'Promote your pawn and keep the new piece, in at most {n} moves.':
    'Phong cấp quân tốt và giữ được quân mới, trong tối đa {n} nước.',
  'Win material until you are ahead by at least {lead} pawns, in at most {n} moves.':
    'Ăn quân cho đến khi bạn hơn ít nhất {lead} tốt, trong tối đa {n} nước.',
  'Checkmate! You did it in {n} move.': 'Chiếu hết! Bạn đã làm được trong {n} nước.',
  'Checkmate! You did it in {n} moves.': 'Chiếu hết! Bạn đã làm được trong {n} nước.',
  'Your pawn promoted and the new piece is safe. Well done.':
    'Quân tốt của bạn đã phong cấp và quân mới an toàn. Làm tốt lắm.',
  'You are ahead by {lead} pawns. Well done.': 'Bạn đang hơn {lead} tốt. Làm tốt lắm.',
  'You ran out of moves: the goal was not reached in {n} moves.':
    'Bạn đã hết nước đi: chưa đạt mục tiêu trong {n} nước.',
  'The engine checkmated you.': 'Máy đã chiếu hết bạn.',
  'Stalemate: the side to move had no legal move and was not in check, so the game is a draw.':
    'Hòa cờ: bên đến lượt không còn nước đi hợp lệ và không bị chiếu, nên ván cờ hòa.',
  'Draw: neither side has enough pieces left to give checkmate.':
    'Hòa: không bên nào còn đủ quân để chiếu hết.',
  'Draw: the same position came up three times.': 'Hòa: cùng một thế cờ đã lặp lại ba lần.',
  'Draw: 50 moves passed without a capture or a pawn move.':
    'Hòa: đã qua 50 nước mà không có nước ăn quân hay nước đi tốt.',
  'Your pawn was lost, so it can no longer promote.':
    'Quân tốt của bạn đã mất nên không thể phong cấp nữa.',
  'That attempt could not continue.': 'Lượt thử này không thể tiếp tục.',
  'Today’s practice': 'Luyện tập hôm nay',
  'A good place to start: it teaches one skill and takes a few minutes.':
    'Nên bắt đầu từ đây: bài này dạy một kỹ năng và chỉ mất vài phút.',
  'The next position you have not completed yet.': 'Tình huống kế tiếp bạn chưa hoàn thành.',
  'A line you have not finished yet.': 'Một biến bạn chưa hoàn thành.',
  '{theme} puzzles': 'Thế cờ chủ đề {theme}',
  '{solved} of {total} solved so far.': 'Đã giải {solved}/{total}.',
  'Your weakest theme right now.': 'Chủ đề bạn còn yếu nhất hiện nay.',
  'Play a game with the coach': 'Chơi một ván có hướng dẫn',
  'The coach checks each move and shows a better one when you slip.':
    'Chế độ hướng dẫn kiểm tra từng nước đi và chỉ ra nước tốt hơn khi bạn đi sai.',
  'Games put everything you practised to use.': 'Chơi một ván là cách dùng mọi thứ bạn đã luyện.',
  'Play it for real': 'Chơi thật với biến này',
  'Start a game from the position after this line, with the coach on, and play on against the engine.':
    'Bắt đầu ván từ thế cờ sau biến này, bật chế độ hướng dẫn, rồi chơi tiếp với máy.',
  'Play this line against the engine from here': 'Chơi biến này với máy từ thế cờ này',
  'Play this line': 'Chơi biến này',
  'The {name} is played for you first ({n} moves). Then you play on against the engine from that position.':
    '{name} được đi sẵn cho bạn ({n} nước). Sau đó bạn chơi tiếp với máy từ thế cờ đó.',
  Themes: 'Chủ đề',
  'Showing {theme} puzzles only.': 'Chỉ hiển thị thế cờ chủ đề {theme}.',
  'Weakest theme: {theme} ({solved} of {total} solved).':
    'Chủ đề yếu nhất: {theme} (đã giải {solved}/{total}).',
  'You have solved every puzzle. Pick a theme to practise again.':
    'Bạn đã giải hết mọi thế cờ. Hãy chọn một chủ đề để luyện lại.',
  'Practise {theme}': 'Luyện chủ đề {theme}',
  'Puzzle themes': 'Các chủ đề thế cờ',
  'All themes': 'Tất cả chủ đề',
  '{theme} · {solved}/{total}': '{theme} · {solved}/{total}',

  // ---- the positions themselves ----------------------------------------------------------------
  'Mate with two rooks': 'Chiếu hết bằng hai xe',
  'Two rooks can checkmate a bare king without any help from the king: they work like a ladder.':
    'Hai xe có thể chiếu hết một vua trơ trọi mà không cần vua hỗ trợ: chúng phối hợp như những bậc thang.',
  'Use one rook to cut the enemy king off from a whole rank so it cannot cross it.':
    'Dùng một xe chặn vua đối phương khỏi cả một hàng ngang để nó không thể vượt qua.',
  'Check with the other rook on the next rank. The king has to step back.':
    'Dùng xe còn lại chiếu ở hàng kế tiếp. Vua buộc phải lùi.',
  'Repeat, one rook after the other, until the king is on the edge and a rook gives mate.':
    'Lặp lại, lần lượt từng xe, cho đến khi vua bị dồn ra mép bàn cờ và một xe chiếu hết.',
  'Never leave a rook where the king can capture it for free.':
    'Đừng để xe ở nơi vua có thể ăn miễn phí.',
  'Mate with a queen and king': 'Chiếu hết bằng hậu và vua',
  'A queen and king beat a lone king every time. The queen shrinks the space, the king finishes.':
    'Hậu và vua luôn thắng một vua trơ trọi. Hậu thu hẹp không gian, vua hoàn tất nước chiếu hết.',
  'Place the queen a knight’s move away from the enemy king. It takes away squares without giving check.':
    'Đặt hậu cách vua đối phương một nước đi của quân mã. Cách này chặn bớt ô mà không cần chiếu.',
  'Keep shrinking the box the king is in, one step at a time, until it is on the edge.':
    'Cứ thu hẹp dần khoảng không gian của vua, từng bước một, cho đến khi nó bị dồn ra mép bàn cờ.',
  'Bring your own king next to the action, two squares from the enemy king.':
    'Đưa vua của bạn lại gần, cách vua đối phương hai ô.',
  'Give mate with the queen, with your king helping to cover the escape squares.':
    'Chiếu hết bằng hậu, với vua của bạn giúp chặn các ô thoát.',
  'Before every move, check that the enemy king still has a legal move. If it has none and is not in check, the game is a draw (stalemate).':
    'Trước mỗi nước đi, hãy kiểm tra vua đối phương còn nước đi hợp lệ hay không. Nếu nó hết nước đi mà không bị chiếu thì ván cờ hòa (hòa cờ).',
  'Mate with a queen as Black': 'Chiếu hết bằng hậu khi chơi quân Đen',
  'The same queen mate, played with Black. You move first, and your king and queen start at the top of the board.':
    'Vẫn là chiếu hết bằng hậu, nhưng bạn cầm quân Đen. Bạn đi trước, vua và hậu của bạn xuất phát ở phía trên bàn cờ.',
  'The method is exactly the same: the queen keeps the enemy king in a shrinking box.':
    'Cách làm hoàn toàn giống nhau: hậu giữ vua đối phương trong một khoảng không gian ngày càng nhỏ.',
  'Keep the queen a knight’s move away from the king, then bring your king closer.':
    'Giữ hậu cách vua đối phương một nước đi của quân mã, rồi đưa vua của bạn lại gần.',
  'Give mate on the edge with the queen, your king helping to cover the escape squares.':
    'Chiếu hết ở mép bàn cờ bằng hậu, với vua của bạn giúp chặn các ô thoát.',
  'Watch for stalemate: leave the enemy king a legal move until the moment you give mate.':
    'Cẩn thận với thế hòa cờ: hãy để vua đối phương còn một nước đi hợp lệ cho đến khi bạn chiếu hết.',
  'Mate with a rook and king': 'Chiếu hết bằng xe và vua',
  'Rook and king take longer than queen and king, but the method is always the same.':
    'Xe và vua mất nhiều thời gian hơn hậu và vua, nhưng cách làm luôn giống nhau.',
  'Use the rook to cut the enemy king off along a rank or a file, far enough away that it cannot attack the rook.':
    'Dùng xe chặn vua đối phương theo một hàng ngang hoặc một cột, đặt đủ xa để vua không thể tấn công xe.',
  'Walk your king up so that it faces the enemy king with one square between them (the opposition).':
    'Đưa vua của bạn lên để hai vua đối mặt nhau, cách nhau một ô (thế đối vua).',
  'Then check with the rook from a distance. The enemy king has to step back toward the edge.':
    'Sau đó dùng xe chiếu từ xa. Vua đối phương buộc phải lùi về phía mép bàn cờ.',
  'Repeat until the king is on the edge, then give the final check with the rook while your king holds the squares in front of it.':
    'Lặp lại cho đến khi vua bị dồn ra mép, rồi chiếu hết bằng xe trong khi vua của bạn giữ các ô phía trước nó.',
  'Do not leave the rook next to the enemy king unprotected, and watch out for stalemate.':
    'Đừng để xe cạnh vua đối phương mà không có bảo vệ, và cẩn thận với thế hòa cờ.',
  'Mate with two bishops': 'Chiếu hết bằng hai tượng',
  'Two bishops on squares of different colours can checkmate a bare king, but it needs patience.':
    'Hai tượng đi trên các ô khác màu có thể chiếu hết một vua trơ trọi, nhưng cần sự kiên nhẫn.',
  'Keep the bishops side by side on neighbouring diagonals. Together they make a wall the king cannot cross.':
    'Giữ hai tượng cạnh nhau trên các đường chéo liền kề. Cùng nhau chúng tạo thành một bức tường mà vua không thể vượt qua.',
  'Bring your king up behind the wall and push it forward to shrink the space the enemy king has.':
    'Đưa vua của bạn lên sau bức tường và đẩy tiến lên để thu hẹp không gian của vua đối phương.',
  'Drive the enemy king to the edge of the board, where it can be mated.':
    'Dồn vua đối phương ra mép bàn cờ, nơi nó có thể bị chiếu hết.',
  'Use your king to take the squares the bishops do not cover, and keep an eye on stalemate.':
    'Dùng vua của bạn chiếm những ô mà hai tượng không kiểm soát, và để ý thế hòa cờ.',
  'The rule of the square': 'Quy tắc hình vuông',
  'A quick way to see whether a pawn can run to the last rank before the enemy king catches it.':
    'Cách nhanh để biết một quân tốt có chạy tới hàng cuối trước khi vua đối phương bắt kịp hay không.',
  'Imagine a square with the pawn and its promotion square on one side. Here it covers the a to d files, from rank 5 to rank 8.':
    'Hãy hình dung một hình vuông có quân tốt và ô phong cấp ở hai đầu một cạnh. Ở đây hình vuông phủ các cột a đến d, từ hàng 5 đến hàng 8.',
  'When it is your move and the enemy king is outside that square, it can never catch the pawn. Just push it.':
    'Khi đến lượt bạn và vua đối phương nằm ngoài hình vuông đó, nó không bao giờ bắt kịp quân tốt. Cứ đẩy tốt lên.',
  'If the king can step into the square, your pawn can be caught, so you would need your own king to help.':
    'Nếu vua có thể bước vào hình vuông, quân tốt của bạn có thể bị bắt, nên bạn cần vua của mình hỗ trợ.',
  'Once you promote, check that the new queen is not next to the enemy king, which could capture it.':
    'Khi phong cấp, hãy kiểm tra hậu mới không nằm cạnh vua đối phương, vì vua có thể ăn nó.',
  'Reach a key square': 'Chiếm ô then chốt',
  'In king and pawn against king, the attacker wins by getting the king to a key square in front of the pawn.':
    'Trong tàn cuộc vua và tốt đấu vua, bên tấn công thắng bằng cách đưa vua tới một ô then chốt phía trước quân tốt.',
  'For a pawn on the fourth rank, like the one on e4, the key squares are the three squares two ranks in front of it: d6, e6 and f6.':
    'Với quân tốt ở hàng 4 như tốt e4, các ô then chốt là ba ô cách nó hai hàng về phía trước: d6, e6 và f6.',
  'If your king reaches a key square, the pawn will promote whatever the defender does.':
    'Nếu vua của bạn tới được một ô then chốt, quân tốt sẽ phong cấp dù bên phòng thủ làm gì.',
  'So walk your king toward the key squares first. Pushing the pawn too early lets the defender block it.':
    'Vì vậy hãy đưa vua tới các ô then chốt trước. Đẩy tốt quá sớm sẽ để bên phòng thủ chặn nó lại.',
  'Take the opposition': 'Giành thế đối vua',
  'Kings are in opposition when they face each other with one square between them. Whoever has the move loses ground.':
    'Hai vua ở thế đối nhau khi đứng đối mặt, cách nhau một ô. Bên nào đến lượt đi sẽ phải nhường chỗ.',
  'Move your king so that it faces the enemy king with one square between them and it is the enemy’s turn.':
    'Đưa vua của bạn đứng đối mặt vua đối phương, cách một ô, và đến lượt đối phương đi.',
  'Now the enemy king must step aside, and you can step forward to a key square in front of your pawn.':
    'Lúc này vua đối phương phải tránh sang bên, và bạn có thể tiến lên một ô then chốt phía trước quân tốt.',
  'Here Ke5 takes the opposition against the king on e7. Other moves let the defender hold the draw.':
    'Ở đây Ke5 giành thế đối vua với vua ở e7. Các nước khác để bên phòng thủ giữ được hòa.',
  'After your king is in front of the pawn on a key square, push the pawn and promote.':
    'Khi vua của bạn đã ở ô then chốt phía trước quân tốt, hãy đẩy tốt lên và phong cấp.',
  'Rook against pawns': 'Xe đấu với các quân tốt',
  'A rook wins pawns by attacking them along a rank or a file, especially the ones that nothing protects.':
    'Xe ăn tốt bằng cách tấn công chúng dọc theo hàng hoặc cột, nhất là những quân tốt không có gì bảo vệ.',
  'Look for the pawn that nothing protects, and capture it, with check if you can.':
    'Tìm quân tốt không có gì bảo vệ và ăn nó, nếu được thì vừa ăn vừa chiếu.',
  'Attack the next loose pawn straight away. Every pawn you win makes the others weaker.':
    'Tấn công ngay quân tốt lẻ kế tiếp. Mỗi quân tốt bạn ăn được làm các quân còn lại yếu đi.',
  'Keep your king safe, and do not let the rook be trapped by the pawns.':
    'Giữ vua an toàn và đừng để xe bị các quân tốt vây bắt.',
  'A queen up': 'Hơn một hậu',
  'Black starts without a queen. Winning a won game cleanly is a skill of its own.':
    'Quân Đen xuất phát không có hậu. Thắng gọn một ván cờ đã hơn quân là một kỹ năng riêng.',
  'Do not rush. Develop all of your pieces, castle, and keep your king safe.':
    'Đừng vội. Hãy triển khai tất cả quân, nhập thành và giữ vua an toàn.',
  'Trade pieces when you can. With fewer enemy pieces, your extra queen counts for more.':
    'Hãy đổi quân khi có thể. Đối phương càng ít quân thì quân hậu hơn của bạn càng có giá trị.',
  'Check what the engine threatens before every move. A piece left hanging gives the advantage back.':
    'Trước mỗi nước đi, hãy kiểm tra máy đang đe dọa gì. Một quân bị bỏ hở sẽ làm bạn mất lợi thế.',
  'When the enemy king is exposed, use the queen with your other pieces to mate it.':
    'Khi vua đối phương bị hở, hãy dùng hậu phối hợp với các quân khác để chiếu hết.',
  'A queen up as Black': 'Hơn một hậu khi chơi quân Đen',
  'White starts without a queen, and you play Black. The engine moves first.':
    'Quân Trắng xuất phát không có hậu, và bạn chơi quân Đen. Máy đi trước.',
  'Stay calm and develop every piece. You do not need a quick attack.':
    'Hãy bình tĩnh và triển khai mọi quân. Bạn không cần tấn công nhanh.',
  'Trade pieces when you can. The fewer pieces the engine has, the more your queen decides.':
    'Hãy đổi quân khi có thể. Máy càng ít quân thì hậu của bạn càng quyết định ván cờ.',
  'Check what the engine threatens before every move, and never leave a piece hanging.':
    'Trước mỗi nước đi, hãy kiểm tra máy đang đe dọa gì, và đừng bao giờ để quân bị bỏ hở.',
  'When its king is short of defenders, bring the queen and the other pieces in for the mate.':
    'Khi vua của máy thiếu quân bảo vệ, hãy đưa hậu và các quân khác vào để chiếu hết.',
  'A rook up': 'Hơn một xe',
  'Black starts without a rook. The extra rook is worth about five pawns, but it takes careful play to cash in.':
    'Quân Đen xuất phát không có một xe. Quân xe hơn trị giá khoảng năm tốt, nhưng cần chơi cẩn thận mới biến nó thành chiến thắng.',
  'Develop quickly and castle. The extra rook needs open files to be useful.':
    'Hãy triển khai quân nhanh và nhập thành. Quân xe hơn cần có cột mở mới phát huy tác dụng.',
  'Trade pieces rather than pawns. Fewer pieces make an extra rook stronger.':
    'Hãy đổi quân thay vì đổi tốt. Càng ít quân thì quân xe hơn càng mạnh.',
  'Keep every piece protected and check each move for threats before you play it.':
    'Giữ cho mọi quân đều có bảo vệ và kiểm tra các mối đe dọa trước mỗi nước đi.',
  'Open a file for the rooks and go after the enemy king.':
    'Mở một cột cho các xe và tấn công vua đối phương.',
};
