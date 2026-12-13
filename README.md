# Hán Ngữ — Học mỗi ngày

Web học tiếng Trung bằng tiếng Việt, bố cục tự điều chỉnh cho điện thoại và máy tính. Mở `dist/index.html` hoặc phục vụ thư mục `dist` bằng một máy chủ web tĩnh. Không cần cài thư viện hay bước biên dịch.

## Nội dung bản đầu

- 22 thẻ từ vựng, tìm kiếm, đánh dấu đã nhớ và ôn flashcard.
- Hai điểm ngữ pháp, hai hội thoại có pinyin và nghĩa tiếng Việt.
- Sáu câu ôn tập tự biên soạn kèm giải thích; không phải bản chép toàn bộ bài tập sách.
- Bốn bản ghi người dùng cung cấp, chọn tốc độ và ghi chú.
- Bảng tự luyện viết bằng chuột hoặc cảm ứng, chưa chấm nét.
- Tiến độ và ghi chú lưu bằng localStorage trên từng trình duyệt, chưa đồng bộ tài khoản.

Các file nghe chưa được đối chiếu với mã nghe trong sách. PDF đáp án, từ mới nâng cao và vở viết chưa được trích xuất hay tích hợp. Bản đầu chỉ có Bài 1 quyển 2; không tuyên bố đã có toàn bộ HSK 2–4.

## GitHub Pages

Workflow `.github/workflows/pages.yml` kiểm tra bản web khi có thay đổi trên `main`. Khi tài khoản và kho đủ điều kiện dùng Pages, mở Settings → Pages → Source → GitHub Actions; sau đó vào Actions → Publish learning website → Run workflow để xuất bản thư mục `dist`. Không dùng `.openai` để xuất bản trên GitHub.

Tại thời điểm thiết lập, GitHub hiển thị yêu cầu nâng cấp hoặc chuyển kho sang công khai để bật Pages. Kho được giữ riêng tư; chưa có website trực tuyến. Việc chuyển công khai cần người dùng quyết định vì mã nguồn và âm thanh trong kho sẽ có thể được xem hoặc tải về.

Trước khi bật website công khai, bảo đảm quyền sử dụng nội dung và âm thanh. Website tĩnh không có cơ chế bảo vệ các file nghe bằng đăng nhập. Không đưa PDF nguyên bản vào bản công khai nếu chưa có quyền phân phối.


Advanced vocabulary HSK1–HSK6

