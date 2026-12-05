/** Vietnamese strings: go. Key = the exact English source string. */
export const go: Record<string, string> = {
  // Names and shared words
  Go: 'Cờ vây',
  Practice: 'Luyện tập',
  Black: 'Đen',
  White: 'Trắng',
  'Black (first)': 'Đen (đi trước)',
  Easy: 'Dễ',
  Medium: 'Trung bình',
  Hard: 'Khó',
  Draw: 'Hòa',
  Pass: 'Bỏ lượt',
  pass: 'bỏ lượt',
  Undo: 'Hoàn tác',
  Resign: 'Xin thua',
  Discard: 'Bỏ',
  Stones: 'Quân',
  Territory: 'Lãnh thổ',
  Total: 'Tổng',
  Komi: 'Komi',
  Continue: 'Tiếp tục',
  'Try again': 'Thử lại',
  Solved: 'Đã giải',
  'Loading…': 'Đang tải…',
  You: 'Bạn',
  'The computer': 'Máy',

  // Home
  'Game in progress': 'Ván đang chơi',
  'you are black': 'bạn cầm quân Đen',
  'you are white': 'bạn cầm quân Trắng',
  '{count} moves played': 'đã đi {count} nước',
  'Resume game': 'Tiếp tục ván',
  'Discard it': 'Bỏ ván này',
  'New game': 'Ván mới',
  Board: 'Bàn cờ',
  'Board size': 'Cỡ bàn cờ',
  Opponent: 'Đối thủ',
  'Opponent level': 'Độ khó của đối thủ',
  'You play': 'Bạn chơi quân',
  'Your colour': 'Màu quân của bạn',
  Handicap: 'Chấp quân',
  None: 'Không',
  '{count} stones': '{count} quân',
  '{count} pts': '{count} điểm',
  'Area (Chinese) scoring. White moves first when Black has handicap stones. The computer is a beginner-level engine: roughly 25 to 15 kyu at best on 9×9, weaker on larger boards. These are estimates, not a rating.':
    'Tính điểm theo diện tích (luật Trung Quốc). Khi Đen có quân chấp thì Trắng đi trước. Máy chỉ là bộ máy cờ mức mới học: tốt nhất khoảng 25 đến 15 kyu trên bàn 9×9, yếu hơn trên bàn lớn. Đây chỉ là ước tính, không phải xếp hạng.',
  'Start game': 'Bắt đầu ván',
  Tsumego: 'Tsumego',
  'Life-and-death problems': 'Bài tập sống chết',
  '{solved} of {total} solved': 'Đã giải {solved}/{total}',
  'Your record': 'Thành tích của bạn',
  'No games yet': 'Chưa có ván nào',
  '{wins} won · {losses} lost': '{wins} thắng · {losses} thua',
  '{wins} won · {losses} lost · {draws} drawn': '{wins} thắng · {losses} thua · {draws} hòa',
  'No finished games yet': 'Chưa có ván nào hoàn thành',
  'Finish a game of at least five moves to see your record.':
    'Hoàn thành một ván có ít nhất năm nước để xem thành tích.',
  'Recent games': 'Các ván gần đây',
  'Won by resignation': 'Thắng do đối thủ xin thua',
  'Lost by resignation': 'Thua do xin thua',
  'Won by {margin}': 'Thắng cách biệt {margin}',
  'Lost by {margin}': 'Thua cách biệt {margin}',
  'Start a new game?': 'Bắt đầu ván mới?',
  'The game in progress will be deleted. It will not be recorded.':
    'Ván đang chơi sẽ bị xóa và không được ghi lại.',
  'Start new game': 'Bắt đầu ván mới',
  'Discard this game?': 'Bỏ ván này?',

  // Play
  Game: 'Ván chơi',
  'No game in progress': 'Không có ván nào đang chơi',
  'Start a new game from the Go home screen.': 'Hãy bắt đầu ván mới từ màn hình chính của Cờ vây.',
  'That point is taken.': 'Điểm này đã có quân.',
  'Not allowed: a stone with no liberties and no capture (suicide).':
    'Không được phép: quân không còn khí và không bắt được quân nào (tự sát).',
  'Not allowed: that would repeat an earlier board position (ko). Play elsewhere first.':
    'Không được phép: nước này lặp lại thế cờ trước đó (ko). Hãy đi chỗ khác trước.',
  'The game is over.': 'Ván cờ đã kết thúc.',
  'That point is not on the board.': 'Điểm này không nằm trên bàn cờ.',
  '{color} resigned.': '{color} đã xin thua.',
  '{who} passed.': '{who} bỏ lượt.',
  '{who} played {where}.': '{who} đi {where}.',
  '{who} played {where} and captured {n} stone.': '{who} đi {where} và bắt {n} quân.',
  '{who} played {where} and captured {n} stones.': '{who} đi {where} và bắt {n} quân.',
  'Both players passed. Tap groups to mark them dead, then accept the result.':
    'Cả hai bên đã bỏ lượt. Chạm vào các nhóm quân để đánh dấu là chết, rồi chấp nhận kết quả.',
  'The computer is thinking…': 'Máy đang suy nghĩ…',
  'The computer passed. Your turn ({color})': 'Máy bỏ lượt. Đến lượt bạn ({color})',
  'Your turn ({color})': 'Đến lượt bạn ({color})',
  'Waiting for the computer…': 'Đang đợi máy…',
  'Captured: {you} {youCount} · {computer} {computerCount}':
    'Quân bị bắt: {you} {youCount} · {computer} {computerCount}',
  '{size} by {size} Go board': 'Bàn cờ vây {size} x {size}',
  'Place stone at {point}': 'Đặt quân tại {point}',
  'Zoom out': 'Thu nhỏ',
  'Zoom in': 'Phóng to',
  Scoring: 'Tính điểm',
  'Area scoring': 'Tính theo diện tích',
  'White (+{komi} komi)': 'Trắng (+{komi} komi)',
  'White + {komi} komi': 'Trắng + {komi} komi',
  '{result} (you win)': '{result} (bạn thắng)',
  '{result} (computer wins)': '{result} (máy thắng)',
  'Auto-mark dead stones (estimate)': 'Tự đánh dấu quân chết (ước tính)',
  'Clear marks': 'Xóa dấu',
  'Resume play': 'Chơi tiếp',
  'Accept result': 'Chấp nhận kết quả',
  'Dead stones are removed, then each side counts its stones and the empty points only it touches. Auto-mark is a random-playout guess: check it before accepting.':
    'Quân chết được nhấc khỏi bàn, sau đó mỗi bên đếm quân của mình và các điểm trống chỉ chạm vào quân của mình. Tự đánh dấu chỉ là phỏng đoán từ các ván chơi thử ngẫu nhiên: hãy kiểm tra lại trước khi chấp nhận.',
  'Move list': 'Danh sách nước đi',
  '{n}. {color} {move}': '{n}. {color} {move}',
  'No moves yet.': 'Chưa có nước đi nào.',
  'Resign this game?': 'Xin thua ván này?',
  'You lose the game and it will not be recorded.':
    'Bạn thua ván này và ván sẽ không được ghi lại.',
  empty: 'trống',
  'black stone': 'quân đen',
  'white stone': 'quân trắng',

  // Result sheet
  'You won': 'Bạn đã thắng',
  'You lost': 'Bạn đã thua',
  '{winner} wins by resignation ({text})': '{winner} thắng do đối thủ xin thua ({text})',
  'The game is a draw.': 'Ván cờ hòa.',
  '{winner} wins by {margin} points ({text})': '{winner} thắng {margin} điểm ({text})',
  'This game was too short to be recorded (it needs at least five of your moves).':
    'Ván này quá ngắn nên không được ghi lại (cần ít nhất năm nước đi của bạn).',

  // Module
  'Page not found': 'Không tìm thấy trang',
  'That Go page does not exist.': 'Trang Cờ vây này không tồn tại.',
  'Back to Go': 'Quay lại Cờ vây',

  // Tsumego screens
  'Level 1 · First steps': 'Cấp độ 1 · Bước đầu',
  'Level 2 · Easy': 'Cấp độ 2 · Dễ',
  'Level 3 · Medium': 'Cấp độ 3 · Trung bình',
  'Level 4 · Hard': 'Cấp độ 4 · Khó',
  'Level 5 · Expert': 'Cấp độ 5 · Cao thủ',
  'Life-and-death problems. {solved} of {total} solved. Every answer is checked by a search of the diagram, not just stored.':
    'Bài tập sống chết. Đã giải {solved}/{total}. Mọi đáp án đều được kiểm tra bằng cách tìm kiếm trên sơ đồ, không chỉ được lưu sẵn.',
  Problem: 'Bài tập',
  Problems: 'Bài tập',
  'Problem not found': 'Không tìm thấy bài tập',
  'Pick a problem from the list.': 'Hãy chọn một bài tập trong danh sách.',
  'That move is not legal here.': 'Nước đi này không hợp lệ ở đây.',
  'That is not the key move. Look for the point that decides the fight.':
    'Đây không phải nước then chốt. Hãy tìm điểm quyết định cuộc giao tranh.',
  'Level {n}': 'Cấp độ {n}',
  'Tsumego diagram. {objective}': 'Sơ đồ tsumego. {objective}',
  'column {col}, row {row}': 'cột {col}, hàng {row}',
  'The triangle marks the group to save or capture. The diagram is the whole fight: nothing outside it can be played.':
    'Hình tam giác đánh dấu nhóm quân cần cứu hoặc cần bắt. Sơ đồ là toàn bộ cuộc giao tranh: không thể đi quân nào ngoài sơ đồ.',
  'Correct!': 'Chính xác!',
  'Not this move': 'Không phải nước này',
  Answer: 'Đáp án',
  'Shown answers do not count as solved. Try it yourself to earn the tick.':
    'Đáp án được xem sẽ không tính là đã giải. Hãy tự thử để nhận dấu tích.',
  'Next problem': 'Bài tiếp theo',
  'Play it again': 'Chơi lại',
  'Show the answer': 'Xem đáp án',

  // Tsumego categories and objectives
  'Vital point': 'Điểm huyệt',
  'Two eyes': 'Hai mắt',
  'False eye': 'Mắt giả',
  Corner: 'Góc',
  'Capturing race': 'Đua khí',
  'Black to play and live': 'Đen đi và sống',
  'White to play and live': 'Trắng đi và sống',
  'Black to play and kill the group with the triangle': 'Đen đi và giết nhóm quân có hình tam giác',
  'White to play and kill the group with the triangle':
    'Trắng đi và giết nhóm quân có hình tam giác',
  'Black to play and win the capturing race': 'Đen đi và thắng cuộc đua khí',
  'White to play and win the capturing race': 'Trắng đi và thắng cuộc đua khí',

  // Tsumego problems: titles
  'Straight three: kill': 'Ba thẳng: giết',
  'Straight three: live': 'Ba thẳng: sống',
  'Bent three in the corner: kill': 'Ba cong ở góc: giết',
  'Bent three in the corner: live': 'Ba cong ở góc: sống',
  'Bulky five in the corner: kill': 'Năm khối ở góc: giết',
  'Bulky five in the corner: live': 'Năm khối ở góc: sống',
  'T-shaped four: kill': 'Bốn hình chữ T: giết',
  'T-shaped four: live': 'Bốn hình chữ T: sống',
  'T-shaped four in the corner: kill': 'Bốn hình chữ T ở góc: giết',
  'T-shaped four in the corner: live': 'Bốn hình chữ T ở góc: sống',
  'Plus-shaped five: kill': 'Năm hình dấu cộng: giết',
  'Plus-shaped five: live': 'Năm hình dấu cộng: sống',
  'Plus with a White stone: kill': 'Dấu cộng có một quân Trắng: giết',
  'Plus with a White stone: live': 'Dấu cộng có một quân Trắng: sống',
  'Bulky five, stone at the tip: kill': 'Năm khối, quân ở đỉnh: giết',
  'Bulky five with a stone inside: live': 'Năm khối có một quân bên trong: sống',
  'Bar with a stone: live': 'Thanh thẳng có một quân: sống',
  'Bent five with a stone: kill': 'Năm cong có một quân: giết',
  'Plus with a stone on top: kill': 'Dấu cộng có quân ở trên: giết',
  'Plus with a stone on top: live': 'Dấu cộng có quân ở trên: sống',
  'Plus with a stone below: kill': 'Dấu cộng có quân ở dưới: giết',
  'Six-point space with a stone: kill': 'Không gian sáu điểm có một quân: giết',
  'Six-point space with a stone: live': 'Không gian sáu điểm có một quân: sống',
  'The false eye': 'Mắt giả',
  'Capturing race 1': 'Đua khí 1',
  'Capturing race 2': 'Đua khí 2',
  'Capturing race 3': 'Đua khí 3',
  'Capturing race 4': 'Đua khí 4',
  'Capturing race 5': 'Đua khí 5',
  'Capturing race 6': 'Đua khí 6',
  'Four points and a stone: live': 'Bốn điểm và một quân: sống',
  'Four points and a stone: kill': 'Bốn điểm và một quân: giết',
  'Take the corner stone': 'Lấy quân ở góc',

  // Tsumego problems: explanations and reasons a tempting move fails
  'The middle of a straight three is the vital point. With White there, Black has only one eye left; an end point lets Black capture the stone and make two eyes.':
    'Điểm giữa của ba thẳng là điểm huyệt. Khi Trắng ở đó, Đen chỉ còn một mắt; nếu đi vào điểm đầu, Đen sẽ bắt quân đó và tạo được hai mắt.',
  'A stone at the end is captured when Black plays the middle point, which leaves two separate eyes.':
    'Quân ở đầu sẽ bị bắt khi Đen đi vào điểm giữa, và để lại hai mắt riêng biệt.',
  'Playing the middle point splits the three-point space into two separate one-point eyes, so the group is alive.':
    'Đi vào điểm giữa sẽ chia không gian ba điểm thành hai mắt một điểm riêng biệt, nên nhóm quân sống.',
  'That leaves a two-point eye, and White kills it by playing inside it.':
    'Nước đó để lại một mắt hai điểm, và Trắng giết nó bằng cách đi vào bên trong.',
  'The corner point is the middle of the bent three and its vital point. Anywhere else, Black takes the stone and has two eyes.':
    'Điểm góc là điểm giữa của ba cong và cũng là điểm huyệt của nó. Đi chỗ khác thì Đen bắt quân và có hai mắt.',
  'Black answers correctly and makes two eyes, so the group lives.':
    'Đen đáp lại đúng và tạo được hai mắt, nên nhóm quân sống.',
  'The corner point cuts the bent three into two one-point eyes. An end point leaves a two-point eye that White kills.':
    'Điểm góc chia ba cong thành hai mắt một điểm. Đi vào điểm đầu sẽ để lại một mắt hai điểm mà Trắng có thể giết.',
  'Black can no longer make two eyes: White kills the group.':
    'Đen không còn tạo được hai mắt nữa: Trắng giết nhóm quân.',
  'In a bulky five the vital point is the one that touches three of the other eye points. Take it and the space can no longer make two eyes.':
    'Trong năm khối, điểm huyệt là điểm chạm vào ba điểm mắt còn lại. Chiếm điểm đó thì không gian không thể tạo được hai mắt.',
  'Black takes the vital point of the bulky five himself: the space is split into two eyes that White cannot both stop.':
    'Đen tự chiếm điểm huyệt của năm khối: không gian bị chia thành hai mắt mà Trắng không thể chặn cả hai.',
  'The centre of the T touches all three other points. White there leaves no way to split the space into two eyes.':
    'Tâm của chữ T chạm vào cả ba điểm còn lại. Trắng ở đó thì không còn cách nào chia không gian thành hai mắt.',
  'Black plays the centre of the T, which makes the three remaining points into separate eyes.':
    'Đen đi vào tâm của chữ T, biến ba điểm còn lại thành các mắt riêng biệt.',
  'The same vital point as in the open, only now the corner stone of the eye space is on the real corner of the board.':
    'Vẫn là điểm huyệt như ở ngoài biên, chỉ khác là quân góc của không gian mắt nằm đúng ở góc thật của bàn cờ.',
  'Black takes the centre of the T and the group has two eyes.':
    'Đen chiếm tâm của chữ T và nhóm quân có hai mắt.',
  'Only the centre of the plus works. A stone on any arm is captured and Black then has four separate eyes.':
    'Chỉ có tâm của dấu cộng là đúng. Quân đặt trên bất kỳ nhánh nào cũng bị bắt và khi đó Đen có bốn mắt riêng biệt.',
  'The centre point turns the plus into four separate one-point eyes. Any other move leaves White the centre.':
    'Điểm tâm biến dấu cộng thành bốn mắt một điểm riêng biệt. Đi nước khác thì Trắng chiếm được tâm.',
  'White already has a stone inside. One more at the centre of the space joins it and Black cannot make two eyes any more.':
    'Trắng đã có một quân bên trong. Thêm một quân ở tâm không gian sẽ nối với nó và Đen không thể tạo hai mắt nữa.',
  'Black plays the centre of the plus. That captures the White stone and leaves four separate eyes.':
    'Đen đi vào tâm của dấu cộng. Nước này bắt quân Trắng và để lại bốn mắt riêng biệt.',
  'The stone at the tip is only a decoy. The point that touches three others is still the one that kills.':
    'Quân ở đỉnh chỉ là mồi nhử. Điểm chạm vào ba điểm khác vẫn là điểm giết được nhóm quân.',
  'Only the point directly above the White stone makes two eyes. The other points leave White the key point.':
    'Chỉ có điểm nằm ngay trên quân Trắng mới tạo được hai mắt. Các điểm khác để Trắng chiếm điểm then chốt.',
  'Of the four empty points only one gives Black two eyes; the others leave White the point that decides.':
    'Trong bốn điểm trống, chỉ một điểm giúp Đen có hai mắt; các điểm khác để Trắng chiếm điểm quyết định.',
  'White plays to the right of its own stone, at the point that touches both the stone and the empty point above it.':
    'Trắng đi sang bên phải quân của mình, tại điểm chạm vào cả quân đó và điểm trống phía trên nó.',
  'White plays directly below its own stone. That joins it to the empty point underneath and leaves Black no way to split the space.':
    'Trắng đi ngay bên dưới quân của mình. Nước này nối nó với điểm trống phía dưới và khiến Đen không còn cách chia không gian.',
  'Black takes the point directly below the White stone, which stops White joining it to the rest of the space.':
    'Đen chiếm điểm ngay bên dưới quân Trắng, ngăn Trắng nối nó với phần còn lại của không gian.',
  'White plays directly above its own stone, in the middle of the top row of the space.':
    'Trắng đi ngay phía trên quân của mình, ở giữa hàng trên cùng của không gian.',
  'A big space, but still one deciding point: directly to the right of the White stone.':
    'Không gian lớn, nhưng vẫn chỉ có một điểm quyết định: ngay bên phải quân Trắng.',
  'Despite the size, only one point makes two eyes: directly to the right of the White stone.':
    'Dù không gian lớn, chỉ có một điểm tạo được hai mắt: ngay bên phải quân Trắng.',
  'The left "eye" is false: the single Black stone at the edge is cut off by the White stone below it. Black must capture that White stone first, which also makes a real second eye.':
    'Con "mắt" bên trái là mắt giả: quân Đen đơn độc ở cạnh bị quân Trắng bên dưới cắt rời. Đen phải bắt quân Trắng đó trước, và việc này cũng tạo ra một mắt thật thứ hai.',
  'Filling a real eye leaves Black one eye at most, and the other is a false eye that White breaks.':
    'Lấp một mắt thật thì Đen chỉ còn nhiều nhất một mắt, còn mắt kia là mắt giả mà Trắng sẽ phá.',
  'Connecting at the false eye wastes it: the cutting stone is still there and the group is left with one eye.':
    'Nối ở mắt giả là lãng phí nó: quân cắt vẫn còn đó và nhóm quân chỉ còn một mắt.',
  'Neither group may run out of liberties first, so the order of moves decides. Only a point on the open side (either of the two points beside White) wins the capturing race for Black; every other first move loses it (each one was checked).':
    'Không nhóm nào được hết khí trước, nên thứ tự nước đi quyết định. Chỉ một điểm ở phía hở (một trong hai điểm cạnh quân Trắng) mới giúp Đen thắng cuộc đua khí; mọi nước đầu tiên khác đều thua (đã kiểm tra từng nước).',
  'This loses the race: White captures first.': 'Nước này thua cuộc đua khí: Trắng bắt trước.',
  'Neither group may run out of liberties first, so the order of moves decides. Only the point in column 5, row 2 wins the capturing race for Black; every other first move loses it (each one was checked).':
    'Không nhóm nào được hết khí trước, nên thứ tự nước đi quyết định. Chỉ điểm ở cột 5, hàng 2 mới giúp Đen thắng cuộc đua khí; mọi nước đầu tiên khác đều thua (đã kiểm tra từng nước).',
  'Neither group may run out of liberties first, so the order of moves decides. Only the point in column 4, row 2 wins the capturing race for Black; every other first move loses it (each one was checked).':
    'Không nhóm nào được hết khí trước, nên thứ tự nước đi quyết định. Chỉ điểm ở cột 4, hàng 2 mới giúp Đen thắng cuộc đua khí; mọi nước đầu tiên khác đều thua (đã kiểm tra từng nước).',
  'Neither group may run out of liberties first, so the order of moves decides. Only the point in column 6, row 3 wins the capturing race for Black; every other first move loses it (each one was checked).':
    'Không nhóm nào được hết khí trước, nên thứ tự nước đi quyết định. Chỉ điểm ở cột 6, hàng 3 mới giúp Đen thắng cuộc đua khí; mọi nước đầu tiên khác đều thua (đã kiểm tra từng nước).',
  'Of the three empty points only the one right next to the White stone gives Black two eyes.':
    'Trong ba điểm trống, chỉ điểm nằm sát quân Trắng mới giúp Đen có hai mắt.',
  'White has one stone inside. The point next to it on the inside is the one that stops Black making two eyes.':
    'Trắng có một quân bên trong. Điểm cạnh nó ở phía trong là điểm ngăn Đen tạo hai mắt.',
  'Only the corner point lives. The other points, including filling an eye, leave Black one eye short.':
    'Chỉ có điểm góc là sống. Các điểm khác, kể cả lấp một mắt, đều khiến Đen thiếu một mắt.',

  // ---- saving a finished game ------------------------------------------------------------------
  'Game not saved yet': 'Ván chưa được lưu',
  'This game is over, but its result has not been saved yet.':
    'Ván này đã kết thúc nhưng kết quả chưa được lưu.',
  'Try saving again': 'Thử lưu lại',
  'The game is over, but its result is not saved yet.':
    'Ván đã kết thúc nhưng kết quả chưa được lưu.',
  'Saving the result…': 'Đang lưu kết quả…',
  'Result not saved': 'Chưa lưu được kết quả',
  'Your progress could not be saved.': 'Không lưu được tiến độ của bạn.',
  'The game could not be saved. Check storage space in Settings and try again.':
    'Không thể lưu ván cờ. Hãy kiểm tra dung lượng lưu trữ trong Cài đặt rồi thử lại.',
  'Your result is kept on this device. Try again now, or come back to it later.':
    'Kết quả của bạn vẫn được giữ trên thiết bị này. Hãy thử lại ngay, hoặc quay lại sau.',

  // ---- practice modes: learn to play, Capture Go, count the score ----------------------------
  'Stones and liberties': 'Quân cờ và khí',
  'Atari: one liberty left': 'Atari: chỉ còn một khí',
  Capturing: 'Bắt quân',
  'Moves that are not allowed': 'Những nước đi không được phép',
  'Ko: no endless repeat': 'Ko: không lặp lại mãi',
  'Eyes: how groups live': 'Mắt: nhóm quân sống thế nào',
  'Counting: who is ahead?': 'Đếm điểm: ai đang hơn?',
  'Passing and ending the game': 'Bỏ lượt và kết thúc ván cờ',
  "Stones go on the points where the lines cross. A stone's liberties are the empty points right next to it: up, down, left and right. Stones of one colour that touch each other form a group and share their liberties.":
    'Quân cờ được đặt tại các giao điểm của đường kẻ. Khí của một quân là các điểm trống nằm ngay cạnh nó: trên, dưới, trái và phải. Các quân cùng màu chạm nhau tạo thành một nhóm và dùng chung khí.',
  'When a group has only one liberty left, it is in atari. It will be captured on the next move unless it escapes.':
    'Khi một nhóm quân chỉ còn một khí, nó đang bị atari. Nhóm đó sẽ bị bắt ở nước tiếp theo nếu không thoát ra được.',
  "Take away a group's last liberty and it is captured: the stones are removed from the board. That is how you win stones and space.":
    'Lấy đi khí cuối cùng của một nhóm quân thì nhóm đó bị bắt: các quân bị nhấc khỏi bàn cờ. Đó là cách bạn thắng quân và giành không gian.',
  'You may not play a stone where it would have no liberties, unless that move captures something. This is called suicide and it is not allowed.':
    'Bạn không được đặt quân vào chỗ nó sẽ không còn khí, trừ khi nước đi đó bắt được quân. Đó gọi là tự sát và không được phép.',
  'In a ko, two players could capture each other for ever. The ko rule says you may not play a move that brings back an earlier board position. Play somewhere else first, then you may retake.':
    'Trong thế ko, hai bên có thể bắt quân nhau mãi mãi. Luật ko nói rằng bạn không được đi nước làm bàn cờ trở lại thế cờ trước đó. Hãy đi chỗ khác trước, sau đó bạn mới được bắt lại.',
  'An eye is an empty point inside your own group that the opponent cannot play on. A group with two separate eyes can never be captured, because the opponent cannot fill both. Such a group is alive.':
    'Mắt là một điểm trống nằm trong nhóm quân của bạn mà đối thủ không thể đặt quân vào. Nhóm có hai mắt riêng biệt không bao giờ bị bắt, vì đối thủ không thể lấp cả hai. Nhóm như vậy là nhóm sống.',
  "At the end, count each side's area: its stones plus the empty points that only it touches. An empty region that touches both colours counts for nobody. White also gets komi: extra points, because Black moves first. The bigger total wins.":
    'Cuối ván, hãy đếm diện tích của mỗi bên: số quân của bên đó cộng các điểm trống chỉ chạm vào quân của bên đó. Vùng trống chạm cả hai màu không thuộc về ai. Trắng còn được cộng komi: điểm bù vì Đen đi trước. Bên có tổng lớn hơn sẽ thắng.',
  'When you have no useful move left, you pass. When both players pass one after the other, the game ends and you count the score.':
    'Khi không còn nước đi nào có ích, bạn bỏ lượt. Khi hai bên lần lượt bỏ lượt liên tiếp, ván cờ kết thúc và bạn đếm điểm.',
  'How many liberties does the marked black stone have?': 'Quân đen có đánh dấu có bao nhiêu khí?',
  'A stone in the middle has four neighbours, so it has four liberties.':
    'Quân ở giữa bàn có bốn điểm lân cận nên có bốn khí.',
  'Count the empty points touching the stone: above, below, left and right.':
    'Hãy đếm các điểm trống chạm vào quân: trên, dưới, trái và phải.',
  'On the edge there is no point beyond the line, so the stone has only three liberties.':
    'Ở cạnh bàn không có điểm nào bên ngoài đường biên, nên quân chỉ có ba khí.',
  'Count the empty points touching the stone. Nothing lies below the edge.':
    'Hãy đếm các điểm trống chạm vào quân. Bên ngoài cạnh bàn không có gì.',
  'In the corner a stone has only two liberties. That is why corners are easy to surround.':
    'Ở góc, quân chỉ có hai khí. Vì vậy góc rất dễ bị bao vây.',
  'A corner stone touches only two points.': 'Quân ở góc chỉ chạm vào hai điểm.',
  'How many liberties does this group of two black stones have?':
    'Nhóm hai quân đen này có bao nhiêu khí?',
  'The two stones touch, so they are one group and share their liberties. Each empty point is counted once.':
    'Hai quân chạm nhau nên là một nhóm và dùng chung khí. Mỗi điểm trống chỉ được đếm một lần.',
  'Count every empty point that touches either stone.':
    'Hãy đếm mọi điểm trống chạm vào một trong hai quân.',
  'Tap the white stone that is in atari (only one liberty left).':
    'Chạm vào quân trắng đang bị atari (chỉ còn một khí).',
  'This white stone has one liberty, the empty point on its right. One liberty means atari.':
    'Quân trắng này còn một khí, là điểm trống bên phải nó. Chỉ còn một khí nghĩa là atari.',
  'Count the liberties of each white stone. Atari means exactly one.':
    'Hãy đếm khí của từng quân trắng. Atari nghĩa là chỉ còn đúng một khí.',
  'Tap the black group that is in atari.': 'Chạm vào nhóm quân đen đang bị atari.',
  'The two black stones are one group with a single liberty on the right, so the whole group is in atari. The lone stone in the corner still has two liberties.':
    'Hai quân đen là một nhóm chỉ còn một khí ở bên phải, nên cả nhóm đang bị atari. Quân đơn lẻ ở góc vẫn còn hai khí.',
  'A group shares its liberties. Count them for the whole group.':
    'Một nhóm dùng chung khí. Hãy đếm khí của cả nhóm.',
  'White to play. Put the marked black stone in atari.':
    'Trắng đi. Hãy đưa quân đen có đánh dấu vào thế atari.',
  'The black stone had two liberties. Taking one of them leaves only one: that is atari.':
    'Quân đen có hai khí. Lấy đi một khí thì chỉ còn một: đó là atari.',
  'The black stone has two liberties. Play on one of them.':
    'Quân đen có hai khí. Hãy đi vào một trong hai khí đó.',
  'Black to play. Capture the white stone.': 'Đen đi. Hãy bắt quân trắng.',
  'Playing on its last liberty captures the white stone, and it is taken off the board.':
    'Đi vào khí cuối cùng sẽ bắt được quân trắng, và quân đó bị nhấc khỏi bàn cờ.',
  'Find the empty point that is the white stone’s only liberty.':
    'Hãy tìm điểm trống là khí duy nhất của quân trắng.',
  'Black to play. Capture the two white stones.': 'Đen đi. Hãy bắt hai quân trắng.',
  'The two white stones are one group with one liberty. Playing on it captures both at once.':
    'Hai quân trắng là một nhóm chỉ còn một khí. Đi vào đó sẽ bắt cả hai cùng lúc.',
  'The group has one liberty, on its right.': 'Nhóm này còn một khí, ở bên phải.',
  'White to play. Your marked stone is in atari. Save it by extending.':
    'Trắng đi. Quân có đánh dấu của bạn đang bị atari. Hãy cứu nó bằng cách nối thêm.',
  'Extending onto the liberty joins the stones into a bigger group with more liberties, so it is no longer in atari.':
    'Nối vào khí đó sẽ gộp các quân thành một nhóm lớn hơn có nhiều khí hơn, nên không còn bị atari.',
  'Play on the only liberty to make the group bigger.':
    'Hãy đi vào khí duy nhất để làm nhóm lớn hơn.',
  'Black to play. One point is not allowed. Tap it.':
    'Đen đi. Có một điểm không được phép đi. Hãy chạm vào nó.',
  'The point is completely surrounded by white stones. A black stone there would have no liberties and capture nothing: that is suicide.':
    'Điểm này bị quân trắng bao quanh hoàn toàn. Quân đen đặt vào đó sẽ không còn khí và không bắt được quân nào: đó là tự sát.',
  'Look for an empty point with no empty neighbour.':
    'Hãy tìm một điểm trống không có điểm lân cận nào còn trống.',
  'Black to play. Capture the marked white stone.': 'Đen đi. Hãy bắt quân trắng có đánh dấu.',
  'The point looks like suicide, but the move captures the white stone first, so your stone gets a liberty. A move that captures is always allowed.':
    'Điểm này trông như tự sát, nhưng nước đi bắt quân trắng trước, nên quân của bạn có khí. Nước đi bắt được quân luôn được phép.',
  'The marked stone has one liberty: the point in the middle of the white shape.':
    'Quân có đánh dấu còn một khí: điểm ở giữa hình quân trắng.',
  'Black to play. Tap the point where a black stone would have no liberties.':
    'Đen đi. Hãy chạm vào điểm mà quân đen đặt vào sẽ không còn khí.',
  'In the corner two white stones are enough to take away every liberty. Black may not play there.':
    'Ở góc, hai quân trắng là đủ để lấy hết khí. Đen không được đi vào đó.',
  'Look at the corner.': 'Hãy nhìn vào góc.',
  'Black just captured a white stone. White wants to take it back at once. Tap the point White may not play.':
    'Đen vừa bắt một quân trắng. Trắng muốn bắt lại ngay. Hãy chạm vào điểm Trắng không được đi.',
  'Playing there would capture the black stone and bring back the position from before Black’s capture. The ko rule forbids that, so White must play elsewhere first.':
    'Đi vào đó sẽ bắt quân đen và đưa bàn cờ về thế trước khi Đen bắt. Luật ko cấm điều này, nên Trắng phải đi chỗ khác trước.',
  'Where did the white stone stand before it was captured?':
    'Quân trắng đã đứng ở đâu trước khi bị bắt?',
  'White played a ko threat elsewhere and Black answered it. Now White may retake: capture the marked black stone.':
    'Trắng đã đi một nước dọa ko ở chỗ khác và Đen đã đáp lại. Bây giờ Trắng được bắt lại: hãy bắt quân đen có đánh dấu.',
  'The board is different now, so retaking no longer repeats an earlier position. That is what a ko threat is for: a move elsewhere that the other side has to answer.':
    'Bàn cờ đã khác, nên bắt lại không còn lặp lại thế cờ trước. Đó là mục đích của nước dọa ko: một nước đi chỗ khác mà đối phương buộc phải đáp.',
  'The marked stone has one liberty left.': 'Quân có đánh dấu chỉ còn một khí.',
  'Black to play. Make two eyes so the black group lives.':
    'Đen đi. Hãy tạo hai mắt để nhóm quân đen sống.',
  'The middle point splits the space into two separate eyes. White cannot play in either of them, so the group is alive.':
    'Điểm giữa chia không gian thành hai mắt riêng biệt. Trắng không thể đi vào mắt nào, nên nhóm quân sống.',
  'Divide the three empty points along the edge into two eyes.':
    'Hãy chia ba điểm trống dọc cạnh bàn thành hai mắt.',
  'A stone at the end leaves one two-point eye. White can play inside it and the group dies.':
    'Quân ở đầu chỉ để lại một mắt hai điểm. Trắng có thể đi vào bên trong và nhóm quân chết.',
  'Tap the black group that is alive (it has two eyes).':
    'Chạm vào nhóm quân đen đang sống (có hai mắt).',
  'The top group has two separate eyes. The bottom group has only one eye, so White can still capture it.':
    'Nhóm phía trên có hai mắt riêng biệt. Nhóm phía dưới chỉ có một mắt, nên Trắng vẫn có thể bắt nó.',
  'Look for the group with two separate empty points inside it.':
    'Hãy tìm nhóm có hai điểm trống riêng biệt bên trong.',
  "Count Black's area: its stones plus the empty points only Black touches.":
    'Đếm diện tích của Đen: số quân cộng các điểm trống chỉ chạm vào quân Đen.',
  'Each side counts its stones plus the empty points that only it touches.':
    'Mỗi bên đếm số quân của mình cộng các điểm trống chỉ chạm vào quân của mình.',
  'Count the black stones, then the empty points on Black’s side of the wall.':
    'Hãy đếm quân đen, rồi đếm các điểm trống ở phía của Đen.',
  'How many points of territory does Black have? (Empty points only Black touches.)':
    'Đen có bao nhiêu điểm lãnh thổ? (Các điểm trống chỉ chạm vào quân Đen.)',
  'Only the corner pocket is surrounded by Black alone. The big open area also touches a white stone, so it counts for nobody.':
    'Chỉ có góc nhỏ là được riêng quân Đen bao quanh. Vùng trống lớn còn chạm vào một quân trắng nên không thuộc về ai.',
  'Which empty region is closed in by black stones only?':
    'Vùng trống nào chỉ được quân đen bao kín?',
  'Who wins? Komi is 0.5.': 'Ai thắng? Komi là 0.5.',
  'Komi decides close games: White gets extra points because Black moves first. The point in the middle touches both colours, so it counts for nobody.':
    'Komi quyết định những ván sát nút: Trắng được cộng điểm vì Đen đi trước. Điểm ở giữa chạm cả hai màu nên không thuộc về ai.',
  'Count both sides, then add the komi to White.': 'Hãy đếm cả hai bên, rồi cộng komi cho Trắng.',
  'Black to play. Is it time to pass, or is there still a move? Make the best move.':
    'Đen đi. Đã đến lúc bỏ lượt, hay vẫn còn nước đi? Hãy đi nước tốt nhất.',
  'A white stone was still in atari. Capture it before you think about passing.':
    'Vẫn còn một quân trắng đang bị atari. Hãy bắt nó trước khi nghĩ đến chuyện bỏ lượt.',
  'Look for a stone with one liberty left.': 'Hãy tìm một quân chỉ còn một khí.',
  'Black to play. Every empty point is already settled. Pass.':
    'Đen đi. Mọi điểm trống đều đã ngã ngũ. Hãy bỏ lượt.',
  'Nothing is left to gain, so Black passes. White passes too, and two passes in a row end the game. Now you count the score.':
    'Không còn gì để giành thêm nên Đen bỏ lượt. Trắng cũng bỏ lượt, và hai lần bỏ lượt liên tiếp kết thúc ván cờ. Bây giờ bạn đếm điểm.',
  'When nothing is left to gain, press Pass.': 'Khi không còn gì để giành thêm, hãy bấm Bỏ lượt.',
  'Not quite. Every empty point touching the stone or group is one liberty: look at the rings. There are {n}.':
    'Chưa đúng. Mỗi điểm trống chạm vào quân hoặc nhóm là một khí: hãy nhìn các vòng tròn. Có {n} khí.',
  'Liberties: {n}.': 'Số khí: {n}.',
  'Black has {stones} stones and {territory} empty points that only Black touches: {total} points.':
    'Đen có {stones} quân và {territory} điểm trống chỉ chạm vào quân Đen: tổng cộng {total} điểm.',
  'White has {stones} stones and {territory} empty points that only White touches: {total} points.':
    'Trắng có {stones} quân và {territory} điểm trống chỉ chạm vào quân Trắng: tổng cộng {total} điểm.',
  'Territory is the empty points that only one side touches. Black has {n}.':
    'Lãnh thổ là các điểm trống chỉ một bên chạm tới. Đen có {n} điểm.',
  'Black: {black} points. White: {white} + {komi} komi = {total}.':
    'Đen: {black} điểm. Trắng: {white} + {komi} komi = {total}.',
  'Not quite. Compare the totals, and remember that White adds komi.':
    'Chưa đúng. Hãy so sánh tổng điểm, và nhớ rằng Trắng được cộng komi.',
  'That is a {color} stone. Tap a {wanted} stone.':
    'Đó là quân {color}. Hãy chạm vào quân {wanted}.',
  'That group still has {n} liberties, so it is not in atari.':
    'Nhóm này vẫn còn {n} khí, nên chưa bị atari.',
  'This group does not have two separate eyes, so it can still be captured.':
    'Nhóm này chưa có hai mắt riêng biệt, nên vẫn có thể bị bắt.',
  'The group has two separate eyes: the opponent cannot play in either of them.':
    'Nhóm này có hai mắt riêng biệt: đối thủ không thể đi vào mắt nào.',
  'That does not capture anything. Look for a stone with one liberty left and play on that point.':
    'Nước đó không bắt được quân nào. Hãy tìm quân chỉ còn một khí và đi vào điểm đó.',
  'That captures a stone, but not the marked one.':
    'Nước đó bắt được một quân, nhưng không phải quân có đánh dấu.',
  'That leaves the group with {n} liberties. Atari means exactly one liberty left.':
    'Nước đó để nhóm còn {n} khí. Atari nghĩa là chỉ còn đúng một khí.',
  'The marked group still has only {n} liberty. Extend to a point that gives it more.':
    'Nhóm có đánh dấu vẫn chỉ còn {n} khí. Hãy nối vào điểm giúp nó có nhiều khí hơn.',
  'That does not give the group two separate eyes, so it can still be captured.':
    'Nước đó chưa tạo cho nhóm hai mắt riêng biệt, nên nó vẫn có thể bị bắt.',
  'You can play there. Look for the point where a stone would not be allowed.':
    'Bạn được phép đi vào đó. Hãy tìm điểm mà đặt quân vào sẽ không được phép.',
  'Not yet: there is still a good move on the board. Look again.':
    'Chưa phải lúc: trên bàn vẫn còn một nước đi tốt. Hãy nhìn lại.',
  'Nothing here is worth playing: every empty point is already settled. Pass instead.':
    'Ở đây không còn nước nào đáng đi: mọi điểm trống đều đã ngã ngũ. Hãy bỏ lượt.',
  'Tap the board point, or press Pass.': 'Hãy chạm vào một điểm trên bàn cờ, hoặc bấm Bỏ lượt.',
  'The triangle marks the stone this exercise is about.':
    'Hình tam giác đánh dấu quân mà bài tập này nói đến.',
  'Tap the board to answer.': 'Chạm vào bàn cờ để trả lời.',
  'Choose your answer': 'Chọn đáp án của bạn',
  'Not quite': 'Chưa đúng',
  'Hint: {hint}': 'Gợi ý: {hint}',
  'The ringed points are the answer. Tap one to finish this step.':
    'Các điểm có vòng tròn là đáp án. Hãy chạm vào một điểm để hoàn thành bước này.',
  'Show a hint': 'Xem gợi ý',
  'Learn to play': 'Học chơi cờ vây',
  'Short steps, each one a small board with a goal. There is nothing to start or stop: just answer.':
    'Các bước ngắn, mỗi bước là một bàn cờ nhỏ với một mục tiêu. Không cần bấm bắt đầu hay dừng: bạn chỉ cần trả lời.',
  '{done} of {total} steps done': 'Đã xong {done}/{total} bước',
  'Course progress': 'Tiến độ khóa học',
  'Start the course': 'Bắt đầu khóa học',
  'Continue the course': 'Tiếp tục khóa học',
  'You finished the course. Well done!': 'Bạn đã hoàn thành khóa học. Làm tốt lắm!',
  Lessons: 'Bài học',
  '{done} of {total} steps': '{done}/{total} bước',
  Done: 'Xong',
  Lesson: 'Bài học',
  'Lesson not found': 'Không tìm thấy bài học',
  'Pick a lesson from the list.': 'Hãy chọn một bài học trong danh sách.',
  'Step {n} of {total}': 'Bước {n}/{total}',
  'Lesson progress': 'Tiến độ bài học',
  'Next step': 'Bước tiếp theo',
  'Next lesson: {title}': 'Bài tiếp theo: {title}',
  'Practise with Capture Go': 'Luyện tập với Cờ vây bắt quân',
  'Capture Go': 'Cờ vây bắt quân',
  'Capture the other side first': 'Bắt quân đối phương trước',
  'Take turns with the computer. A stone or group is captured when it has no liberties left. There is no scoring: the first side to capture the chosen number of stones wins. You play Black and move first.':
    'Bạn và máy thay phiên nhau đi. Một quân hoặc một nhóm bị bắt khi không còn khí. Không tính điểm: bên nào bắt đủ số quân đã chọn trước sẽ thắng. Bạn cầm quân Đen và đi trước.',
  'Stones to capture': 'Số quân cần bắt',
  Play: 'Chơi',
  'Games won: 5×5 {five} · 7×7 {seven}': 'Số ván thắng: 5×5 {five} · 7×7 {seven}',
  'You win!': 'Bạn thắng!',
  'The computer wins this time.': 'Lần này máy thắng.',
  'A draw: nobody could capture enough.': 'Hòa: không bên nào bắt đủ quân.',
  'Look for groups with one liberty left, and watch your own.':
    'Hãy tìm các nhóm chỉ còn một khí, và chú ý nhóm của chính bạn.',
  'Play again': 'Chơi lại',
  'Change settings': 'Đổi thiết lập',
  Hint: 'Gợi ý',
  'Try the ringed point.': 'Hãy thử điểm có vòng tròn.',
  'First to capture {n} stone wins.': 'Bên nào bắt đủ {n} quân trước sẽ thắng.',
  'First to capture {n} stones wins.': 'Bên nào bắt đủ {n} quân trước sẽ thắng.',
  '{count} games won': 'Đã thắng {count} ván',
  'Count the score': 'Đếm điểm',
  'Black wins by {margin} points': 'Đen thắng {margin} điểm',
  'White wins by {margin} points': 'Trắng thắng {margin} điểm',
  'Position {n} of {total}': 'Thế cờ {n}/{total}',
  'Area scoring, komi {komi}. Who wins, and by how many points?':
    'Tính theo diện tích, komi {komi}. Ai thắng và thắng bao nhiêu điểm?',
  'Count each side: its stones plus the empty points only it touches. Points that touch both colours count for nobody. White also gets the komi.':
    'Hãy đếm từng bên: số quân cộng các điểm trống chỉ chạm vào quân của bên đó. Điểm chạm cả hai màu không thuộc về ai. Trắng còn được cộng komi.',
  'Count again: stones plus the empty points only one side touches, then add the komi to White.':
    'Hãy đếm lại: số quân cộng các điểm trống chỉ một bên chạm tới, rồi cộng komi cho Trắng.',
  'The count': 'Bảng đếm điểm',
  '{n} points touch both colours and count for nobody.':
    '{n} điểm chạm cả hai màu và không thuộc về ai.',
  'Next position': 'Tình huống tiếp theo',
  'Show the count': 'Xem cách đếm',
  'Skip this one': 'Bỏ qua thế này',
  "Today's practice": 'Luyện tập hôm nay',
  'Next lesson step: {lesson}': 'Bước học tiếp theo: {lesson}',
  'Continue learning': 'Tiếp tục học',
  'Win a Capture Go game: {size}×{size} board, first to capture {n}.':
    'Thắng một ván Cờ vây bắt quân: bàn {size}×{size}, bên nào bắt đủ {n} quân trước.',
  'Play Capture Go': 'Chơi Cờ vây bắt quân',
  'Count the score of a finished game: who wins?': 'Đếm điểm một ván đã kết thúc: ai thắng?',
  'Start counting': 'Bắt đầu đếm',
  'Solve the next life-and-death problem: {title}': 'Giải bài sống chết tiếp theo: {title}',
  'Solve it': 'Giải bài này',
  'You have done everything on the list. Play a full game against the computer.':
    'Bạn đã làm hết mọi thứ trong danh sách. Hãy chơi một ván đầy đủ với máy.',
  'Set up a game': 'Thiết lập ván cờ',
  'Learn and practise': 'Học và luyện tập',
  'Problems solved': 'Bài đã giải',
  'Next unsolved: {title}': 'Bài chưa giải tiếp theo: {title}',
  'Every problem is solved. Well done!': 'Bạn đã giải hết mọi bài. Làm tốt lắm!',
  '{title} · {solved}/{total}': '{title} · {solved}/{total}',
};
