// Release notes shown in Settings › What's New and Update history. Newest first.
import type { Lang } from './i18n'

export interface Release {
  version: string
  /** Publish time (UTC, ISO 8601). Leave out for the version being built: the build time is used. */
  released?: string
  notes: Record<Lang, string[]>
}

export const CHANGELOG: Release[] = [
  {
    version: '1.16.3',
    notes: {
      en: [
        'AnyScan opens faster: the QR code reader and maker now load only when you use them. The app downloads about 20% less when it first opens',
        'ID Photo: when your copies need more than one sheet, a note suggests Make PDF, which keeps every sheet in one file',
      ],
      zh: [
        'AnyScan 打开更快：二维码扫描和生成现在用到时才加载，第一次打开要下载的内容少了约 20%',
        '证件照：张数超过一页时，会提示用“生成 PDF”，所有页面都在同一个文件里',
      ],
      ms: [
        'AnyScan dibuka lebih pantas: pembaca dan penjana kod QR kini dimuatkan hanya apabila digunakan. Aplikasi memuat turun kira-kira 20% kurang semasa mula dibuka',
        'Foto Pasport: apabila salinan memerlukan lebih daripada satu helaian, nota mencadangkan Jana PDF yang menyimpan semua helaian dalam satu fail',
      ],
    },
  },
  {
    version: '1.16.2',
    notes: {
      en: [
        'ID Photo: many copies no longer risk failing on iPhone. Sheets are now made one at a time, so 99 copies uses about as much memory as one sheet',
        'ID Photo: PDFs with many sheets are much smaller (99 US-size copies on 4R: 2.5 MB → 0.1 MB) and are made about 3× faster',
        'ID Photo: dragging the photo is smoother, and typing a number above 99 now shows 99',
      ],
      zh: [
        '证件照：张数很多时，iPhone 不会再生成失败。现在一页一页生成，99 张跟 1 页用的内存差不多',
        '证件照：页数多的 PDF 小很多（4R 排 99 张美国尺寸：2.5 MB → 0.1 MB），生成速度约快 3 倍',
        '证件照：拖动照片更顺；张数填超过 99 会直接显示 99',
      ],
      ms: [
        'Foto Pasport: banyak salinan tidak lagi berisiko gagal pada iPhone. Helaian kini dijana satu demi satu, jadi 99 salinan menggunakan memori lebih kurang sama dengan satu helaian',
        'Foto Pasport: PDF dengan banyak helaian jauh lebih kecil (99 salinan saiz AS pada 4R: 2.5 MB → 0.1 MB) dan dijana kira-kira 3× lebih pantas',
        'Foto Pasport: menyeret foto lebih lancar, dan menaip nombor melebihi 99 kini menunjukkan 99',
      ],
    },
  },
  {
    version: '1.16.1',
    notes: {
      en: ['ID Photo: removed the Fill colour option. It only coloured empty space, not the photo background, so it looked like it did nothing'],
      zh: ['证件照：拿掉了“底色”选项。它只会填空白处，不会换照片背景，按了看起来像没反应'],
      ms: ['Foto Pasport: pilihan warna Isi dibuang. Ia hanya mewarnakan ruang kosong, bukan latar foto, jadi nampak seperti tidak berfungsi'],
    },
  },
  {
    version: '1.16.0',
    notes: {
      en: [
        'ID Photo: choose how many copies you need (at least 1) and A4 or 4R paper. One copy sits in the middle of the page, ready to cut out for a form',
        'ID Photo: new Make PDF and Make photo buttons create the print file straight away, at actual size. Print at 100% / actual size',
      ],
      zh: [
        '证件照：可以自己填要几张（最少 1 张），并选 A4 或 4R 纸。1 张时会放在页面正中，方便剪下来贴申请表',
        '证件照：新增“生成 PDF”和“生成照片”按钮，直接按实际尺寸生成打印文件。打印时请选 100% / 实际大小',
      ],
      ms: [
        'Foto Pasport: pilih bilangan salinan (sekurang-kurangnya 1) dan kertas A4 atau 4R. Satu salinan diletakkan di tengah halaman, sedia untuk digunting bagi borang',
        'Foto Pasport: butang baharu Jana PDF dan Jana foto terus menghasilkan fail cetakan mengikut saiz sebenar. Cetak pada 100% / saiz sebenar',
      ],
    },
  },
  {
    version: '1.15.1',
    notes: {
      en: [
        'Fixed: on some Android phones the camera looked zoomed in. On phones with several back lenses, the browser sometimes opened the telephoto or wide-angle lens; AnyScan now opens the main lens',
        'If the picture still looks zoomed in or bent, tap the new lens button (1/3, 2/3…) at the top of the camera to try the next lens. Your choice is remembered',
        'If a phone sends a sideways camera picture, the whole picture is now shown instead of a cut-out of the middle',
      ],
      zh: [
        '修正：部分 Android 手机打开相机画面太放大。有几个后镜头的手机，浏览器有时会打开长焦或广角镜头；现在会改用主镜头',
        '如果画面还是太大或变形，点相机上方新的镜头按钮（1/3、2/3…）换下一个镜头，会记住你的选择',
        '如果手机传来的是横向画面，现在会显示整个画面，不再只显示中间一块',
      ],
      ms: [
        'Dibaiki: pada sesetengah telefon Android, kamera kelihatan terlalu dizum. Pada telefon dengan beberapa lensa belakang, pelayar kadangkala membuka lensa telefoto atau sudut lebar; AnyScan kini membuka lensa utama',
        'Jika gambar masih kelihatan dizum atau herot, ketik butang lensa baharu (1/3, 2/3…) di atas kamera untuk mencuba lensa seterusnya. Pilihan anda diingati',
        'Jika telefon menghantar gambar kamera secara mendatar, seluruh gambar kini ditunjukkan dan bukan bahagian tengah sahaja',
      ],
    },
  },
  {
    version: '1.15.0',
    released: '2026-11-01T12:31:00Z',
    notes: {
      en: [
        'New in Edit: Remove Watermark — Auto removes light grey or pale watermarks behind the text (like “CONFIDENTIAL” or “COPY”) and evens out the paper; raise the strength for darker ones, and turn on “Also remove coloured marks” for coloured stamps',
        'For other marks, choose Brush and paint over them with your finger: the area is filled in from around it. Undo removes the last stroke, and “Hold for original” compares with the page before',
        'Works on a saved document, a PDF, or pictures from your album, and saves a new copy, so the original is kept. Also in a document’s ⋯ menu',
      ],
      zh: [
        '编辑新增「去水印」：「自动」会去掉文字后面浅灰或淡色的水印（例如「CONFIDENTIAL」「COPY」），顺便把纸张变均匀白；水印较深就调高强度，彩色印章就打开「彩色印记也去掉」',
        '其他水印选「涂抹」，用手指涂满，会用周围的颜色补上。「撤销」可以退回上一笔，「按住看原图」可以对比',
        '可以用在已存的文件、PDF 或相册里的图片，存成新的一份，原文件保留。文件的「⋯」菜单里也有',
      ],
      ms: [
        'Baharu dalam Sunting: Buang Tera Air — Auto membuang tera air kelabu cerah atau pudar di belakang teks (seperti “CONFIDENTIAL” atau “COPY”) dan meratakan warna kertas; naikkan kekuatan untuk yang lebih gelap, dan hidupkan “Buang juga tanda berwarna” untuk cop berwarna',
        'Untuk tanda lain, pilih Berus dan sapu dengan jari: kawasan itu diisi daripada sekelilingnya. Buat asal membuang sapuan terakhir, dan “Tekan untuk asal” membandingkan dengan halaman asal',
        'Berfungsi pada dokumen yang disimpan, PDF atau gambar daripada album, dan disimpan sebagai salinan baharu supaya yang asal dikekalkan. Juga dalam menu ⋯ dokumen',
      ],
    },
  },
  {
    version: '1.14.1',
    released: '2026-10-31T23:51:12Z',
    notes: {
      en: [
        'Scan preview: pinch or double-tap to zoom in and check small text, drag to move around, and swipe left or right to go between pages. Press and hold “Hold for original” to compare with the photo before the filter. The filter in use is shown on the preview',
        'Opening a page of a saved document works the same way: pinch or double-tap to zoom, swipe to change page',
        'Filter and page thumbnails now show the whole page instead of cutting off the sides of wide slides',
        'Fixed: slides or whiteboards that already fill the photo (for example, a slide screenshot) were cropped to the part under the title bar, or to the title bar alone. The whole picture is now kept',
      ],
      zh: [
        '扫描预览：双指或双击放大看清小字，拖动查看各处，左右滑动换页。按住「按住看原图」可以和没加滤镜的原照片对比。预览上会显示目前用的滤镜',
        '打开已存文件的某一页也一样：双指或双击放大，左右滑动换页',
        '滤镜和页面缩图改为显示整页，宽的投影片不会再被切掉两边',
        '修正：已经占满整张照片的投影片或白板（例如投影片截图）会被裁成标题栏下面那块，或只剩标题栏。现在会保留整张',
      ],
      ms: [
        'Pratonton imbasan: cubit atau ketik dua kali untuk zum dan semak teks kecil, seret untuk bergerak, dan leret ke kiri atau kanan untuk tukar halaman. Tekan dan tahan “Tekan untuk asal” untuk banding dengan foto sebelum penapis. Penapis yang digunakan ditunjukkan pada pratonton',
        'Membuka halaman dokumen yang disimpan juga sama: cubit atau ketik dua kali untuk zum, leret untuk tukar halaman',
        'Lakaran kecil penapis dan halaman kini menunjukkan seluruh halaman, tidak lagi memotong tepi slaid yang lebar',
        'Dibaiki: slaid atau papan putih yang sudah memenuhi foto (contohnya tangkapan skrin slaid) dipangkas kepada bahagian di bawah bar tajuk, atau bar tajuk sahaja. Kini seluruh gambar dikekalkan',
      ],
    },
  },
  {
    version: '1.14.0',
    released: '2026-10-31T15:11:19Z',
    notes: {
      en: [
        'New in Scan: Slides — point at the screen in class; with Auto on, a photo is taken each time a new slide appears (rest the phone, no duplicates). Each slide is cropped and cleaned of screen ripples (moiré), then saved as one document you can share as a PDF. If a crop misses part of the screen, fix one slide and tap Crop all',
        'New in Scan: Whiteboard — removes glare, shadows and uneven light so the board is plain white, and keeps marker colours',
        'New in Scan: Mega Scan — photograph a poster, map or blueprint in overlapping parts, in any order; AnyScan joins them into one picture, then you crop and adjust it like any scan',
        'The Whiteboard and Screen filters are also in the scan editor for any page',
      ],
      zh: [
        '扫描新增「PPT 投影片」：上课时对准屏幕，开启「自动」后每换一张投影片就自动拍一张（手机可以放着，不会重复）。每张会自动裁剪、去掉拍屏幕的波纹（摩尔纹），存成一份文件，可以分享成 PDF。如果裁剪漏了一部分，调好一张再点「全部套用」',
        '扫描新增「白板」：去掉反光、阴影和光线不均，白板变纯白，笔的颜色保留',
        '扫描新增「超大扫描」：海报、地图、设计图分几张重叠着拍，顺序随意；AnyScan 会拼成一张，再像一般扫描一样裁剪和调整',
        '「白板」和「屏幕」滤镜也加进了扫描编辑器，每一页都能用',
      ],
      ms: [
        'Baharu dalam Imbas: Slaid — halakan ke skrin dalam kelas; dengan Auto dihidupkan, foto diambil setiap kali slaid baharu muncul (telefon boleh diletakkan, tiada pendua). Setiap slaid dipangkas dan riak skrin (moiré) dibuang, lalu disimpan sebagai satu dokumen yang boleh dikongsi sebagai PDF. Jika pangkasan tertinggal sebahagian skrin, betulkan satu slaid dan ketik Semua sama',
        'Baharu dalam Imbas: Papan Putih — membuang silau, bayang dan cahaya tidak sekata supaya papan putih bersih, dan warna pen dikekalkan',
        'Baharu dalam Imbas: Imbasan Mega — ambil foto poster, peta atau pelan secara bertindih, dalam apa jua susunan; AnyScan mencantumnya menjadi satu gambar, kemudian anda pangkas dan laras seperti imbasan biasa',
        'Penapis Papan Putih dan Skrin juga ada dalam editor imbasan untuk mana-mana halaman',
      ],
    },
  },
  {
    version: '1.13.1',
    released: '2026-10-31T13:22:41Z',
    notes: {
      en: [
        'Long Screenshot from a screen recording is much quicker and more dependable: it no longer slows to a crawl on some phones, and can no longer get stuck',
        'Every frame used is checked to be exactly the right one, so joins line up on the first try',
        'Joining is about 3x faster, for screenshots too',
      ],
      zh: ['长截图的录屏功能快很多也更稳定：在某些手机上不会再变得很慢，也不会再卡住', '每一张用到的画面都会确认是正确的那一张，接缝一次就对准', '拼接速度快了大约 3 倍，截图拼接也一样'],
      ms: [
        'Tangkapan Skrin Panjang daripada rakaman skrin jauh lebih pantas dan boleh diharap: tidak lagi menjadi sangat perlahan pada sesetengah telefon, dan tidak lagi tersekat',
        'Setiap bingkai yang digunakan disemak supaya tepat, jadi sambungan sejajar pada cubaan pertama',
        'Penyambungan kira-kira 3x lebih pantas, untuk tangkapan skrin juga',
      ],
    },
  },
  {
    version: '1.13.0',
    released: '2026-10-31T10:52:07Z',
    notes: {
      en: [
        'Long Screenshot from a screen recording: record your screen while scrolling through a chat, choose the video, and AnyScan picks sharp, overlapping frames and joins them for you',
        'Control Center at the start and end of the recording is left out automatically; the edges and joins can still be adjusted with ▲ / ▼',
        'Works on slower phones too (it just takes a little longer). Text is slightly less crisp than with screenshots, because videos are compressed',
      ],
      zh: ['长截图支持录屏：一边录屏一边滑过对话，选择这段影片，AnyScan 会自动挑出清楚又有重叠的画面并拼好', '录屏开头和结尾的控制中心会自动去掉；边缘和接缝一样可以用 ▲ / ▼ 调整', '较慢的手机也能用（只是会久一点）。因为影片有压缩，字会比截图稍微糊一点'],
      ms: [
        'Tangkapan Skrin Panjang daripada rakaman skrin: rakam skrin sambil menatal sembang, pilih video itu, dan AnyScan memilih bingkai yang jelas dan bertindih lalu menyambungnya untuk anda',
        'Pusat Kawalan di awal dan akhir rakaman ditinggalkan secara automatik; tepi dan sambungan masih boleh dilaraskan dengan ▲ / ▼',
        'Berfungsi pada telefon yang lebih perlahan juga (cuma mengambil masa sedikit lagi). Teks kurang tajam sedikit berbanding tangkapan skrin kerana video dimampatkan',
      ],
    },
  },
  {
    version: '1.12.3',
    released: '2026-10-31T08:53:57Z',
    notes: {
      en: ['Long Screenshot: press and hold ▲ / ▼ to move an edge quickly — it speeds up the longer you hold and stops when you let go. A tap still moves one small step'],
      zh: ['长截图：按住 ▲ / ▼ 就能快速移动边缘——按得越久移动越快，放开就停。点一下还是移动一小格'],
      ms: ['Tangkapan Skrin Panjang: tekan dan tahan ▲ / ▼ untuk menggerakkan tepi dengan pantas — semakin lama ditahan semakin laju, dan berhenti apabila dilepaskan. Ketik sekali masih bergerak satu langkah kecil'],
    },
  },
  {
    version: '1.12.2',
    released: '2026-10-31T08:48:28Z',
    notes: {
      en: [
        'Long Screenshot: every screenshot now has its own ▲ / ▼ for its top and bottom edge (the arrow is the way the edge moves), so each join can be fixed exactly',
        'Better with chat apps like Messenger, WhatsApp and iMessage, including see-through (frosted) headers and input bars, and chats where the same short message ("OK", "👍") appears many times',
        'Adjustments show instantly',
      ],
      zh: ['长截图：现在每张截图的顶部和底部都有自己的 ▲ / ▼（箭头就是边缘移动的方向），每个接缝都可以精确调整', 'Messenger、WhatsApp、iMessage 等聊天截图效果更好，包括半透明（毛玻璃）的标题栏和输入框，以及同一句短讯息（「OK」「👍」）重复出现很多次的对话', '调整后马上显示结果'],
      ms: [
        'Tangkapan Skrin Panjang: setiap tangkapan skrin kini ada ▲ / ▼ sendiri untuk tepi atas dan bawahnya (anak panah ialah arah tepi bergerak), jadi setiap sambungan boleh dibetulkan dengan tepat',
        'Lebih baik untuk aplikasi sembang seperti Messenger, WhatsApp dan iMessage, termasuk pengepala dan bar input lut sinar (kabur), serta sembang dengan mesej pendek yang sama ("OK", "👍") berulang kali',
        'Pelarasan dipaparkan serta-merta',
      ],
    },
  },
  {
    version: '1.12.1',
    released: '2026-10-31T08:36:49Z',
    notes: {
      en: [
        'Long Screenshot: no more input bar or "scroll down" button in the middle of the image — screenshots are now joined in the middle of the content they share, so see-through bars and floating buttons are left out',
        'New Top and Bottom controls to trim the edges of the long image; the input bar at the very bottom is trimmed automatically',
        'Joins are matched to the exact pixel, and screenshots that don\'t overlap are flagged instead of being joined in the wrong place',
      ],
      zh: ['长截图：中间不会再出现输入框或「往下滑」按钮——现在会在两张截图共同内容的中间接合，半透明的底栏和浮动按钮都会被去掉', '新增「顶部」和「底部」调整，可裁切长图的上下边缘；最下面的输入框会自动裁掉', '接缝精确到像素；没有重叠的截图会被标示出来，不会接错位置'],
      ms: [
        'Tangkapan Skrin Panjang: tiada lagi bar input atau butang "tatal ke bawah" di tengah imej — tangkapan skrin kini disambung di tengah kandungan yang dikongsi, jadi bar lut sinar dan butang terapung ditinggalkan',
        'Kawalan Atas dan Bawah baharu untuk memotong tepi imej panjang; bar input di bahagian paling bawah dipotong secara automatik',
        'Sambungan dipadankan tepat ke piksel, dan tangkapan skrin yang tidak bertindih ditandakan dan bukan disambung di tempat yang salah',
      ],
    },
  },
  {
    version: '1.12.0',
    released: '2026-10-31T07:45:07Z',
    notes: {
      en: [
        'New: Long Screenshot — join screenshots taken while scrolling (a chat, an article, a receipt) into one long image (Tools › Scan)',
        'Repeated parts are cut out automatically, and the status bar and tab bar appear only once, even if the clock changed between screenshots',
        'Reorder screenshots, check each join and fine-tune it with ▲ / ▼; save as an image or into AnyScan (then export as PDF)',
      ],
      zh: ['新功能：长截图——把滑动时截的几张图（聊天记录、文章、收据）拼成一张长图（工具 › 扫描）', '会自动去掉重复的部分，状态栏和底部栏只保留一次，就算截图之间时间变了也可以', '可以调整截图顺序、检查每个接缝并用 ▲ / ▼ 微调；可保存为图片或存进 AnyScan（之后可导出 PDF）'],
      ms: [
        'Baharu: Tangkapan Skrin Panjang — sambung tangkapan skrin yang diambil semasa menatal (sembang, artikel, resit) menjadi satu imej panjang (Alatan › Imbas)',
        'Bahagian berulang dibuang secara automatik, dan bar status serta bar tab muncul sekali sahaja, walaupun jam berubah antara tangkapan skrin',
        'Susun semula tangkapan skrin, semak setiap sambungan dan laraskan dengan ▲ / ▼; simpan sebagai imej atau ke AnyScan (kemudian eksport sebagai PDF)',
      ],
    },
  },
  {
    version: '1.11.0',
    released: '2026-10-31T07:30:34Z',
    notes: {
      en: [
        'New: Convert to Excel — turn tables in photos, scans and PDFs into an editable .xlsx (Tools › Convert)',
        'Rows and columns are rebuilt from where the text sits; numbers become real numbers (8.90, 2,100.00 and 6% keep their look), while codes, IC and phone numbers stay as text',
        'Start from the camera, Photos, Files or a document already in AnyScan; preview the table before saving, one sheet per page or all in one',
        'PDFs use their own text; pictures are read on your phone with OCR, even slightly tilted photos and tables with grid lines',
      ],
      zh: ['新功能：转 Excel——把照片、扫描件和 PDF 里的表格转成可编辑的 .xlsx（工具 › 转换）', '会根据文字位置重建行和列；数字变成真正的数值（8.90、2,100.00、6% 保持原来的样子），编号、IC 和电话号码保持文字', '可以拍照、从相册、文件或 AnyScan 里的文件开始；保存前可以预览表格，每页一个工作表或全部放一起', 'PDF 直接用里面的文字；图片会在手机上用 OCR 识别，稍微歪的照片和有格线的表格也可以'],
      ms: [
        'Baharu: Tukar ke Excel — tukar jadual dalam foto, imbasan dan PDF kepada .xlsx yang boleh diedit (Alatan › Tukar)',
        'Baris dan lajur dibina semula daripada kedudukan teks; nombor menjadi nombor sebenar (8.90, 2,100.00 dan 6% kekal rupanya), manakala kod, nombor IC dan telefon kekal sebagai teks',
        'Mula daripada kamera, Foto, Fail atau dokumen dalam AnyScan; pratonton jadual sebelum menyimpan, satu helaian setiap halaman atau semua dalam satu',
        'PDF menggunakan teksnya sendiri; gambar dibaca di telefon dengan OCR, termasuk foto yang sedikit senget dan jadual bergaris',
      ],
    },
  },
  {
    version: '1.10.1',
    released: '2026-10-31T07:19:17Z',
    notes: {
      en: ['"Scan to Word" is now called "To Text" (it still saves as text or Word)'],
      zh: ['「扫描转 Word」改名为「转文字」（一样可以保存为文字或 Word）'],
      ms: ['"Imbas ke Word" kini dipanggil "Ke Teks" (masih boleh disimpan sebagai teks atau Word)'],
    },
  },
  {
    version: '1.10.0',
    released: '2026-10-31T05:38:26Z',
    notes: {
      en: [
        'New: PDF to Word — editable text with headings and paragraphs kept, or "Exact look" with every page as a picture. Scanned pages are read with OCR',
        'New: PDF to PowerPoint — one slide per page that looks exactly like the PDF, or editable text boxes in the same places',
        'Both are in Tools › Convert and work on your phone; the file never leaves it',
        'New tools now show a NEW badge until you try them',
        '"To Word" is now called "Scan to Word"',
      ],
      zh: ['新功能：PDF 转 Word——可编辑文字（保留标题和段落），或「保持原样」把每页作为图片放进去。扫描的页面会用 OCR 识别', '新功能：PDF 转 PPT——每页一张幻灯片，和 PDF 一模一样；或变成同样位置的可编辑文本框', '两个都在「工具 › 转换」，全部在手机上完成，文件不会上传', '新工具会显示「新」标记，用过一次后消失', '「转 Word」改名为「扫描转 Word」'],
      ms: [
        'Baharu: PDF ke Word — teks boleh edit dengan tajuk dan perenggan dikekalkan, atau "Rupa asal" dengan setiap halaman sebagai gambar. Halaman imbasan dibaca dengan OCR',
        'Baharu: PDF ke PowerPoint — satu slaid setiap halaman yang sama seperti PDF, atau kotak teks boleh edit di tempat yang sama',
        'Kedua-duanya dalam Alatan › Tukar dan berjalan di telefon anda; fail tidak pernah keluar',
        'Alatan baharu kini menunjukkan lencana BAHARU sehingga anda mencubanya',
        '"Ke Word" kini dipanggil "Imbas ke Word"',
      ],
    },
  },
  {
    version: '1.9.1',
    released: '2026-10-31T04:24:36Z',
    notes: {
      en: ['Watermark: new "Two corners" style — slanted text across the top-left and bottom-right corners of the card (or top-right and bottom-left), half on the card and half on the paper, the way people mark IC copies'],
      zh: ['水印：新增「对角」款式——斜写的字跨过证件的左上角和右下角（或右上角和左下角），一半在证件上、一半在纸上，就像大家在 IC 复印件上写的那样'],
      ms: ['Tera air: gaya baharu "Dua penjuru" — teks condong merentasi penjuru atas kiri dan bawah kanan kad (atau atas kanan dan bawah kiri), separuh pada kad dan separuh pada kertas, seperti yang biasa ditulis pada salinan IC'],
    },
  },
  {
    version: '1.9.0',
    released: '2026-10-31T04:10:33Z',
    notes: {
      en: [
        'Watermark: 5 styles to choose from, each previewed on your own page — Diagonal, Across lines, Corner, Stamp and Repeat',
        'Finds the ID card or photo on the page and puts the watermark only on it (front and back each get their own); switch to "Whole page" any time',
        'Corner and Stamp: pick top-left, top-right, bottom-left, bottom-right (or centre for Stamp) and the angle',
        "Optional second line with today's date; your style and settings are remembered",
      ],
      zh: ['水印：5 种款式可选，并直接用你的页面预览——斜跨、斜线、角落、印章、平铺', '会自动找到页面上的证件或照片，只把水印放在上面（正反面各放一个）；也可随时改成「整页」', '角落和印章可选左上、右上、左下、右下（印章还可放中间），并可调角度', '可加第二行今天的日期；款式和设置会记住'],
      ms: [
        'Tera air: 5 gaya untuk dipilih, setiap satu dipratonton pada halaman anda — Pepenjuru, Garisan silang, Penjuru, Cop dan Berulang',
        'Mengesan kad pengenalan atau foto pada halaman dan meletakkan tera air hanya padanya (depan dan belakang masing-masing); tukar ke "Seluruh halaman" bila-bila masa',
        'Penjuru dan Cop: pilih atas kiri, atas kanan, bawah kiri, bawah kanan (atau tengah untuk Cop) dan sudut',
        'Baris kedua pilihan dengan tarikh hari ini; gaya dan tetapan anda diingati',
      ],
    },
  },
  {
    version: '1.8.1',
    released: '2026-10-31T02:37:43Z',
    notes: {
      en: [
        'Batch select: tap "Select" in Documents, then tap files, or slide your finger along the checkboxes to pick many at once (the list scrolls when you reach the edge; slide back to undo)',
        'Select all / Deselect all, then Move to album, Merge or Delete in one go',
        'Long-press a file → "Select" to start selecting from it',
        'Recycle Bin: select several items to restore or delete them together',
      ],
      zh: ['批量选择：在文件页点「选择」，再点文件；或手指按住勾选框上下滑动，一次选很多个（滑到边缘会自动滚动，往回滑可取消）', '可一键全选/取消全选，然后一起移到相册、合并或删除', '按住文件 →「选择」，从这个文件开始多选', '回收站也能多选，一次恢复或永久删除多个项目'],
      ms: [
        'Pilih berkelompok: ketik "Pilih" dalam Dokumen, kemudian ketik fail, atau leret jari sepanjang kotak semak untuk memilih banyak sekaligus (senarai menatal apabila sampai ke tepi; leret balik untuk batal)',
        'Pilih semua / Nyahpilih semua, kemudian Pindah ke album, Gabung atau Padam sekali gus',
        'Tekan lama fail → "Pilih" untuk mula memilih dari fail itu',
        'Tong Kitar Semula: pilih beberapa item untuk dipulihkan atau dipadam bersama',
      ],
    },
  },
  {
    version: '1.8.0',
    released: '2026-10-31T01:38:32Z',
    notes: {
      en: [
        'Swipe a file left for Rename, Album and Delete; long-press for more (Open, Move to album, Share, Duplicate…) — on Home and in Documents',
        'Albums in Documents: create albums (Receipts, Work, Photos…), move files in, rename or delete albums',
        'Recycle Bin: deleted files and albums are kept for 30 days and can be restored, then removed automatically. Delete shows an Undo button',
      ],
      zh: ['文件向左滑可重命名、移到相册、删除；按住可看更多选项（打开、移到相册、分享、复制…），首页和文件页都可以', '文件页新增相册：可建立相册（收据、工作、照片…），把文件移进去，相册可改名或删除', '回收站：删除的文件和相册会保留 30 天，可随时恢复，30 天后自动清除。删除后会出现「撤销」按钮'],
      ms: [
        'Leret fail ke kiri untuk Namakan semula, Album dan Padam; tekan lama untuk lagi (Buka, Pindah ke album, Kongsi, Salin…) — di Utama dan Dokumen',
        'Album dalam Dokumen: cipta album (Resit, Kerja, Foto…), pindahkan fail, namakan semula atau padam album',
        'Tong Kitar Semula: fail dan album yang dipadam disimpan 30 hari dan boleh dipulihkan, kemudian dibuang secara automatik. Padam menunjukkan butang Buat asal',
      ],
    },
  },
  {
    version: '1.7.2',
    released: '2026-10-31T00:47:03Z',
    notes: {
      en: ['Timestamp: turn the time & info off to put only your watermarks on the photo (quick "Time on/off" button in the camera; saved with combinations)'],
      zh: ['时间水印：可关闭时间与信息，照片上只保留你的水印（相机里有「时间：开/关」快捷按钮，也会保存在组合里）'],
      ms: ['Cap masa: matikan masa & maklumat untuk letak hanya tera air anda pada foto (butang pantas "Masa: on/off" dalam kamera; disimpan bersama gabungan)'],
    },
  },
  {
    version: '1.7.1',
    released: '2026-10-30T22:48:43Z',
    notes: {
      en: ['Fixed: on some iPhones (e.g. iPhone 17 Pro Max) the page was taller than the screen and the bottom tab bar was only visible after scrolling down'],
      zh: ['修复：部分 iPhone（例如 iPhone 17 Pro Max）页面比屏幕高，底部导航栏要往下滑才看得到'],
      ms: ['Dibaiki: pada sesetengah iPhone (cth. iPhone 17 Pro Max) halaman lebih tinggi daripada skrin dan bar tab bawah hanya kelihatan selepas menatal ke bawah'],
    },
  },
  {
    version: '1.7.0',
    released: '2026-10-30T21:59:42Z',
    notes: {
      en: [
        'Timestamp: keep as many watermarks as you like (company, client, personal…), each with its own text, logo, position and size',
        'Use several watermarks on one photo',
        'Combinations: save a date template + info settings + watermarks under a name, and switch between them with one tap in the camera',
        'Editing a watermark updates every combination that uses it',
      ],
      zh: ['时间水印：可建立多个水印（公司、客户、个人…），各有自己的文字、Logo、位置和大小', '一张照片可同时使用多个水印', '组合：把日期模板、信息设置和水印存成一个命名组合，在相机里一点就能切换', '修改一个水印，所有用到它的组合都会一起更新'],
      ms: [
        'Cap masa: simpan seberapa banyak tera air (syarikat, pelanggan, peribadi…), setiap satu dengan teks, logo, kedudukan dan saiz sendiri',
        'Guna beberapa tera air pada satu foto',
        'Gabungan: simpan templat tarikh + tetapan maklumat + tera air di bawah satu nama, dan tukar dengan satu ketikan dalam kamera',
        'Menyunting tera air mengemas kini setiap gabungan yang menggunakannya',
      ],
    },
  },
  {
    version: '1.6.1',
    released: '2026-10-30T21:27:13Z',
    notes: {
      en: [
        'Timestamp: the time/info group and your watermark (logo + text) now each have their own position and size',
        'Six positions to choose from: top or bottom, left, centre or right',
      ],
      zh: ['时间水印：时间信息和你的水印（Logo + 文字）分开，各自调整位置和大小', '可选 6 个位置：上方或下方的左、中、右'],
      ms: ['Cap masa: kumpulan masa/maklumat dan tera air anda (logo + teks) kini mempunyai kedudukan dan saiz sendiri', 'Enam kedudukan untuk dipilih: atas atau bawah, kiri, tengah atau kanan'],
    },
  },
  {
    version: '1.6.0',
    released: '2026-10-30T21:16:24Z',
    notes: {
      en: [
        'Camera zoom: pinch on the preview or tap 1× / 2× / 3×; the photo is exactly what you see',
        'Grid lines and a self-timer (3 s / 10 s) in the camera',
        'Auto-capture in Scan mode: takes the photo by itself once the page outline turns green',
        'Timestamp: separate Logo size slider (up to 4×)',
      ],
      zh: ['相机缩放：在画面上双指缩放，或点 1× / 2× / 3×；拍到的就是画面上看到的', '相机新增网格线和定时拍照（3 秒 / 10 秒）', '扫描模式新增「自动拍」：文件框变绿后会自动拍照', '时间水印：可单独调整 Logo 大小（最大 4 倍）'],
      ms: [
        'Zum kamera: cubit pada pratonton atau tekan 1× / 2× / 3×; foto sama seperti yang anda lihat',
        'Garis grid dan pemasa (3 s / 10 s) dalam kamera',
        'Ambil automatik dalam mod Imbas: foto diambil sendiri apabila bingkai halaman bertukar hijau',
        'Cap masa: gelangsar Saiz logo berasingan (sehingga 4×)',
      ],
    },
  },
  {
    version: '1.5.2',
    released: '2026-10-30T21:09:11Z',
    notes: {
      en: ['Update dates are now shown in your phone\'s time zone, with the time of release'],
      zh: ['更新记录的日期改为按手机所在时区显示，并加上发布时间'],
      ms: ['Tarikh kemas kini kini dipaparkan mengikut zon waktu telefon anda, bersama masa keluaran'],
    },
  },
  {
    version: '1.5.1',
    released: '2026-10-30T21:07:32Z',
    notes: {
      en: [
        'Steadier scan outline: no more flicker or jumping; it glides smoothly and turns green when the page is locked',
        'Smoother camera preview (page detection now runs in the background)',
        'More accurate page edges on light tables and with uneven lighting',
      ],
      zh: ['扫描框更稳定：不再闪烁跳动，移动顺滑，对准文件后会变成绿色', '相机预览更流畅（文件识别改在后台进行）', '浅色桌面和光线不均时，文件边缘识别更准确'],
      ms: [
        'Bingkai imbasan lebih stabil: tiada lagi berkelip atau melompat; bergerak lancar dan bertukar hijau apabila halaman dikunci',
        'Pratonton kamera lebih lancar (pengesanan halaman kini berjalan di latar belakang)',
        'Tepi halaman lebih tepat di atas meja cerah dan dalam pencahayaan tidak sekata',
      ],
    },
  },
  {
    version: '1.5.0',
    released: '2026-10-30T20:47:42Z',
    notes: {
      en: [
        'Timestamp camera: see the watermark live on the camera, with a ticking clock, location and GPS coordinates',
        'Edit the watermark right in the camera, and save your own named templates (e.g. "Site check", "Clock in")',
        'Favorites on Home: pin up to 7 tools you use most (tap Edit)',
      ],
      zh: ['时间水印相机：拍照前就能在画面上看到水印，时间实时跳动，并显示地点和经纬度', '可在相机里直接修改水印，并保存成自己命名的模板（例如"巡店""打卡"）', '首页「常用」：最多固定 7 个常用功能（点「编辑」）'],
      ms: [
        'Kamera cap masa: lihat tera air secara langsung pada kamera, dengan jam berdetik, lokasi dan koordinat GPS',
        'Sunting tera air terus dalam kamera, dan simpan templat bernama anda sendiri (cth. "Semakan tapak", "Daftar masuk")',
        'Kegemaran di Utama: sematkan sehingga 7 alatan yang paling kerap digunakan (tekan Sunting)',
      ],
    },
  },
  {
    version: '1.4.0',
    released: '2026-10-30T15:52:38Z',
    notes: {
      en: [
        'Timestamp templates: Time & Location, On-Site, Clock-In, Digital Clock and Classic',
        'Add your own watermark to timestamps: company name and logo',
        'Location from your phone, plus a note line; 12/24-hour, position and size',
      ],
      zh: ['时间水印模板：时间地点、现场、打卡、电子钟、经典', '可在时间水印加上自己的水印：公司名和 Logo', '可用手机定位填地点，并加备注；支持 12/24 小时制、位置和大小调整'],
      ms: [
        'Templat cap masa: Masa & Lokasi, Di Tapak, Daftar Masuk, Jam Digital dan Klasik',
        'Tambah tera air anda sendiri pada cap masa: nama syarikat dan logo',
        'Lokasi dari telefon anda, serta baris catatan; 12/24 jam, kedudukan dan saiz',
      ],
    },
  },
  {
    version: '1.3.1',
    released: '2026-10-30T15:46:51Z',
    notes: {
      en: ['Fixed: AnyScan now opens without internet after your first visit (it could get stuck on the splash screen)'],
      zh: ['修复：首次打开后，没有网络也能正常打开 AnyScan（之前可能会卡在启动画面）'],
      ms: ['Dibaiki: AnyScan kini boleh dibuka tanpa internet selepas lawatan pertama (sebelum ini boleh tersekat di skrin pembuka)'],
    },
  },
  {
    version: '1.3.0',
    released: '2026-10-30T14:36:04Z',
    notes: {
      en: [
        'New in-app camera: live preview that outlines the page as you aim',
        'Single or Batch shooting: take many pages in a row, then edit them together',
        'Swipe or tap the mode strip to switch: Extract Text, ID Card, Scan, To Word, QR Code, ID Photo, Timestamp',
        'ID Card mode guides you through the front and back',
        'Flip camera, flash (where supported), and the system camera for full-resolution photos',
      ],
      zh: [
        '全新内置相机：实时预览，对准时自动框出文件边缘',
        '单张或多张连拍：一次拍多页，再一起编辑',
        '左右滑动或点选下方模式：提取文字、证件扫描、扫描、转 Word、二维码、证件照、时间水印',
        '证件模式会引导你依次拍正面和反面',
        '可切换前后镜头、闪光灯（支持的设备），也可改用系统相机拍全分辨率照片',
      ],
      ms: [
        'Kamera dalam aplikasi baharu: pratonton langsung yang menandakan tepi halaman semasa anda menghala',
        'Ambil Tunggal atau Kelompok: ambil banyak halaman berturut-turut, kemudian sunting bersama',
        'Leret atau tekan jalur mod untuk bertukar: Ekstrak Teks, Kad Pengenalan, Imbas, Ke Word, Kod QR, Foto Pasport, Cap Masa',
        'Mod Kad Pengenalan membimbing anda mengambil bahagian depan dan belakang',
        'Tukar kamera, lampu kilat (jika disokong), dan kamera sistem untuk foto resolusi penuh',
      ],
    },
  },
  {
    version: '1.2.0',
    released: '2026-10-30T13:29:59Z',
    notes: {
      en: [
        'Smarter Smart Scan: much better at finding the page edges on light tables, coloured ID cards, rotated paper and patterned backgrounds',
        'Appearance like our other apps: Match system / Light / Dark, with 4 light themes (Classic, Paper, Mint, Lavender) and 4 dark themes (Midnight, OLED Black, Slate, Grape)',
        "What's New, update history and an \"Update available\" prompt",
        'Storage details: see how much space AnyScan uses and how much your phone allows',
        'New launch splash screen',
        'Choose your language the first time you open AnyScan (English by default)',
      ],
      zh: [
        '智能扫描更准：浅色桌面、彩色证件、斜放的纸张和花纹背景都能更准确地找到边缘',
        '外观与我们其他 App 一致：跟随系统 / 浅色 / 深色，另有 4 种浅色主题（经典、纸张、薄荷、薰衣草）和 4 种深色主题（午夜、纯黑 OLED、石板、葡萄）',
        '新增"新功能介绍"、更新记录和"有新版本"提示',
        '存储空间详情：查看 AnyScan 已用多少、你的手机允许用多少',
        '全新启动画面',
        '首次打开时可选择语言（默认英文）',
      ],
      ms: [
        'Imbas Pintar lebih bijak: lebih tepat mengesan tepi halaman di atas meja cerah, kad pengenalan berwarna, kertas senget dan latar bercorak',
        'Paparan seperti aplikasi kami yang lain: Ikut sistem / Cerah / Gelap, dengan 4 tema cerah (Klasik, Kertas, Pudina, Lavender) dan 4 tema gelap (Tengah Malam, Hitam OLED, Batu Loh, Anggur)',
        'Apa Yang Baharu, sejarah kemas kini dan gesaan "Kemas kini tersedia"',
        'Butiran storan: lihat ruang yang digunakan AnyScan dan had telefon anda',
        'Skrin pembuka baharu',
        'Pilih bahasa kali pertama anda membuka AnyScan (Bahasa Inggeris secara lalai)',
      ],
    },
  },
  {
    version: '1.1.0',
    released: '2026-10-30T13:19:20Z',
    notes: {
      en: ['Redesigned bottom tab bar with evenly spaced tabs', '"Me" is now "Settings"', 'Share AnyScan with friends using a QR code or link'],
      zh: ['重新设计底部导航栏，按钮间距平均', '"我的"改为"设置"', '可用二维码或链接把 AnyScan 分享给朋友'],
      ms: ['Bar tab bawah direka semula dengan jarak sekata', '"Saya" kini "Tetapan"', 'Kongsi AnyScan dengan rakan melalui kod QR atau pautan'],
    },
  },
  {
    version: '1.0.0',
    released: '2026-10-30T12:53:01Z',
    notes: {
      en: [
        'First release: Smart Scan with edge detection and filters, ID Card, ID Photo, Timestamp',
        'Extract Text (OCR) in English, Malay and Chinese, export to Word',
        'Scan and create QR codes',
        'PDF tools: password lock, compress, merge, extract, reorder, sign, watermark, print',
        'English, 简体中文 and Bahasa Melayu',
      ],
      zh: ['首个版本：智能扫描（自动找边、滤镜）、证件扫描、证件照、时间水印', '提取文字（英文、马来文、中文），可转 Word', '扫描和生成二维码', 'PDF 工具：加密码、压缩、合并、提取、排序、签名、水印、打印', '支持 English、简体中文、Bahasa Melayu'],
      ms: [
        'Keluaran pertama: Imbas Pintar dengan pengesanan tepi dan penapis, Kad Pengenalan, Foto Pasport, Cap Masa',
        'Ekstrak Teks (OCR) dalam bahasa Inggeris, Melayu dan Cina, eksport ke Word',
        'Imbas dan cipta kod QR',
        'Alatan PDF: kunci kata laluan, mampat, gabung, ekstrak, susun, tandatangan, tera air, cetak',
        'English, 简体中文 dan Bahasa Melayu',
      ],
    },
  },
]

export const APP_VERSION = __APP_VERSION__

/** When a release went out, in the phone's own time zone and date format. */
export function releaseTime(r: Release, lang: Lang): string {
  const d = new Date(r.released ?? __BUILD_TIME__)
  const locale = lang === 'zh' ? 'zh-CN' : lang === 'ms' ? 'ms-MY' : 'en-GB'
  return d.toLocaleString(locale, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

/** Compares dotted versions numerically: negative if a < b. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (d) return d
  }
  return 0
}
