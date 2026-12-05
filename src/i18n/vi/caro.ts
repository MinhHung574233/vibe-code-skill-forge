/** Vietnamese strings: caro. Key = the exact English source string. */
export const caro: Record<string, string> = {
  Learn: 'Học',
  'Caro handbook': 'Cẩm nang Caro',
  'Rules, shapes, winning combinations and exercises':
    'Luật chơi, các thế cờ, đòn kết hợp thắng và bài tập',
  // Home
  Caro: 'Caro',
  Practice: 'Luyện tập',
  'Game in progress': 'Ván đang chơi',
  '{count} moves': '{count} nước đi',
  Resume: 'Tiếp tục',
  Discard: 'Bỏ',
  'New game': 'Ván mới',
  Level: 'Độ khó',
  Easy: 'Dễ',
  Medium: 'Trung bình',
  Hard: 'Khó',
  'Looks two moves ahead and sometimes plays a weaker move. Undo is allowed.':
    'Nhìn trước hai nước và đôi khi đi một nước yếu hơn. Được hoàn tác.',
  'Searches several moves ahead and finds forcing wins. No undo.':
    'Tính trước nhiều nước và tìm ra các đường thắng ép buộc. Không được hoàn tác.',
  'Searches deepest, up to about a second per move. No undo.':
    'Tính sâu nhất, tối đa khoảng một giây mỗi nước. Không được hoàn tác.',
  Board: 'Bàn cờ',
  'Board size': 'Cỡ bàn cờ',
  '9 × 9 quick': '9 × 9 nhanh',
  'Who moves first': 'Ai đi trước',
  You: 'Bạn',
  Computer: 'Máy',
  'Start game': 'Bắt đầu ván',
  'Could not start the game. Try again.': 'Không thể bắt đầu ván cờ. Hãy thử lại.',
  'Could not discard the game. Try again.': 'Không thể bỏ ván cờ. Hãy thử lại.',
  'Your record': 'Thành tích của bạn',
  'No games yet': 'Chưa có ván nào',
  'Finish a game to start your record. Resigned games are not counted.':
    'Hoàn thành một ván để bắt đầu ghi thành tích. Ván xin thua không được tính.',
  Played: 'Đã chơi',
  'Win rate': 'Tỷ lệ thắng',
  'Win streak': 'Chuỗi thắng',
  'Best {n}': 'Cao nhất {n}',
  'By level': 'Theo độ khó',
  'By game type': 'Theo loại ván',
  Other: 'Khác',
  '{count} played': 'Đã chơi {count} ván',
  '{won} W · {lost} L · {drawn} D': '{won} thắng · {lost} thua · {drawn} hòa',
  'Recent games': 'Các ván gần đây',
  Win: 'Thắng',
  Loss: 'Thua',
  Draw: 'Hòa',
  'Replace the game in progress?': 'Thay thế ván đang chơi?',
  'Starting a new game discards the one you are playing. Nothing is recorded for it.':
    'Bắt đầu ván mới sẽ bỏ ván bạn đang chơi. Ván đó sẽ không được ghi lại.',
  'Start new game': 'Bắt đầu ván mới',
  'Discard this game?': 'Bỏ ván này?',
  'It will be removed and nothing is recorded: no result, no XP.':
    'Ván sẽ bị xóa và không ghi lại gì: không có kết quả, không có XP.',

  // Game types, rules and blocked squares
  'Game type': 'Kiểu chơi',
  Classic: 'Cổ điển',
  'Vietnamese rule': 'Luật Việt Nam',
  Tournament: 'Thi đấu',
  '15 × 15. Five or more in a row wins.': '15 × 15. Năm quân trở lên liền nhau là thắng.',
  '15 × 15. A five blocked at both ends does not win.':
    '15 × 15. Năm quân liền nhau mà bị chặn cả hai đầu thì không thắng.',
  '19 × 19, blocked ends, and 3 blocked squares to fight around.':
    '19 × 19, chặn hai đầu, và 3 ô bị khóa để bạn tranh giành xung quanh.',
  Advanced: 'Nâng cao',
  Rule: 'Luật chơi',
  'Free rule': 'Luật tự do',
  'Blocked ends': 'Chặn hai đầu',
  'Five or more in a row win, even with an opponent stone at both ends. Example: ○●●●●●○ wins.':
    'Năm quân trở lên liền nhau là thắng, kể cả khi có quân đối thủ ở cả hai đầu. Ví dụ: ○●●●●●○ thắng.',
  'Five or more in a row win, unless an opponent stone or a blocked square sits at both ends. Example: ○●●●●●○ does not win, but ○●●●●● does. The edge of the board does not block.':
    'Năm quân trở lên liền nhau là thắng, trừ khi cả hai đầu đều bị quân đối thủ hoặc ô bị khóa chặn. Ví dụ: ○●●●●●○ không thắng, nhưng ○●●●●● thì thắng. Mép bàn cờ không tính là chặn.',
  'Blocked squares': 'Ô bị khóa',
  'Blocked squares are dark: nobody can play there and no line can pass through them.':
    'Ô bị khóa có màu tối: không ai đánh được vào đó và không hàng nào đi xuyên qua được.',
  'Blocked squares are dark: nobody can play there, no line can pass through them, and they count as a block at the end of a line.':
    'Ô bị khóa có màu tối: không ai đánh được vào đó, không hàng nào đi xuyên qua được, và ô này tính là chặn ở đầu một hàng.',
  None: 'Không',
  '{count} squares': '{count} ô',
  '{rule} · {count} blocked squares': '{rule} · {count} ô bị khóa',
  'That five is blocked at both ends, so the game goes on.':
    'Năm quân này bị chặn cả hai đầu nên ván cờ vẫn tiếp tục.',

  // Play
  Play: 'Chơi',
  'You win!': 'Bạn thắng!',
  'The computer wins.': 'Máy thắng.',
  'Draw: the board is full.': 'Hòa: bàn cờ đã đầy.',
  'The computer could not move.': 'Máy không thể đi nước nào.',
  'Computer is thinking…': 'Máy đang suy nghĩ…',
  'Tap the marked cell again, or press Place stone.':
    'Chạm lại vào ô đã đánh dấu, hoặc bấm Đặt quân.',
  'Your move.': 'Đến lượt bạn.',
  'You play filled stones': 'Bạn cầm quân đặc',
  'You play hollow stones': 'Bạn cầm quân rỗng',
  'Try again': 'Thử lại',
  'Could not save your progress. The game is still playable here, but may not resume.':
    'Không thể lưu tiến trình của bạn. Bạn vẫn chơi tiếp được ở đây, nhưng có thể không tiếp tục lại được sau này.',
  'Confirm each move': 'Xác nhận từng nước đi',
  'Place stone': 'Đặt quân',
  Undo: 'Hoàn tác',
  Resign: 'Xin thua',
  'You won': 'Bạn đã thắng',
  'You lost': 'Bạn đã thua',
  '{count} moves on {level}.': '{count} nước đi ở mức {level}.',
  'Games with fewer than {count} of your own moves earn no XP.':
    'Ván có ít hơn {count} nước đi của bạn sẽ không nhận XP.',
  'Try saving again': 'Thử lưu lại',
  'Move list ({count})': 'Danh sách nước đi ({count})',
  '{n}. {who}: {cell}': '{n}. {who}: {cell}',
  'Resign this game?': 'Xin thua ván này?',
  'The game ends and nothing is recorded: no result, no XP.':
    'Ván kết thúc và không ghi lại gì: không có kết quả, không có XP.',

  // Board (accessible names)
  empty: 'trống',
  'your stone': 'quân của bạn',
  'computer stone': 'quân của máy',
  '{cell}, {who}': '{cell}, {who}',
  'Caro board, {size} by {size}': 'Bàn cờ Caro, {size} x {size}',
  'blocked square': 'ô bị khóa',
  'last move': 'nước vừa đi',
  'winning line': 'hàng thắng',
  selected: 'đã chọn',

  // Saving the result
  'The game is not finished.': 'Ván cờ chưa kết thúc.',
  'Could not save the game result. Try again.': 'Không thể lưu kết quả ván cờ. Hãy thử lại.',
  'Could not clear the saved game. Try again.': 'Không thể xóa ván đã lưu. Hãy thử lại.',
  'The engine failed.': 'Bộ máy cờ gặp lỗi.',

  // Tactics trainer, assist mode and Today's practice
  'Make five, block a four, make an open four.': 'Tạo năm quân, chặn bốn, tạo bốn hở.',
  'Four-three, double three, and defending against a three.':
    'Bốn-ba, ba-ba, và phòng thủ trước thế ba.',
  'Chains of fours, and defending against a four-three.':
    'Chuỗi bốn liên tiếp, và phòng thủ trước thế bốn-ba.',
  'Positions where the blocked-ends rule changes the answer.':
    'Các thế cờ mà luật chặn hai đầu làm đổi đáp án.',
  'Make five': 'Tạo năm quân',
  'Block a four': 'Chặn bốn',
  'Double three (3-3)': 'Ba-ba (3-3)',
  'Defend against a three': 'Phòng thủ trước thế ba',
  'Chain of fours': 'Chuỗi bốn liên tiếp',
  'Defend against a four-three': 'Phòng thủ trước thế bốn-ba',
  'Make five in a row.': 'Tạo năm quân liên tiếp.',
  'The opponent threatens to make five. Stop them.':
    'Đối thủ đang đe dọa tạo năm quân. Hãy ngăn họ lại.',
  'Find the move that wins by making a four the opponent cannot stop.':
    'Tìm nước đi thắng bằng cách tạo ra bốn mà đối thủ không thể chặn.',
  'Find the move that wins by force.': 'Tìm nước đi thắng chắc chắn.',
  'The opponent threatens a winning attack. Find a move that stops it.':
    'Đối thủ đang đe dọa một đòn tấn công thắng. Hãy tìm nước đi ngăn được nó.',
  'That makes five in a row, so you win.': 'Nước này tạo năm quân liên tiếp, nên bạn thắng.',
  'That makes an open four: the opponent cannot stop both ends.':
    'Nước này tạo bốn hở: đối thủ không thể chặn cả hai đầu.',
  'That makes two fours at once: the opponent can only block one.':
    'Nước này tạo hai bốn cùng lúc: đối thủ chỉ chặn được một.',
  'That makes a four, so the opponent must block. Your second line then becomes a four they cannot stop.':
    'Nước này tạo bốn, nên đối thủ buộc phải chặn. Sau đó hàng thứ hai của bạn trở thành bốn mà họ không thể chặn.',
  'That starts a chain of fours. Each one forces a single reply, and the last one cannot be stopped.':
    'Nước này mở đầu một chuỗi bốn liên tiếp. Mỗi bốn buộc đối thủ chỉ có một cách đáp, và bốn cuối cùng không thể chặn được.',
  'That makes two threats at once. Whatever the opponent replies, you can still make a four they cannot stop.':
    'Nước này tạo hai đe dọa cùng lúc. Dù đối thủ đáp thế nào, bạn vẫn tạo được bốn mà họ không thể chặn.',
  'That wins by force.': 'Nước này thắng chắc chắn.',
  'That stops the opponent from making five.': 'Nước này ngăn đối thủ tạo năm quân.',
  'Good defence: after this move the opponent has no open four, four-three, double three or chain of fours.':
    'Phòng thủ tốt: sau nước này đối thủ không còn bốn hở, bốn-ba, ba-ba hay chuỗi bốn nào.',
  'That makes five, but both ends are blocked, so it does not win under this rule.':
    'Nước này tạo năm quân nhưng bị chặn cả hai đầu, nên không thắng theo luật này.',
  'Your four does not help: the opponent makes five first, at {cell}.':
    'Bốn của bạn không giúp được: đối thủ tạo năm quân trước, tại {cell}.',
  'That leaves the opponent a five at {cell}.': 'Nước này để đối thủ tạo được năm quân tại {cell}.',
  'That does not make five. Look for a row of four stones with a free square at its end.':
    'Nước này chưa tạo năm quân. Hãy tìm hàng bốn quân còn ô trống ở đầu.',
  'The opponent can still force a win after that: an open four, a four-three or a chain of fours.':
    'Sau nước đó đối thủ vẫn ép thắng được: bằng bốn hở, bốn-ba hoặc chuỗi bốn.',
  'That makes a four, but the opponent can stop it with one move, and it does not lead to a forced win.':
    'Nước này tạo bốn, nhưng đối thủ chặn được bằng một nước và không dẫn tới thế thắng chắc chắn.',
  'That does not force a win: the opponent gets time to defend.':
    'Nước này không ép được thắng: đối thủ có thời gian phòng thủ.',
  'This makes five in a row, so you win.': 'Nước này tạo năm quân liên tiếp, nên bạn thắng.',
  "This blocks the opponent's four, so they cannot make five.":
    'Nước này chặn bốn của đối thủ, nên họ không thể tạo năm quân.',
  'This makes a four the opponent cannot stop.': 'Nước này tạo bốn mà đối thủ không thể chặn.',
  'This makes a four, so the opponent must block, and your second line then becomes a four they cannot stop.':
    'Nước này tạo bốn, nên đối thủ buộc phải chặn, rồi hàng thứ hai của bạn trở thành bốn mà họ không thể chặn.',
  'This builds your strongest line.': 'Nước này phát triển hàng mạnh nhất của bạn.',
  'The engine rates this as the best move here.': 'Máy đánh giá đây là nước đi tốt nhất ở thế này.',
  'wrong move': 'nước sai',
  'correct move': 'nước đúng',
  'suggested move': 'nước gợi ý',
  'you would make five here': 'bạn sẽ tạo năm quân ở đây',
  'you would make an open four here': 'bạn sẽ tạo bốn hở ở đây',
  'you would make a four-three here': 'bạn sẽ tạo bốn-ba ở đây',
  'the opponent would make five here': 'đối thủ sẽ tạo năm quân ở đây',
  'the opponent would make an open four here': 'đối thủ sẽ tạo bốn hở ở đây',
  'the opponent would make a four-three here': 'đối thủ sẽ tạo bốn-ba ở đây',
  Tactics: 'Chiến thuật',
  'Daily puzzle': 'Bài đố mỗi ngày',
  'Puzzle {n} of {total}': 'Bài {n} trên {total}',
  'Short positions from real games. Tap the move. No timer: just keep going.':
    'Những thế cờ ngắn từ các ván thật. Chạm vào nước đi. Không có đồng hồ: cứ tiếp tục thôi.',
  'Solved today': 'Đã giải hôm nay',
  'Play it again': 'Chơi lại',
  "Play today's puzzle": 'Giải bài đố hôm nay',
  'Practice by level': 'Luyện theo độ khó',
  'Solved {done} of {total}': 'Đã giải {done} trên {total}',
  'Next puzzle': 'Thế cờ tiếp theo',
  'All levels': 'Tất cả độ khó',
  "Today's practice": 'Luyện tập hôm nay',
  'Tactics: {level}': 'Chiến thuật: {level}',
  'Read: {chapter}': 'Đọc: {chapter}',
  'Play a {level} game': 'Chơi một ván mức {level}',
  'Try to beat the computer. Hint and Show threats are there if you need them.':
    'Hãy thử thắng máy. Có Gợi ý và Hiện đe dọa nếu bạn cần.',
  'Practise tactics': 'Luyện chiến thuật',
  'Open the handbook': 'Mở cẩm nang',
  'Start a game': 'Bắt đầu một ván',
  'Tactics trainer': 'Luyện chiến thuật',
  'Puzzles from real games, with a daily puzzle.': 'Bài đố từ các ván thật, kèm một bài mỗi ngày.',
  'Games where you used Hint are kept in the list but not counted in your record.':
    'Các ván bạn dùng Gợi ý vẫn nằm trong danh sách nhưng không được tính vào thành tích.',
  'Hint used': 'Đã dùng gợi ý',
  'Threats: {you} for you, {opponent} for the opponent.':
    'Đe dọa: {you} của bạn, {opponent} của đối thủ.',
  'Solid outline: you would make it. Dashed outline: the opponent would. 5 is five, 4 is a four that cannot be stopped, 43 is a four-three.':
    'Viền liền: bạn sẽ tạo được. Viền đứt: đối thủ sẽ tạo được. 5 là năm quân, 4 là bốn không thể chặn, 43 là bốn-ba.',
  'Looking for a hint…': 'Đang tìm gợi ý…',
  'Could not find a hint. Try again.': 'Không tìm được gợi ý. Hãy thử lại.',
  'Hint: {cell}.': 'Gợi ý: {cell}.',
  'You used a hint, so this game will not count in your win rate.':
    'Bạn đã dùng gợi ý, nên ván này sẽ không được tính vào tỷ lệ thắng.',
  'Show threats': 'Hiện đe dọa',
};
