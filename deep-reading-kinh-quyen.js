/* Bài đọc và đối chiếu văn bản Nôm. */
(function () {
  'use strict';

  window.HAN_DEEP_READING_DATA.add([{
    id: 'kinh-quyen',
    glyph: '經 權',
    title: 'Giữ lẽ thường, gặp chuyện bất thường',
    deck: 'Vì sao Kiều nói “ngộ biến tòng quyền”? Đọc câu lục bát từ bản Nôm, đối chiếu với Kim Vân Kiều truyện rồi theo dấu bốn lối nói Hán Việt từ sách cổ đến lời nói hôm nay.',
    category: 'đối chiếu',
    search: [
      'ngộ biến tòng quyền', 'ngộ biến tùng quyền', '遇變從權', '遇变从权', '遇变從權',
      'xử thường chấp kinh', '處常執經', '处常执经', 'thiết diện vô tư', '鐵面無私', '铁面无私',
      'bất khả tư nghị', '不可思議', '不可思议', 'Truyện Kiều', 'Liễu Văn Đường 1871', 'chữ Nôm', 'kinh quyền',
      'Kim Vân Kiều truyện', 'chữ tình chữ hiếu', '隨機應變', '臨機応変', '不思議'
    ],
    studyGlossary: [
      [['遇變從權', '遇变從權', '遇变从权'], 'yù biàn cóng quán', 'Gặp biến cố thì tùy hoàn cảnh mà chọn cách xử trí hợp lẽ.',
        'Vế đầu nêu tình thế. Vế sau nêu cách xử trí.', {
          chunks:[2,2], characters:[['ngộ','gặp phải'],['biến','biến cố'],['tòng','theo'],['quyền','cách ứng biến hợp lẽ']]
        }],
      [['處常執經', '处常执经'], 'chǔ cháng zhí jīng', 'Gặp việc thường thì giữ phép tắc đã định.',
        'Vế đầu nêu hoàn cảnh. Vế sau nói giữ phép nào.', {
          chunks:[2,2], characters:[['xử','ở vào, đối diện'],['thường','việc thường'],['chấp','giữ lấy'],['kinh','phép tắc thường theo']]
        }],
      [['鐵面無私', '铁面无私'], 'tiě miàn wú sī', 'Cứng cỏi và công tâm, xử việc không thiên vị.',
        '“Mặt sắt” ví người xử việc khó lay chuyển. Vô tư ở đây là không thiên vị.', {
          chunks:[2,2], characters:[['thiết','sắt'],['diện','mặt'],['vô','không có'],['tư','tình riêng, lợi riêng']]
        }],
      [['不可思議', '不可思议'], 'bù kě sī yì', 'Khó hình dung, khó lý giải hoặc khó tin.',
        '不可 phủ định cả 思議. Trong kinh Duy Ma Cật, cụm này nói đến điều vượt ngoài sức suy bàn.', {
          chunks:[2,2], characters:[['bất','không'],['khả','có thể'],['tư','suy nghĩ'],['nghị','bàn luận']]
        }],
      [['處常執經，遇變從權', '处常执经，遇变从权'], 'chǔ cháng zhí jīng, yù biàn cóng quán', 'Gặp việc thường thì giữ phép tắc, gặp biến cố thì ứng biến cho hợp lẽ.'],
      [['遇變', '遇变'], 'yù biàn', 'Gặp biến cố.'],
      [['從權', '从权'], 'cóng quán', 'Tùy tình thế mà ứng biến cho hợp lẽ.'],
      [['處常', '处常'], 'chǔ cháng', 'Ở trong hoàn cảnh thông thường.'],
      [['執經', '执经'], 'zhí jīng', 'Giữ phép tắc, theo lẽ thường.'],
      [['鐵面', '铁面'], 'tiě miàn', 'Mặt sắt, hình ảnh chỉ thái độ nghiêm và khó lay chuyển.'],
      [['無私', '无私'], 'wú sī', 'Không thiên vị hay vì lợi riêng.'],
      [['不可'], 'bù kě', 'Không thể.'],
      [['思議', '思议'], 'sī yì', 'Suy nghĩ và bàn luận.'],
      [['做事'], 'zuòshì', 'làm việc, xử lý việc'],
      [['來求情', '来求情'], 'lái qiúqíng', 'đến xin nương tay'],
      [['求情'], 'qiúqíng', 'xin giảm nhẹ cho ai'],
      [['也沒用', '也没用'], 'yě méi yòng', 'cũng vô ích'],
      [['沒用', '没用'], 'méi yòng', 'vô ích, không có tác dụng'],
      [['隨機應變', '随机应变'], 'suí jī yìng biàn', 'Linh hoạt xử lý khi tình thế thay đổi.', 'Nhấn vào sự xoay xở tùy hoàn cảnh.'],
      [['按規定辦事', '按规定办事'], 'àn guīdìng bànshì', 'Giải quyết công việc theo quy định.'],
      [['所捨者一身，所全者重大', '所舍者一身，所全者重大'], 'suǒ shě zhě yī shēn, suǒ quán zhě zhòngdà', 'Cái phải hi sinh là một thân mình, điều giữ được thì hệ trọng.', 'Lời Kiều nói với cha trong hồi 4 Kim Vân Kiều truyện.'],
      [['有解脫名不可思議', '有解脱名不可思议'], 'yǒu jiětuō míng bù kě sī yì', 'Có một sự giải thoát mang tên “Bất khả tư nghị”.'],
      [['遇'], 'yù', 'Gặp, gặp phải.'],
      [['從'], 'cóng', 'Theo, thuận theo.', 'Trong 從權, chữ này chỉ hành động theo cách xử trí hợp với tình thế.'],
      [['權', '权'], 'quán', 'Sự quyền biến, cân nhắc điều hợp lẽ trong cảnh đặc biệt.', 'Nghĩa của chữ 權 trong 遇變從權.']
    ],
    intro: [
      'Đọc đến lúc tai họa ập vào nhà Kiều, mình dừng ở một câu hỏi rất đời thường. “Trong khi ngộ biến tòng quyền biết sao?” Kiều vừa cân nhắc chữ tình với chữ hiếu, rồi tính đến chuyện bán mình để cứu cha. Nàng nói đến cách xoay xở mà vẫn kết bằng “biết sao”. Bốn chữ nghe vững chãi ấy, đặt vào miệng người phải quyết định, bỗng có cái chênh vênh của một việc dù chọn cách nào cũng có người đau.',
      'Trong tiểu thuyết chữ Hán kể cùng chuyện, Kiều giải thích rất rành mạch với cha vì sao nàng chịu hi sinh. Đến thơ Nguyễn Du, ta được nghe cả lúc nàng tự hỏi mình. Thử đặt hai lời cạnh nhau rồi đọc đến Hồng lâu mộng và kinh Duy Ma Cật. Bốn cụm quen tai sẽ cho thấy mỗi thể văn dùng chữ để làm một việc khác nhau.'
    ],
    takeaway: 'Thử đọc một thành ngữ bằng cách hỏi ai nói, nói vào lúc nào và đang cố thuyết phục ai. Cùng chữ “tòng quyền”, ở đầu truyện Kiều tự cân nhắc cái giá phải trả để cứu cha, còn cuối truyện chính cha nàng dùng chữ ấy để khuyên nàng đổi ý. Sự lặp lại ấy cho thấy “quyền” có sức nặng đến đâu khi một người dùng nó để quyết định thay người khác.',
    summary: [
      ['遇變從權 · Ngộ biến tòng quyền', 'Gặp biến cố thì tùy hoàn cảnh mà chọn cách xử trí hợp lẽ.'],
      ['處常執經 · Xử thường chấp kinh', 'Ở hoàn cảnh thông thường thì giữ phép tắc đã định.'],
      ['鐵面無私 · Thiết diện vô tư', 'Giữ thái độ cứng cỏi, xử công bằng và không thiên vị.'],
      ['不可思議 · Bất khả tư nghị', 'Khó hình dung hoặc khó hiểu. Trong văn Phật giáo, vượt ngoài sự suy bàn thông thường.']
    ],
    sections: [
      {
        id: 'ban-nom',
        title: 'Tìm bốn chữ trong bản Kiều năm 1871',
        paragraphs: [
          'Mở ảnh bản in Liễu Văn Đường năm 1871 ở trang ảnh 25. Nhìn cột ngoài cùng bên trái, đọc từ trên xuống ở phần dưới khoảng trắng ngang. Dòng tám chữ ấy thường được đánh số 600. Ngay phía trên khoảng trắng là câu sáu “Sao cho cốt nhục vẹn tuyền”. Hai dòng nối nhau cho thấy điều Kiều muốn giữ cho vẹn trước khi nàng nói đến chuyện quyền biến.',
          'Đọc sang chữ thứ tư của câu tám, bạn sẽ thấy một chữ có phần 又 ở dưới. Bản in dùng dạng 变 trong 遇变從權. Khi dẫn câu Kiều theo mặt chữ của bản in, bài này giữ nguyên tổ hợp đó. Khi bàn nghĩa theo lối viết phồn thể thông dụng, bài dùng 遇變從權. Cả cụm ở dạng giản thể phổ thông hiện nay là 遇变从权. Bản in có từ năm 1871, nên riêng mặt chữ 变 ở đây là một chứng cứ rằng dạng ấy đã có trước quy chuẩn giản thể hiện đại.',
          'Trong câu “Trong khi ngộ biến tòng quyền biết sao?”, cụm bốn chữ Hán Việt nằm giữa lời tiếng Việt. Có thể đọc theo nhịp trong khi / ngộ biến / tòng quyền / biết sao. Chữ Nôm là hệ chữ ghi lời tiếng Việt. Khi chép một từ Hán Việt, người viết Nôm có thể dùng ngay chữ Hán tương ứng. Vì thế, ta gặp 遇, 变, 從, 權 trong một câu Nôm mà vẫn đọc theo âm Hán Việt của từng chữ.'
        ],
        table: {
          heading: 'Dòng tám chữ đối chiếu theo bản Liễu Văn Đường',
          headers: ['Vị trí', 'Mặt chữ chép lại', 'Đọc thành tiếng'],
          rows: [
            ['1–2', '𥪞欺', 'trong khi'],
            ['3–4', '遇变', 'ngộ biến'],
            ['5–6', '從權', 'tòng quyền'],
            ['7–8', '别𫳵', 'biết sao']
          ]
        },
        note: 'Từ điển của Quách Văn Hòa ghi “tùng quyền” ở mục Kinh quyền. Bài giữ “tòng” khi đọc câu Kiều theo bản phiên âm đã dẫn. Cùng chữ 從, hai cách ghi âm đều gặp ở tiếng Việt.',
        refs: ['kieu-anh', 'kieu-phien-am', 'han-nom', 'kinh-quyen-dict']
      },
      {
        id: 'vi-sao-kieu-chon',
        title: 'Vì sao câu Kiều cần đến chữ “quyền”?',
        paragraphs: [
          'Câu sáu trước đó đặt ra điều Kiều mong giữ trọn là người ruột thịt. Ở câu tám, “trong khi” đưa nàng vào lúc sự việc đang bức bách. “Ngộ biến” chiếm hai tiếng để gọi đúng chuyện nhà bất ngờ mắc họa. “Tòng quyền” cho phép nghĩ tới một cách xử trí khác lúc yên ổn. Rồi hai tiếng “biết sao” trả giọng thơ về nỗi khó nói của một người còn đang cân nhắc. Đọc bốn chữ riêng, ta nghe một lời răn. Đọc đủ tám tiếng, ta nghe một câu tự hỏi.',
          'Còn một lý do nằm ngay trong tai người đọc. “Tuyền” ở cuối câu sáu bắt vần với “quyền” ở tiếng thứ sáu câu tám. Gọi lời thơ là “gặp biến thì tùy cơ” có thể giúp hiểu đại ý. Đặt lời ấy vào đúng chỗ trong câu lục bát thì mất vần tuyền–quyền, đồng thời mất chữ chỉ sự cân nhắc về lẽ phải. Người học có thể nghe thấy cùng lúc hai việc mà một tiếng “quyền” làm được.',
          'Sau đó Kiều tự hỏi “Bên tình bên hiếu bên nào nặng hơn?” Tiếng “nặng” làm ta nhớ quả cân trong chú giải của Chu Hy. Một bên là lời hẹn với Kim Trọng, một bên là ơn cha mẹ và mạng sống của người nhà. Thơ dùng chữ “trước” khi nói nghĩa vụ làm con. Trong mạch câu này, “trước” đặt thứ tự cho hai việc phải lo. Chữ tình vẫn để lại một món nợ, điều người đọc sẽ gặp lại ở cảnh trao duyên.',
          'Ở hồi 4 Kim Vân Kiều truyện 金雲翹傳, nhân vật nói thẳng với cha rằng nếu cha và em chết thì dòng nhà đứt, mẹ và các chị em mất chỗ nương tựa. Nàng gói lý lẽ vào câu 所捨者一身，所全者重大, lấy một thân mình để cứu những điều hệ trọng. Lời ấy cho ta thấy sức ép của gia đình và việc nối dõi trong tiểu thuyết. Ở mấy câu lục bát vừa đọc, Nguyễn Du đặt ngay nghĩa vụ ấy cạnh lời hẹn tình yêu. Lý lẽ của người con và nỗi đau của người phải trả giá hiện ra trong cùng một đoạn.',
          'Đến lúc đoàn viên, Kiều muốn giữ đời tu, Vương ông lại khuyên “Tu hành thì cũng phải khi tòng quyền”. Lần đầu Kiều tự viện đến chữ quyền để cứu người thân. Lần sau, người cha dùng chữ ấy để vận động nàng trở về với gia đình. Nhà nghiên cứu Bùi Trân Phượng chú ý đến việc một lối nghĩ của Nho giáo được đem vào chuyện tu hành. Đặt hai đoạn cạnh nhau còn nảy ra một câu hỏi khác. Khi hai người đều bảo hoàn cảnh đòi ngoại lệ, ai được quyền quyết định giá phải trả?'
        ],
        refs: ['kieu-anh', 'kieu-phien-am', 'kieu-ban-in', 'kim-van-kieu', 'kieu-van-hoa', 'chu-hy']
      },
      {
        id: 'gap-bien',
        title: 'Gặp biến thì cân lại quả cân',
        paragraphs: [
          '遇變 trả lời chuyện gì xảy ra. 從權 trả lời nên làm thế nào. Hai vế đều theo thứ tự động từ rồi đến đối tượng. Ở vế đầu, 變 chỉ biến cố đã xảy đến. Vế sau nối cách xử trí với chính tình thế ấy. Đọc rời từng chữ có thể khiến ta tưởng “tòng quyền” là nghe theo người có quyền. Nghĩa của 權 trong kinh quyền gần với sự cân nhắc để ứng biến cho hợp lẽ.',
          'Trong Mạnh Tử, Thuần Vu Khôn hỏi về lệ nam nữ tránh trực tiếp trao nhận đồ vật. Mạnh Tử buộc người hỏi nghĩ đến một ca cụ thể. Nếu chị dâu đang đuối nước, đưa tay kéo lên là 權. Chu Hy chú giải 權 bằng hình ảnh quả cân di động. Khi vật nhẹ hay nặng, phải dịch quả cân mới tìm được chỗ cân bằng. Điều đáng chú ý là Chu Hy gọi việc cân nhắc mà đạt đúng mức cũng là lễ. Khi cứu người, phép cư xử đã đổi để điều có sức nặng hơn được giữ lấy.',
          'Ngày nay, nếu buổi thuyết trình mất điện mà người nói chuyển sang vẽ bảng, có thể khen họ 随机应变. Chữ 機 ở đây gợi tình thế, cơ hội cần nắm để xử trí. Tiếng Nhật có 臨機応変, đọc りんきおうへん, cũng nghiêng về tài xoay xở tùy tình huống. Đặt hai cụm ấy cạnh câu Kiều, sẽ thấy chữ 權 khiến người đọc hỏi thêm điều gì đáng ưu tiên khi các bổn phận va nhau. Chuyển sang vẽ bảng thì người nghe vẫn theo kịp. Tòng quyền trong câu Kiều để lại một việc nàng vẫn phải chịu trách nhiệm sau khi tai họa đã qua.'
        ],
        table: {
          heading: '遇變從權 · yù biàn cóng quán',
          headers: ['Chữ · âm', 'Nghĩa trong vế'],
          rows: [
            ['遇 · ngộ · yù', 'Gặp phải, như trong 遇到. Chữ “ngộ” trong “giác ngộ” viết là 悟 và mang nghĩa hiểu ra.'],
            ['變 · biến · biàn', 'Sự thay đổi bất thường, biến cố. Dạng giản thể là 变.'],
            ['從 · tòng/tùng · cóng', 'Theo, thuận theo. Ở đây dẫn đối tượng 權.'],
            ['權 · quyền · quán', 'Sự cân nhắc linh hoạt để xử trí hợp lẽ trong tình thế đặc biệt.']
          ]
        },
        lines: ['嫂溺援之以手者，權也。'],
        refs: ['cong-quan', 'manh-tu', 'chu-hy', 'tuy-co', 'nhat-ung-bien']
      },
      {
        id: 'giu-kinh',
        title: 'Việc thường có đường đi của việc thường',
        paragraphs: [
          '處常 là ở vào tình thế thông thường. 執經 là giữ phép tắc. Đặt cạnh câu Kiều thì thấy phép đối hiện ra từng chỗ. Một bên 處常, một bên 遇變. 常 và 變 đối nhau ở hoàn cảnh. 經 và 權 đối nhau ở cách xử sự. Chữ 處 ở đây đọc chǔ trong Quan thoại vì nó làm động từ, như trong 處理 “xử lý”.',
          'Nếu chỗ nào cũng tự nhận là ngoại lệ, người đến sau khó biết mình sẽ được xử theo lệ nào. Vì vậy vế “xử thường” có ích ngay cả khi ta chỉ quan tâm đến việc ứng biến. Nó buộc ta chỉ ra tình thế đã đổi ở đâu. Từ điển của Quách Văn Hòa ghi cả hai vế thành cặp. Đoạn Mạnh Tử ở trên cho ta một trường hợp để hiểu chữ 權 trong cặp ấy.',
          'Ở một quầy làm thủ tục, câu 按规定办事 có thể hiểu là “làm theo quy định”. 按 dẫn căn cứ đang áp dụng, 规定 gọi tên quy định, 办事 là xử lý công việc. Trong 處常執經, chữ 常 nói rõ khi nào cách làm ấy hợp lý, còn 經 có thể là lề lối cư xử chưa từng viết ra giấy. Thói quen ai đến trước được phục vụ trước là một lẽ thường người xếp hàng có thể cùng hiểu.'
        ],
        table: {
          heading: '處常執經 · chǔ cháng zhí jīng',
          headers: ['Chữ · âm', 'Nghĩa trong vế'],
          rows: [
            ['處 · xử · chǔ', 'Ở vào, sống hay xử sự trong một hoàn cảnh.'],
            ['常 · thường · cháng', 'Điều thường lệ, tình thế bình thường.'],
            ['執 · chấp · zhí', 'Cầm, nắm. Ở đây là giữ vững điều đang theo.'],
            ['經 · kinh · jīng', 'Phép tắc có thể theo lâu dài. Đây là nghĩa được đặt đối với 權.']
          ]
        },
        lines: ['處常執經，遇變從權。'],
        refs: ['kinh-quyen-dict', 'manh-tu']
      },
      {
        id: 'mat-sat',
        title: 'Gương mặt cứng, phép xử công bằng',
        paragraphs: [
          'Thử đặt cạnh nhau hai cảnh. Cứu người đang đuối nước là thay đổi cách làm vì tình thế. Cho người quen chen hàng là thay đổi cách làm vì người được lợi. Bốn chữ 鐵面無私 đặt tên cho phẩm chất giúp ta phân biệt hai cảnh ấy. 鐵面 cho ta thấy vẻ cứng rắn. 無私 cho biết sự cứng rắn ấy đi cùng lòng công tâm.',
          'Hồi 16 Hồng lâu mộng cho bốn chữ ấy vào miệng các quỷ phán. Tần Chung xin nán lại để nói với bạn. Họ tự nhận cả cõi âm đều 鐵面無私, viện đến lệ Diêm Vương định giờ chết. Đến khi nghe tên và thân thế của Giả Bảo Ngọc, chính họ lại đổi giọng và thả hồn Tần Chung trở về. Cảnh ấy có cái mỉa của lời tự khen vừa nói xong đã bị hành động làm lộ ra. Hình dung cõi âm như một công đường khiến chuyện nể thế lực ở cõi người càng hiện rõ.',
          'Đổi “gương mặt sắt” lấy “công bằng” sẽ giữ được lời khen, còn hình ảnh người xử việc không đổi sắc mặt trước lời xin xỏ sẽ nhạt đi. Trong lời nói hằng ngày, “cứ chơi vô tư” nói về tâm thế thoải mái. “Xử việc vô tư” nói về việc các bên được đối đãi ra sao. Chữ 私 trong cụm này thuộc câu chuyện thứ hai. Sau khi đọc cảnh Tần Chung, ta có thể hỏi cùng một lời xin ấy sẽ được đáp thế nào nếu người bạn của anh là một người vô danh.'
        ],
        table: {
          heading: '鐵面無私 · tiě miàn wú sī',
          headers: ['Chữ · âm', 'Nghĩa trong vế'],
          rows: [
            ['鐵 · thiết · tiě', 'Sắt, chất liệu gợi sự cứng rắn. Đứng trước 面 để bổ nghĩa.'],
            ['面 · diện · miàn', 'Mặt. Cả 鐵面 là hình ảnh ẩn dụ cho thái độ nghiêm, khó lay chuyển.'],
            ['無 · vô · wú', 'Không có. Dẫn danh từ 私 và phủ định sự hiện diện của nó.'],
            ['私 · tư · sī', 'Lợi riêng hay tình riêng có thể làm lệch việc phân xử.']
          ]
        },
        lines: ['他做事铁面无私，朋友来求情也没用。'],
        refs: ['thiet-dien', 'hong-lau']
      },
      {
        id: 'kho-suy-ban',
        title: 'Khi nghĩ và bàn đều chưa tới',
        paragraphs: [
          'Nếu gặp 不可思議, thử tách từ ngay sau 可. 不可 ôm lấy cả phần theo sau. 思 là suy nghĩ, 議 là bàn luận. Hai chữ đặt liền nhau bao quát từ việc suy xét trong đầu đến việc dùng lời bàn giải. Kinh Duy Ma Cật đặt ngay sau tên gọi ấy hình ảnh núi Tu Di lọt vào một hạt cải mà cả hai vẫn nguyên kích thước. Thử diễn giải bằng cách nghĩ quen thuộc về vật lớn và vật nhỏ, ta sẽ vấp ngay. Người đọc có thể thấy vì sao câu kinh chọn một cụm nói về tầm với của suy nghĩ và ngôn từ.',
          'Hôm qua còn có tuyết, hôm nay bỗng nóng. Người nói có thể bật ra “真不可思议！” Ở đây lời nói diễn tả sự ngạc nhiên. Nếu vừa nghe một tin quá bất ngờ, 难以置信 nhấn vào việc khó tin tin ấy là thật. Nếu đã tận mắt thấy mà vẫn không hình dung nổi vì sao có thể xảy ra, 不可思议 giữ được sắc thái khó lý giải.',
          'Tiếng Nhật còn giữ cách đọc ふかしぎ cho đúng bốn chữ 不可思議. Từ điển Nhật ghi cả nghĩa nhà Phật và nghĩa kỳ lạ vượt ngoài sức tưởng tượng. Dạng ngắn 不思議, đọc ふしぎ, cũng đi vào lời thường với nghĩa kỳ lạ hoặc khó hiểu. Cùng một mặt chữ đi qua các ngôn ngữ, điều đáng so sánh là người nói đang dùng nó để gọi tên một cảnh giới, để bày tỏ ngạc nhiên, hay chỉ để nhận xét một việc lạ.'
        ],
        table: {
          heading: '不可思議 · bù kě sī yì',
          headers: ['Chữ · âm', 'Nghĩa trong vế'],
          rows: [
            ['不 · bất · bù', 'Không. Đứng trước 可 để tạo phần phủ định.'],
            ['可 · khả · kě', 'Có thể. Trong cụm này, 不可 diễn đạt giới hạn của khả năng.'],
            ['思 · tư · sī', 'Nghĩ, suy xét. Tư ở đây là 思, còn tư trong “vô tư” ở trên là 私.'],
            ['議 · nghị · yì', 'Bàn, luận. Đi cùng 思 để nói đến việc suy nghĩ và diễn giải bằng lời.']
          ]
        },
        lines: ['有解脫名不可思議。', '昨天还下雪，今天就这么热，真不可思议！'],
        refs: ['duy-ma-cat', 'bat-kha', 'kho-tin', 'nhat-tu-nghi']
      }
    ],
    closing: 'Đọc lại câu Kiều, thử ngừng ở “quyền” rồi đọc tiếp “biết sao?”. Chỗ dừng ấy cho ta nghe hai giọng trong một câu, giọng của người đã biết một lẽ xử sự và giọng của người đang sống qua chuyện mà lẽ ấy buộc mình phải chọn. Thử làm tương tự với hồi 16 Hồng lâu mộng. Đọc lời quỷ phán tự nhận công tâm rồi đọc xem họ làm gì khi biết tên người bạn. Người đang nói và việc họ làm thường giải nghĩa thành ngữ cụ thể hơn một dòng định nghĩa.',
    examples: [
      {
        han: '嫂溺援之以手者，權也。', py: 'Sǎo nì yuán zhī yǐ shǒu zhě, quán yě.',
        vi: 'Chị dâu đuối nước, việc đưa tay cứu chị ấy là quyền biến.', kind: 'Mạnh Tử · Ly Lâu thượng',
        segments: [['嫂溺', 'Chị dâu bị đuối nước. Đây là hoàn cảnh phải xử trí.'], ['援之', 'Cứu chị ấy. 之 thay cho 嫂.'], ['以手', 'Bằng tay, nêu phương tiện cứu người.'], ['者', 'Gom hành động vừa nêu thành điều được đem ra nhận định.'], ['權也', 'Là quyền biến. 也 kết thúc lời nhận định trong văn ngôn.']],
        grammar: '援 và 之 tạo một cụm động từ có tân ngữ. 以手 nêu phương tiện, đặt sau hành động trong câu gốc. 者 nêu việc cần nhận định, còn 權也 gọi tên tính chất của việc ấy.',
        note: 'Trong đoạn đối thoại, hành động này được đặt cạnh lệ giữ khoảng cách khi trao nhận. Việc cứu người giải thích vì sao phải ứng biến.', refs: ['manh-tu']
      },
      {
        han: '處常執經，遇變從權。', py: 'Chǔ cháng zhí jīng, yù biàn cóng quán.',
        vi: 'Gặp việc thường thì giữ phép tắc, gặp biến cố thì tùy tình thế mà xử trí.', kind: 'Cặp vế trong từ điển thành ngữ',
        segments: [['處常', 'Ở hoàn cảnh bình thường.'], ['執經', 'Giữ phép tắc.'], ['遇變', 'Gặp biến cố.'], ['從權', 'Ứng biến bằng cách cân nhắc điều hợp lẽ.']],
        grammar: 'Mỗi nửa câu có hai cụm động từ và tân ngữ. Cụm đầu nêu hoàn cảnh, cụm sau nêu phản ứng tương ứng. Khi dịch sang tiếng Việt, thêm “thì” để làm hiện rõ quan hệ đó.',
        note: 'Đọc ngang theo trật tự câu, rồi đọc dọc bằng cách ghép 常 với 變 và 經 với 權. Phép đối giúp giữ đúng nghĩa của từng chữ.', refs: ['kinh-quyen-dict']
      },
      {
        han: '他做事铁面无私，朋友来求情也没用。', py: 'Tā zuòshì tiě miàn wú sī, péngyou lái qiúqíng yě méi yòng.',
        vi: 'Anh ấy xử việc rất công tâm, bạn bè đến xin nương tay cũng vô ích.', kind: 'Câu luyện Quan thoại',
        segments: [['他', 'Anh ấy, người xử việc.'], ['做事', 'Khi làm việc, ở đây là xử lý công việc.'], ['铁面无私', 'Thái độ nghiêm và không bênh riêng ai.'], ['朋友', 'Bạn bè. Chủ thể của vế sau.'], ['来求情', 'Đến xin nương tay. 来 đi trước mục đích 求情.'], ['也没用', 'Cũng vô ích. 也 đẩy nghĩa đến trường hợp người quen can thiệp.']],
        grammar: 'Vế đầu nói về cách người ấy hành xử. Vế sau đưa ra một tình huống cụ thể. 也 đứng trước 没用, tạo sắc thái “ngay cả trường hợp ấy cũng vô ích”.',
        note: '求情 là xin người có quyền xử việc giảm nhẹ hay nương tay cho ai đó. Từ này giải thích rõ vì sao bạn bè xuất hiện trong câu.'
      },
      {
        han: '有解脫名不可思議。', py: 'Yǒu jiětuō míng bù kě sī yì.',
        vi: 'Có một sự giải thoát mang tên “Bất khả tư nghị”.', kind: 'Kinh Duy Ma Cật · Phẩm Bất tư nghị',
        segments: [['有', 'Giới thiệu điều đang có.'], ['解脫', 'Sự giải thoát.'], ['名', 'Gọi tên, mang tên.'], ['不可思議', 'Tên được nêu, hàm ý vượt ngoài sự suy bàn.']],
        grammar: '有 mở đầu một mệnh đề chỉ sự tồn tại. 名 làm động từ giới thiệu danh xưng của 解脫. Vì thế 不可思議 đứng sau 名 với tư cách tên của sự giải thoát.',
        note: 'Đây là một phần lời kinh về sự giải thoát của chư Phật và Bồ Tát.', refs: ['duy-ma-cat']
      },
      {
        han: '昨天还下雪，今天就这么热，真不可思议！', py: 'Zuótiān hái xià xuě, jīntiān jiù zhème rè, zhēn bù kě sī yì!',
        vi: 'Hôm qua còn có tuyết, hôm nay đã nóng thế này, thật khó tin!', kind: 'Câu luyện Quan thoại',
        segments: [['昨天', 'Hôm qua, mốc đầu.'], ['还', 'Còn, nhấn chuyện mới xảy ra gần đây.'], ['下雪', 'Tuyết rơi.'], ['今天', 'Hôm nay, mốc thứ hai.'], ['就', 'Đã, nhấn sự đổi khác đến nhanh.'], ['这么热', 'Nóng đến thế này. 这么 bổ nghĩa cho tính từ 热.'], ['真', 'Thật, nhấn lời nhận xét.'], ['不可思议', 'Thật khó hình dung hay tin nổi trong tình huống này.']],
        grammar: '昨天 và 今天 mở hai vế thời gian. Ghép 还 với 就 để thấy điều bất ngờ nằm ở khoảng cách rất ngắn giữa hai tình trạng. 真 dẫn lời cảm thán cuối câu.',
        note: 'Có thể thay ví dụ thời tiết bằng một thay đổi khiến chính bạn ngạc nhiên, rồi giữ khung “昨天还……，今天就……”.'
      }
    ],
    connections: [
      {han:'变', why:'Trong 天气变了, 变 là động từ “đổi”. Trong 遇變, 變 gọi tên điều đã đổi đột ngột, tức biến cố mà ta gặp phải.'},
      {han:'以前', why:'Dùng 以前 để đặt mốc trước khi hoàn cảnh đổi. Thử ghép 以前 với 现在 rồi dùng 变 để nói điều gì thay đổi.'},
      {han:'可以', why:'Trong câu xin phép “我可以进来吗？”, 可 nằm trong 可以. Trong 不可思議, 不可 báo rằng việc suy xét và bàn luận có một giới hạn.'},
      {han:'想', why:'Trong 我想一想, 想 là “nghĩ thử”. 思 trong 思議 cũng liên quan đến suy nghĩ, đi cùng 議 để nhấn cả việc suy xét lẫn bàn luận.'},
      {han:'相信', why:'Từ quen để nói mình tin ai hay tin chuyện gì. Nối với 难以置信 để nhận ra lúc câu nói nhấn vào niềm tin, gần với “thật khó tin”.'},
      {han:'朋友', why:'Đọc lại câu có 朋友来求情. Từ quen thuộc ấy biến một lời khen công tâm thành một tình huống cụ thể để bạn hình dung.'}
    ],
    related: ['tot-nghiep', 'han-viet'],
    quiz: {
      prompt: 'Người trông phòng đọc giữ im lặng theo nội quy. Khi có cháy, họ lập tức hô lớn để mọi người thoát ra. Hai cách xử sự lần lượt ứng với vế nào?',
      choices: ['Xử thường chấp kinh, rồi ngộ biến tòng quyền', 'Ngộ biến tòng quyền, rồi xử thường chấp kinh', 'Thiết diện vô tư, rồi bất khả tư nghị'],
      answer: 0,
      explain: 'Giữ im lặng là theo lệ trong sinh hoạt thường ngày. Khi có cháy, việc hô lớn đáp ứng tình thế khẩn cấp và giữ được điều quan trọng hơn là an toàn của mọi người.'
    },
    sources: [
      {id:'kieu-anh', title:'Ảnh bản Nôm Liễu Văn Đường 1871, trang ảnh 25', url:'https://www.nomfoundation.org/data/kieu/1871/page025.jpg', detail:'Ảnh của Hội Bảo tồn Di sản chữ Nôm. Xem cột trái ngoài cùng, nửa dưới trang. Đọc từ trên xuống và đếm chữ thứ 3 đến 6 của dòng tám chữ.'},
      {id:'kieu-phien-am', title:'Truyện Kiều bản Liễu Văn Đường 1871, bản gõ đối chiếu', url:'https://vi.wikisource.org/wiki/Truy%E1%BB%87n_Ki%E1%BB%81u_%28b%E1%BA%A3n_Li%E1%BB%85u_V%C4%83n_%C4%90%C6%B0%E1%BB%9Dng_1871%29', detail:'Dò câu “Trong khi ngộ biến tòng quyền biết sao?” để đọc phần Nôm và phần Quốc ngữ cùng mạch thơ.'},
      {id:'kieu-ban-in', title:'Truyện Kiều · đoạn Kiều bán mình chuộc cha, NXB Minh Thắng', url:'https://nhasachminhthangvanhoc.wordpress.com/2014/12/16/truyen-kieu-nguyen-du-2/34/', detail:'Đọc liền câu 599 đến 606 và phần chú thích về cốt nhục, cù lao, lời thề và tòng quyền.'},
      {id:'kim-van-kieu', title:'Thanh Tâm Tài Nhân · Kim Vân Kiều truyện, hồi 4', url:'https://zh.wikisource.org/zh-hant/%E9%87%91%E9%9B%B2%E7%BF%B9%E5%82%B3/%E7%AC%AC04%E5%9B%9E', detail:'Đoạn Kiều nói với Vương ông và cân nhắc hậu quả đối với dòng họ và người nhà. Tìm 所捨者一身.'},
      {id:'kieu-van-hoa', title:'Bùi Trân Phượng · Đọc lại Truyện Kiều từ truyền thống văn hóa Việt Nam', url:'https://hcmussh.edu.vn/post/23651', detail:'Đoạn bàn về chữ hiếu khi đoàn viên và dẫn lời Vương ông ở các câu 3051–3054.'},
      {id:'han-nom', title:'Nguyễn Quang Hồng · Giới thuyết về chữ Hán, chữ Nôm trong tác phẩm văn Nôm', url:'https://hannom.vass.gov.vn/nghien-cuu-van-ban/gioi-thuyet-ve-chu-han-chu-nom-trong-tac-pham-van-nom-tap-chi-han-nom-so-6-79-tr-5-20-505826', detail:'Giải thích việc dùng chữ Hán để ghi từ Hán Việt trong văn bản Nôm và các cách tạo chữ Nôm.'},
      {id:'kinh-quyen-dict', title:'Quách Văn Hòa · Từ điển thành ngữ, mục Kinh quyền', url:'https://www.namkyluctinh.org/a-ngonngu/qvhoa-thanhngu.pdf', detail:'Tra “Kinh quyền 經權” trong bản PDF. Mục này ghi hai vế song hành và cách đọc “tùng quyền”.'},
      {id:'cong-quan', title:'Từ điển Bộ Giáo dục Đài Loan · 從權', url:'https://dict.revised.moe.edu.tw/dictView.jsp?ID=142927&la=1&powerMode=0', detail:'Giải nghĩa cách hành động linh hoạt để phù hợp hoàn cảnh.'},
      {id:'manh-tu', title:'Mạnh Tử · Ly Lâu thượng, chương 17', url:'https://zh.wikisource.org/zh/%E5%AD%9F%E5%AD%90/%E9%9B%A2%E5%A9%81%E4%B8%8A#17', detail:'Đoạn Thuần Vu Khôn hỏi về lễ và chuyện đưa tay cứu chị dâu đuối nước.'},
      {id:'chu-hy', title:'Chu Hy · Mạnh Tử tập chú, quyển 7', url:'https://zh.wikisource.org/zh-hant/%E5%9B%9B%E6%9B%B8%E7%AB%A0%E5%8F%A5%E9%9B%86%E8%A8%BB/%E5%AD%9F%E5%AD%90%E9%9B%86%E6%B3%A8%E5%8D%B7%E4%B8%83', detail:'Chú giải chữ 權 bằng quả cân dùng để định độ nặng nhẹ và tìm điểm cân bằng.'},
      {id:'tuy-co', title:'Từ điển Bộ Giáo dục Đài Loan · 隨機應變', url:'https://pedia.cloud.edu.tw/Entry/Detail?title=%E9%9A%A8%E6%A9%9F%E6%87%89%E8%AE%8A', detail:'Nghĩa và dẫn chứng của cách nói Quan thoại về sự linh hoạt tùy tình huống.'},
      {id:'nhat-ung-bien', title:'Nihon Kokugo Daijiten · 臨機応変', url:'https://kotobank.jp/word/%E8%87%A8%E6%A9%9F%E5%BF%9C%E5%A4%89-659935', detail:'Mục từ tiếng Nhật có cách đọc, nghĩa và các ví dụ sử dụng.'},
      {id:'thiet-dien', title:'Từ điển Bộ Giáo dục Đài Loan · 鐵面無私', url:'https://dict.revised.moe.edu.tw/dictView.jsp?ID=52314', detail:'Mục giải nghĩa và dẫn hồi 16 Hồng lâu mộng.'},
      {id:'hong-lau', title:'Hồng lâu mộng · hồi 16, bản Trình Giáp', url:'https://zh.wikisource.org/zh-hant/%E7%B4%85%E6%A8%93%E5%A4%A2%EF%BC%88%E7%A8%8B%E7%94%B2%E6%9C%AC%EF%BC%89/%E5%8D%81%E5%85%AD', detail:'Đọc đoạn cuối hồi về Tần Chung, lời tự nhận của quỷ phán và phản ứng khi biết thân thế Giả Bảo Ngọc.'},
      {id:'duy-ma-cat', title:'Kinh Duy Ma Cật · Phẩm Bất tư nghị, bản dịch Cưu Ma La Thập', url:'https://dlbs.liberal.ntu.edu.tw/FULLTEXT/sutra/T/T14n0475.pdf#page=20', detail:'Bản CBETA, T0475, trang 20. Ở cùng đoạn 有解脫名不可思議 có hình ảnh núi Tu Di và hạt cải.'},
      {id:'bat-kha', title:'Từ điển thành ngữ Bộ Giáo dục Đài Loan · 不可思議', url:'https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=967', detail:'Ghi cách dùng trong kinh Phật và nghĩa mở rộng chỉ điều khó hình dung hoặc lý giải.'},
      {id:'kho-tin', title:'Từ điển Bộ Giáo dục Đài Loan · 難以置信', url:'https://dict.revised.moe.edu.tw/dictView.jsp?ID=57151&la=0&powerMode=0', detail:'Nghĩa “khó khiến người ta tin” và một cách dùng khi sự việc trái hẳn điều vẫn biết.'},
      {id:'nhat-tu-nghi', title:'Nihon Kokugo Daijiten · 不可思議', url:'https://kotobank.jp/word/%25E4%25B8%258D%25E5%258F%25AF%25E6%2580%259D%25E8%25AD%25B0-616736', detail:'Phân nghĩa cách dùng nhà Phật và nghĩa mở rộng trong tiếng Nhật, có đối chiếu dạng 不思議.'}
    ]
  }]);
}());
