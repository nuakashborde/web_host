/*
	Every video on the music page. The page orders them by popularity (YouTube views plus
	Instagram likes x10), mixing vertical and horizontal, so the order here doesn't matter.

	title   shown when hovering a video and in the player
	shape   "v" = vertical (9:16: Shorts, Reels, TikToks), "h" = horizontal (16:9)
	yt      YouTube video ID (the part after watch?v= or /shorts/), if it's on YouTube
	ig      Instagram reel code (the part after /reel/), if it's on Instagram
	play    which player opens on click: "yt" (default when there's a YouTube copy) or "ig"
	thumb   optional image to use instead of YouTube's thumbnail (Instagram covers are in thumbs/)
	stats   numbers shown on hover and in the player, per platform: yt, ig, tt (TikTok), fb (Facebook).
	        Each can have views and/or likes, e.g. "tt": {"views": 1200, "likes": 80}

	Numbers were collected Dec 12, 2026: YouTube views and Instagram likes.
	To add a video, copy a line anywhere in the list and change the values.
*/
window.VIDEOS = [
	{"title": "Dil Chahta Hai jam with Malhaar", "shape": "v", "ig": "DgpHg6uBHEi", "play": "ig", "thumb": "thumbs/ig-DgpHg6uBHEi.jpg", "stats": {"ig": {"likes": 83}}},
	{"title": "From the Start (feat. Katie)", "shape": "v", "yt": "J4tAmER3tdU", "stats": {"yt": {"views": 12}, "ig": {"likes": 59}}, "ig": "DgGxJVURO55", "thumb": "thumbs/ig-DgGxJVURO55.jpg"},
	{"title": "Mere Sapno Ki Rani (feat. Baab)", "shape": "v", "yt": "8k2yxFcBa6E", "stats": {"yt": {"views": 108}, "ig": {"likes": 20}}, "ig": "Df6oRvLp778", "thumb": "thumbs/ig-Df6oRvLp778.jpg"},
	{"title": "Sara Sara Saara Kathu / Main Koi Aisa Geet Gaon (feat. Vaijayanthi)", "shape": "v", "yt": "M2jNHpOW_fc", "stats": {"yt": {"views": 185}, "ig": {"likes": 64}}, "ig": "DfxlTp4Jswn", "thumb": "thumbs/ig-DfxlTp4Jswn.jpg"},
	{"title": "Medley with Nitin Karandikar (part 1)", "shape": "v", "ig": "DfhiwWHyJHL", "play": "ig", "thumb": "thumbs/ig-DfhiwWHyJHL.jpg", "stats": {}},
	{"title": "Jam session with Nitin Karandikar", "shape": "v", "ig": "Dfd9DzZTl09", "play": "ig", "thumb": "thumbs/ig-Dfd9DzZTl09.jpg", "stats": {"ig": {"likes": 65}}},
	{"title": "Kuch to Hua Hai (feat. Pareen)", "shape": "v", "yt": "NKs7pD7H2nA", "stats": {"yt": {"views": 57}, "ig": {"likes": 106}}, "ig": "DfNPb86JBK_", "thumb": "thumbs/ig-DfNPb86JBK_.jpg", "play": "ig"},
	{"title": "Almost Is Never Enough feat. Kavya Verma", "shape": "v", "ig": "Dex_TkFJDmZ", "play": "ig", "thumb": "thumbs/ig-Dex_TkFJDmZ.jpg", "stats": {"ig": {"likes": 40}}},
	{"title": "Everything is Romantic - Dancing Through Life", "shape": "h", "yt": "A6QXygHJieE", "stats": {"yt": {"views": 30}}},
	{"title": "Everything is Romantic - Papageno Papagena", "shape": "h", "yt": "v_tt50L0tls", "stats": {"yt": {"views": 19}}},
	{"title": "Goonj - Kal Ho Naa Ho", "shape": "h", "yt": "kw0kQBdkTPY", "stats": {"yt": {"views": 103}}},
	{"title": "Goonj - Mitwa", "shape": "h", "yt": "FKDPGJOLnNU", "stats": {"yt": {"views": 47}}},
	{"title": "Goonj - Kiska Rasta Dehke", "shape": "h", "yt": "H7eOeiFE7Fw", "stats": {"yt": {"views": 17}}},
	{"title": "Goonj - Tumhari Meri Baatein", "shape": "h", "yt": "KhPMdxv_unc", "stats": {"yt": {"views": 11}}},
	{"title": "Goonj - Ye Shaam Mastani", "shape": "h", "yt": "CnxTidB2Jv4", "stats": {"yt": {"views": 10}}},
	{"title": "Goonj - Tere Bina", "shape": "h", "yt": "AVGxyUuqgys", "stats": {"yt": {"views": 12}}},
	{"title": "Kal Ho Naa Ho (excerpt), Goonj concert", "shape": "v", "ig": "DeQyNHopg_R", "play": "ig", "thumb": "thumbs/ig-DeQyNHopg_R.jpg", "stats": {"ig": {"likes": 166}}},
	{"title": "Mitwa - Live from LAX", "shape": "v", "yt": "iOPorvx3FK4", "stats": {"yt": {"views": 14}, "ig": {"likes": 47}}, "ig": "DeHctlHp4Au", "thumb": "thumbs/ig-DeHctlHp4Au.jpg"},
	{"title": "Goonj - Ending", "shape": "v", "yt": "DPSd-42wSF0", "stats": {"yt": {"views": 14}}},
	{"title": "SF Indian Music Project, sold-out show", "shape": "v", "ig": "DdzrAyayO7T", "play": "ig", "thumb": "thumbs/ig-DdzrAyayO7T.jpg", "stats": {"ig": {"likes": 71}}},
	{"title": "Don't Know Why feat. Isa", "shape": "v", "yt": "0s1W3xTNuCY", "stats": {"yt": {"views": 117}}},
	{"title": "Kahin Toh Hogi Woh / Teri Aahatein (feat. Vivek)", "shape": "h", "yt": "F6W8b_WUWMs", "stats": {"yt": {"views": 30}}},
	{"title": "Golden (from KPop Demon Hunters) feat. Alice and Alex", "shape": "v", "yt": "oGgxZhTvjD8", "stats": {"yt": {"views": 1200}}},
	{"title": "O (Fly On) - Coldplay", "shape": "h", "yt": "-c3ooyDMrps", "stats": {"yt": {"views": 17}}},
	{"title": "I Wish You Love (by Laufey) featuring Jamie", "shape": "v", "yt": "0YQ9EwZOQRQ", "stats": {"yt": {"views": 31}}},
	{"title": "Janam Janam (feat. Anushka)", "shape": "h", "yt": "m-AgYIJaT3M", "stats": {"yt": {"views": 7}}},
	{"title": "Airport Piano - \"Havana\"", "shape": "v", "yt": "2mXiXpp7YIE", "stats": {"yt": {"views": 1300}}},
	{"title": "Pehli Nazar Mein", "shape": "h", "yt": "xgv8lf-fHMc", "stats": {"yt": {"views": 126}}},
	{"title": "Tujhe Dekha To (feat. Baab)", "shape": "h", "yt": "E3-rmpj9GoM", "stats": {"yt": {"views": 25}}},
	{"title": "Iktara (feat. Anushka)", "shape": "h", "yt": "lfWdrfHQ4zY", "stats": {"yt": {"views": 74}}},
	{"title": "Last Christmas x Channa Mereya (feat. Ramish)", "shape": "h", "yt": "htznitkhKGA", "stats": {"yt": {"views": 37}}},
	{"title": "Bach In The Subways - Classical (European) Music", "shape": "v", "yt": "5u99mAJ9mXs", "stats": {"yt": {"views": 583}}},
	{"title": "Skyfall feat. Alice", "shape": "h", "yt": "qd5f4rjjeuY", "stats": {"yt": {"views": 12}}},
	{"title": "Can't Help Falling In Love feat. Clive and Taylor", "shape": "h", "yt": "0lnjsr5iC34", "stats": {"yt": {"views": 15}}},
	{"title": "Chandelier feat. Brianna", "shape": "h", "yt": "5NCU-eR-myc", "stats": {"yt": {"views": 4}}},
	{"title": "champagne problems", "shape": "h", "yt": "llenGvltT-Y", "stats": {"yt": {"views": 12}}},
	{"title": "Papa Kehte Hain", "shape": "h", "yt": "LzEEkML8b2Y", "stats": {"yt": {"views": 19}}},
	{"title": "Love Song feat. Nadia | Live from ORD Airport", "shape": "h", "yt": "6q9f_IhiHZI", "stats": {"yt": {"views": 170}}},
	{"title": "kashi x cammi sf marathon - part 2", "shape": "h", "yt": "gKOMlVfj-oI", "stats": {"yt": {"views": 11}}},
	{"title": "kashi x cammi marathon set - part 1", "shape": "h", "yt": "M73OrqtDUXg", "stats": {"yt": {"views": 17}}},
	{"title": "Kal Ho Naa Ho feat. Rami", "shape": "h", "yt": "jEH5l-kUJsM", "stats": {"yt": {"views": 72}}},
	{"title": "Tum Se Hi - Broke Studio", "shape": "h", "yt": "cv5mKOL8R0U", "stats": {"yt": {"views": 53}}},
	{"title": "Pee Loon - Open Mic", "shape": "h", "yt": "szbo0lB88cg", "stats": {"yt": {"views": 39}}},
	{"title": "Perfect - Live from Flower Piano", "shape": "h", "yt": "Qg9479uCl2E", "stats": {"yt": {"views": 72}}},
	{"title": "Haven't Met You Yet", "shape": "h", "yt": "UcgNZ7ihWE0", "stats": {"yt": {"views": 55}}},
	{"title": "Agar Tum Saath Ho", "shape": "h", "yt": "l3PDc70ayDI", "stats": {"yt": {"views": 179}}},
	{"title": "Hum Tum", "shape": "h", "yt": "JWfbSK7IFUc", "stats": {"yt": {"views": 345}}},
	{"title": "Main Shayar To Nahin", "shape": "h", "yt": "IJwKUu45UPw", "stats": {"yt": {"views": 50}}},
	{"title": "Kuch Kuch Hota Hai", "shape": "h", "yt": "3gS_3wciBi8", "stats": {"yt": {"views": 62}}},
	{"title": "Someone Like You (Airport Version)", "shape": "h", "yt": "S_5cn9JI7VU", "stats": {"yt": {"views": 75}}},
	{"title": "Main Agar Kahoon - Open Mic", "shape": "h", "yt": "ECr8q7Kmzms", "stats": {"yt": {"views": 50}}},
	{"title": "Mitwa Live Take 1", "shape": "h", "yt": "45GJw1sICS0", "stats": {"yt": {"views": 121}}},
	{"title": "Ajab Si (feat. Ritam)", "shape": "h", "yt": "BFEACYCbZF0", "stats": {"yt": {"views": 79}}},
	{"title": "Another Day of Sun", "shape": "h", "yt": "JiKrJDe1I1k", "stats": {"yt": {"views": 43}}},
	{"title": "Tere Bina Intro - Slowed Down + Beatbox", "shape": "h", "yt": "H3njt6fxUaM", "stats": {"yt": {"views": 13}}},
	{"title": "Tere Bina (Guru) Live", "shape": "h", "yt": "RPK5le8PLMY", "stats": {"yt": {"views": 152}}},
	{"title": "O Saathi Re", "shape": "h", "yt": "a3lQWWLzBOw", "stats": {"yt": {"views": 12}}},
	{"title": "December 6, 2024", "shape": "v", "yt": "09epVYbg3Q0", "stats": {"yt": {"views": 50}}},
	{"title": "Tumhi Dekho Naa", "shape": "h", "yt": "qIU_Df4dM3Q", "stats": {"yt": {"views": 152}}},
	{"title": "Tere Mere Milan Ki Yeh Rehna", "shape": "h", "yt": "DbJmMFQrUWU", "stats": {"yt": {"views": 30}}},
	{"title": "pehla nasha", "shape": "h", "yt": "fBCy-hMTiyg", "stats": {"yt": {"views": 29}}},
	{"title": "Main Agar Kahoon", "shape": "h", "yt": "UA_OCtzIXmY", "stats": {"yt": {"views": 33}}},
	{"title": "tum hi ho live", "shape": "h", "yt": "sUU_hEgzStM", "stats": {"yt": {"views": 15}}},
	{"title": "Tum Se Hi", "shape": "h", "yt": "h8jf6A7EGoU", "stats": {"yt": {"views": 13}}},
	{"title": "Aap Ki Ankhon Main Kuch", "shape": "h", "yt": "cbvWh44ZpDs", "stats": {"yt": {"views": 112}}},
	{"title": "Maneater", "shape": "h", "yt": "mFkBLaLWZu8", "stats": {"yt": {"views": 16}}},
	{"title": "Pal Pal Dil Ke Paas", "shape": "h", "yt": "3r6bD9ZfsRM", "stats": {"yt": {"views": 89}}}
];
