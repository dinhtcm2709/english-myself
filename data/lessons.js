/* Nội dung luyện nói. Mỗi pack = danh sách câu (en, vi). id câu: <pack>-<số> (đừng đổi id sau khi đã dùng). */
const PACKS = [
  { id: 'd1', group: 'day', n: 1, title: 'Ngày 1 - Xã giao và phát âm', goal: 'Chào hỏi, xin nói chậm, xin nhắc lại.',
    talk: { q: 'Say hello and tell me how you feel today.', vi: 'Chào và nói hôm nay bạn cảm thấy thế nào.', frames: ['Hello, my name is ...', 'Today I feel ...', 'Nice to meet you.'] },
    items: [
      ['Hello, nice to meet you.', 'Xin chào, rất vui được gặp bạn.'],
      ['How are you today?', 'Hôm nay bạn thế nào?'],
      ["I'm fine, thank you. And you?", 'Tôi khỏe, cảm ơn. Còn bạn?'],
      ['Thank you very much.', 'Cảm ơn bạn rất nhiều.'],
      ["You're welcome.", 'Không có gì.'],
      ["Sorry, I'm late.", 'Xin lỗi, tôi đến trễ.'],
      ['Excuse me, can I ask something?', 'Xin lỗi, tôi hỏi chút được không?'],
      ['Sorry, could you repeat that?', 'Xin lỗi, bạn nhắc lại được không?'],
      ['Could you speak more slowly, please?', 'Bạn nói chậm hơn được không?'],
      ["I don't understand.", 'Tôi không hiểu.'],
      ['What does this mean?', 'Cái này nghĩa là gì?'],
      ['See you tomorrow.', 'Hẹn gặp lại ngày mai.']
    ] },
  { id: 'd2', group: 'day', n: 2, title: 'Ngày 2 - Giới thiệu bản thân', goal: 'Nói được bài tự giới thiệu 60 giây.',
    talk: { q: 'Introduce yourself: name, job, where you live, hobbies.', vi: 'Tự giới thiệu: tên, nghề, nơi ở, sở thích.', frames: ['My name is ... and I am from ...', 'I work as a ...', 'In my free time, I like ...'] },
    items: [
      ['My name is Nam.', 'Tên tôi là Nam.'],
      ["I'm from Vietnam.", 'Tôi đến từ Việt Nam.'],
      ["I'm thirty years old.", 'Tôi ba mươi tuổi.'],
      ['I work as a software developer.', 'Tôi làm lập trình viên.'],
      ['I live in Ho Chi Minh City.', 'Tôi sống ở TP. Hồ Chí Minh.'],
      ['I live with my family.', 'Tôi sống cùng gia đình.'],
      ['I have two brothers.', 'Tôi có hai anh em trai.'],
      ['In my free time, I like watching movies.', 'Lúc rảnh tôi thích xem phim.'],
      ['I also like listening to music.', 'Tôi cũng thích nghe nhạc.'],
      ["I'm learning English because I need it for work.", 'Tôi học tiếng Anh vì cần cho công việc.'],
      ['I want to improve my English.', 'Tôi muốn cải thiện tiếng Anh.'],
      ['Nice to meet you too.', 'Tôi cũng rất vui được gặp bạn.']
    ] },
  { id: 'd3', group: 'day', n: 3, title: 'Ngày 3 - Sinh hoạt hằng ngày', goal: 'Kể thói quen, giờ giấc, kế hoạch gần.',
    talk: { q: 'Describe your usual day, from morning to night.', vi: 'Kể một ngày bình thường của bạn.', frames: ['I usually wake up at ...', 'Then I go to work by ...', 'In the evening, I ...'] },
    items: [
      ['I wake up at six o\'clock.', 'Tôi thức dậy lúc sáu giờ.'],
      ['I usually have breakfast at home.', 'Tôi thường ăn sáng ở nhà.'],
      ['I go to work by motorbike.', 'Tôi đi làm bằng xe máy.'],
      ['I start work at eight thirty.', 'Tôi bắt đầu làm lúc tám rưỡi.'],
      ['I have lunch at noon.', 'Tôi ăn trưa lúc mười hai giờ.'],
      ['What time is it?', 'Mấy giờ rồi?'],
      ["It's half past three.", 'Ba giờ rưỡi.'],
      ['I usually go to bed at eleven.', 'Tôi thường đi ngủ lúc mười một giờ.'],
      ["Today the weather is hot.", 'Hôm nay trời nóng.'],
      ["I'm going to relax this weekend.", 'Cuối tuần này tôi sẽ nghỉ ngơi.'],
      ["I'm going to meet my friends tonight.", 'Tối nay tôi sẽ gặp bạn bè.'],
      ['How was your day?', 'Ngày hôm nay của bạn thế nào?']
    ] },
  { id: 'd4', group: 'day', n: 4, title: 'Ngày 4 - Mua sắm và gọi món', goal: 'Hỏi giá, gọi đồ, thanh toán.',
    talk: { q: 'You are in a cafe. Order a drink and something to eat, then pay.', vi: 'Bạn ở quán cà phê. Gọi đồ uống, đồ ăn rồi thanh toán.', frames: ["I'd like ..., please.", 'Can I have ...?', 'How much is it?'] },
    items: [
      ['How much is this?', 'Cái này giá bao nhiêu?'],
      ["It's too expensive.", 'Đắt quá.'],
      ['Can you give me a discount?', 'Bạn giảm giá cho tôi được không?'],
      ["I'd like a cup of coffee, please.", 'Cho tôi một ly cà phê.'],
      ['Can I have the menu, please?', 'Cho tôi xem thực đơn.'],
      ["I'll have the chicken rice.", 'Tôi sẽ dùng cơm gà.'],
      ['Is it spicy?', 'Món này có cay không?'],
      ['No ice, please.', 'Không đá nhé.'],
      ['Could I have the bill, please?', 'Cho tôi tính tiền.'],
      ['Can I pay by card?', 'Tôi trả bằng thẻ được không?'],
      ['Do you have this in a larger size?', 'Cái này có size lớn hơn không?'],
      ["I'm just looking, thank you.", 'Tôi chỉ xem thôi, cảm ơn.']
    ] },
  { id: 'd5', group: 'day', n: 5, title: 'Ngày 5 - Đi lại và hỏi đường', goal: 'Hỏi đường, taxi, khách sạn.',
    talk: { q: 'You are lost in a new city. Ask someone how to get to the airport.', vi: 'Bạn bị lạc. Hỏi đường ra sân bay.', frames: ['Excuse me, how do I get to ...?', 'How far is it?', 'How long does it take?'] },
    items: [
      ['Excuse me, where is the bus station?', 'Xin lỗi, bến xe buýt ở đâu?'],
      ['How do I get to the airport?', 'Tôi đến sân bay bằng cách nào?'],
      ['Turn left at the corner.', 'Rẽ trái ở góc đường.'],
      ['Go straight for two blocks.', 'Đi thẳng hai dãy nhà.'],
      ["It's next to the bank.", 'Nó nằm cạnh ngân hàng.'],
      ['How far is it from here?', 'Từ đây đến đó bao xa?'],
      ['How long does it take?', 'Mất bao lâu?'],
      ['Can you take me to this address, please?', 'Chở tôi đến địa chỉ này nhé.'],
      ['Please stop here.', 'Làm ơn dừng ở đây.'],
      ['I have a reservation under the name Nam.', 'Tôi có đặt phòng tên Nam.'],
      ['What time is check out?', 'Mấy giờ trả phòng?'],
      ['Is breakfast included?', 'Có gồm bữa sáng không?']
    ] },
  { id: 'd6', group: 'day', n: 6, title: 'Ngày 6 - Giữ cuộc hội thoại', goal: 'Hỏi lại, câu đệm, phản hồi tự nhiên.',
    talk: { q: 'Talk about your weekend plans, and ask me a question back.', vi: 'Nói kế hoạch cuối tuần và hỏi ngược lại.', frames: ["This weekend I'm going to ...", 'How about you?', 'That sounds great.'] },
    items: [
      ['How about you?', 'Còn bạn thì sao?'],
      ['Really? That sounds great.', 'Thật à? Nghe hay quá.'],
      ['Let me think for a moment.', 'Để tôi nghĩ một chút.'],
      ['Well, I think so.', 'À, tôi nghĩ vậy.'],
      ['What do you mean?', 'Ý bạn là gì?'],
      ['Could you explain that again?', 'Bạn giải thích lại được không?'],
      ["That's interesting.", 'Thú vị đấy.'],
      ['Me too.', 'Tôi cũng vậy.'],
      ["I'm not sure, but I think so.", 'Tôi không chắc, nhưng tôi nghĩ vậy.'],
      ['Can you say that again, please?', 'Bạn nói lại được không?'],
      ['I agree with you.', 'Tôi đồng ý với bạn.'],
      ['It was nice talking to you.', 'Rất vui được nói chuyện với bạn.']
    ] },
  { id: 'd7', group: 'day', n: 7, title: 'Ngày 7 - Tổng kiểm tra', goal: 'Nói liền mạch 3-5 phút, so với ngày 1.',
    talk: { q: 'Free talk: introduce yourself, describe your day, and make a small request.', vi: 'Nói tự do: giới thiệu, kể một ngày, đưa ra một yêu cầu nhỏ.', frames: ['Hello, my name is ...', 'Every day I ...', 'Could you please ...?'] },
    items: [
      ["Hello, my name is Nam, and I'm from Vietnam.", 'Xin chào, tôi là Nam, đến từ Việt Nam.'],
      ['I work as a software developer in Ho Chi Minh City.', 'Tôi làm lập trình viên ở TP. Hồ Chí Minh.'],
      ['I usually start work at eight thirty and finish at six.', 'Tôi thường bắt đầu lúc tám rưỡi và xong lúc sáu giờ.'],
      ['In my free time, I like watching movies and listening to music.', 'Lúc rảnh tôi thích xem phim và nghe nhạc.'],
      ["I'm learning English because I need it for work.", 'Tôi học tiếng Anh vì cần cho công việc.'],
      ['I want to speak English with confidence.', 'Tôi muốn nói tiếng Anh tự tin.'],
      ['Could you repeat that, please?', 'Bạn nhắc lại được không?'],
      ['How much is this?', 'Cái này giá bao nhiêu?'],
      ['Where is the bus station?', 'Bến xe buýt ở đâu?'],
      ['Thank you very much, see you tomorrow.', 'Cảm ơn nhiều, hẹn mai gặp lại.']
    ] },

  { id: 'it1', group: 'it', title: 'Họp standup', goal: 'Báo cáo tiến độ, vướng mắc.',
    items: [
      ['Yesterday I worked on the login feature.', 'Hôm qua tôi làm tính năng đăng nhập.'],
      ["Today I'm going to fix a bug in the API.", 'Hôm nay tôi sẽ sửa lỗi trong API.'],
      ["I'm blocked by the backend team.", 'Tôi đang bị chặn bởi nhóm backend.'],
      ['I need a code review, please.', 'Nhờ review code giúp tôi.'],
      ['The task will be done by Friday.', 'Công việc sẽ xong trước thứ Sáu.'],
      ['I finished the unit tests.', 'Tôi đã viết xong unit test.'],
      ['We have a deadline next week.', 'Tuần sau chúng ta có hạn chót.'],
      ['Could you share your screen, please?', 'Bạn chia sẻ màn hình được không?'],
      ['Sorry, I missed that. Could you repeat it?', 'Xin lỗi, tôi nghe sót. Bạn nhắc lại nhé?']
    ] },
  { id: 'it2', group: 'it', title: 'Lỗi và kỹ thuật', goal: 'Mô tả lỗi, báo cáo sự cố.',
    items: [
      ['The app crashes when I click this button.', 'App bị sập khi tôi bấm nút này.'],
      ['I found a bug on the payment page.', 'Tôi tìm thấy lỗi ở trang thanh toán.'],
      ['It works on my machine.', 'Trên máy tôi chạy được.'],
      ['Let me check the logs.', 'Để tôi kiểm tra log.'],
      ['I think the problem is in the database query.', 'Tôi nghĩ vấn đề nằm ở câu truy vấn.'],
      ["I've deployed the fix to staging.", 'Tôi đã triển khai bản sửa lên staging.'],
      ['We need to roll back the release.', 'Chúng ta cần rollback bản phát hành.'],
      ['The server is down.', 'Máy chủ đang sập.'],
      ['Can you reproduce the issue?', 'Bạn tái hiện được lỗi không?'],
      ["I'll create a ticket for it.", 'Tôi sẽ tạo ticket cho việc này.']
    ] },
  { id: 'it3', group: 'it', title: 'Họp và phỏng vấn', goal: 'Trình bày, đề xuất, giới thiệu kinh nghiệm.',
    items: [
      ['Let me walk you through the design.', 'Để tôi trình bày thiết kế.'],
      ['I have three years of experience in web development.', 'Tôi có ba năm kinh nghiệm phát triển web.'],
      ['My main strength is problem solving.', 'Điểm mạnh của tôi là giải quyết vấn đề.'],
      ["I'd like to suggest a different approach.", 'Tôi muốn đề xuất một cách khác.'],
      ['I agree with your point, but we need more time.', 'Tôi đồng ý, nhưng chúng ta cần thêm thời gian.'],
      ['Can we schedule a meeting for tomorrow?', 'Mình hẹn một cuộc họp vào ngày mai nhé?'],
      ["I'll send you the summary after the meeting.", 'Tôi sẽ gửi bạn tóm tắt sau cuộc họp.'],
      ["Let me share what I've been working on.", 'Để tôi chia sẻ việc tôi đang làm.']
    ] },

  { id: 'p1', group: 'pron', title: 'Âm th', goal: 'Đặt đầu lưỡi giữa hai hàm răng, thổi hơi nhẹ.',
    items: [
      ['I think this is the third thing.', 'Âm th: lưỡi giữa răng, không đọc thành t hay s.'],
      ['Thank you for the thought.', 'Th ở đầu và cuối từ.'],
      ['Both of them are healthy.', 'Th cuối từ: both, healthy.'],
      ['Three thirsty brothers.', 'Th nối liền nhau.']
    ] },
  { id: 'p2', group: 'pron', title: 'Âm r', goal: 'Cuộn lưỡi lên nhẹ, không chạm vòm miệng.',
    items: [
      ['The red road is really right.', 'Âm r không rung lưỡi như tiếng Việt.'],
      ['I really enjoy reading.', 'Âm r đầu từ.'],
      ['Please remember to write it down.', 'Remember, write, rồi down.']
    ] },
  { id: 'p3', group: 'pron', title: 'Âm cuối s, t, d', goal: 'Người Việt hay nuốt âm cuối. Đọc rõ ra.',
    items: [
      ['He works at a bank.', 'Nghe rõ âm s ở works.'],
      ['She needs two books.', 'Âm s cuối needs và books.'],
      ['I worked and finished it.', 'Âm t/d cuối: worked, finished.'],
      ['We played games and watched movies.', 'Âm d, t, s cuối trong câu dài.']
    ] },
  { id: 'p4', group: 'pron', title: 'Âm s và sh', goal: 'Phân biệt s (xì) và sh (chì, chu môi).',
    items: [
      ['She sells seashells.', 'Phân biệt she, sells, seashells.'],
      ['I should see the ship.', 'Should, see, ship.'],
      ['Please sit down and share it.', 'S, sh, sit, share.']
    ] },

  /* Bài kiểm tra phát âm đầu vào (không thuộc lộ trình) */
  { id: 'chk', group: 'check', title: 'Kiểm tra phát âm', goal: '6 câu, khoảng 2 phút.',
    items: [
      ['I think the weather is nice today.', 'Có âm th.'],
      ['She sells fresh fish at the market.', 'Có âm s và sh.'],
      ['Please remember to read the red book.', 'Có âm r.'],
      ['He worked late and needed some help.', 'Có âm cuối -ed.'],
      ["I'm learning English because I need it for work.", 'Câu dài, nói liền mạch.'],
      ['Could you tell me where the bus station is?', 'Câu hỏi lịch sự.']
    ] },

  /* Cấp 2: hội thoại đời thường */
  { id: 'l1', group: 'lv2', title: 'Kể chuyện hôm qua', goal: 'Thì quá khứ khi nói: I went, I had, I watched.',
    talk: { q: 'Tell me what you did yesterday.', vi: 'Kể bạn đã làm gì hôm qua.', frames: ['Yesterday I ...', 'Then I ...', 'After that, I ...'] },
    items: [
      ['Yesterday I got up at six thirty.', 'Hôm qua tôi dậy lúc sáu rưỡi.'],
      ['I went to work by bus.', 'Tôi đi làm bằng xe buýt.'],
      ['I had a meeting in the morning.', 'Sáng tôi có một cuộc họp.'],
      ['I ate lunch with my colleagues.', 'Tôi ăn trưa với đồng nghiệp.'],
      ['After work, I went to the gym.', 'Sau giờ làm, tôi đi tập gym.'],
      ['I watched a movie last night.', 'Tối qua tôi xem phim.'],
      ["I didn't sleep well.", 'Tôi ngủ không ngon.'],
      ['Did you have a good weekend?', 'Cuối tuần của bạn vui không?'],
      ['Yes, I visited my parents.', 'Vui, tôi đi thăm bố mẹ.'],
      ['I cooked dinner and washed the dishes.', 'Tôi nấu cơm tối và rửa bát.']
    ] },
  { id: 'l2', group: 'lv2', title: 'Kế hoạch và lời mời', goal: "I'm going to ..., Would you like to ...?",
    talk: { q: 'Invite a friend to do something this weekend.', vi: 'Rủ một người bạn đi chơi cuối tuần.', frames: ['Are you free on ...?', 'Would you like to ...?', "Let's meet at ..."] },
    items: [
      ['What are you going to do this weekend?', 'Cuối tuần này bạn định làm gì?'],
      ["I'm going to visit my grandmother.", 'Tôi sẽ đi thăm bà.'],
      ["We're going to have a barbecue.", 'Chúng tôi sẽ tổ chức tiệc nướng.'],
      ["I'm going to stay at home and rest.", 'Tôi sẽ ở nhà nghỉ ngơi.'],
      ['Are you free on Saturday?', 'Thứ Bảy bạn rảnh không?'],
      ['Would you like to go to a coffee shop with me?', 'Bạn có muốn đi cà phê với tôi không?'],
      ['Sure, that sounds great.', 'Được, nghe hay đấy.'],
      ["Sorry, I'm busy on Sunday.", 'Xin lỗi, Chủ Nhật tôi bận.'],
      ["Let's meet at seven o'clock.", 'Mình gặp nhau lúc bảy giờ nhé.'],
      ["I'll call you tomorrow.", 'Mai tôi sẽ gọi cho bạn.']
    ] },
  { id: 'l3', group: 'lv2', title: 'Thói quen và tần suất', goal: 'always, usually, sometimes, rarely, never, how often.',
    talk: { q: 'Talk about your weekly habits: work, exercise, food.', vi: 'Nói về thói quen hằng tuần: làm việc, tập thể dục, ăn uống.', frames: ['I always ...', 'I sometimes ...', 'I rarely ...'] },
    items: [
      ['I always drink coffee in the morning.', 'Tôi luôn uống cà phê buổi sáng.'],
      ['I usually exercise three times a week.', 'Tôi thường tập thể dục ba lần một tuần.'],
      ['I sometimes cook dinner at home.', 'Thỉnh thoảng tôi nấu cơm tối ở nhà.'],
      ['I rarely eat fast food.', 'Tôi hiếm khi ăn đồ ăn nhanh.'],
      ['I never go to bed late.', 'Tôi không bao giờ đi ngủ muộn.'],
      ['How often do you go shopping?', 'Bạn đi mua sắm bao lâu một lần?'],
      ['Once a week, usually on Sunday.', 'Một lần một tuần, thường là Chủ Nhật.'],
      ["I'm good at cooking.", 'Tôi nấu ăn giỏi.'],
      ['I spend two hours a day on my phone.', 'Tôi dùng điện thoại hai tiếng mỗi ngày.'],
      ['It takes me thirty minutes to get to work.', 'Tôi mất ba mươi phút để đến chỗ làm.']
    ] },
  { id: 'l4', group: 'lv2', title: 'Hỏi lại khi không hiểu', goal: 'Không bị đứng hình khi nghe không kịp.',
    talk: { q: 'Pretend you did not understand someone. Ask them to repeat and explain.', vi: 'Giả sử bạn nghe không hiểu, hãy xin họ nhắc lại và giải thích.', frames: ['Sorry, what did you say?', 'What does ... mean?', 'Could you say it again?'] },
    items: [
      ['Sorry, what did you say?', 'Xin lỗi, bạn vừa nói gì?'],
      ["I didn't catch that.", 'Tôi nghe không kịp.'],
      ['Could you say it one more time?', 'Bạn nói lại một lần nữa được không?'],
      ['What does that word mean?', 'Từ đó nghĩa là gì?'],
      ['How do you spell that?', 'Từ đó đánh vần thế nào?'],
      ['Do you mean tomorrow or today?', 'Ý bạn là ngày mai hay hôm nay?'],
      ['Let me make sure I understand.', 'Để tôi chắc là mình hiểu đúng.'],
      ['Can you give me an example?', 'Bạn cho tôi một ví dụ được không?'],
      ['Please speak a little louder.', 'Bạn nói to hơn một chút nhé.'],
      ['Oh, I see. Thanks for explaining.', 'À, tôi hiểu rồi. Cảm ơn đã giải thích.']
    ] },
  { id: 'l5', group: 'lv2', title: 'Câu nối: and, but, so, because', goal: 'Nói câu dài hơn bằng từ nối.',
    talk: { q: 'Explain why you are learning English. Use because and so.', vi: 'Giải thích vì sao bạn học tiếng Anh. Dùng because và so.', frames: ['I study English because ...', 'I want to ..., so I ...', 'It is hard, but ...'] },
    items: [
      ["I like coffee, but I don't like tea.", 'Tôi thích cà phê nhưng không thích trà.'],
      ['I was tired, so I went to bed early.', 'Tôi mệt nên đi ngủ sớm.'],
      ['I stayed at home because it was raining.', 'Tôi ở nhà vì trời mưa.'],
      ['I finished my work, and then I went home.', 'Tôi làm xong rồi về nhà.'],
      ["I want to travel, but I don't have much money.", 'Tôi muốn đi du lịch nhưng không có nhiều tiền.'],
      ['First, I wash my face. Then I brush my teeth.', 'Trước tiên tôi rửa mặt. Sau đó đánh răng.'],
      ['I study English because I want a better job.', 'Tôi học tiếng Anh vì muốn có việc tốt hơn.'],
      ['It was cold, so I wore a jacket.', 'Trời lạnh nên tôi mặc áo khoác.'],
      ['I can cook, and I can also clean.', 'Tôi biết nấu ăn và cũng biết dọn dẹp.'],
      ['He is nice, but he is very busy.', 'Anh ấy tốt nhưng rất bận.']
    ] },
  { id: 'l6', group: 'lv2', title: 'Cảm xúc, sức khỏe, ý kiến', goal: 'Nói mình cảm thấy gì và nghĩ gì.',
    talk: { q: 'Say how you feel today and give your opinion about something.', vi: 'Nói hôm nay bạn thấy thế nào và nêu ý kiến về một việc.', frames: ['I feel ... today.', 'I think ...', 'In my opinion, ...'] },
    items: [
      ['I feel tired today.', 'Hôm nay tôi thấy mệt.'],
      ['I have a headache.', 'Tôi bị đau đầu.'],
      ["I think it's a good idea.", 'Tôi nghĩ đó là ý hay.'],
      ["In my opinion, it's too expensive.", 'Theo tôi, nó đắt quá.'],
      ["I'm not sure about that.", 'Tôi không chắc về việc đó.'],
      ['I agree, but I have a question.', 'Tôi đồng ý, nhưng tôi có một câu hỏi.'],
      ["I'm really excited about the trip.", 'Tôi rất háo hức về chuyến đi.'],
      ['I need to see a doctor.', 'Tôi cần đi khám bác sĩ.'],
      ['Take care of yourself.', 'Bạn nhớ giữ gìn sức khỏe.'],
      ['Do you think so?', 'Bạn nghĩ vậy à?']
    ] }
];
PACKS.forEach(p => { p.items = p.items.map((x, i) => ({ id: p.id + '-' + (i + 1), en: x[0], vi: x[1] })); });

