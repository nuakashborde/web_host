/*
	Every picture on the pictures page. These are templates: replace them with real photos.

	title   shown in the viewer (and as a tooltip)
	date    "YYYY-MM-DD"; pictures are shown newest first
	tags    any words you like; every tag used here becomes a filter button at the top
	w, h    the photo's width and height in pixels (only the ratio matters), so the layout
	        doesn't jump around while images load
	note    optional longer caption for the viewer

	Where the image comes from: give ONE of these.
	src     a path or full URL. Works for every hosting option:
	          - on this website:  "photos/2026-sf-sunset.jpg"  (put the file in pictures/photos/)
	          - a NAS or any server: "https://photos.example.com/sf-sunset.jpg"
	            (the NAS has to be reachable from the internet over https, e.g. a public share link)
	thumb   optional smaller version of src for the grid (loads faster); src is used in the viewer
	drive   a Google Drive file ID (the long ID in the file's share link). The file must be shared
	        as "Anyone with the link". The page turns it into an image link for you.

	Leave out src and drive (as these templates do) to show a placeholder.
*/
window.PHOTOS = [
	{ title: "Sunset over Twin Peaks", date: "2026-11-30", tags: ["sf", "nature"], w: 3, h: 2 },
	{ title: "Muni at the hairball", date: "2026-11-18", tags: ["sf", "streets"], w: 2, h: 3 },
	{ title: "Goonj soundcheck", date: "2026-10-08", tags: ["music", "friends"], w: 4, h: 5 },
	{ title: "Ferry Building at night", date: "2026-09-21", tags: ["sf", "city"], w: 16, h: 9 },
	{ title: "Trailhead in Marin", date: "2026-08-30", tags: ["nature", "travel"], w: 2, h: 3 },
	{ title: "Dumplings", date: "2026-08-12", tags: ["food", "friends"], w: 1, h: 1 },
	{ title: "Airport piano", date: "2026-07-04", tags: ["music", "travel"], w: 3, h: 2 },
	{ title: "Bike lane on Valencia", date: "2026-06-15", tags: ["sf", "streets"], w: 4, h: 5 },
	{ title: "Lisbon rooftops", date: "2026-05-02", tags: ["travel", "city"], w: 3, h: 2 },
	{ title: "Farmers market", date: "2026-04-18", tags: ["food", "sf"], w: 2, h: 3 },
	{ title: "Open mic", date: "2026-03-07", tags: ["music"], w: 16, h: 9 },
	{ title: "Fog rolling in", date: "2026-02-14", tags: ["sf", "nature"], w: 4, h: 5, note: "Example of a longer caption: this one shows how a note looks in the viewer." },
];