The read-only source snapshot is advanced-source-full.json (tabs 1–6 in the user's spreadsheet). Practice/check columns are excluded. The tab assignment is preserved, including 41 procurement entries in tab 1. advanced-example-fixes.json records corrected or supplemented examples; advanced-procurement-dialogues.json contains six original workplace dialogues. Source examples for other new levels are grouped by topic into short question-and-answer practice lessons with authored connecting turns. These are topical exchanges rather than newly authored continuous narratives. HSK2 retains the original 12 connected dialogues and their progress IDs. Textbook vocabulary remains separate.

Build with node build-advanced-library.cjs, then node verify.cjs. dist/advanced-coverage.json lists per-level source row coverage, sections, lessons and sentences. All 5,043 source entries must have a tagged occurrence in practice; display annotations and alternate spellings are normalized only when checking literal occurrence.


HSK2 Lesson 2

Select Lesson 2 — 你平时几点起床？ under HSK2. lesson2-data.js transcribes the 20 vocabulary entries, two dialogues and reading passage from the supplied pages 15–26. lesson2.js adds the seven learning views and isolates known words, mistakes, exercises, notes and matching scores per textbook lesson. The advanced HSK vocabulary library is unchanged. The twelve original page images are available in collapsible references. Clock practice deliberately uses newly rendered times and is labelled as supplementary practice rather than an asserted reading of the small printed clocks.

The four supplied Q2B2 BTNC MP3 files are playable with speed controls. Their correspondence to printed codes 02-1/02-2/02-3 is unverified; no listening answer keys are inferred from filenames. Device TTS of the two transcribed dialogues is separately labelled; 02-3 questions await a verified recording/transcript.

The supplied answer PDF was subsequently checked visually at PDF page 13. lesson2-btnc.js contains the Nâng cao 1–3 listening transcripts and their original answer-letter sequences. Each audio card also offers five newly authored comprehension questions, graded against their own choices. These new questions are explicitly distinguished from the unavailable original BTNC question sheets. The PDF page is available as a reference image. This does not establish correspondence to the textbook recording codes 02-1/02-2/02-3.

HSK2 Lesson 3

Select Lesson 3 — 可以用一下你的手机吗？. The 21 textbook vocabulary groups (电话 and 号 remain associated subwords), two transcribed dialogues, reading passage, fill-in and reading exercises are in lesson3-data.js. lesson3.js adds the seven learning views, borrowing simulation, fictional telephone-number role-play and independent lesson progress. All eleven original pages 27–37 are accessible in references.

The four supplied Q2B3 files are playable. BTNC NC1–NC3 transcripts and original answer keys were checked against PDF page 14; the page image is included. The 15 automatically graded comprehension questions are newly authored and labelled separately from the absent original BTNC question sheets. Textbook code 03-3 remains ungraded without a verified corresponding recording/transcript. Device speech of the two textbook dialogues is separate from the MP3 recordings.


HSK2 Lesson 4

Lesson 4 — 你想要哪件？ contains the 19 textbook vocabulary groups (色 remains a subword of 颜色), two shopping dialogues, the reading passage, fill-in and reading-comprehension exercises, and a shopping role-play for colours, sizes and bargaining. Progress is isolated across Lessons 1–4. All thirteen supplied image excerpts are preserved, with labels for their overlapping pages 39–50. Four Q2B4 audio files are playable. NC1–NC3 transcripts and original answer-letter sequences were checked visually against PDF page 15. The fifteen graded comprehension questions are newly authored and labelled separately from the original BTNC questions. Textbook 04-3 remains ungraded pending a verified corresponding recording/transcript.


HSK2 Lesson 5

Lesson 5 — 你这个周末什么时候有空儿？ adds twenty vocabulary groups, two transcribed telephone dialogues, 跟/给 and 有点儿/一点儿 grammar, a reading passage, picture activities, practice responses and an appointment role-play. All thirteen supplied pages 51–63 are preserved in references. Progress for vocabulary, exercises and the appointment form is isolated across Lessons 1–5. Four Q2B5 MP3s are playable. NC1–NC3 transcripts and original answer letters were checked against PDF page 16; fifteen newly authored listening-comprehension questions are labelled separately. Textbook recording 05-3 remains ungraded without its verified transcript/recording.


HSK2 Lesson 6

Lesson 6 — 上个周末你做什么了？ contains nineteen vocabulary groups, two transcribed dialogues, completion 了 / negative 没 and subject-predicate-predicate grammar, reading/cloze activities, three past-event question forms and a weekend-report simulation. The twelve source pages 65–76 and four supplied Q2B6 MP3 files are preserved. The first page has a clipboard notification covering some lesson goals; those obscured goals were not reconstructed. NC1–NC3 transcripts and original letter keys were checked visually against PDF page 17; the fifteen graded comprehension questions are independently authored and labelled. Textbook recording 06-3 remains ungraded without a verified corresponding recording/transcript. Vocabulary and exercise progress is isolated across Lessons 1–6; the advanced vocabulary library is unchanged.

HSK2 Lesson 7

Lesson 7 — 你是跟谁一起去的？ adds 21 vocabulary groups, two transcribed dialogues, 是……的 grammar, transport/photo/reading exercises and a recent-trip simulation. Fourteen supplied pages 77–90 and all four Q2B7 audio files are preserved. NC1–NC3 transcripts and original letter keys were checked against answer PDF page 18; fifteen independently authored listening questions are labelled separately. Textbook 07-3 remains ungraded until its corresponding recording/transcript is verified. Progress is isolated across Lessons 1–7; advanced vocabulary is unchanged.

HSK2 Lesson 8

Lesson 8 — 你会做菜吗？ adds sixteen vocabulary groups (回来 remains a companion of 回), two transcribed dialogues, skill 会 / 除了……以外，还…… grammar, cloze and reading exercises, skill/picture practice, and a saved classmate interview. Thirteen source pages 91–103 and all four supplied Q2B8 MP3s are preserved. NC1–NC3 transcripts and original answer letters were visually checked against answer PDF page 19; fifteen independently authored listening questions are labelled separately. Textbook 08-3 is ungraded pending verification of the corresponding recording/transcript. Progress is isolated across Lessons 1–8. Also namespaced the listening-form binders for Lessons 4–7 so loading a later lesson cannot bind another lesson’s forms.

HSK2 Lesson 9

Lesson 9 — 你见过熊猫吗？ adds nineteen vocabulary groups (动物 and 对／感／兴趣 retain their textbook grouping), two transcribed dialogues, experience 过 grammar with two question forms and 没／还没 negatives, cloze/reading exercises, four picture tasks, and a saved experience interview. Twelve source pages 105–116 and all four supplied Q2B9 MP3 files are preserved. NC1–NC3 transcripts and original letter keys were checked visually against answer PDF page 20; fifteen independently authored listening questions are labelled separately. Textbook 09-3 remains ungraded until its corresponding recording/transcript is verified. Vocabulary and practice progress is isolated across Lessons 1–9; advanced vocabulary is unchanged.

HSK2 Lesson 10

Lesson 10 — 给您添麻烦了！ adds nineteen vocabulary groups, two transcribed host/guest dialogues, courtesy expressions and clearly labelled pattern review (the textbook has no separate new grammar section), six picture-review tasks, cloze/reading/rearrangement activities, a food introduction and three-person visit simulation. Twelve source pages 117–128 and four Q2B10 MP3 files are preserved. NC1–NC3 transcripts and original letter keys were visually checked against answer PDF page 21; fifteen independently authored listening questions are labelled separately. Textbook 10-3 remains ungraded until its corresponding recording/transcript is verified. Textbook questions not directly settled by the dialogue are explicitly identified. Progress is isolated across Lessons 1–10; advanced vocabulary is unchanged.

### Quyển 3 · Bài 1 (HSK3)

Added the user's textbook pages 1–13 and original Q3B1.mp3 / Q3B1.NC.MP3. Includes 22 vocabulary entries with authored sentence contexts, two transcribed textbook dialogues, existence sentences with 有 / 是, verb reduplication, vocabulary/reading/location/有是 在 exercises, picture prompts, saved open writing and handwriting practice. The four grammar display modes and shared Mandarin AI playback remain available. Course snapshots preserve active HSK2 and HSK3 lesson progress independently. Audio files are not assigned to textbook listening codes or automatically graded without a verified transcript.

Validation: node verify.cjs covers all previous lessons plus new course routing, exercise grading, source assets and round-trip HSK2/HSK3 progress.

### Quyển 3 · Bài 2 (HSK3)

Added pages 15–27, 20 vocabulary entries and authored contexts, two textbook dialogues (phone top-up / WeChat), modal verb summary with aligned Chinese/pinyin/Vietnamese examples, vocabulary/reading/character matching/modal exercises, picture prompts and open app-instruction notes. Includes Q3B2.mp3 and Q3B2.NC.MP3 without assuming a mapping to textbook audio codes. HSK3 lesson progress now uses namespaced keys so Lesson 1, Lesson 2 and HSK2 progress remain independent.

Validation: node verify.cjs covers the previous suite and both HSK3 lessons, including course and lesson switching, modal grading alternatives, thirteen images and two original audio files.

### Quyển 3 · Bài 3 (HSK3)

Added the user's pages 29–40 and Q3B3.mp3 / Q3B3.NC.MP3. Includes 21 vocabulary entries with authored contexts, two textbook medical-visit dialogues with pinyin and Vietnamese translations, frequency phrases, pronoun-object placement, verb/clause + 的 noun modifiers, vocabulary/reading/verb-noun/frequency exercises, saved personal habits, picture prompts and open role-play notes. Textbook audio codes remain unassigned without verified transcripts; extension listening is ungraded. Dialogue and reading frequencies are kept separate, following their distinct source stories.

Validation: node verify.cjs covers seven views, seven practice modes, frequency-word grading, assets and round-trip progress isolation across all three Quyển 3 lessons and HSK2.

### Quyển 3 · Bài 4 (HSK3)

Added user-supplied pages 41–52 and Q3B4.mp3 / Q3B4.NC.MP3. Includes 17 vocabulary contexts, two dialogues (birthday invitation / treating friends), pivotal sentences with 请、叫、让, 是不是 confirmation questions, vocabulary/reading/matching/rearrangement exercises, picture prompts, confirmation practice and saved invitation drafts. Original audio remains unassigned to textbook codes without verified transcripts; extension listening is ungraded.

Validation: node verify.cjs includes previous lessons, seven new views/modes, rearrangement variants and negation, source assets and lesson/course progress isolation.

### Quyển 3 · Bài 5 (HSK3)

Added user-supplied pages 53–64 and Q3B5.mp3 / Q3B5.NC.MP3. Includes 16 vocabulary contexts, two dialogues about habits/progress/friends, sentence-final 了 for change, 要/快要/马上要/就要……了 for imminent events, vocabulary/reading/before-now matching/了-usage exercises with explanations, picture prompts and saved personal change notes. Original audio remains unassigned to textbook codes without verified transcripts; extension listening is ungraded.

Validation: node verify.cjs covers all previous lessons, seven new views, six practice modes, nuanced 了 usage, true/false symbols without accepting empty or punctuation-only answers, source assets and lesson/course progress isolation.

Quyển 3 Bài 6: 19 mục từ, bổ ngữ 得 và tính từ lặp, hai hội thoại, sáu dạng luyện tập, 12 trang gốc (65–76), hai file MP3 và tiến độ riêng. Phần nghe mở rộng để đối chiếu bản ghi, chưa gán đáp án khi chưa xác nhận nội dung âm thanh.

Quyển 3 Bài 7: 19 mục từ, động từ phương hướng 来/去 và vị trí địa điểm, hai hội thoại tàu điện/xe buýt, năm dạng luyện tập, 10 trang gốc (77–86), hai MP3 và tiến độ riêng. Câu hỏi nghe có đáp án tham khảo từ văn bản; nghe mở rộng tự đối chiếu bản ghi.

Quyển 3 Bài 8: 16 mục từ, hai tân ngữ và tính từ làm định ngữ, hai hội thoại tìm bạn ngôn ngữ/gia sư đàn nhị, sáu dạng luyện tập, 11 trang gốc (87–97), hai MP3 và tiến độ riêng. Phần nghe mở rộng tự đối chiếu bản ghi.

Quyển 3 Bài 9: 21 mục từ, các mẫu so sánh 比/没有/有/跟一样, hai hội thoại thời tiết, sáu dạng luyện tập, 12 trang gốc (99–110), hai MP3 và tiến độ riêng. Nghe mở rộng tự đối chiếu bản ghi.

Quyển 3 Bài 10: 17 mục từ bóng đá, ôn ngữ pháp Bài 1–9, hai hội thoại, sáu dạng luyện tập với chọn từ/đặt từ, chín trang gốc (111–119), hai MP3 và tiến độ riêng. Nghe mở rộng tự đối chiếu bản ghi.