/* Hội thoại kịch bản. a = app nói, me = mình nói (alts = cách nói khác chấp nhận). */
const DIALOGS = [
  { id: 'c1', group: 'daily', title: 'Làm quen', vi: 'Gặp người mới', turns: [
    { a: 'Hi! Nice to meet you. What is your name?' },
    { me: 'My name is Nam.', alts: ["I'm Nam.", 'My name is Nam, nice to meet you.'], vi: 'Tên tôi là Nam.' },
    { a: 'Where are you from?' },
    { me: "I'm from Vietnam.", alts: ['I am from Vietnam.', 'I come from Vietnam.'], vi: 'Tôi đến từ Việt Nam.' },
    { a: 'What do you do?' },
    { me: 'I work as a software developer.', alts: ["I'm a software developer.", 'I am a software developer.'], vi: 'Tôi là lập trình viên.' },
    { a: 'That sounds interesting. Why are you learning English?' },
    { me: "I'm learning English because I need it for work.", alts: ['I need English for my work.', 'I learn English for work.'], vi: 'Vì tôi cần cho công việc.' },
    { a: 'Great! Good luck with your English.' },
    { me: 'Thank you very much.', alts: ['Thank you.', 'Thanks a lot.'], vi: 'Cảm ơn bạn nhiều.' }
  ] },
  { id: 'c2', group: 'daily', title: 'Quán cà phê', vi: 'Gọi đồ uống và trả tiền', turns: [
    { a: 'Hello! What would you like to drink?' },
    { me: "I'd like a cup of coffee, please.", alts: ["I'll have a coffee, please.", 'Can I have a coffee, please?'], vi: 'Cho tôi một ly cà phê.' },
    { a: 'Hot or iced?' },
    { me: 'Iced, please.', alts: ['Iced coffee, please.', "I'd like it iced."], vi: 'Cho tôi loại đá.' },
    { a: 'Anything else?' },
    { me: "No, that's all. How much is it?", alts: ["No, thank you. How much is it?", "That's all. How much?"], vi: 'Hết rồi. Bao nhiêu tiền?' },
    { a: "It's three dollars." },
    { me: 'Can I pay by card?', alts: ['Do you take cards?', 'Can I use my card?'], vi: 'Tôi trả bằng thẻ được không?' }
  ] },
  { id: 'c3', group: 'daily', title: 'Hỏi đường', vi: 'Hỏi đường tới bến xe', turns: [
    { me: 'Excuse me, where is the bus station?', alts: ['Excuse me, how do I get to the bus station?', 'Where is the bus station, please?'], vi: 'Xin lỗi, bến xe buýt ở đâu?' },
    { a: "It's two blocks from here. Go straight and turn left." },
    { me: 'How long does it take?', alts: ['How far is it?', 'Is it far from here?'], vi: 'Mất bao lâu?' },
    { a: 'About five minutes on foot.' },
    { me: 'Thank you very much.', alts: ['Thanks a lot.', 'Thank you so much.'], vi: 'Cảm ơn bạn nhiều.' },
    { a: "You're welcome. Have a nice day!" }
  ] },
  { id: 'c4', group: 'it', title: 'Standup hằng ngày', vi: 'Báo cáo tiến độ cho trưởng nhóm', turns: [
    { a: 'Good morning! What did you do yesterday?' },
    { me: 'Yesterday I worked on the login feature.', alts: ['I worked on the login feature yesterday.', 'Yesterday I worked on the login page.'], vi: 'Hôm qua tôi làm tính năng đăng nhập.' },
    { a: 'Great. What are you doing today?' },
    { me: "Today I'm going to fix a bug in the API.", alts: ["Today I will fix a bug in the API.", "I'm going to fix an API bug today."], vi: 'Hôm nay tôi sẽ sửa lỗi API.' },
    { a: 'Do you have any blockers?' },
    { me: "I'm blocked by the backend team.", alts: ['Yes, I am blocked by the backend team.', 'I need help from the backend team.'], vi: 'Tôi đang bị nhóm backend chặn.' },
    { a: "OK, I'll talk to them." },
    { me: 'Thank you.', alts: ['Thanks.', 'Thank you very much.'], vi: 'Cảm ơn.' }
  ] },
  { id: 'c5', group: 'it', title: 'Phỏng vấn IT', vi: 'Trả lời nhà tuyển dụng', turns: [
    { a: 'Please tell me about yourself.' },
    { me: 'I have three years of experience in web development.', alts: ['I am a web developer with three years of experience.', 'I have three years of experience as a developer.'], vi: 'Tôi có ba năm kinh nghiệm phát triển web.' },
    { a: 'What is your main strength?' },
    { me: 'My main strength is problem solving.', alts: ['I am good at problem solving.', 'My strength is solving problems.'], vi: 'Điểm mạnh là giải quyết vấn đề.' },
    { a: 'Why do you want this job?' },
    { me: 'I want to learn and grow with your team.', alts: ['I want to grow with your team.', 'I want to learn from your team.'], vi: 'Tôi muốn học hỏi và phát triển cùng nhóm.' },
    { a: 'Thank you. Do you have any questions?' },
    { me: 'What does a typical day look like?', alts: ['What is a typical day like?', 'What does a typical day look like in this job?'], vi: 'Một ngày làm việc điển hình ra sao?' }
  ] },
  { id: 'c6', group: 'lv2', title: 'Cuối tuần của bạn', vi: 'Kể chuyện quá khứ và kế hoạch', turns: [
    { a: 'Hi! What did you do last weekend?' },
    { me: 'I visited my parents and cooked dinner.', alts: ['I visited my parents.', 'I visited my family and cooked dinner.'], vi: 'Tôi đi thăm bố mẹ và nấu cơm tối.' },
    { a: 'Sounds nice. Did you go anywhere else?' },
    { me: 'No, I stayed at home because it was raining.', alts: ["No, I didn't. It was raining.", 'No, I stayed at home.'], vi: 'Không, tôi ở nhà vì trời mưa.' },
    { a: 'What are you going to do this weekend?' },
    { me: "I'm going to meet my friends.", alts: ["I'm going to see my friends.", 'I will meet my friends.'], vi: 'Tôi sẽ gặp bạn bè.' },
    { a: 'Great, have fun!' },
    { me: 'Thank you. You too.', alts: ['Thanks, you too.', 'Thank you very much.'], vi: 'Cảm ơn, bạn cũng vậy.' }
  ] },
  { id: 'c7', group: 'lv2', title: 'Gặp bác sĩ', vi: 'Nói về sức khỏe', turns: [
    { a: 'Hello. What seems to be the problem?' },
    { me: 'I have a headache and I feel tired.', alts: ['I have a headache.', 'I feel tired and I have a headache.'], vi: 'Tôi bị đau đầu và thấy mệt.' },
    { a: 'How long have you felt like this?' },
    { me: 'Since yesterday morning.', alts: ['Since yesterday.', 'For one day.'], vi: 'Từ sáng hôm qua.' },
    { a: 'Did you take any medicine?' },
    { me: "No, I didn't.", alts: ['No, I did not.', "No, I haven't."], vi: 'Không, tôi chưa uống.' },
    { a: 'Please rest and drink a lot of water.' },
    { me: 'Thank you, doctor.', alts: ['Thank you very much, doctor.', 'Thanks, doctor.'], vi: 'Cảm ơn bác sĩ.' }
  ] },
  { id: 'c8', group: 'lv2', title: 'Rủ bạn đi cà phê', vi: 'Mời và hẹn giờ', turns: [
    { me: 'Are you free on Saturday?', alts: ['Are you free this Saturday?', 'Are you busy on Saturday?'], vi: 'Thứ Bảy bạn rảnh không?' },
    { a: 'Yes, I think so. Why?' },
    { me: 'Would you like to go to a coffee shop with me?', alts: ['Do you want to go to a coffee shop with me?', 'Would you like to have coffee with me?'], vi: 'Bạn có muốn đi cà phê với tôi không?' },
    { a: 'Sure, that sounds great. What time?' },
    { me: "Let's meet at seven o'clock.", alts: ['How about seven o\'clock?', "Let's meet at seven."], vi: 'Mình gặp lúc bảy giờ nhé.' },
    { a: 'Perfect. See you then!' },
    { me: 'See you.', alts: ['See you then.', 'See you on Saturday.'], vi: 'Hẹn gặp lại.' }
  ] }
];

