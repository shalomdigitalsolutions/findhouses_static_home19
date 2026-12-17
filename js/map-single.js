	if ($('#map-contact').length) {
		var map = L.map('map-contact', {
			zoom: 12,
			maxZoom: 20,
			tap: false,
			gestureHandling: true,
			center: [17.385044, 78.486671]
		});

		map.scrollWheelZoom.disable();

		var osmTiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			scrollWheelZoom: false,
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
		}).addTo(map);

		var icon = L.divIcon({
			html: '<i class="fa fa-building"></i>',
			iconSize: [50, 50],
			iconAnchor: [25, 50],
			popupAnchor: [0, -45]
		});

		var marker = L.marker([17.385044, 78.486671], {
			icon: icon
		}).addTo(map);
		marker.bindPopup('<strong>FindHouses India (Sample Office)</strong><br>Banjara Hills, Hyderabad, Telangana 500034<br>Helpline: +91 96767 11616');
	}
