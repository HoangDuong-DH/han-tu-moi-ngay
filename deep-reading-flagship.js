(() => {
  'use strict';
  window.HAN_DEEP_READING_DATA.add([
    {
      id: 'tot-nghiep',
      glyph: '卒 畢',
      title: 'Tốt nghiệp, tuất nghiệp và chữ đầu tiên trên tấm bằng',
      deck: 'Hán thư kể một người trở lại học với thầy cũ. Tự điển năm 1931 ghi chuyện thi lấy bằng. Cả hai viết 卒業, còn tiếng Trung hôm nay dùng 毕业.',
      category: 'đối chiếu',
      search: ['tốt nghiệp tuất nghiệp thốt nhiên tất nghiệp hoàn tất tất niên', '毕业 畢業 卒业 卒業 生卒 無名小卒', 'bìyè zuye bat1 jip6 sotsugyō 졸업 조럽', 'phiên thiết 臧沒切 子聿切 倉沒切 trùng nữu'],
      credit: 'Viết lại từ bài khảo chữ của Ung Chu do bạn gửi.',
      studyGlossary: [
        [['畢業','毕业'],'bìyè','Tốt nghiệp.', '畢 là tất, như trong “hoàn tất”.', {
          chunks:[2], characters:[['tất','hoàn tất'],['nghiệp','việc học']]
        }],
        [['卒業','卒业'],'zúyè','Học đến hết.', 'Thiều Chửu dẫn 卒業 dưới âm tuất với nghĩa trọn việc học. Tiếng Việt hiện nay quen gọi là “tốt nghiệp”.', {
          chunks:[2], characters:[['tuất','xong, trọn'],['nghiệp','việc học']]
        }],
        [['復從卒業','复从卒业'],'fù cóng zúyè','Lại theo thầy học cho hết.', 'Người học trở lại theo Điền Vương Tôn, theo mạch kể trong Hán thư.', {
          chunks:[1,1,2], characters:[['phục','lại'],['tòng','theo thầy'],['tuất','xong, trọn'],['nghiệp','việc học']]
        }],
        [['復','复'],'fù','Lại, trở lại.'],
        [['從','从'],'cóng','Theo thầy.']
      ],
      intro: [
        'Một người nhận bằng hôm nay có thể nhớ nhất giây phút tên mình được gọi. Hán thư nhớ Thi Thù theo một cách khác. Sử gia kể ông từng học Kinh Dịch với Điền Vương Tôn từ bé. Nhiều năm sau, khi thầy đã giữ chức Bác sĩ 博士, một chức giảng dạy kinh điển của triều đình, người học trò trở lại. Cả quãng trở về ấy gói trong bốn chữ 復從卒業.',
        'Đọc đến 卒業, người Việt gần như nghe luôn tiếng “tốt nghiệp”. Cái quen tai giúp ta đi qua đoạn khó nhất mà cũng dễ làm ta bỏ sót nó. Lúc Thi Thù theo thầy học cho xong, việc gì đã thật sự xong? Và vì sao hơn một thiên niên kỷ sau, người làm tự điển ở Hà Nội vẫn viết hai mặt chữ ấy bên chuyện đi thi lấy bằng?'
      ],
      takeaway: 'Trong Hán thư, chữ 從 nhớ đến người thầy. Trong tự điển năm 1931, “thi lấy bằng” nhớ đến nhà trường. Chữ 卒 đứng được trong cả hai cảnh vì nó nói đến chỗ kết thúc. Tên gọi của mốc kết thúc thì mỗi cộng đồng giữ một lối riêng.',
      summary: [
        ['Tiếng Việt', 'Tốt nghiệp là cách dùng đã thành quen. Thiều Chửu còn ghi tuất nghiệp dưới chữ 卒.'],
        ['Chữ Hán', '卒業 và 畢業 cùng có nghĩa hoàn tất việc học. Hai cụm bắt đầu bằng hai chữ khác nhau.'],
        ['Tiếng Trung hiện đại', 'Dùng 毕业 (畢業) bìyè trong câu giao tiếp về tốt nghiệp.']
      ],
      sections: [
        {
          id: 'tot-va-tuat',
          title: 'Một chữ đứng ở cuối cả một đời người',
          paragraphs: [
            'Lật một mục 卒 trong Hán Việt tự điển của Thiều Chửu, ta gặp lính tráng trước khi gặp ngày sinh, ngày mất. Binh tốt là người lính. Sinh tuất, nếu gặp trong một dòng tiểu sử, gom đầu và cuối một đời. Đến thốt nhiên, việc vừa xảy ra đến quá nhanh để người ta kịp chuẩn bị. Các nghĩa cùng sống trong một mặt chữ, còn người đọc lần theo từ đứng bên cạnh để chọn âm.',
            'Ba dòng phiên thiết ở Quảng Vận cho thấy sự phân biệt ấy có lịch sử trong vận thư. Chữ thứ nhất gợi phụ âm đầu, chữ thứ hai gợi vần và thanh theo hệ thống của sách. Vì đây là cách ghi âm ở một thời khác, đọc hai chữ thiết bằng tiếng Việt bây giờ chỉ là cách gợi hình dung. Các dòng tang một, tử duật, thương một trong bảng cho ta cách dò lại chứng cứ.'
          ],
          table: {
            heading: 'Đọc Quảng Vận cạnh mục 卒 của Thiều Chửu',
            headers: ['Phiên thiết', 'Âm Hán Việt đối chiếu', 'Chỗ gặp'],
            rows: [
              ['臧沒切 · tang một thiết', 'tốt', '兵卒 binh tốt · lính'],
              ['子聿切 · tử duật thiết', 'tuất', '生卒 sinh tuất · sinh và mất'],
              ['倉沒切 · thương một thiết', 'thốt', 'Nhánh đột ngột, vội · 卒然']
            ]
          },
          note: 'Ba dòng đều thuộc thanh nhập trong bảng Quảng Vận. Chữ 没 cũng xuất hiện dưới dạng 沒. “Tốt”, “tuất”, “thốt” ở đây là âm Hán Việt gắn với những mục đã đối chiếu, không phải cách phát âm phục nguyên của toàn chữ.',
          refs: ['quang-van-tot', 'thieu-chuu-tot']
        },
        {
          id: 'tu-dien-1931',
          title: 'Người làm tự điển nghe người đi thi nói gì?',
          paragraphs: [
            'Trang in 533 của Việt-Nam tự-điển đặt “Tốt-nghiệp” dưới mục Tốt 卒. Dấu tròn nhỏ đứng trước 業 nhắc người đọc lấy lại chữ đầu của mục. Dòng ví dụ nói đến việc thi lấy bằng. Người đọc tự điển năm 1931 có thể hình dung một người vừa học hết một bậc và chuẩn bị bước qua một kỳ thi.',
            'Thiều Chửu lại xếp nghĩa trọn việc dưới âm tuất và dùng 卒業 để dẫn chứng. Đọc song song hai quyển mới hiểu vì sao “tuất nghiệp” có cơ sở trong cách giải chữ, còn “tốt nghiệp” đã thành tiếng gọi của người đi học. Một mục dựa vào các nghĩa và âm của chữ Hán. Mục kia ghi cả lời mà người dùng tiếng Việt mang đến cho người làm tự điển.'
          ],
          note: 'Bản quét vần T ghi số in 533, là trang 32 của tệp bên dưới. Hồ sơ thư viện xác nhận ấn bản năm 1931 của Hội Khai Trí Tiến Đức.',
          refs: ['khai-tri-scan', 'khai-tri-catalogue', 'thieu-chuu-tot']
        },
        {
          id: 'doi-chieu',
          title: 'Trở về với thầy, bước ra khỏi trường',
          paragraphs: [
            'Trong 復從卒業, chữ 復 làm câu ngoái lại. Thi Thù từng theo Điền Vương Tôn học Dịch và trở về với đúng người ấy. 從 còn giữ mối học trò theo thầy, 卒 đưa việc học tới chỗ hoàn tất. Sử gia kể Thi Thù cùng hàng môn nhân với Mạnh Hỷ và Lương Khâu Hạ rồi mới nói đến người ông truyền dạy. Đọc như vậy, mấy chữ này có phần của một gia phả học thuật, nối người viết sách đang nhắc tới với đường truyền Kinh Dịch.',
            'Bạn có thể gặp đúng 卒業 ở Nhật và dạng Hanja ấy trong mục 졸업 của tiếng Hàn. Khi bảng tiếng Trung hiện 畢業, chữ 畢 làm việc của chữ 卒 trong nghĩa hoàn tất. Một thông báo lễ 畢業禮 ở Hồng Kông dùng âm Quảng Đông bat1 jip6 cho cùng mặt chữ phồn thể mà người nói Quan thoại đọc bìyè. Tiếng Việt gọi cả buổi lễ ấy là lễ tốt nghiệp. Thử nhìn riêng chữ đầu trước khi đọc âm Hán Việt sẽ thấy rõ vì sao 畢 là tất dù cả từ dịch là “tốt nghiệp”.'
          ],
          table: {
            heading: 'Cùng việc ra trường, mỗi nơi có một từ quen',
            headers: ['Tiếng', 'Cách viết', 'Cách đọc hoặc cách nói'],
            rows: [
              ['Việt', 'tốt nghiệp · 卒業 trong mục từ cũ', 'tốt nghiệp'],
              ['Quan thoại', '毕业 / 畢業', 'bìyè'],
              ['Quảng Đông', '畢業', 'bat1 jip6'],
              ['Nhật', '卒業', 'そつぎょう · sotsugyō'],
              ['Hàn', '졸업 · Hanja 卒業', '[조럽]']
            ]
          },
          refs: ['han-thu', 'moe-tot', 'moe-tat', 'cuhk-quang-dong-tat', 'cuhk-quang-dong-nghiep', 'hong-kong', 'daijisen', 'daijisen-shussu', 'korea', 'korea-verb']
        },
        {
          id: 'ra-truong',
          title: 'Ngày ra trường nằm ở đâu trong câu?',
          paragraphs: [
            'Một người mới biết lịch có thể chỉ nói 明年毕业, sang năm tốt nghiệp. Đến khi họ đếm từng tháng vì còn phải hoàn tất một môn, cụm 再过一年……才毕业 đưa phần chờ đợi vào ngay trong lời. Cũng là một năm nữa, chữ 才 làm người nghe cảm thấy cái mốc ấy đến muộn hơn điều mong.',
            'Khi một người kể 毕业后，我想回家工作, ngày ra trường lùi về đầu câu làm điểm tựa cho dự định về nhà. Nếu điều cần báo chỉ là đã học xong một khóa, 学完这个课程 nêu đúng việc đã học đến hết. Hai cách nói chọn hai thứ để người nghe nhớ. Trong 毕业, người nói gọi đến mốc ra trường. Trong 学完, điều đáng kể là hành động học đã hoàn tất.'
          ],
          refs: ['moe-tat']
        }
      ],
      closing: 'Có lẽ lần sau nghe ai bảo “tôi tốt nghiệp rồi”, tôi sẽ muốn hỏi họ nhớ ai nhất ở buổi ấy. Hán thư kể tiếp rằng người từng học xong với Điền Vương Tôn lại có học trò của mình. Với Thi Thù, chỗ chữ 卒 khép lại một việc học cũng là chỗ người đọc bắt đầu thấy rõ con đường một lời dạy đi qua nhiều thế hệ.',
      examples: [
        {han:'復從卒業', py:'Fù cóng zúyè.', vi:'Lại theo thầy học cho hết.', kind:'Hán thư · vế trích', refs:['han-thu','moe-tot'],
          segments:[['復','“Lại”, gợi việc theo học đã từng được kể.'],['從','Theo học người thầy cũ. Tên người thầy có ở vế trước nên câu này để trống.'],['卒業','Giữ cả cụm để hiểu là học cho xong. Tách thành “quân lính” và “nghề” làm lệch câu chuyện.']],
          grammar:'Chủ thể Thi Thù được hiểu từ câu trước. 復 bổ nghĩa cho việc 從. Hai động từ 從 và 卒業 theo nhau, từ việc trở lại học đến chỗ làm trọn việc học.',
          note:'Pinyin ở đây là cách đọc Quan thoại của dòng văn cổ. “Bác sĩ” 博士 trong câu trước chỉ học quan thời Hán.'},
        {han:'我明年大学毕业。', py:'Wǒ míngnián dàxué bìyè.', vi:'Sang năm tôi tốt nghiệp đại học.',
          segments:[['我','Người sẽ tốt nghiệp.'],['明年','Một từ chỉ mốc “năm sau”, đứng trước việc chính.'],['大学','Giữ 大学 là tên bậc học. Nó thu hẹp phạm vi của 毕业, vì thế dịch cả 大学毕业 là “tốt nghiệp đại học”.'],['毕业','Một động từ hai âm tiết, gọi việc hoàn tất chương trình học.']],
          grammar:'Khung câu là người + mốc thời gian + cụm nói việc xảy ra. 明年 đủ đặt sự kiện vào tương lai. Nếu muốn nêu tốt nghiệp từ trường cụ thể, dùng 从这所大学毕业.',
          note:'Đây là lời báo mốc. Vẫn có thể rút gọn thành 我明年毕业 khi hai người đã biết bậc học.'},
        {han:'再过一年，我才能毕业。', py:'Zài guò yì nián, wǒ cái néng bìyè.', vi:'Phải qua thêm một năm nữa tôi mới có thể tốt nghiệp.',
          segments:[['再','Thêm một lần hoặc thêm một khoảng. Ở đây cộng thêm thời gian tính từ hiện tại.'],['过','Trôi qua. Nó đứng trước khoảng một năm, khác vai của 过 sau động từ trong 去过.'],['一年','Số 一 và danh từ thời lượng 年 thành một nhóm.'],['我','Chủ thể ở vế kết quả.'],['才','Giới hạn điều kiện đến mốc ấy mới làm được.'],['能','Khả năng đủ điều kiện, đi với động từ phía sau.'],['毕业','Động từ chính ở vế sau.']],
          grammar:'再过一年 đứng thành khung điều kiện thời gian cho vế 我才能毕业. 才 đứng trước cả 能毕业, vì điểm đến muộn là thời điểm đủ điều kiện.',
          note:'Năm sau và thêm một năm từ bây giờ có thể rơi vào cùng năm dương lịch, nhưng câu thứ hai nói rõ quãng phải chờ.'},
        {han:'毕业后，我想回家工作。', py:'Bìyè hòu, wǒ xiǎng huí jiā gōngzuò.', vi:'Sau khi tốt nghiệp, tôi muốn về nhà làm việc.',
          segments:[['毕业','Sự việc dùng làm mốc.'],['后','Từ chỉ phương vị thời gian, đứng sau mốc. Đọc chung 毕业后 thành “sau khi tốt nghiệp”.'],['我','Chủ thể của dự định.'],['想','Mong muốn, chi phối việc 回家工作.'],['回家','Một cụm động từ 回 và đích đến 家, nghĩa “về nhà”.'],['工作','Động từ “làm việc” trong dự định, đứng sau hành động về.']],
          grammar:'毕业后 mở trạng ngữ chỉ thời gian, rồi 想 đi trước hai động từ nối tiếp. Câu đặt kế hoạch sau mốc ra trường. 回家工作 để ngỏ người nói làm tại nhà hay về vùng quê để làm, tùy cuộc chuyện.',
          note:'So với 找工作, 工作 ở cuối câu này tự làm động từ. Trong 找工作, nó là “việc làm” và làm đối tượng của 找.'}
      ],
      connections: [
        {han:'大学', why:'Đặt bậc học vào 大学毕业 hoặc dùng 从这所大学毕业 để nói tốt nghiệp từ chính trường đó.'},
        {han:'过', why:'So 再过一年 “qua thêm một năm” với 我去过北京 “từng đến Bắc Kinh”. Ở câu thứ hai, 过 theo sau 去 để chỉ trải nghiệm.'},
        {han:'工作', why:'毕业后找工作 là “sau khi tốt nghiệp thì tìm việc”. Ở đây 工作 đứng sau 找 với vai thứ được tìm.'}
      ],
      related: ['tat-va-bat'],
      quiz: {
        prompt:'Nhắn với một người bạn bằng tiếng Quan thoại rằng sang năm bạn tốt nghiệp, bạn chọn câu nào?',
        choices:['我明年卒业。', '我明年毕业。', '我明年完毕。'],
        answer:1,
        explain:'我明年毕业。 là cách nói thông dụng trong cảnh này. 卒业 có chứng tích trong từ điển, còn 完毕 thường nêu một công việc hay sự kiện đã đi đến kết thúc, thay vì gọi việc ra trường.'
      },
      sources: [
        {id:'quang-van-tot',title:'CUHK · mục chữ 卒 và bảng Quảng Vận',url:'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E5%8D%92',detail:'Ba dòng 子聿, 倉沒, 臧沒 và thông tin về thanh nhập.'},
        {id:'thieu-chuu-tot',title:'Thiều Chửu · Hán-Việt tự điển, mục 卒',url:'https://hvdic.thivien.net/whv/%E5%8D%92',detail:'Bản chép mục từ phân các âm tốt, tuất, thốt và dẫn ví dụ.'},
        {id:'khai-tri-scan',title:'Việt-Nam Tự-điển · bản quét trang in 533',url:'https://lehboi.github.io/download/VNTD-KTTD/TDKTTD_T.pdf#page=32',detail:'Cột trái có mục “Tốt 卒”, ba nghĩa và mục con “Tốt-nghiệp ○ 業”.'},
        {id:'khai-tri-catalogue',title:'Việt-Nam Tự-điển · hồ sơ ấn bản 1931',url:'https://ci.nii.ac.jp/ncid/BA65074287',detail:'Xác nhận tên Hội Khai Trí Tiến Đức, nhà in và năm xuất bản.'},
        {id:'han-thu',title:'《漢書》卷八十八 · 儒林傳, truyện 施讎',url:'https://zh.wikisource.org/wiki/漢書/卷088#施讎',detail:'Đoạn về Thi Thù trở lại theo học, có chữ 復從卒業.'},
        {id:'moe-tot',title:'Bộ Giáo dục Đài Loan · 卒業',url:'https://dict.revised.moe.edu.tw/dictView.jsp?ID=139210&la=0&powerMode=0',detail:'Đọc zú yè, có chứng tích cổ về việc học và việc chưa hoàn thành.'},
        {id:'moe-tat',title:'Bộ Giáo dục Đài Loan · 畢業',url:'https://dict.concised.moe.edu.tw/dictView.jsp?ID=1363&la=0&powerMode=0',detail:'Đọc bì yè, nghĩa hoàn tất chương trình học theo quy định.'},
        {id:'cuhk-quang-dong-tat',title:'CUHK · âm Quảng Đông của 畢',url:'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E7%95%A2',detail:'Đối chiếu âm bat1 và các từ ghép có 畢, gồm 畢業.'},
        {id:'cuhk-quang-dong-nghiep',title:'CUHK · âm Quảng Đông của 業',url:'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=%E6%A5%AD',detail:'Đối chiếu âm jip6 của chữ 業.'},
        {id:'hong-kong',title:'Cục Giáo dục Hồng Kông · lời phát biểu lễ tốt nghiệp',url:'https://www.edb.gov.hk/tc/about-edb/press/speeches/psed/20240703112807.html',detail:'Một chứng tích hiện đại về 畢業禮 trong bối cảnh nhà trường.'},
        {id:'daijisen',title:'Shōgakukan · Digital Daijisen, mục 卒業',url:'https://kotobank.jp/word/%E5%8D%92%E6%A5%AD-554609',detail:'Đọc そつぎょう và có động từ 卒業する.'},
        {id:'daijisen-shussu',title:'Shōgakukan · Digital Daijisen, mục 卒す',url:'https://kotobank.jp/word/%E5%8D%92%E3%81%99-528948',detail:'Ghi しゅっす và そっす ở mục động từ văn ngữ.'},
        {id:'korea',title:'Viện Quốc ngữ Quốc gia Hàn Quốc · 졸업',url:'https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31842',detail:'Hanja 卒業, chữ Hangul 졸업 và cách đọc [조럽].'},
        {id:'korea-verb',title:'Viện Quốc ngữ Quốc gia Hàn Quốc · 졸업하다',url:'https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=91755',detail:'Động từ và cách đọc [조러파다].'}
      ]
    }
  ]);
})();