/* Hỏi - đáp có gợi ý: app hỏi, mình trả lời tự do; có thể xem 3 câu gợi ý. */
const QA = [
  { id: 'qa1', level: 'l1', title: 'Hỏi đáp cơ bản', qs: [
    { q: 'What is your name?', vi: 'Tên bạn là gì?', frames: ['My name is ...'], a: [['My name is Nam.', 'Tên tôi là Nam.'], ["I'm Nam.", 'Tôi là Nam.'], ["Hi, I'm Nam. Nice to meet you.", 'Chào, tôi là Nam. Rất vui được gặp bạn.']] },
    { q: 'Where are you from?', vi: 'Bạn đến từ đâu?', frames: ["I'm from ..."], a: [["I'm from Vietnam.", 'Tôi đến từ Việt Nam.'], ['I come from Ho Chi Minh City.', 'Tôi đến từ TP. Hồ Chí Minh.'], ['I was born in Vietnam.', 'Tôi sinh ra ở Việt Nam.']] },
    { q: 'What do you do?', vi: 'Bạn làm nghề gì?', frames: ['I work as a ...'], a: [['I work as a software developer.', 'Tôi làm lập trình viên.'], ["I'm a developer.", 'Tôi là lập trình viên.'], ['I work in IT.', 'Tôi làm trong ngành IT.']] },
    { q: 'How are you today?', vi: 'Hôm nay bạn thế nào?', frames: ["I'm ..."], a: [["I'm fine, thank you.", 'Tôi khỏe, cảm ơn.'], ["I'm good, and you?", 'Tôi ổn, còn bạn?'], ["I'm a little tired today.", 'Hôm nay tôi hơi mệt.']] },
    { q: 'What do you like to do in your free time?', vi: 'Lúc rảnh bạn thích làm gì?', frames: ['I like ...', 'I enjoy ...'], a: [['I like watching movies.', 'Tôi thích xem phim.'], ['I enjoy listening to music.', 'Tôi thích nghe nhạc.'], ['I like playing games with my friends.', 'Tôi thích chơi game với bạn bè.']] },
    { q: 'What time do you usually get up?', vi: 'Bạn thường dậy lúc mấy giờ?', frames: ['I usually get up at ...'], a: [['I usually get up at six.', 'Tôi thường dậy lúc sáu giờ.'], ["I wake up at seven o'clock.", 'Tôi thức dậy lúc bảy giờ.'], ['It depends, but usually at six thirty.', 'Tùy hôm, nhưng thường là sáu rưỡi.']] },
    { q: 'How much is this?', vi: 'Cái này giá bao nhiêu?', frames: ["It's ..."], a: [["It's ten dollars.", 'Giá mười đô.'], ["It's twenty dollars.", 'Giá hai mươi đô.'], ["It's two hundred thousand dong.", 'Giá hai trăm nghìn đồng.']] },
    { q: 'Where is the bus station?', vi: 'Bến xe buýt ở đâu?', frames: ["It's next to ...", 'Go straight ...'], a: [["It's next to the bank.", 'Nó cạnh ngân hàng.'], ['Go straight and turn left.', 'Đi thẳng rồi rẽ trái.'], ["It's two blocks from here.", 'Cách đây hai dãy nhà.']] }
  ] },
  { id: 'qa2', level: 'l2', title: 'Hỏi đáp Cấp 2', qs: [
    { q: 'What did you do yesterday?', vi: 'Hôm qua bạn đã làm gì?', frames: ['Yesterday I ...', 'Then I ...'], a: [['I went to work and then I went to the gym.', 'Tôi đi làm rồi đi tập gym.'], ['I stayed at home and watched a movie.', 'Tôi ở nhà xem phim.'], ['I met my friends for dinner.', 'Tôi ăn tối với bạn bè.']] },
    { q: 'What are you going to do this weekend?', vi: 'Cuối tuần này bạn định làm gì?', frames: ["I'm going to ..."], a: [["I'm going to visit my parents.", 'Tôi sẽ đi thăm bố mẹ.'], ["I'm going to rest at home.", 'Tôi sẽ nghỉ ở nhà.'], ["I'm going to go shopping.", 'Tôi sẽ đi mua sắm.']] },
    { q: 'How often do you exercise?', vi: 'Bạn tập thể dục bao lâu một lần?', frames: ['I exercise ... times a week.'], a: [['I exercise three times a week.', 'Tôi tập ba lần một tuần.'], ['I rarely exercise.', 'Tôi hiếm khi tập.'], ['I run every morning.', 'Sáng nào tôi cũng chạy bộ.']] },
    { q: 'Why are you learning English?', vi: 'Vì sao bạn học tiếng Anh?', frames: ['Because ...'], a: [['Because I need it for work.', 'Vì tôi cần cho công việc.'], ['Because I want to travel.', 'Vì tôi muốn đi du lịch.'], ['Because I want to talk with foreigners.', 'Vì tôi muốn nói chuyện với người nước ngoài.']] },
    { q: 'What did you eat for lunch?', vi: 'Trưa nay bạn đã ăn gì?', frames: ['I had ...', 'I ate ...'], a: [['I had chicken rice.', 'Tôi ăn cơm gà.'], ['I ate noodles with my colleagues.', 'Tôi ăn mì với đồng nghiệp.'], ['I just had a sandwich.', 'Tôi chỉ ăn một cái bánh mì kẹp.']] },
    { q: 'How was your weekend?', vi: 'Cuối tuần của bạn thế nào?', frames: ['It was ...'], a: [['It was great. I visited my family.', 'Tuyệt lắm. Tôi đi thăm gia đình.'], ['It was relaxing. I stayed at home.', 'Thư giãn. Tôi ở nhà.'], ['It was busy, but fun.', 'Bận nhưng vui.']] },
    { q: 'Do you like your job?', vi: 'Bạn có thích công việc của mình không?', frames: ['Yes, because ...', "It's OK, but ..."], a: [['Yes, I like it very much.', 'Có, tôi rất thích.'], ["It's OK, but sometimes it's stressful.", 'Cũng được, nhưng đôi khi áp lực.'], ['Yes, because I learn new things every day.', 'Có, vì tôi học điều mới mỗi ngày.']] },
    { q: 'What is your plan for next year?', vi: 'Kế hoạch năm tới của bạn là gì?', frames: ['I want to ...', "I'm going to ..."], a: [['I want to improve my English.', 'Tôi muốn cải thiện tiếng Anh.'], ["I'm going to travel to Japan.", 'Tôi sẽ đi du lịch Nhật Bản.'], ['I want to get a better job.', 'Tôi muốn có công việc tốt hơn.']] }
  ] },
  { id: 'qait', level: 'it', title: 'Hỏi đáp IT Workplace', qs: [
    { q: 'What are you working on?', vi: 'Bạn đang làm gì?', frames: ["I'm working on ..."], a: [["I'm working on a login feature.", 'Tôi đang làm tính năng đăng nhập.'], ["I'm fixing some bugs.", 'Tôi đang sửa vài lỗi.'], ["I'm writing unit tests.", 'Tôi đang viết unit test.']] },
    { q: 'When will it be done?', vi: 'Khi nào xong?', frames: ['It will be done by ...'], a: [['It will be done by Friday.', 'Sẽ xong trước thứ Sáu.'], ['I think it will take two more days.', 'Tôi nghĩ cần thêm hai ngày.'], ['Probably next week.', 'Có lẽ tuần sau.']] },
    { q: 'Do you have any blockers?', vi: 'Bạn có vướng mắc gì không?', frames: ['No, ...', 'Yes, I need ...'], a: [['No, everything is fine.', 'Không, mọi thứ ổn.'], ["Yes, I'm waiting for the API.", 'Có, tôi đang chờ API.'], ['I need a code review.', 'Tôi cần được review code.']] },
    { q: 'What programming languages do you use?', vi: 'Bạn dùng ngôn ngữ lập trình nào?', frames: ['I use ...'], a: [['I use JavaScript and Python.', 'Tôi dùng JavaScript và Python.'], ['I mainly use Java.', 'Tôi chủ yếu dùng Java.'], ['I work with TypeScript.', 'Tôi làm việc với TypeScript.']] },
    { q: 'Can you tell me about a bug you fixed?', vi: 'Hãy kể về một lỗi bạn đã sửa.', frames: ['Last week I fixed ...', 'The problem was ...'], a: [['Last week I fixed a bug on the payment page.', 'Tuần trước tôi sửa lỗi ở trang thanh toán.'], ['The app crashed, so I checked the logs.', 'App bị sập nên tôi kiểm tra log.'], ['It was a problem in the database query.', 'Đó là lỗi ở câu truy vấn.']] },
    { q: 'Why do you want to join our team?', vi: 'Vì sao bạn muốn vào nhóm chúng tôi?', frames: ['I want to ...', 'Because ...'], a: [['I want to learn from experienced people.', 'Tôi muốn học từ người có kinh nghiệm.'], ['I like your products.', 'Tôi thích sản phẩm của bạn.'], ['I want to grow my skills.', 'Tôi muốn phát triển kỹ năng.']] }
  ] }
];
