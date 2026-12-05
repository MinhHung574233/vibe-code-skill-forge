/** Vietnamese strings: rubikLearn. Key = the exact English source string. */
export const rubikLearn: Record<string, string> = {
  'Corner view': 'Góc nhìn 3 mặt',
  'Look left': 'Nhìn sang trái',
  'Look right': 'Nhìn sang phải',
  'Look up': 'Nhìn lên',
  'Look down': 'Nhìn xuống',
  'Reset view': 'Đặt lại',
  'Drag the cube to look around.': 'Kéo khối để xem mọi phía.',

  // ---- Cube pictures and the algorithm player ----
  'Cube picture': 'Hình khối rubik',
  '3D view': 'Xem 3D',
  'Flat view': 'Xem phẳng',
  'Show front': 'Về mặt trước',
  'Turn around': 'Xoay sang mặt sau',
  'You see the bottom, back and left faces.': 'Bạn đang thấy mặt dưới, mặt sau và mặt trái.',
  'You see the top, front and right faces.': 'Bạn đang thấy mặt trên, mặt trước và mặt phải.',
  'This algorithm could not be read.': 'Không đọc được công thức này.',
  'Start. The cube before the first move.': 'Bắt đầu. Khối rubik trước nước đi đầu tiên.',
  'Move {n} of {total}: {move}. {what}': 'Nước {n} trên {total}: {move}. {what}',
  'The cube before the first move of {algorithm}':
    'Khối rubik trước nước đi đầu tiên của {algorithm}',
  'The cube after move {n} of {total}': 'Khối rubik sau nước {n} trên {total}',
  'Go to move {n}: {move}': 'Chuyển đến nước {n}: {move}',
  'Step {n} of {total}': 'Bước {n}/{total}',
  Previous: 'Trước',
  Next: 'Sau',
  Pause: 'Dừng',
  Reset: 'Đặt lại',
  'Some moves turn the whole cube or the middle. The picture shows the result.':
    'Một số nước xoay cả khối hoặc tầng giữa. Hình cho bạn thấy kết quả.',

  // ---- Cube lab ----
  'Cube lab': 'Phòng thử khối rubik',
  'Turn the cube with the buttons, undo mistakes, and set up any position you like.':
    'Xoay khối bằng các nút, hoàn tác khi nhầm, và dựng bất kỳ vị trí nào bạn muốn.',
  'Turn the {face} clockwise ({move})': 'Xoay {face} theo chiều kim đồng hồ ({move})',
  'Turn the {face} counter-clockwise, {move}': 'Xoay {face} ngược chiều kim đồng hồ, {move}',
  'Turn the {face} half a turn, {move}': 'Xoay {face} nửa vòng, {move}',
  "I could not read that. Use letters such as R, U and F, with the marks ' and 2, separated by spaces.":
    "Mình không đọc được. Hãy dùng các chữ như R, U và F, cùng dấu ' và số 2, cách nhau bằng dấu cách.",
  'Your cube. {summary}': 'Khối rubik của bạn. {summary}',
  'Solved!': 'Đã giải xong!',
  'Not solved yet': 'Chưa giải xong',
  'Goal reached: {goal}.': 'Đã đạt mục tiêu: {goal}.',
  'Goal: {goal}.': 'Mục tiêu: {goal}.',
  'Top row: clockwise. Middle row: counter-clockwise (the tick). Bottom row: half turn (2).':
    'Hàng trên: theo chiều kim đồng hồ. Hàng giữa: ngược chiều kim đồng hồ (dấu phẩy trên). Hàng dưới: nửa vòng (số 2).',
  '1 move so far': 'Đã xoay 1 nước',
  '{n} moves so far': 'Đã xoay {n} nước',
  '(showing the last {n})': '(hiện {n} nước gần nhất)',
  'Your moves': 'Các nước bạn đã xoay',
  'Set up a case': 'Dựng một tình huống',
  'Type the moves to start from': 'Gõ các nước để bắt đầu từ đó',
  'Set up': 'Dựng',
  'The moves are played on a solved cube. Leave it empty for a solved cube.':
    'Các nước được xoay trên khối đã giải. Để trống nếu muốn một khối đã giải.',
  'The cube is solved. Every face is one solid colour.':
    'Khối đã giải xong. Mỗi mặt chỉ có một màu.',
  'No face is one solid colour yet.': 'Chưa có mặt nào chỉ có một màu.',
  'Faces that are one solid colour: {faces}.': 'Các mặt chỉ có một màu: {faces}.',
  'Done so far: {stages}.': 'Đã xong: {stages}.',

  // ---- Goals ----
  'a daisy (four white edges around the yellow centre)':
    'một bông cúc (bốn cạnh trắng quanh tâm vàng)',
  'a white cross on the bottom, matching the side centres':
    'một chữ thập trắng ở đáy, khớp với các tâm bên cạnh',
  'the bottom layer solved': 'tầng đáy đã xong',
  'the bottom two layers solved': 'hai tầng dưới đã xong',
  'a yellow cross on top': 'một chữ thập vàng ở mặt trên',
  'the whole top face yellow': 'cả mặt trên màu vàng',
  'the top edges in their places': 'các cạnh tầng trên đúng chỗ',
  'the top corners in their places': 'các góc tầng trên đúng chỗ',
  'the cube solved': 'khối rubik đã giải xong',

  // ---- Colours and places ----
  yellow: 'vàng',
  white: 'trắng',
  green: 'xanh lá',
  blue: 'xanh dương',
  orange: 'cam',
  red: 'đỏ',
  'top face': 'mặt trên',
  'bottom face': 'mặt dưới',
  'left face': 'mặt trái',
  'right face': 'mặt phải',
  'front face': 'mặt trước',
  'back face': 'mặt sau',
  'front side': 'phía trước',
  'back side': 'phía sau',

  // ---- What the symbols mean ----
  'What do these letters mean?': 'Các chữ cái này nghĩa là gì?',
  'How to read the letters': 'Cách đọc các chữ cái',
  'Right face': 'Mặt phải',
  'Left face': 'Mặt trái',
  'Up face (the top)': 'Mặt trên (Up)',
  'Down face (the bottom)': 'Mặt dưới (Down)',
  'Front face': 'Mặt trước',
  'Back face': 'Mặt sau',
  'No mark: turn that face a quarter turn clockwise, looking straight at it.':
    'Không có dấu: xoay mặt đó một phần tư vòng theo chiều kim đồng hồ, khi bạn nhìn thẳng vào mặt đó.',
  '(a tick) means counter-clockwise, the other way round.':
    '(dấu phẩy trên) nghĩa là ngược chiều kim đồng hồ, tức là xoay theo chiều ngược lại.',
  'means a half turn, two quarter turns.': 'nghĩa là nửa vòng, tức hai lần một phần tư vòng.',
  'Read from left to right. Tap any move to see what it does.':
    'Đọc từ trái sang phải. Chạm vào một nước để xem nó làm gì.',
  'Open the full lesson': 'Mở bài học đầy đủ',
  'A solved cube, before the move': 'Một khối đã giải, trước khi xoay',
  Before: 'Trước',
  'The same cube after {token}': 'Cũng khối đó sau {token}',
  'After {token}': 'Sau {token}',
  'a quarter turn clockwise': 'một phần tư vòng theo chiều kim đồng hồ',
  'a quarter turn counter-clockwise': 'một phần tư vòng ngược chiều kim đồng hồ',
  'a half turn': 'nửa vòng',
  '{face} and the middle layer next to it': '{face} cùng tầng giữa kề bên',
  'middle layer between left and right': 'tầng giữa nằm giữa mặt trái và mặt phải',
  'middle layer between top and bottom': 'tầng giữa nằm giữa mặt trên và mặt dưới',
  'middle layer between front and back': 'tầng giữa nằm giữa mặt trước và mặt sau',
  'whole cube': 'cả khối',
  '{name}, clockwise': '{name}, theo chiều kim đồng hồ',
  '{name}, counter-clockwise': '{name}, ngược chiều kim đồng hồ',
  '{name}, half turn': '{name}, nửa vòng',
  '{token} is not a cube move. Moves are letters such as R, U or F.':
    '{token} không phải là một nước xoay. Các nước xoay là những chữ như R, U hoặc F.',
  '{symbol}: turn the {face} a quarter turn clockwise, as if you look straight at that face.':
    '{symbol}: xoay {face} một phần tư vòng theo chiều kim đồng hồ, như thể bạn nhìn thẳng vào mặt đó.',
  '{symbol}: turn the {face} a quarter turn counter-clockwise. The little tick means “the other way round”. Say it “{letter} prime”.':
    '{symbol}: xoay {face} một phần tư vòng ngược chiều kim đồng hồ. Dấu phẩy trên nghĩa là “xoay ngược lại”. Đọc là “{letter} prime”.',
  '{symbol}: turn the {face} a half turn (two quarter turns). The direction does not matter. Say it “{letter} two”.':
    '{symbol}: xoay {face} nửa vòng (hai lần một phần tư vòng). Xoay chiều nào cũng được. Đọc là “{letter} two”.',
  'Only the layer on that face turns. The middle piece of the face (the centre) stays where it is.':
    'Chỉ tầng nằm ở mặt đó xoay. Viên ở giữa mặt (tâm) vẫn ở nguyên chỗ.',
  '{symbol}: a small letter is a wide turn. Turn the {face} and the middle layer next to it together, {dir}.':
    '{symbol}: chữ thường là nước xoay rộng. Xoay {face} cùng tầng giữa kề bên cùng lúc, {dir}.',
  'It turns the same way as {base}, but two layers move instead of one.':
    'Chiều xoay giống {base}, nhưng có hai tầng cùng xoay thay vì một.',
  '{symbol}: turn only the {layer}, {dir}.': '{symbol}: chỉ xoay {layer}, {dir}.',
  'The clockwise direction follows {face}: M follows L, E follows D, S follows F.':
    'Chiều thuận theo {face}: M theo L, E theo D, S theo F.',
  '{symbol}: turn the whole cube in your hands, {dir}, the same way as {face}.':
    '{symbol}: xoay cả khối trong tay bạn, {dir}, cùng chiều với {face}.',
  'Nothing gets scrambled. You only change which side you are looking at.':
    'Khối không bị xáo trộn. Bạn chỉ đổi mặt mình đang nhìn.',
  'The centre piece on the {from} swaps places with the one on the {to}.':
    'Viên tâm ở {from} đổi chỗ với viên tâm ở {to}.',
  'The centre piece on the {from} moves to the {to}.': 'Viên tâm ở {from} chuyển sang {to}.',
  'Pieces on the {from} of that layer swap with pieces on the {to}.':
    'Các viên ở {from} của tầng đó đổi chỗ với các viên ở {to}.',
  'Pieces on the {from} of that layer swing round to the {to}.':
    'Các viên ở {from} của tầng đó xoay sang {to}.',

  // ---- Course screens ----
  'Learn the cube': 'Học giải khối rubik',
  'Start here: the basics': 'Bắt đầu tại đây: kiến thức cơ bản',
  'Beginner method: solve the whole cube': 'Phương pháp cơ bản: giải cả khối',
  'Intermediate: go faster': 'Trung cấp: giải nhanh hơn',
  '{done} of {total} chapters': '{done} trên {total} chương',
  '{done} of {total} chapters completed': 'Đã hoàn thành {done} trên {total} chương',
  'Start: {title}': 'Bắt đầu: {title}',
  'Continue: {title}': 'Tiếp tục: {title}',
  'You have finished every chapter. Well done!': 'Bạn đã học hết mọi chương. Làm tốt lắm!',
  Tools: 'Công cụ',
  'A cube you can turn, undo and scramble': 'Một khối rubik để bạn xoay, hoàn tác và xáo trộn',
  'R, U, F and the marks after them': 'R, U, F và các dấu đi kèm',
  'New to the cube? Start here': 'Mới làm quen với khối rubik? Bắt đầu tại đây',
  'Keep learning': 'Học tiếp',
  'A friendly course from your first turn to a full solve, with a cube you can play with. You do not need to know anything yet.':
    'Một khóa học thân thiện từ lần xoay đầu tiên đến khi giải xong cả khối, kèm một khối rubik để bạn thử. Bạn chưa cần biết gì cả.',
  'Next up: {title}': 'Tiếp theo: {title}',
  'Open the course': 'Mở khóa học',
  Chapter: 'Chương',
  'Chapter not found': 'Không tìm thấy chương',
  'This chapter does not exist.': 'Chương này không tồn tại.',
  'Chapter {n} of {total}': 'Chương {n} trên {total}',
  'Hide the answer': 'Ẩn đáp án',
  'Show an answer': 'Xem một đáp án',
  'One way to do it. Tap a move to see what it means.':
    'Đây là một cách làm. Chạm vào một nước để xem nghĩa của nó.',
  'An answer': 'Một đáp án',
  'Try it': 'Thử xem',
  'Hide the hint': 'Ẩn gợi ý',
  'Chapter complete.': 'Đã hoàn thành chương.',
  'You need 2 correct answers to complete the chapter. Read it again and retry.':
    'Bạn cần trả lời đúng 2 câu để hoàn thành chương. Hãy đọc lại và thử lại.',
  'Next chapter': 'Chương tiếp theo',
  'Back to the course': 'Quay lại khóa học',

  // ---- Chapter 1: Meet the cube ----
  'Meet the cube': 'Làm quen với khối rubik',
  'Centres, edges and corners, and how the colours are laid out.':
    'Viên tâm, viên cạnh, viên góc và cách sắp xếp màu sắc.',
  'A Rubik cube looks hard, but it follows a few simple rules. In this chapter you only look. Nothing to memorise yet.':
    'Khối rubik trông có vẻ khó, nhưng nó chỉ theo vài quy tắc đơn giản. Trong chương này bạn chỉ cần nhìn. Chưa cần học thuộc gì cả.',
  'A solved cube. Every face is one colour. Here yellow is on top and green is in front. Use the buttons to look at it from another side.':
    'Một khối đã giải. Mỗi mặt có một màu. Ở đây mặt vàng ở trên và mặt xanh lá ở phía trước. Dùng các nút để nhìn khối từ phía khác.',
  'Every face has a square in the middle. It is called the centre. Centres never move to another place. They only spin on the spot. So the centre tells you the colour of its face: the yellow centre is the yellow face, always.':
    'Mỗi mặt có một ô ở chính giữa, gọi là tâm. Tâm không bao giờ đổi chỗ, nó chỉ xoay tại chỗ. Vì vậy tâm cho bạn biết màu của mặt đó: tâm vàng là mặt vàng, luôn luôn như vậy.',
  '6 centres, one colour each. They never change places.':
    '6 viên tâm, mỗi viên một màu. Chúng không bao giờ đổi chỗ.',
  '12 edges, two colours each. They sit between two centres.':
    '12 viên cạnh, mỗi viên hai màu. Chúng nằm giữa hai tâm.',
  '8 corners, three colours each. They sit where three faces meet.':
    '8 viên góc, mỗi viên ba màu. Chúng nằm nơi ba mặt gặp nhau.',
  'You never move a single piece by hand. You turn a whole face, nine squares at once. A turn moves four edges and four corners, and leaves the centres where they are.':
    'Bạn không bao giờ di chuyển từng viên riêng lẻ. Bạn xoay cả một mặt, chín ô cùng lúc. Một nước xoay di chuyển bốn viên cạnh và bốn viên góc, còn các tâm vẫn ở nguyên chỗ.',
  'The right face was turned once. Look at the six centres: none of them moved. Only edges and corners from that face changed places.':
    'Mặt phải vừa được xoay một lần. Hãy nhìn sáu viên tâm: không viên nào đổi chỗ. Chỉ có các viên cạnh và viên góc của mặt đó đổi chỗ.',
  'Yellow is opposite white.': 'Vàng đối diện với trắng.',
  'Green is opposite blue.': 'Xanh lá đối diện với xanh dương.',
  'Red is opposite orange.': 'Đỏ đối diện với cam.',
  'Hold the cube with yellow on top and green facing you. All pictures in this course are drawn that way. If your cube has other colours, the pairs of opposite colours are still the same on most cubes. Check yours.':
    'Hãy cầm khối với mặt vàng ở trên và mặt xanh lá hướng về phía bạn. Mọi hình trong khóa học này đều vẽ theo cách đó. Nếu khối của bạn có màu khác, các cặp màu đối diện vẫn giống nhau trên hầu hết các khối. Hãy kiểm tra khối của bạn.',
  'Which pieces never move to another place when you turn faces?':
    'Những viên nào không bao giờ đổi chỗ khi bạn xoay các mặt?',
  'The six centres': 'Sáu viên tâm',
  'The twelve edges': 'Mười hai viên cạnh',
  'The eight corners': 'Tám viên góc',
  'The yellow pieces': 'Các viên màu vàng',
  'Centres only spin on the spot, so they always show the colour of their face.':
    'Tâm chỉ xoay tại chỗ, nên chúng luôn cho thấy màu của mặt đó.',
  'How many corner pieces does a Rubik cube have?': 'Khối rubik có bao nhiêu viên góc?',
  '8 corners': '8 viên góc',
  '6 corners': '6 viên góc',
  '12 corners': '12 viên góc',
  '20 corners': '20 viên góc',
  'There are 8 corners with three colours each, 12 edges with two colours each, and 6 centres.':
    'Có 8 viên góc với ba màu mỗi viên, 12 viên cạnh với hai màu mỗi viên và 6 viên tâm.',
  'On a standard cube, which colour is opposite white?':
    'Trên khối rubik tiêu chuẩn, màu nào đối diện với màu trắng?',
  Yellow: 'Vàng',
  Green: 'Xanh lá',
  Red: 'Đỏ',
  Blue: 'Xanh dương',
  'White is opposite yellow, green is opposite blue, and red is opposite orange.':
    'Trắng đối diện vàng, xanh lá đối diện xanh dương, và đỏ đối diện cam.',

  // ---- Chapter 2: Reading the symbols ----
  'Reading the symbols': 'Đọc các ký hiệu',
  'What R, U, F and the marks after them mean.': 'R, U, F và các dấu đi kèm có nghĩa là gì.',
  'Cubers write moves as letters, so a whole solution fits on one line. Once you can read them you can follow any guide in the world. A letter means: turn that face a quarter turn clockwise, as if you look straight at that face. Clockwise is the way the hands of a clock go.':
    'Người chơi rubik viết các nước xoay bằng chữ cái, nên cả một lời giải nằm gọn trên một dòng. Khi đã đọc được, bạn có thể làm theo mọi hướng dẫn trên thế giới. Một chữ cái nghĩa là: xoay mặt đó một phần tư vòng theo chiều kim đồng hồ, như thể bạn nhìn thẳng vào mặt đó. Chiều kim đồng hồ là chiều các kim đồng hồ chạy.',
  'R is the Right face.': 'R là mặt phải (Right).',
  'L is the Left face.': 'L là mặt trái (Left).',
  'U is the Up face, the top.': 'U là mặt trên (Up).',
  'D is the Down face, the bottom.': 'D là mặt dưới (Down).',
  'F is the Front face, the one facing you.': 'F là mặt trước (Front), mặt hướng về phía bạn.',
  'B is the Back face, the one behind.': 'B là mặt sau (Back), mặt ở phía sau.',
  'Six moves. Tap each one to see what it does.':
    'Sáu nước xoay. Chạm vào từng nước để xem nó làm gì.',
  "A tick after the letter, like R', means the other way round: counter-clockwise. Say it R prime. A 2 after the letter, like R2, means a half turn, two quarter turns. It does not matter which way you turn for a half turn.":
    "Dấu phẩy trên sau chữ cái, như R', nghĩa là xoay ngược lại: ngược chiều kim đồng hồ. Đọc là R prime. Số 2 sau chữ cái, như R2, nghĩa là nửa vòng, tức hai lần một phần tư vòng. Với nửa vòng, bạn xoay chiều nào cũng được.",
  'The same face three ways, then again for the top. Tap to compare.':
    'Cùng một mặt xoay theo ba cách, rồi lặp lại với mặt trên. Chạm để so sánh.',
  "A list of moves is read from left to right, one after the other. Press Next to follow R U R' U' on the cube.":
    "Một dãy nước xoay được đọc từ trái sang phải, nước này rồi đến nước kia. Nhấn Sau để làm theo R U R' U' trên khối.",
  'Someone turned the right face once (R). Undo it with one move so the cube is solved again.':
    'Ai đó đã xoay mặt phải một lần (R). Hãy hoàn tác bằng một nước để khối giải xong trở lại.',
  'To undo a clockwise turn, turn the same face the other way round.':
    'Để hoàn tác một nước xoay theo chiều kim đồng hồ, hãy xoay cùng mặt đó theo chiều ngược lại.',
  'The moves R and then U were done. Undo both. You have to undo the last move first.':
    'Các nước R rồi U đã được xoay. Hãy hoàn tác cả hai. Bạn phải hoàn tác nước cuối cùng trước.',
  'Think of taking off socks and shoes: the last thing you did comes off first.':
    'Hãy nghĩ như khi cởi tất và giày: thứ bạn mang sau cùng được cởi ra trước.',
  'What does the letter F stand for in cube moves?': 'Chữ F trong các nước xoay rubik nghĩa là gì?',
  'The front face, the one facing you': 'Mặt trước, mặt hướng về phía bạn',
  'The face you turned first': 'Mặt bạn xoay đầu tiên',
  'The face with the fewest colours': 'Mặt có ít màu nhất',
  'The fastest move': 'Nước xoay nhanh nhất',
  'F is the Front face. The other letters are R, L, U, D and B for right, left, up, down and back.':
    'F là mặt trước (Front). Các chữ còn lại là R, L, U, D và B cho phải, trái, trên, dưới và sau.',
  "What does R' (R with a tick) mean?": "R' (R có dấu phẩy trên) nghĩa là gì?",
  'Turn the right face a quarter turn counter-clockwise':
    'Xoay mặt phải một phần tư vòng ngược chiều kim đồng hồ',
  'Turn the right face a quarter turn clockwise':
    'Xoay mặt phải một phần tư vòng theo chiều kim đồng hồ',
  'Turn the right face twice': 'Xoay mặt phải hai lần',
  'Turn the whole cube to the right': 'Xoay cả khối sang phải',
  'The tick means the opposite direction: counter-clockwise, as if you look straight at the face.':
    'Dấu phẩy trên nghĩa là chiều ngược lại: ngược chiều kim đồng hồ, như thể bạn nhìn thẳng vào mặt đó.',
  'You see U2 in a list of moves. What do you do?':
    'Bạn thấy U2 trong một dãy nước xoay. Bạn làm gì?',
  'Turn the top face a half turn': 'Xoay mặt trên nửa vòng',
  'Turn the top face a quarter turn counter-clockwise':
    'Xoay mặt trên một phần tư vòng ngược chiều kim đồng hồ',
  'Turn the top and the bottom face together': 'Xoay mặt trên và mặt dưới cùng lúc',
  'Turn the top face three times': 'Xoay mặt trên ba lần',
  'A 2 means two quarter turns, which is a half turn. The direction does not matter.':
    'Số 2 nghĩa là hai lần một phần tư vòng, tức là nửa vòng. Chiều xoay không quan trọng.',

  // ---- Chapter 3: The white cross ----
  'The first layer: a white cross': 'Tầng đầu tiên: chữ thập trắng',
  'The daisy method: make a daisy, then drop it into a white cross.':
    'Phương pháp bông cúc: làm một bông cúc, rồi hạ xuống thành chữ thập trắng.',
  'We solve the cube one layer at a time, starting at the bottom, which is white. First we make a white cross. Each white edge must also match the centre next to it. A white cross with wrong side colours is not a cross yet.':
    'Chúng ta giải từng tầng một, bắt đầu từ tầng đáy màu trắng. Trước hết ta làm một chữ thập trắng. Mỗi viên cạnh trắng còn phải khớp màu với tâm bên cạnh. Chữ thập trắng mà màu bên cạnh sai thì chưa phải là chữ thập.',
  'Step one is the daisy. Bring the four white edge pieces to the top layer, around the yellow centre, with the white squares facing up. They look like the petals of a flower.':
    'Bước một là bông cúc. Đưa bốn viên cạnh trắng lên tầng trên, quanh tâm vàng, với các ô trắng hướng lên. Trông chúng như những cánh hoa.',
  'A white edge at the bottom with white facing down: turn its face a half turn (for example F2). It jumps to the top with white up. If that top spot is already a petal, turn U first to make room.':
    'Viên cạnh trắng ở tầng đáy với ô trắng hướng xuống: xoay mặt của nó nửa vòng (ví dụ F2). Nó nhảy lên tầng trên với ô trắng hướng lên. Nếu chỗ đó ở trên đã có một cánh hoa, hãy xoay U trước để chừa chỗ.',
  "A white edge in the middle layer: turn the face that carries it up. White on the front square of the front-right edge: turn R. White on the right square: turn F counter-clockwise (F').":
    "Viên cạnh trắng ở tầng giữa: xoay mặt đưa nó lên trên. Ô trắng nằm ở ô phía trước của viên cạnh trước-phải: xoay R. Ô trắng nằm ở ô bên phải: xoay F ngược chiều kim đồng hồ (F').",
  'A white edge in the top layer with white on its side: turn that face once (for example F) to drop it into the middle layer, then use the rule above.':
    'Viên cạnh trắng ở tầng trên với ô trắng nằm ở bên hông: xoay mặt đó một lần (ví dụ F) để hạ nó xuống tầng giữa, rồi dùng quy tắc ở trên.',
  'Two petals are already in the daisy. Lift the other two white edges to finish the daisy: four white edges around the yellow centre, white facing up.':
    'Hai cánh hoa đã nằm trong bông cúc. Hãy đưa hai viên cạnh trắng còn lại lên để hoàn thành bông cúc: bốn cạnh trắng quanh tâm vàng, ô trắng hướng lên.',
  'The two white edges still at the bottom are at the back and the left. Use half turns.':
    'Hai viên cạnh trắng còn ở đáy nằm ở phía sau và bên trái. Hãy dùng các nước nửa vòng.',
  'Step two: turn the top layer (U) until one petal has its side colour matching the centre below it. Then turn that face a half turn. The white edge drops to the bottom and becomes part of the cross. Do the same for the other three petals.':
    'Bước hai: xoay tầng trên (U) cho đến khi màu bên hông của một cánh hoa khớp với tâm bên dưới nó. Rồi xoay mặt đó nửa vòng. Viên cạnh trắng rơi xuống đáy và trở thành một phần của chữ thập. Làm tương tự với ba cánh hoa còn lại.',
  'A daisy turning into a cross, one half turn at a time. Here the rest of the cube happens to be solved too. On your cube the other pieces will still be mixed up.':
    'Một bông cúc biến thành chữ thập, mỗi lần một nửa vòng. Ở đây phần còn lại của khối tình cờ cũng đã giải xong. Trên khối của bạn, các viên khác vẫn còn lộn xộn.',
  'A daisy with the top layer turned a little. Make the white cross on the bottom with all four side colours matching.':
    'Một bông cúc với tầng trên bị xoay lệch một chút. Hãy làm chữ thập trắng ở đáy sao cho cả bốn màu bên cạnh đều khớp.',
  'Turn U until the petals match their centres, then half-turn each of the four side faces.':
    'Xoay U cho đến khi các cánh hoa khớp với tâm của chúng, rồi xoay nửa vòng từng mặt trong bốn mặt bên.',
  'Check your cross: look at the side of each white edge. Its second colour must match the centre of that side. If two are swapped, turn the top layer, then bring the swapped petals back up and drop them in the right places.':
    'Kiểm tra chữ thập của bạn: nhìn bên hông của từng viên cạnh trắng. Màu thứ hai của nó phải khớp với tâm của mặt đó. Nếu hai viên bị đổi chỗ, hãy xoay tầng trên, đưa các cánh hoa bị đổi chỗ lên lại rồi hạ chúng xuống đúng chỗ.',
  'In the daisy method, where do the four white edges go first?':
    'Trong phương pháp bông cúc, bốn viên cạnh trắng được đưa đến đâu trước tiên?',
  'Around the yellow centre on top, with white facing up':
    'Quanh tâm vàng ở trên, với ô trắng hướng lên',
  'Around the white centre at the bottom': 'Quanh tâm trắng ở đáy',
  'On the front face only': 'Chỉ ở mặt trước',
  'Next to the corners in the middle layer': 'Cạnh các viên góc ở tầng giữa',
  'The daisy puts the white edges on the top layer around the yellow centre. Later you drop them down to make the cross.':
    'Bông cúc đặt các cạnh trắng ở tầng trên quanh tâm vàng. Sau đó bạn hạ chúng xuống để tạo chữ thập.',
  'A white petal has green on its front side and the front centre is green. What do you do?':
    'Một cánh hoa trắng có màu xanh lá ở mặt trước và tâm mặt trước cũng là xanh lá. Bạn làm gì?',
  'Turn the front face a half turn so the edge drops to the bottom':
    'Xoay mặt trước nửa vòng để viên cạnh rơi xuống đáy',
  'Turn the front face a quarter turn clockwise':
    'Xoay mặt trước một phần tư vòng theo chiều kim đồng hồ',
  'Turn the whole cube upside down': 'Lật ngược cả khối',
  'Leave it and turn the back face': 'Bỏ nó đó và xoay mặt sau',
  'A half turn of the front face moves the edge from the top to the bottom with white down, and green still matches.':
    'Xoay mặt trước nửa vòng đưa viên cạnh từ trên xuống đáy với ô trắng hướng xuống, và màu xanh lá vẫn khớp.',
  'Why must the side colour of each white edge match its centre?':
    'Tại sao màu bên hông của mỗi viên cạnh trắng phải khớp với tâm?',
  'Otherwise the cross is in the wrong place and the next steps will not work':
    'Nếu không, chữ thập sai chỗ và các bước sau sẽ không hoạt động',
  'It is only for looks': 'Chỉ để cho đẹp',
  'So the cube is easier to turn': 'Để khối dễ xoay hơn',
  'Because white edges are heavier': 'Vì các cạnh trắng nặng hơn',
  'The corners and other layers are built around the cross. If a side colour is wrong, everything built on it is wrong.':
    'Các viên góc và các tầng khác được xây quanh chữ thập. Nếu một màu bên hông sai, mọi thứ xây trên đó đều sai.',

  // ---- Chapter 4: First layer corners ----
  'First layer corners': 'Các viên góc tầng đầu',
  "Four white corners with a short move you repeat: R U R' U'.":
    "Bốn viên góc trắng với một dãy ngắn lặp lại: R U R' U'.",
  'Now finish the bottom layer with the four white corners. Each white corner has two more colours. It belongs in the bottom slot between the two centres that have those colours. A white, green and orange corner goes between the green and the orange centre.':
    'Giờ hoàn thành tầng đáy với bốn viên góc trắng. Mỗi viên góc trắng có thêm hai màu nữa. Nó thuộc về ô ở đáy nằm giữa hai tâm có những màu đó. Viên góc trắng, xanh lá và cam nằm giữa tâm xanh lá và tâm cam.',
  'Find a white corner in the top layer. Turn U until it is directly above its slot, in the top front-right position. Then use the trigger. It is just four moves, and you repeat it until the corner drops into place.':
    'Tìm một viên góc trắng ở tầng trên. Xoay U cho đến khi nó nằm ngay phía trên ô của nó, ở vị trí trên trước-phải. Rồi dùng “trigger”. Chỉ có bốn nước, và bạn lặp lại cho đến khi viên góc rơi vào đúng chỗ.',
  'The trigger. Tap the moves to remember what each one does.':
    'Trigger. Chạm vào các nước để nhớ từng nước làm gì.',
  'White square facing right: use the trigger 1 time.':
    'Ô trắng hướng sang phải: dùng trigger 1 lần.',
  'White square facing up: use the trigger 3 times.': 'Ô trắng hướng lên: dùng trigger 3 lần.',
  'White square facing front: use the trigger 5 times.':
    'Ô trắng hướng ra trước: dùng trigger 5 lần.',
  'Stop when the corner is in its slot with white on the bottom. Do not stop early.':
    'Dừng khi viên góc nằm trong ô của nó với ô trắng ở đáy. Đừng dừng sớm.',
  'The white square faces up, so the trigger is used 3 times. Press Next to watch the corner come down.':
    'Ô trắng hướng lên nên dùng trigger 3 lần. Nhấn Sau để xem viên góc hạ xuống.',
  'A white corner that is already in the bottom layer but in the wrong place or twisted? Put it in the bottom front-right slot and use the trigger once. It pops up into the top layer. Then bring it above its own slot and continue as before. During the trigger the cross may wobble, but it always comes back.':
    'Có viên góc trắng đã ở tầng đáy nhưng sai chỗ hoặc bị xoay lệch? Hãy đặt nó vào ô dưới trước-phải và dùng trigger một lần. Nó sẽ bật lên tầng trên. Rồi đưa nó lên phía trên ô của chính nó và tiếp tục như trước. Trong lúc làm trigger, chữ thập có thể bị lệch đi, nhưng nó luôn trở về chỗ cũ.',
  'The white, green and orange corner is above its slot with the white square facing right. Use the trigger to finish the whole bottom layer.':
    'Viên góc trắng, xanh lá và cam nằm phía trên ô của nó với ô trắng hướng sang phải. Hãy dùng trigger để hoàn thành cả tầng đáy.',
  "The trigger is R U R' U'. White facing right means once.":
    "Trigger là R U R' U'. Ô trắng hướng sang phải nghĩa là một lần.",
  'Do the corners one at a time. Each time, turn U first so the corner you want is above its own slot. Never use the trigger when the corner is above the wrong slot.':
    'Làm từng viên góc một. Mỗi lần, hãy xoay U trước để viên góc bạn muốn nằm phía trên đúng ô của nó. Đừng bao giờ dùng trigger khi viên góc đang ở phía trên một ô sai.',
  "You repeat R U R' U' until a white corner drops in. What is that short move called here?":
    "Bạn lặp lại R U R' U' cho đến khi viên góc trắng rơi vào. Dãy nước ngắn đó được gọi là gì ở đây?",
  'The trigger': 'Trigger',
  'The cross': 'Chữ thập',
  'The daisy': 'Bông cúc',
  'The slice': 'Tầng giữa',
  "R U R' U' is the trigger. You repeat it until the corner sits in its slot with white on the bottom.":
    "R U R' U' là trigger. Bạn lặp lại cho đến khi viên góc nằm trong ô của nó với ô trắng ở đáy.",
  'A white corner is above its slot with the white square facing right. How often do you use the trigger?':
    'Một viên góc trắng nằm phía trên ô của nó với ô trắng hướng sang phải. Bạn dùng trigger bao nhiêu lần?',
  'One time': 'Một lần',
  'Three times': 'Ba lần',
  'Five times': 'Năm lần',
  'Zero times': 'Không lần nào',
  'White facing right needs the trigger once. White facing up needs it three times, and white facing front five times.':
    'Ô trắng hướng sang phải cần trigger một lần. Ô trắng hướng lên cần ba lần, và ô trắng hướng ra trước cần năm lần.',
  'A white corner is in the bottom layer, but twisted. What do you do?':
    'Một viên góc trắng đang ở tầng đáy nhưng bị xoay lệch. Bạn làm gì?',
  'Put it in the bottom front-right slot and use the trigger once to lift it up, then insert it again':
    'Đặt nó vào ô dưới trước-phải và dùng trigger một lần để nâng nó lên, rồi đưa nó vào lại',
  'Leave it, it is fine': 'Để yên, như vậy là ổn',
  'Turn the whole cube and start again': 'Xoay cả khối và làm lại từ đầu',
  'Use the trigger five times in the top layer': 'Dùng trigger năm lần ở tầng trên',
  'One trigger pops the corner into the top layer, so you can put it in the right way round.':
    'Một lần trigger đưa viên góc lên tầng trên, nên bạn có thể đặt nó vào đúng chiều.',

  // ---- Chapter 5: The middle layer ----
  'The middle layer': 'Tầng giữa',
  'Four edges, two mirror-image algorithms: go right or go left.':
    'Bốn viên cạnh, hai công thức đối xứng gương: sang phải hoặc sang trái.',
  'The bottom layer is done. Keep white at the bottom. Now place the four edges of the middle layer. Look in the top layer for an edge that has no yellow square. Edges with yellow belong to the top layer. Leave them.':
    'Tầng đáy đã xong. Giữ mặt trắng ở dưới. Giờ đặt bốn viên cạnh của tầng giữa. Tìm trong tầng trên một viên cạnh không có ô vàng. Các viên cạnh có màu vàng thuộc về tầng trên, hãy để yên chúng.',
  'Turn U until the front colour of that edge matches the front centre. Then look at the colour on top. If it matches the right centre, the edge goes to the right. If it matches the left centre, it goes to the left.':
    'Xoay U cho đến khi màu ở phía trước của viên cạnh đó khớp với tâm mặt trước. Rồi nhìn màu ở trên. Nếu nó khớp với tâm bên phải, viên cạnh đi sang phải. Nếu nó khớp với tâm bên trái, viên cạnh đi sang trái.',
  'Edge goes to the right.': 'Viên cạnh đi sang phải.',
  'The edge on the top front has green in front and orange on top. Orange is the right centre, so it goes right. Press Next to follow the moves.':
    'Viên cạnh ở trên trước có màu xanh lá ở phía trước và cam ở trên. Cam là tâm bên phải, nên nó đi sang phải. Nhấn Sau để làm theo các nước.',
  'Edge goes to the left. It is the mirror image of the first one.':
    'Viên cạnh đi sang trái. Đây là bản đối xứng gương của công thức đầu.',
  'An edge is stuck in the middle layer but in the wrong place or flipped? Use the algorithm for that slot once, with the slot at the front. The edge pops out to the top layer. Then insert it the right way.':
    'Có viên cạnh bị kẹt ở tầng giữa nhưng sai chỗ hoặc bị lật? Hãy dùng công thức cho ô đó một lần, với ô đó ở phía trước. Viên cạnh sẽ bật lên tầng trên. Rồi đưa nó vào đúng cách.',
  'The edge on the top front has green in front and red on top. Red is the left centre. Put it into the middle layer so the two bottom layers are solved.':
    'Viên cạnh ở trên trước có màu xanh lá ở phía trước và đỏ ở trên. Đỏ là tâm bên trái. Hãy đưa nó vào tầng giữa để hai tầng dưới được giải xong.',
  "Edge goes to the left: U' L' U L U F U' F'": "Viên cạnh đi sang trái: U' L' U L U F U' F'",
  'The moves look long, but they are two halves. One half moves the edge out of the way and the other half drops it in. Say them out loud while you turn.':
    'Các nước trông dài, nhưng thật ra gồm hai nửa. Một nửa đưa viên cạnh ra khỏi chỗ cũ, nửa kia hạ nó vào. Hãy đọc to chúng khi bạn xoay.',
  'Which edges do you place in this step?': 'Bạn đặt những viên cạnh nào ở bước này?',
  'The four edges of the middle layer, the ones with no yellow':
    'Bốn viên cạnh của tầng giữa, những viên không có màu vàng',
  'The four white edges': 'Bốn viên cạnh trắng',
  'All the edges with yellow': 'Tất cả các viên cạnh có màu vàng',
  'The four corners': 'Bốn viên góc',
  'The middle layer holds four edges. Edges with a yellow square belong to the top layer and wait for later.':
    'Tầng giữa có bốn viên cạnh. Các viên cạnh có ô vàng thuộc về tầng trên và để dành cho sau.',
  'An edge has green in front and orange on top. Green is the front centre and orange is the right centre. Which way does it go?':
    'Một viên cạnh có màu xanh lá ở phía trước và cam ở trên. Xanh lá là tâm mặt trước và cam là tâm bên phải. Nó đi về phía nào?',
  'To the right': 'Sang phải',
  'To the left': 'Sang trái',
  'It stays on top': 'Nó ở lại tầng trên',
  'To the back': 'Ra phía sau',
  'The top colour tells the side. Orange is the right centre, so the edge goes to the right.':
    'Màu ở trên cho biết bên nào. Cam là tâm bên phải, nên viên cạnh đi sang phải.',
  'An edge in the top layer has a yellow square. Can you use it in the middle layer?':
    'Một viên cạnh ở tầng trên có một ô vàng. Bạn có dùng nó cho tầng giữa được không?',
  'No, edges with yellow belong to the top layer':
    'Không, các viên cạnh có màu vàng thuộc về tầng trên',
  'Yes, always': 'Được, luôn luôn',
  'Yes, but only on the back': 'Được, nhưng chỉ ở phía sau',
  'Only after turning the cube upside down': 'Chỉ sau khi lật ngược khối',
  'The middle layer has no yellow at all, so an edge with yellow can not go there.':
    'Tầng giữa hoàn toàn không có màu vàng, nên viên cạnh có màu vàng không thể vào đó.',

  // ---- Chapter 6: The yellow cross ----
  'The yellow cross': 'Chữ thập vàng',
  "One algorithm, F R U R' U' F', for the dot, the L and the line.":
    "Một công thức, F R U R' U' F', cho chấm, chữ L và đường thẳng.",
  'Two layers are done. Now the top layer. First we want a yellow cross on top. Only the four yellow edges matter now. The corners and the side colours can wait. Look at the yellow squares on top. You will see one of three shapes: a dot, an L, or a line.':
    'Hai tầng đã xong. Giờ đến tầng trên. Trước hết ta muốn có một chữ thập vàng ở mặt trên. Lúc này chỉ có bốn viên cạnh vàng là quan trọng. Các viên góc và màu bên hông có thể để sau. Hãy nhìn các ô vàng ở mặt trên. Bạn sẽ thấy một trong ba hình: một chấm, một chữ L hoặc một đường thẳng.',
  'The only algorithm you need for this step.': 'Công thức duy nhất bạn cần cho bước này.',
  'A line, held from left to right. One time through the algorithm makes the yellow cross.':
    'Một đường thẳng, cầm nằm từ trái sang phải. Một lần thực hiện công thức tạo ra chữ thập vàng.',
  'An L shape, held so its two yellow edges point to the back and to the left. One time makes a line. Then the line goes through the algorithm again.':
    'Một chữ L, cầm sao cho hai viên cạnh vàng hướng về phía sau và bên trái. Một lần tạo ra một đường thẳng. Rồi đường thẳng đó lại đi qua công thức một lần nữa.',
  'A dot. The algorithm once gives an L. Turn the whole cube half a turn (y2) so the L points back and left, then use it twice more.':
    'Một chấm. Công thức một lần cho ra chữ L. Xoay cả khối nửa vòng (y2) để chữ L hướng ra sau và sang trái, rồi dùng công thức thêm hai lần.',
  'The yellow edges make an L at the back and the left. Make the yellow cross on top.':
    'Các viên cạnh vàng tạo thành chữ L ở phía sau và bên trái. Hãy làm chữ thập vàng ở mặt trên.',
  'Use the algorithm once to get a line from left to right, then once more.':
    'Dùng công thức một lần để có đường thẳng từ trái sang phải, rồi thêm một lần nữa.',
  'Hold rules. L: the two yellow edges point to the back and the left. Line: left to right. Dot: use the algorithm once, anywhere. If you are not sure, turn the whole cube until the picture matches.':
    'Quy tắc cầm khối. Chữ L: hai viên cạnh vàng hướng về phía sau và bên trái. Đường thẳng: từ trái sang phải. Chấm: dùng công thức một lần, cầm kiểu nào cũng được. Nếu chưa chắc, hãy xoay cả khối cho đến khi khớp với hình.',
  'Which algorithm makes the yellow cross?': 'Công thức nào tạo ra chữ thập vàng?',
  "F R U R' U' F'": "F R U R' U' F'",
  "R U R' U'": "R U R' U'",
  "R' D' R D": "R' D' R D",
  "U R U' L' U R' U' L": "U R U' L' U R' U' L",
  "F R U R' U' F' turns a dot into an L, an L into a line, and a line into a cross.":
    "F R U R' U' F' biến một chấm thành chữ L, chữ L thành đường thẳng và đường thẳng thành chữ thập.",
  'You see an L shape of yellow edges. How do you hold the cube?':
    'Bạn thấy các viên cạnh vàng tạo thành chữ L. Bạn cầm khối thế nào?',
  'With the yellow edges pointing to the back and to the left':
    'Với các viên cạnh vàng hướng về phía sau và bên trái',
  'With the yellow edges pointing to the front and the right':
    'Với các viên cạnh vàng hướng về phía trước và bên phải',
  'Upside down': 'Lộn ngược',
  'It does not matter at all': 'Không quan trọng chút nào',
  'With the L at the back and left, one time through the algorithm makes a line from left to right.':
    'Với chữ L ở phía sau và bên trái, một lần thực hiện công thức tạo ra đường thẳng từ trái sang phải.',
  'You see only a yellow dot on top. What do you do first?':
    'Bạn chỉ thấy một chấm vàng ở mặt trên. Bạn làm gì trước?',
  'Use the algorithm once and look again': 'Dùng công thức một lần rồi nhìn lại',
  'Turn the top layer until it becomes a cross': 'Xoay tầng trên cho đến khi thành chữ thập',
  'Take the cube apart': 'Tháo rời khối',
  'Use the corner trigger': 'Dùng trigger của viên góc',
  'The algorithm turns the dot into an L. Then you hold the L the right way and carry on.':
    'Công thức biến chấm thành chữ L. Rồi bạn cầm chữ L đúng hướng và làm tiếp.',

  // ---- Chapter 7: Finish the top layer ----
  'Finish the top layer': 'Hoàn thành tầng trên',
  'Place the edges, place the corners, then twist the corners.':
    'Đặt các viên cạnh, đặt các viên góc, rồi xoay các viên góc.',
  'You have the yellow cross. Three small steps finish the cube. First, put the top edges in their places so their side colours match the centres. Second, put the top corners in their places. Third, twist the corners so yellow faces up.':
    'Bạn đã có chữ thập vàng. Ba bước nhỏ nữa là xong khối. Thứ nhất, đặt các viên cạnh tầng trên vào đúng chỗ để màu bên hông khớp với các tâm. Thứ hai, đặt các viên góc tầng trên vào đúng chỗ. Thứ ba, xoay các viên góc để ô vàng hướng lên.',
  "Step 1, edges. Turn U until at least two edges match the centres beside them. If the two matching edges are next to each other, hold them at the back and the right. If they are opposite, you can hold the cube any way. Then use: R U R' U R U2 R' U. Look again and repeat if needed.":
    "Bước 1, các viên cạnh. Xoay U cho đến khi ít nhất hai viên cạnh khớp với tâm bên cạnh. Nếu hai viên khớp nằm cạnh nhau, hãy cầm sao cho chúng ở phía sau và bên phải. Nếu chúng đối diện nhau, bạn cầm kiểu nào cũng được. Rồi dùng: R U R' U R U2 R' U. Nhìn lại và lặp lại nếu cần.",
  'The front and left edges are swapped. The algorithm swaps them back. The other two stay.':
    'Hai viên cạnh phía trước và bên trái bị đổi chỗ. Công thức đổi chúng trở lại. Hai viên kia giữ nguyên.',
  "Step 2, corners. A corner is in the right place when its three colours match the three centres around it, even if it is twisted. Find such a corner and hold it at the top front-right. Use: U R U' L' U R' U' L. Three corners move and that corner stays. Repeat until all four are in place. If none is in place, use it once from anywhere.":
    "Bước 2, các viên góc. Một viên góc ở đúng chỗ khi ba màu của nó khớp với ba tâm xung quanh, kể cả khi nó bị xoay lệch. Tìm một viên góc như vậy và cầm sao cho nó ở vị trí trên trước-phải. Dùng: U R U' L' U R' U' L. Ba viên góc di chuyển còn viên góc đó giữ nguyên. Lặp lại cho đến khi cả bốn viên đúng chỗ. Nếu chưa viên nào đúng chỗ, hãy dùng một lần ở bất kỳ hướng nào.",
  'Three corners change places and the corner at the front-right stays where it is.':
    'Ba viên góc đổi chỗ và viên góc ở trước-phải giữ nguyên chỗ.',
  "Step 3, twist. Hold a corner that is not yellow on top at the top front-right. Repeat R' D' R D until yellow faces up: 2 times if yellow faces right, 4 times if yellow faces front. Then turn only U to bring the next corner there and repeat. Do not turn the cube. The bottom layers will look broken while you work. They come back after the last corner.":
    "Bước 3, xoay góc. Cầm một viên góc không có ô vàng ở trên tại vị trí trên trước-phải. Lặp lại R' D' R D cho đến khi ô vàng hướng lên: 2 lần nếu ô vàng hướng sang phải, 4 lần nếu ô vàng hướng ra trước. Rồi chỉ xoay U để đưa viên góc tiếp theo đến đó và lặp lại. Đừng xoay cả khối. Các tầng dưới sẽ trông như bị hỏng trong lúc bạn làm. Chúng sẽ trở về đúng chỗ sau viên góc cuối cùng.",
  "Three corners twisted. Each one gets R' D' R D twice, then a turn of the top layer. After the last one the whole cube is solved.":
    "Ba viên góc bị xoay lệch. Mỗi viên được làm R' D' R D hai lần, rồi xoay tầng trên. Sau viên cuối cùng, cả khối đã giải xong.",
  'Three corners are in the wrong places and the corner at the front-right is right. Put them back to solve the cube.':
    'Ba viên góc đang sai chỗ và viên góc ở trước-phải thì đúng. Hãy đưa chúng về chỗ cũ để giải xong khối.',
  "Hold the right corner at the front-right and use U R U' L' U R' U' L.":
    "Cầm viên góc đúng ở vị trí trước-phải và dùng U R U' L' U R' U' L.",
  'When you place the top corners, which corner do you hold at the top front-right?':
    'Khi đặt các viên góc tầng trên, bạn cầm viên góc nào ở vị trí trên trước-phải?',
  'One that is already in the right place, even if it is twisted':
    'Viên đã ở đúng chỗ, kể cả khi nó bị xoay lệch',
  'A corner with yellow on the side': 'Viên góc có ô vàng ở bên hông',
  'Any corner at all': 'Bất kỳ viên góc nào',
  'A corner that is in the wrong place': 'Viên góc đang ở sai chỗ',
  'The algorithm moves three corners and keeps the fourth where it is. So the one you hold must already be right.':
    'Công thức di chuyển ba viên góc và giữ nguyên viên thứ tư. Vì vậy viên bạn cầm phải đã ở đúng chỗ.',
  "While you repeat R' D' R D on the corners, the bottom layers look broken. What do you do?":
    "Trong lúc bạn lặp lại R' D' R D ở các viên góc, các tầng dưới trông như bị hỏng. Bạn làm gì?",
  'Keep going and only turn the top layer between corners':
    'Cứ tiếp tục và chỉ xoay tầng trên giữa các viên góc',
  'Stop and start the whole cube again': 'Dừng lại và làm lại cả khối từ đầu',
  'Use the middle layer algorithm': 'Dùng công thức của tầng giữa',
  'The bottom pieces come back into place after the last corner is twisted. If you turn the cube you lose track.':
    'Các viên ở dưới trở về đúng chỗ sau khi viên góc cuối cùng được xoay. Nếu bạn xoay cả khối, bạn sẽ bị lạc.',
  "Yellow faces right on the corner at the top front-right. How many times do you repeat R' D' R D?":
    "Ô vàng hướng sang phải trên viên góc ở trên trước-phải. Bạn lặp lại R' D' R D bao nhiêu lần?",
  '2 times': '2 lần',
  '1 time': '1 lần',
  '3 times': '3 lần',
  '5 times': '5 lần',
  'Yellow facing right needs the move twice. Yellow facing front needs it four times.':
    'Ô vàng hướng sang phải cần làm hai lần. Ô vàng hướng ra trước cần làm bốn lần.',

  // ---- Chapter 8: Solve it from start to end ----
  'Solve it from start to end': 'Giải từ đầu đến cuối',
  'The whole method in order, common mistakes, and how to practise.':
    'Toàn bộ phương pháp theo thứ tự, các lỗi thường gặp và cách luyện tập.',
  '1. Daisy: four white edges around the yellow centre.':
    '1. Bông cúc: bốn cạnh trắng quanh tâm vàng.',
  '2. White cross: drop the petals so the side colours match.':
    '2. Chữ thập trắng: hạ các cánh hoa xuống sao cho màu bên hông khớp.',
  "3. White corners: repeat R U R' U' for each one.":
    "3. Các góc trắng: lặp lại R U R' U' cho từng viên.",
  '4. Middle layer: four edges, to the right or to the left.':
    '4. Tầng giữa: bốn viên cạnh, sang phải hoặc sang trái.',
  "5. Yellow cross: F R U R' U' F'.": "5. Chữ thập vàng: F R U R' U' F'.",
  "6. Top edges: R U R' U R U2 R' U.": "6. Các cạnh tầng trên: R U R' U R U2 R' U.",
  "7. Top corners in place: U R U' L' U R' U' L.":
    "7. Các góc tầng trên đúng chỗ: U R U' L' U R' U' L.",
  "8. Top corners twisted: repeat R' D' R D.": "8. Xoay các góc tầng trên: lặp lại R' D' R D.",
  'The last four steps on one cube, from a messy top layer to solved. The y moves only turn the whole cube in your hands.':
    'Bốn bước cuối trên một khối, từ tầng trên lộn xộn đến khi giải xong. Các nước y chỉ xoay cả khối trong tay bạn.',
  'Mixing up clockwise and counter-clockwise. If a step goes wrong, undo it with the lab and try again.':
    'Nhầm giữa theo chiều và ngược chiều kim đồng hồ. Nếu một bước bị sai, hãy hoàn tác trong phòng thử rồi làm lại.',
  'Making a cross whose side colours do not match the centres.':
    'Làm chữ thập mà màu bên hông không khớp với các tâm.',
  'Using a corner or edge algorithm without holding the cube the way the picture shows.':
    'Dùng công thức cho viên góc hay viên cạnh mà không cầm khối đúng như hình.',
  'Giving up halfway: twisting corners looks like a mess before it works.':
    'Bỏ cuộc giữa chừng: khi xoay các viên góc, khối trông rất lộn xộn trước khi mọi thứ vào đúng chỗ.',
  'A short scramble of six moves. Solve it with the lab. Undo the moves from the last one back to the first, or use the method if you prefer.':
    'Một lần xáo trộn ngắn gồm sáu nước. Hãy giải nó trong phòng thử. Hoàn tác các nước từ nước cuối về nước đầu, hoặc dùng phương pháp nếu bạn thích.',
  "The last move was B. Undo it with B', then D2, and so on.":
    "Nước cuối là B. Hoàn tác nó bằng B', rồi D2, và cứ thế.",
  'How to practise this method. First solve with this course open. Next solve with only the list of eight steps. Then solve five cubes in a row without help. Use the scramble on the Rubik home screen, and the timer when you feel ready.':
    'Cách luyện tập phương pháp này. Trước tiên hãy giải khi mở khóa học này. Tiếp theo giải chỉ với danh sách tám bước. Rồi giải liền năm khối mà không cần trợ giúp. Dùng phần xáo trộn trên màn hình chính của Rubik, và đồng hồ bấm giờ khi bạn thấy sẵn sàng.',
  'The first solve with a guide: from about 20 minutes to an hour is normal.':
    'Lần giải đầu tiên có hướng dẫn: từ khoảng 20 phút đến một giờ là bình thường.',
  'After a few days of practice: often 3 to 5 minutes.':
    'Sau vài ngày luyện tập: thường là 3 đến 5 phút.',
  'After a few weeks: often 1 to 2 minutes. This method then slows down because it uses many moves.':
    'Sau vài tuần: thường là 1 đến 2 phút. Khi đó phương pháp này bị chậm lại vì dùng nhiều nước xoay.',
  'To go much faster you change to a method with fewer moves. The next chapters teach it.':
    'Để nhanh hơn nhiều, bạn chuyển sang một phương pháp ít nước xoay hơn. Các chương tiếp theo sẽ dạy phương pháp đó.',
  'Write the algorithms on a card and keep it next to your real cube. Turn the real cube and the lab together. Short sessions every day beat one long session.':
    'Hãy viết các công thức lên một tấm thẻ và để cạnh khối rubik thật. Xoay khối thật và phòng thử cùng lúc. Luyện ngắn mỗi ngày tốt hơn một buổi dài.',
  'What is the correct order of the beginner method?': 'Thứ tự đúng của phương pháp cơ bản là gì?',
  'Daisy, white cross, white corners, middle layer, yellow cross, top edges, top corners, twist corners':
    'Bông cúc, chữ thập trắng, góc trắng, tầng giữa, chữ thập vàng, cạnh tầng trên, góc tầng trên, xoay góc',
  'White corners, daisy, yellow cross, middle layer, white cross, twist corners, top edges, top corners':
    'Góc trắng, bông cúc, chữ thập vàng, tầng giữa, chữ thập trắng, xoay góc, cạnh tầng trên, góc tầng trên',
  'Yellow cross, daisy, white cross, middle layer, top corners, white corners, top edges, twist corners':
    'Chữ thập vàng, bông cúc, chữ thập trắng, tầng giữa, góc tầng trên, góc trắng, cạnh tầng trên, xoay góc',
  'Middle layer, white corners, daisy, white cross, twist corners, yellow cross, top edges, top corners':
    'Tầng giữa, góc trắng, bông cúc, chữ thập trắng, xoay góc, chữ thập vàng, cạnh tầng trên, góc tầng trên',
  'Each step builds on the one before. The bottom layers come first, then the yellow cross, then the top edges and corners.':
    'Mỗi bước xây trên bước trước. Các tầng dưới làm trước, rồi đến chữ thập vàng, rồi đến các cạnh và góc tầng trên.',
  'You just learned the whole method. What is the best way to make it stick?':
    'Bạn vừa học xong cả phương pháp. Cách nào tốt nhất để ghi nhớ?',
  'Solve again and again, first with the guide, then with only the list, then with nothing':
    'Giải đi giải lại, đầu tiên có hướng dẫn, rồi chỉ với danh sách, rồi không cần gì cả',
  'Read the chapters once more and never touch the cube':
    'Đọc lại các chương một lần nữa và không chạm vào khối',
  'Solve one cube very slowly and stop': 'Giải một khối thật chậm rồi dừng',
  'Skip steps you find boring': 'Bỏ qua các bước bạn thấy chán',
  'You learn by doing. Short sessions every day, and less help each time, give the best result.':
    'Bạn học bằng cách làm. Các buổi ngắn mỗi ngày, và mỗi lần ít trợ giúp hơn, cho kết quả tốt nhất.',
  'You use the beginner method for a few weeks. How can you go faster after that?':
    'Bạn dùng phương pháp cơ bản vài tuần. Sau đó làm sao để nhanh hơn?',
  'Learn a method with fewer moves, like the one in the next chapters':
    'Học một phương pháp ít nước xoay hơn, như phương pháp trong các chương tiếp theo',
  'Turn the cube harder': 'Xoay khối mạnh tay hơn',
  'Skip the middle layer': 'Bỏ qua tầng giữa',
  'Only practise the corners': 'Chỉ luyện các viên góc',
  'The beginner method is clear but long. Faster methods need fewer moves and more algorithms.':
    'Phương pháp cơ bản dễ hiểu nhưng dài. Các phương pháp nhanh hơn cần ít nước xoay hơn và nhiều công thức hơn.',
};
