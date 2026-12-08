(() => {
 'use strict';
 const notes=[];
 const add=(id,when,reason,error,a,b,prompt,answer,options,why)=>notes.push({id,when,reason,error,examples:[a,b],check:{prompt,answer,options,why}});
 add('1:1','Bạn có dấu hiệu để đoán người đối diện là ai rồi chờ họ xác nhận.','吧 đặt mức tin của người nói vào câu. Nó không tự tạo phỏng đoán ở mọi chỗ: 我们走吧 lại là đề nghị cùng đi. Xem cả kiểu câu và việc cuộc trò chuyện đang làm.','Đừng thay 吗 bằng 吧 trong mọi câu hỏi: khi thực sự chưa có căn cứ, 吗 có thể trung tính hơn.',
  ['你是来接我的吧？','Nǐ shì lái jiē wǒ de ba?','Bạn đến đón tôi phải không?'],['我们明天去吧。','Wǒmen míngtiān qù ba.','Ngày mai chúng ta đi nhé.'],
  'Bạn nhìn thấy người đang cầm biển ghi tên mình ở ga. Câu nào thể hiện đang đoán và chờ xác nhận?','你是来接我的吧？',['你是来接我的吧？','你去接他吧。','我们走吧。','我去过北京。'],'Dấu hiệu tấm biển làm câu đầu thành lời xác nhận phỏng đoán. Hai câu có 吧 còn lại là bảo/đề nghị, không phải cùng chức năng.');
 add('1:2','Hai người đã biết bạn đến đây; điều cần làm rõ là bạn đến bằng gì, khi nào hoặc với ai.','Câu khẳng định sự việc và câu nhấn chi tiết không làm cùng việc. 是…的 đặt tiêu điểm lên chi tiết trong một khung đã biết; vị trí nhấn có thể đổi nội dung câu trả lời.','Không gắn 是…的 như dấu quá khứ vào mọi câu. 我昨天买了一本书 kể một việc mới, không tự phải đổi sang 是…的.',
  ['我是昨天来的。','Wǒ shì zuótiān lái de.','Tôi đến hôm qua.'],['我是跟朋友一起来的。','Wǒ shì gēn péngyou yìqǐ lái de.','Tôi đến cùng bạn.'],
  'Người nghe biết bạn đã đến. Họ hỏi “bạn đi tàu hay đi máy bay?”. Câu nào nhấn phương tiện?','我是坐火车来的。',['我是坐火车来的。','我喜欢火车。','火车已经来了。','我没去过。'],'坐火车 đứng trong khung 是…的 là chi tiết trả lời bằng phương tiện gì. Các câu khác nêu sở thích, tàu đến hoặc trải nghiệm.');
 add('1:3','Một người nhờ, mời hoặc bảo người khác thực hiện hành động.','B là tân ngữ của 请/让/叫, đồng thời là chủ thể của động từ sau. Khi đọc câu, hãy xác định ai yêu cầu và ai thực hiện; đây là quan hệ giữa hai hành động chứ không chỉ một chuỗi động từ.','我请他帮忙 là tôi nhờ anh ấy giúp. 我帮他 khác ở vai người giúp. 叫我小王 có nghĩa gọi tôi là Tiểu Vương, không bắt buộc có hành động tiếp theo.',
  ['老师让我们介绍自己的学校。','Lǎoshī ràng wǒmen jièshào zìjǐ de xuéxiào.','Thầy/cô bảo chúng tôi giới thiệu trường của mình.'],['我请朋友帮我订票。','Wǒ qǐng péngyou bāng wǒ dìng piào.','Tôi nhờ bạn giúp đặt vé.'],
  'Trong 老师让小王给我打电话, ai là người gọi điện?','Tiểu Vương',['Tiểu Vương','Thầy/cô','Tôi','Cả ba cùng gọi'],'小王 vừa là người được 老师 bảo, vừa là chủ thể của 给我打电话. Tôi là người nhận cuộc gọi.');
 add('2:1','Sau khi cân nhắc các cách đi, bạn nghiêng về một phương án và đề nghị thực hiện.','还是…吧 trong câu trần thuật đưa ra phương án nên chọn. Trong câu hỏi A还是B, 还是 lại nối hai lựa chọn. Từ giống nhau nhưng kiểu câu tạo chức năng khác.','Không thấy 还是 là luôn hỏi “hay”. Hãy tìm có hai phương án được đặt thành câu hỏi hay một phương án được người nói chốt đề nghị.',
  ['太远了，我们还是坐车吧。','Tài yuǎn le, wǒmen háishi zuò chē ba.','Xa quá, hay là chúng ta đi xe đi.'],['你坐公交车还是打车？','Nǐ zuò gōngjiāochē háishi dǎchē?','Bạn đi xe buýt hay taxi?'],
  'Trong 太晚了，我们还是明天去吧, người nói đang làm gì?','Đề nghị chuyển sang đi ngày mai',['Đề nghị chuyển sang đi ngày mai','Hỏi tên của ngày mai','Khẳng định đã đi hôm qua','Liệt kê hai loại xe'],'还是…吧 đưa ra phương án sau cân nhắc “đã muộn”. Không có câu hỏi lựa chọn A hay B.');
 add('2:2','Bạn biết số gần đúng nhưng không nêu phần lẻ chính xác.','Trong 二十多块钱, 多 theo sau số tròn hai mươi và mở khoảng hơn hai mươi. Trong 二十块多钱, đơn vị 块 đã đứng sau phần nguyên, phần vượt có thể là tiền lẻ. Thứ tự cho biết mức xấp xỉ.','“Hơn 20” không tự giới hạn đến đúng 21. Học các khoảng điển hình, và khi trả giá/thanh toán cần hỏi giá cụ thể thay vì suy từ số gần đúng.',
  ['这件衣服二十多块钱。','Zhè jiàn yīfu èrshí duō kuài qián.','Món quần áo này giá hơn hai mươi tệ.'],['我等了十多分钟。','Wǒ děng le shí duō fēnzhōng.','Tôi đợi hơn mười phút.'],
  'Giá 25 tệ phù hợp nhất với cách nói gần đúng nào trong bài?','二十多块钱',['二十多块钱','二十块多钱','两块多钱','二十分钟'],'二十多块钱 thường bao quát hơn 20 và dưới 30. 二十块多钱 thường hướng đến 20 tệ và phần lẻ, không phải 25.');
 add('2:3','Bạn cần xác định đúng vật nào bằng người/hành động/thời gian liên quan.','Tìm danh từ trung tâm sau 的 trước, rồi đọc khối phía trước như thông tin nhận diện. 我昨天买的票 nói về vé, chưa tự là câu hoàn chỉnh kể việc mua.','Không đảo thứ tự theo tiếng Việt “vé tôi mua”: tiếng Trung đặt cả phần mô tả trước 的 rồi mới tới 票.',
  ['我昨天买的票在这里。','Wǒ zuótiān mǎi de piào zài zhèli.','Vé tôi mua hôm qua ở đây.'],['坐在老师旁边的人是我朋友。','Zuò zài lǎoshī pángbiān de rén shì wǒ péngyou.','Người ngồi cạnh thầy/cô là bạn tôi.'],
  'Danh từ trung tâm của 我朋友在网上买的衣服 là gì?','衣服 — quần áo',['衣服 — quần áo','朋友 — bạn','网上 — trên mạng','买 — mua'],'Cả 我朋友在网上买 mô tả 衣服 sau 的. Đây là quần áo mà bạn tôi mua trên mạng.');
 add('3:1','Bạn cần phân biệt đã làm hành động với đã đạt kết quả cụ thể nào.','完 là đi hết việc, 懂 là hiểu, 好 thường là đạt trạng thái hoàn tất/sẵn sàng. Một hành động có thể đạt một kết quả mà chưa đạt kết quả khác.','看了 không tự bằng 看懂了. Khi phủ định kết quả chưa đạt trong sự việc này, dùng 没看懂; không giữ 了 hoàn thành trong cùng khung đơn giản.',
  ['我听了两遍，还是没听懂。','Wǒ tīng le liǎng biàn, háishi méi tīngdǒng.','Tôi nghe hai lượt rồi mà vẫn chưa hiểu.'],['我已经买好票了。','Wǒ yǐjīng mǎihǎo piào le.','Tôi đã mua xong vé, đã sẵn sàng về phần vé.'],
  'Bạn đã đọc hết đoạn nhưng không hiểu nội dung. Câu nào ghi đúng cả hai điều?','我看完了，但是没看懂。',['我看完了，但是没看懂。','我没看完，但是看完了。','我看懂了，所以不懂。','我还没看，也没听。'],'完 xác nhận đọc đến hết; 懂 xác nhận hiểu. Chọn hai bổ ngữ khác nhau cho hai kết quả, không đồng nhất xong với hiểu.');
 add('3:2','Bạn đề nghị xem/thử/nghỉ một chút, làm lời đề nghị bớt nặng.','Động từ đơn âm thường AA hoặc A一A; một số hai âm ABAB. Từ ly hợp cần xét cấu trúc: 帮帮忙 lặp phần động từ, không áp ABAB máy móc.','Không dùng lặp động từ để diễn tả mọi việc kéo dài lâu. Đừng lặp mọi từ hai chữ cùng một mẫu chỉ vì hình thức giống nhau.',
  ['你先看看这件衣服。','Nǐ xiān kànkan zhè jiàn yīfu.','Bạn xem thử món quần áo này trước nhé.'],['我们休息休息，再走吧。','Wǒmen xiūxi xiūxi, zài zǒu ba.','Chúng ta nghỉ một lát rồi đi nhé.'],
  'Bạn nhờ người khác “giúp một chút” với 帮忙. Dạng trong bài là gì?','帮帮忙',['帮帮忙','帮忙帮忙','帮忙忙帮','帮一忙一'],'帮忙 là từ ly hợp; ở mẫu này lặp phần 帮 thành 帮帮忙. Cách phân tích từ giải thích được vì sao không chỉ nhân đôi hai ký tự.');
 add('3:3','Bạn kể lại một động tác đã thực hiện thoáng qua: đã nhìn/xem thử một chút.','看了看 đặt 了 giữa hai lần 看, vừa có ý làm qua một chút vừa thuộc một sự việc đã xảy ra. 了 không chỉ tương đương một nhãn “quá khứ” dùng được ở mọi vị trí.','Để diễn tả này, không lấy 看看 rồi thêm 了 tùy ý. Với động từ hai âm, bài học dùng dạng rõ nghĩa như 休息了一下.',
  ['他看了看手机，就出去了。','Tā kàn le kan shǒujī, jiù chūqù le.','Anh ấy nhìn qua điện thoại rồi đi ra ngoài.'],['我休息了一下，又开始学习。','Wǒ xiūxi le yíxià, yòu kāishǐ xuéxí.','Tôi nghỉ một lát rồi lại bắt đầu học.'],
  'Muốn kể “tôi đã xem qua phần giới thiệu”, chọn dạng nào?','我看了看介绍。',['我看了看介绍。','我了看看介绍。','我看介绍了看。','我介绍看看了。'],'看了看 là một khối động tác đã xảy ra; 介绍 là thứ được xem, đặt sau khối ấy.');
 add('4:1','Bạn nói có/không có một trải nghiệm, không chỉ kể một lần cụ thể.','过 sau động từ đánh dấu trải nghiệm. Thời gian có thể được thêm khi cần, nhưng trọng tâm vẫn là từng trải qua hay chưa. 没去过 phủ định kinh nghiệm đi, không phải phán đoán tính tốt xấu của nơi đó.','Không dùng 不去过 trong mẫu phủ định trải nghiệm cơ bản. 过 đọc nhẹ guo ở đây, khác 过生日 guò làm động từ.',
  ['我去年去过北京。','Wǒ qùnián qù guo Běijīng.','Năm ngoái tôi từng đến Bắc Kinh.'],['我昨天去了北京。','Wǒ zuótiān qù le Běijīng.','Hôm qua tôi đã đi Bắc Kinh.'],
  'Bạn chưa từng thử loại trà này. Chọn câu phù hợp.','我没喝过这种茶。',['我没喝过这种茶。','我不喝过这种茶。','我喝了这种茶。','我正在喝这种茶。'],'没 + 喝 + 过 phủ định đã có trải nghiệm. 喝了 kể đã uống, 正在喝 nói đang uống, nên không cùng ý.');
 add('4:2','Bạn giải thích lý do chọn phương tiện, mua đồ hoặc đổi kế hoạch.','因为 mở phần lý do, 所以 mở phần hệ quả. Có thể bỏ một dấu nối khi quan hệ rõ; tiếng Trung dùng cả hai không vì tiếng Việt đôi khi rút một vế mà thành dư.',
  'Không đảo 因为/所以 khi giữ nguyên hai mệnh đề. Cũng không thấy hai sự việc nối nhau là đã chứng minh quan hệ nhân quả ngoài đời.',
  ['因为这条裤子太长，所以我想试小一点儿的。','Yīnwèi zhè tiáo kùzi tài cháng, suǒyǐ wǒ xiǎng shì xiǎo yìdiǎnr de.','Vì chiếc quần này dài quá nên tôi muốn thử chiếc nhỏ hơn một chút.'],['我今天不去，因为我还没买好票。','Wǒ jīntiān bú qù, yīnwèi wǒ hái méi mǎihǎo piào.','Hôm nay tôi không đi vì chưa mua xong vé.'],
  'Điền để nêu đúng quan hệ: ___车站很远，___我们打车去。','因为／所以',['因为／所以','所以／因为','还是／吧','已经／过'],'Xa là lý do; đi taxi là lựa chọn hệ quả. Chọn từ nối theo vai từng mệnh đề.');
 add('4:3','Hai người đã biết đang chọn quần, nên chỉ cần nói chiếc đỏ/chiếc trắng.','的 cho phần mô tả đứng thay cả cụm danh từ khi vật bị lược đã rõ. 红色的 có thể là quần, áo hoặc vật khác tùy cảnh; bản thân nó chưa xác định loại vật.','Không suy 红色的 luôn nghĩa áo đỏ. Cũng không nhầm 的 này với 的 trong khung 是…的, dù cùng chữ.',
  ['这条太长，我想试试短一点儿的。','Zhè tiáo tài cháng, wǒ xiǎng shìshi duǎn yìdiǎnr de.','Chiếc này dài quá, tôi muốn thử chiếc ngắn hơn một chút.'],['红色的我不要，我要白色的。','Hóngsè de wǒ bú yào, wǒ yào báisè de.','Chiếc màu đỏ tôi không lấy, tôi lấy chiếc trắng.'],
  'Hai người đang chọn quần. Trong 我要红色的, có thể lược danh từ nào?','裤子',['裤子','昨天','已经','因为'],'Ngữ cảnh chọn quần làm rõ 红色的裤子. Không phải 的 tự mang nghĩa quần; vật bị lược được khôi phục từ cuộc trò chuyện.');
 add('5:1','Bạn hướng dẫn người ở tầng/cửa khác di chuyển về phía mình hoặc rời phía mình.','上/下/进/出 nêu hướng theo không gian; 来/去 nêu hướng so với mốc nhìn. Đổi nơi người nói đứng có thể đổi 来/去 dù người đi vẫn qua đúng một cửa.','Không học 进来 = vào và 进去 cũng = vào rồi bỏ phần phân biệt. Hãy đặt vị trí người nói trước khi chọn.',
  ['我在里面，请进来。','Wǒ zài lǐmian, qǐng jìnlái.','Tôi ở bên trong, mời vào đây.'],['老师在里面，你先进去吧。','Lǎoshī zài lǐmian, nǐ xiān jìnqù ba.','Thầy/cô ở trong, bạn đi vào đó trước nhé.'],
  'Bạn đang ở dưới tầng và gọi người trên tầng xuống chỗ mình. Chọn câu.','你下来吧。',['你下来吧。','你下去吧。','你上来吧。','你进去吧。'],'下 nêu từ trên xuống; 来 nêu hướng về phía người nói đang ở dưới. Hai mốc độc lập quyết định hai phần.');
 add('5:2','Bạn vừa nói hành động vừa nêu nơi đi vào/ra hoặc vật được mang về.','Danh từ nơi chốn trong mẫu đang học đứng giữa hướng 进/出/回… và 来/去. Với đồ vật có những vị trí khác nhau, nên không đem một công thức áp cho mọi tân ngữ.','Phân biệt 教室 là đích không gian và 一本书 là vật mang theo. Chúng không hoán vị theo một quy tắc duy nhất.',
  ['请走进教室来。','Qǐng zǒu jìn jiàoshì lái.','Mời đi vào phòng học này.'],['请拿一本书来。','Qǐng ná yì běn shū lái.','Bạn mang một quyển sách lại đây.'],
  'Với 教室 là nơi chốn, thứ tự nào đúng trong mẫu đang học?','走进教室来',['走进教室来','走进来教室','走教室进来','教室走来进'],'进 nêu vào, 教室 nêu đích, 来 nêu về phía mốc người nói. Danh từ nơi chốn đứng trước 来 trong khung này.');
 add('5:3','Bạn thấy đã đến một mốc đáng chú ý và ngạc nhiên hoặc giục người khác.','都九点了 không nói tất cả chín giờ. 都 kết hợp mốc và 了 để nhấn “đã tới mức ấy rồi”; sự sốt ruột đến từ cảnh, không mặc định lúc nào cũng trách.',
  'So 我们都来了: 都 bao quát mọi người trong nhóm. Chỉ nhìn một chữ 都 mà dịch luôn “đều” sẽ bỏ mất chức năng nhấn mốc.',
  ['都十二点了，我们先吃饭吧。','Dōu shí’èr diǎn le, wǒmen xiān chīfàn ba.','Đã mười hai giờ rồi, chúng ta ăn trước nhé.'],['我们都准备好了。','Wǒmen dōu zhǔnbèi hǎo le.','Tất cả chúng tôi đều chuẩn bị xong rồi.'],
  'Trong 都九点了，你还没来, 都 có ý gì?','Nhấn đã đến chín giờ rồi',['Nhấn đã đến chín giờ rồi','Đếm tất cả chín người','Chỉ thủ đô','Hỏi bao nhiêu giờ nữa'],'Mốc 九点 đi với 都…了 tạo sắc thái “đã tới mốc này”. Không có một nhóm người/vật được 都 bao quát ở đây.');
 add('6:1','Bạn tả trạng thái hoặc dáng vẻ sinh động, thường đi vào phần miêu tả/cách thức.','Một số tính từ hai âm lặp AABB, khác ABAB của một số động từ. Phải xét từ loại và từ cụ thể; không phải mọi từ hai âm đều được lặp.',
  'Không dùng cùng khuôn 舒服舒服 và 舒舒服服 chỉ vì đều có bốn chữ. Dạng trong bài của 舒服 là AABB: 舒舒服服.',
  ['她高高兴兴地回家了。','Tā gāogāoxìngxìng de huí jiā le.','Cô ấy vui vẻ về nhà.'],['我想在家舒舒服服地休息。','Wǒ xiǎng zài jiā shūshufúfú de xiūxi.','Tôi muốn nghỉ ngơi thật thoải mái ở nhà.'],
  'So sánh 休息休息 và 舒舒服服: nhận xét nào đúng?','Một mẫu ABAB của động từ, một mẫu AABB của tính từ',['Một mẫu ABAB của động từ, một mẫu AABB của tính từ','Cả hai đều là số nhiều danh từ','Cả hai luôn mang nghĩa đã xảy ra','Mọi từ hai âm đều dùng được cả hai mẫu'],'休息 là hành động nghỉ, 舒服 tả dễ chịu. Việc nhận từ loại giải thích hai kiểu lặp, không chỉ nhìn số ký tự.');
 add('6:2','Bạn nêu một vài món đại diện và để mở danh sách trong khẩu ngữ.','什么的 sau các ví dụ có ý những thứ tương tự. Khung này khác 什么 đứng ở vị trí cần câu trả lời trong một câu hỏi.',
  'Danh sách mở chưa cho biết chính xác các món còn lại. Không suy “có bánh” chỉ vì người kể nói cá, thịt 什么的.',
  ['我买了茶、牛奶什么的。','Wǒ mǎi le chá, niúnǎi shénme de.','Tôi mua trà, sữa và những thứ tương tự.'],['你想买什么？','Nǐ xiǎng mǎi shénme?','Bạn muốn mua gì?'],
  'Từ 我买了鱼、肉什么的, có thể kết luận chắc điều gì?','Có mua cá, thịt; những món khác chưa được nêu rõ',['Có mua cá, thịt; những món khác chưa được nêu rõ','Chắc chắn không mua đồ khác','Chắc chắn có mua bánh','Người kể đang hỏi món gì'],'什么的 mở nhóm tương tự, không nêu thành viên cụ thể ngoài ví dụ đã kể. Bài này luyện cả cách đọc giới hạn thông tin.');
 add('6:3','Bạn nói hành động được làm theo cách nào: vui vẻ mở quà, từ từ bước tới.','地 đứng trước hành động để nối cách thức. 的 thường hướng đến danh từ, 得 mở phần đánh giá sau động từ. Cùng âm de không xóa khác biệt cấu trúc.',
  'Không thêm 地 sau mọi trạng ngữ: 明天去 và 在家学习 dùng thời gian/nơi chốn trực tiếp. 地 còn đọc dì trong 地图, vì đó là từ/chức năng khác.',
  ['她高兴地打开了礼物。','Tā gāoxìng de dǎkāi le lǐwù.','Cô ấy vui vẻ mở quà.'],['这是她昨天买的礼物。','Zhè shì tā zuótiān mǎi de lǐwù.','Đây là món quà cô ấy mua hôm qua.'],
  'Cùng nói về món quà: tại sao 高兴地打开 dùng 地, còn 昨天买的礼物 dùng 的?','Một phần tả cách mở; phần kia xác định món quà nào',['Một phần tả cách mở; phần kia xác định món quà nào','Vì 地 luôn dùng cho quá khứ','Vì 的 chỉ dùng cho người','Vì hai chữ viết tùy ý'],'打开 là động từ trung tâm của khối thứ nhất; 礼物 là danh từ trung tâm khối thứ hai. Chọn chữ dựa vào quan hệ, không chỉ dựa vào tiếng de.');
 add('7:1','Bạn muốn nói vừa có mốc nào thì một việc xảy ra ngay, hoặc lần nào có mốc ấy cũng có việc tiếp theo.',
  'Trong 一下课就去操场, cả 下课 nằm sau 一 và là mốc. 就 hướng tới 去操场. Không có lượng từ đi sau 一, vì 一 ở đây kết nối hai việc. Câu có thể kể một buổi đã qua hoặc một thói quen lặp.',
  'Câu 一有时间就运动 nói hễ có giờ rảnh là tập. Đọc 一 thành “một lần” dễ bỏ mất tính lặp. Muốn chỉ xếp thứ tự thì 先…再… sẽ trung tính hơn.',
  ['我一放下书包就去洗手。','Wǒ yí fàngxià shūbāo jiù qù xǐshǒu.','Vừa đặt cặp xuống là tôi đi rửa tay.'],
  ['她一有空就给奶奶打电话。','Tā yì yǒu kòng jiù gěi nǎinai dǎ diànhuà.','Hễ có giờ rảnh là cô ấy gọi cho bà nội.'],
  'Trong 她一有空就给奶奶打电话, điều nào là mốc cho cuộc gọi?','Cô ấy có giờ rảnh',['Cô ấy có giờ rảnh','Bà nội gọi trước','Cô ấy vừa mua điện thoại','Cô ấy đến nhà bà'],'一 đặt trước 有空, lấy lúc rảnh làm điều kiện. 就 nối cuộc gọi vào mốc ấy. 给奶奶 nêu người nhận cuộc gọi.');
 add('7:2','Bạn đã đặt việc chạy, đọc hoặc nói vào câu và muốn nhận xét việc đó diễn ra như thế nào.',
  'Trong 跑得不快, 得 mở phần 不快 phía sau. Người nói đánh giá tốc độ và vẫn nói đến việc chạy. Nếu đưa 不 lên trước 跑, bạn chuyển sang phủ định việc chạy.',
  '地 trong 慢慢地跑 đứng trước hành động, tả cách chạy. 得 trong 跑得很慢 đứng sau hành động, mở lời đánh giá. Chọn chữ bằng quan hệ giữa hai phần.',
  ['他写得不慢。','Tā xiě de bú màn.','Bạn ấy viết không chậm.'],
  ['弟弟今天睡得怎么样？','Dìdi jīntiān shuì de zěnmeyàng?','Hôm nay em trai ngủ thế nào?'],
  'Câu nào xác nhận có nói, đồng thời cho biết người nói dùng tốc độ chậm?','她说得很慢。',['她说得很慢。','她没有说。','她不想说。','她想说得慢一点儿。'],'Phần 很慢 nằm sau 得 và nhận xét cách cô ấy nói. 没有说 phủ định sự việc, còn 想 nói về mong muốn.');
 add('7:3','Bạn muốn giữ rõ môn chơi hoặc nội dung nói, rồi thêm một nhận xét về động tác.',
  'Trong 打篮球打得很熟练, 打篮球 nêu hoạt động. Lần 打 thứ hai là chỗ gắn 得很熟练. Nếu đưa 篮球 lên trước, vẫn giữ 打 ngay trước 得. Hai cách giúp người nghe biết rõ đang chấm điều gì.',
  'Đặt tân ngữ giữa động từ cuối và 得 làm đứt liên kết cần học. Khi đã nói về bóng rổ, trả lời gọn 打得不错 là đủ.',
  ['你足球踢得怎么样？','Nǐ zúqiú tī de zěnmeyàng?','Bạn đá bóng thế nào?'],
  ['妹妹说中文说得很清楚。','Mèimei shuō Zhōngwén shuō de hěn qīngchu.','Em gái nói tiếng Trung rất rõ.'],
  'Trong 妹妹说中文说得很清楚, vì sao có hai lần 说?','Một lần gọi việc nói tiếng Trung, một lần gắn phần đánh giá',['Một lần gọi việc nói tiếng Trung, một lần gắn phần đánh giá','Để nói em gái nhắc lại câu hai lần','Vì 得 luôn cần hai động từ','Vì câu nói về hai ngôn ngữ'],'说中文 xác định việc được nhận xét. 说 đứng ngay trước 得 để 很清楚 đo mức độ rõ của việc nói ấy.');
 add('8:1','Bạn muốn so hai người hoặc hai vật theo một tiêu chí, chẳng hạn giá, chiều dài hay độ xa.',
  'Trong 这家比那家近, lời nhận xét thuộc về 这家. 那家 chỉ làm mốc. Từ 近 cuối câu mới báo người nói đang so khoảng cách. Một quán gần hơn quán kia vẫn có thể xa với bạn.',
  'Khi hai đối tượng đã rõ, có thể lược danh từ bằng 那家 hoặc 右边的. Phải phục hồi đúng thứ đang so, chẳng hạn hai quán hoặc hai món.',
  ['弟弟的书包比我的重。','Dìdi de shūbāo bǐ wǒ de zhòng.','Cặp của em trai nặng hơn cặp của tôi.'],
  ['我的书包比弟弟的轻。','Wǒ de shūbāo bǐ dìdi de qīng.','Cặp của tôi nhẹ hơn cặp của em trai.'],
  'Hai cốc trà giá 15 và 20 tệ. Cốc bên trái giá 15. Câu nào nói đúng về giá?','左边的比右边的便宜。',['左边的比右边的便宜。','右边的比左边的便宜。','左边的比右边的贵。','左边的和右边的一样贵。'],'左边的 chỉ cốc giá 15, 右边的 chỉ cốc giá 20. 便宜 làm tiêu chí giá thấp hơn. Đảo chủ thể hay đổi thành 贵 đều sai với số tiền.');
 add('8:2','Bạn đã có một mức làm chuẩn và muốn nhấn rằng vật kia còn cao hơn mức đó theo hướng đang xét.',
  'Trong 那家已经很近了，这家比那家还近, người nói đã xem quán kia là gần. 还近 đẩy nhận xét thêm về phía gần hơn. 更 cũng tăng mức theo tiêu chí, như 更好看. Câu không cho biết chính xác chênh lệch.',
  'Đặt 更 hoặc 还 ngay trước phần nhận xét trong mẫu A 比 B + tính từ. Giữ 很 cho câu tả riêng, như 那家很近, hoặc dùng cách đo chênh lệch khác nếu cần.',
  ['昨天已经很热了，今天比昨天还热。','Zuótiān yǐjīng hěn rè le, jīntiān bǐ zuótiān hái rè.','Hôm qua đã nóng lắm rồi, hôm nay còn nóng hơn.'],
  ['这间教室比我们的更大。','Zhè jiān jiàoshì bǐ wǒmen de gèng dà.','Phòng học này còn rộng hơn phòng của chúng tôi.'],
  'Bạn đã thấy cuốn sách kia thú vị. Nói cuốn này còn thú vị hơn.','这本书比那本更有意思。',['这本书比那本更有意思。','这本书比那本很有意思。','这本书和那本一样有意思。','那本书有意思。'],'Chọn 更有意思 để tăng mức thú vị so với cuốn kia. 一样 cho biết ngang nhau. Câu cuối chỉ nhận xét cuốn kia.');
 add('8:3','Bạn thừa nhận một sự thật, rồi kể một việc xảy ra dù sự thật ấy khiến người nghe chờ kết quả khác.',
  'Trong 虽然有点儿贵，但是我还是买了, bạn công nhận món hơi đắt. Thường đắt thì người mua dễ bỏ qua; vế sau kể bạn vẫn mua. Vế trước dựng kỳ vọng để vế sau có điểm chuyển.',
  'Đừng nối 虽然 với 所以 theo mẫu nguyên nhân. Có thể nói 票有点儿贵，但是我还是买了 hoặc 虽然票有点儿贵，我还是买了 khi mạch đã rõ.',
  ['虽然我来得晚，但是电影还没开始。','Suīrán wǒ lái de wǎn, dànshì diànyǐng hái méi kāishǐ.','Dù tôi đến muộn, phim vẫn chưa bắt đầu.'],
  ['这家饭馆不大，但是菜很好吃。','Zhè jiā fànguǎn bú dà, dànshì cài hěn hǎochī.','Quán ăn này nhỏ nhưng món ăn rất ngon.'],
  'Trong 虽然我来得晚，但是电影还没开始, điều gì trái với kỳ vọng?','Người kể đến muộn mà phim vẫn chưa bắt đầu',['Người kể đến muộn mà phim vẫn chưa bắt đầu','Phim đã chiếu từ trước khi người kể đến','Đến muộn làm bộ phim bị hủy','Người kể đã xem phim xong'],'虽然 giữ sự thật là đến muộn. 但是 đưa tình huống chưa bắt đầu vào sau, trái với lo lắng thường có khi đến muộn.');
 const D=window.HAN_HSK2;
 for(const u of D.units)for(const [index,g] of u.grammar.entries()){
  if(g.depth)notes.push({...g.depth,id:u.id+':'+(index+1)});
 }
 for(const n of notes){const [uid,pos]=n.id.split(':').map(Number),u=D.units.find(u=>u.id===uid);if(!u)continue;const g=u.grammar[pos-1];g.depth=n;u.exercises.push({id:'hsk2:q:depth:'+n.id,lesson:uid,type:'choice',concept:g.id,...n.check,facet:'syntax'});}
 D.exerciseCount=D.units.reduce((n,u)=>n+u.exercises.length,0);
 window.HAN_GRAMMAR_DEPTH={notes,render(g,esc,audio){const n=g.depth;return `<section class="depth-study"><h3>Khi nào dùng?</h3><p>${esc(n.when)}</p><h3>Vì sao câu có nghĩa ấy?</h3><p>${esc(n.reason)}</p><div class="depth-cases">${n.examples.map(e=>window.HAN_DEPTH_UI.example(e,esc,audio)).join('')}</div><div class="depth-error"><h3>Chỗ dễ áp dụng sai</h3><p>${esc(n.error)}</p></div><p class="tiny muted">Ví dụ và câu hỏi đối chiếu tự biên soạn theo điểm ngữ pháp của bài.</p></section>`;}};
})();
