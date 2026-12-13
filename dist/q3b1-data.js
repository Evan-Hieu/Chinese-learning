// Quyển 3, Bài 1. Source: the user's thirteen textbook pages.
// Vocabulary practice sentences are authored from the lesson, not audio transcripts.
const q3b1Data={title:'我家在农村',pinyin:'Wǒ jiā zài nóngcūn',vi:'Nhà tôi ở nông thôn',rows:[
['北方','běifāng','miền Bắc','你是北方人吗？','Nǐ shì běifāng rén ma?','Bạn là người miền Bắc à?'],
['南方','nánfāng','miền Nam','我是南方人。','Wǒ shì nánfāng rén.','Tôi là người miền Nam.'],
['老家','lǎojiā','quê nhà','我的老家在四川。','Wǒ de lǎojiā zài Sìchuān.','Quê tôi ở Tứ Xuyên.'],
['城市','chéngshì','thành phố','你家在城市吗？','Nǐ jiā zài chéngshì ma?','Nhà bạn ở thành phố à?'],
['农村','nóngcūn','nông thôn','我家在农村。','Wǒ jiā zài nóngcūn.','Nhà tôi ở nông thôn.'],
['环境','huánjìng','môi trường','这里的环境很好。','Zhèlǐ de huánjìng hěn hǎo.','Môi trường ở đây rất tốt.'],
['一定','yídìng','chắc chắn, nhất định','那里一定很热闹吧？','Nàlǐ yídìng hěn rènao ba?','Ở đó chắc hẳn rất nhộn nhịp nhỉ?'],
['北边','běibian','phía Bắc','我家北边是大山。','Wǒ jiā běibian shì dà shān.','Phía Bắc nhà tôi là núi lớn.'],
['山','shān','núi','公园北边有一座山。','Gōngyuán běibian yǒu yí zuò shān.','Phía Bắc công viên có một ngọn núi.'],
['东边','dōngbian','phía Đông','学校东边是商店。','Xuéxiào dōngbian shì shāngdiàn.','Phía Đông trường học là cửa hàng.'],
['西边','xībian','phía Tây','我家西边是田野。','Wǒ jiā xībian shì tiányě.','Phía Tây nhà tôi là đồng ruộng.'],
['田野','tiányě','đồng ruộng','东边、西边都是田野。','Dōngbian, xībian dōu shì tiányě.','Phía Đông và phía Tây đều là đồng ruộng.'],
['新鲜','xīnxiān','tươi, trong lành','这里的空气很新鲜。','Zhèlǐ de kōngqì hěn xīnxiān.','Không khí ở đây rất trong lành.'],
['离','lí','cách, cách xa','我家离城市很远。','Wǒ jiā lí chéngshì hěn yuǎn.','Nhà tôi cách thành phố rất xa.'],
['交通','jiāotōng','giao thông','这里的交通很方便。','Zhèlǐ de jiāotōng hěn fāngbiàn.','Giao thông ở đây rất thuận tiện.'],
['方便','fāngbiàn','thuận tiện','住在这里很方便。','Zhù zài zhèlǐ hěn fāngbiàn.','Sống ở đây rất thuận tiện.'],
['小学','xiǎoxué','trường tiểu học','我家附近有一所小学。','Wǒ jiā fùjìn yǒu yì suǒ xiǎoxué.','Gần nhà tôi có một trường tiểu học.'],
['热闹','rènao','nhộn nhịp','这条街很热闹。','Zhè tiáo jiē hěn rènao.','Con phố này rất nhộn nhịp.'],
['商店','shāngdiàn','cửa hàng','我家旁边都是商店。','Wǒ jiā pángbiān dōu shì shāngdiàn.','Bên cạnh nhà tôi toàn là cửa hàng.'],
['新','xīn','mới','右边有一家新书店。','Yòubian yǒu yì jiā xīn shūdiàn.','Bên phải có một hiệu sách mới.'],
['生活','shēnghuó','cuộc sống; sinh sống','城市的生活很方便。','Chéngshì de shēnghuó hěn fāngbiàn.','Cuộc sống ở thành phố rất thuận tiện.'],
['站','zhàn','trạm, bến','附近有地铁站和公交车站。','Fùjìn yǒu dìtiězhàn hé gōngjiāochēzhàn.','Gần đây có ga tàu điện ngầm và trạm xe buýt.']
],dialogues:[['01-1 · Nhà ở nông thôn',[
['海伦','小明，你是北方人还是南方人？','Xiǎomíng, nǐ shì běifāng rén háishi nánfāng rén?','Tiểu Minh, bạn là người miền Bắc hay miền Nam?'],
['高小明','我是南方人，我老家在四川。','Wǒ shì nánfāng rén, wǒ lǎojiā zài Sìchuān.','Tôi là người miền Nam, quê tôi ở Tứ Xuyên.'],
['海伦','你家在城市还是在农村？','Nǐ jiā zài chéngshì háishi zài nóngcūn?','Nhà bạn ở thành phố hay nông thôn?'],
['高小明','我家在农村。','Wǒ jiā zài nóngcūn.','Nhà tôi ở nông thôn.'],
['海伦','环境一定不错吧？','Huánjìng yídìng búcuò ba?','Môi trường chắc hẳn tốt lắm nhỉ?'],
['高小明','那当然，我家北边是大山，南边是小山，东边、西边都是田野，空气新鲜，环境很好。','Nà dāngrán, wǒ jiā běibian shì dà shān, nánbian shì xiǎo shān, dōngbian, xībian dōu shì tiányě, kōngqì xīnxiān, huánjìng hěn hǎo.','Tất nhiên, phía Bắc nhà tôi là núi lớn, phía Nam là núi nhỏ, phía Đông và phía Tây đều là đồng ruộng, không khí trong lành, môi trường rất tốt.'],
['海伦','真是好地方！','Zhēn shì hǎo dìfang!','Đúng là một nơi tuyệt vời!'],
['高小明','可是，离城市很远，交通不太方便。','Kěshì, lí chéngshì hěn yuǎn, jiāotōng bú tài fāngbiàn.','Nhưng cách thành phố rất xa, giao thông không thuận tiện lắm.'],
['海伦','你家附近有学校吗？','Nǐ jiā fùjìn yǒu xuéxiào ma?','Gần nhà bạn có trường học không?'],
['高小明','只有小学，没有中学。我是在城市上中学的。','Zhǐ yǒu xiǎoxué, méiyǒu zhōngxué. Wǒ shì zài chéngshì shàng zhōngxué de.','Chỉ có trường tiểu học, không có trường trung học. Tôi học trung học ở thành phố.'],
['海伦','下次去你的老家玩儿玩儿，可以吗？','Xià cì qù nǐ de lǎojiā wánr wanr, kěyǐ ma?','Lần sau đến quê bạn chơi một chút được không?'],
['高小明','当然可以，欢迎欢迎！','Dāngrán kěyǐ, huānyíng huānyíng!','Tất nhiên được, hoan nghênh!']
]],['01-2 · Nhà ở thành phố',[
['欧文','文丽，你喜欢农村还是城市？','Wénlì, nǐ xǐhuan nóngcūn háishi chéngshì?','Văn Lệ, bạn thích nông thôn hay thành phố?'],
['王文丽','都喜欢。欧文，你家在城市还是农村？','Dōu xǐhuan. Ōuwén, nǐ jiā zài chéngshì háishi nóngcūn?','Đều thích. Owen, nhà bạn ở thành phố hay nông thôn?'],
['欧文','我家在城市。','Wǒ jiā zài chéngshì.','Nhà tôi ở thành phố.'],
['王文丽','那儿一定很热闹吧？','Nàr yídìng hěn rènao ba?','Ở đó chắc rất nhộn nhịp nhỉ?'],
['欧文','很热闹。我家旁边都是商店。','Hěn rènao. Wǒ jiā pángbiān dōu shì shāngdiàn.','Rất nhộn nhịp. Bên cạnh nhà tôi toàn là cửa hàng.'],
['王文丽','有超市和书店吗？','Yǒu chāoshì hé shūdiàn ma?','Có siêu thị và hiệu sách không?'],
['欧文','有，我家左边有一家很大的超市，右边有一家新书店，离我家都很近。','Yǒu, wǒ jiā zuǒbian yǒu yì jiā hěn dà de chāoshì, yòubian yǒu yì jiā xīn shūdiàn, lí wǒ jiā dōu hěn jìn.','Có, bên trái nhà tôi có siêu thị rất lớn, bên phải có hiệu sách mới, đều rất gần nhà tôi.'],
['王文丽','生活很方便。','Shēnghuó hěn fāngbiàn.','Cuộc sống rất thuận tiện.'],
['欧文','对，我妈妈每天都去超市买东西，我常常去书店看看。','Duì, wǒ māma měi tiān dōu qù chāoshì mǎi dōngxi, wǒ chángcháng qù shūdiàn kànkan.','Đúng, mẹ tôi ngày nào cũng đi siêu thị mua đồ, tôi thường đến hiệu sách xem một chút.'],
['王文丽','你家附近交通怎么样？','Nǐ jiā fùjìn jiāotōng zěnmeyàng?','Giao thông gần nhà bạn thế nào?'],
['欧文','有地铁站，也有公交车站，十分方便。你看，这是我家附近的照片。','Yǒu dìtiězhàn, yě yǒu gōngjiāochēzhàn, shífēn fāngbiàn. Nǐ kàn, zhè shì wǒ jiā fùjìn de zhàopiàn.','Có ga tàu điện ngầm, cũng có trạm xe buýt, rất thuận tiện. Bạn xem, đây là ảnh khu gần nhà tôi.'],
['王文丽','给我看看。','Gěi wǒ kànkan.','Cho tôi xem một chút.']
]]],reading:'小明的家在____，交通和____都非常方便。他家的左边是一家超市，右边是一家商店，再右边是一家银行。小明家____书店也很近，书店就在他家的前边。小明常常去这家书店买书。小明家的后面是咖啡店，再后面是小学。小明的爸爸在面包店工作，那家店就在超市的____边。他爸爸工作太方便了。对了，小明家____还有一家四川饭店，那家饭店在面包店后边。小明一家人常常去那儿吃饭。',exercises:{
vocab:[['我家附近有地铁（　），交通很方便。','站'],['这里空气（　）。','新鲜'],['他家每天有很多朋友来，非常（　）。','热闹'],['请问，这儿（　）市中心远不远？','离']],
reading:[['chéngshì：小明的家在____。','城市'],['shēnghuó：交通和____都非常方便。','生活'],['lí：小明家____书店也很近。','离'],['zuǒ：那家店就在超市的____边。','左'],['fùjìn：小明家____还有一家四川饭店。','附近']],
choose:[['超市（　）学校的右边。','在'],['这里（　）一家书店，（　）地铁站的前边。','是，是'],['我家前面（　）面包店，也（　）花店和咖啡店。','是，有'],['我家在农村，前、后、左、右都（　）田野。','是'],['学校前面都（　）商店。','是']],
positions:[['书店在小明家的哪边？','前边'],['咖啡店在小明家的哪边？','后边'],['超市在小明家的哪边？','左边'],['商店在小明家的哪边？','右边'],['小学在咖啡店的哪边？','后边'],['面包店在超市的哪边？','左边'],['四川饭店在面包店的哪边？','后边'],['银行在商店的哪边？','右边']]
}};
