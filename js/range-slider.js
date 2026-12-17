/*----------------------------------
	//------ RANGE SLIDER ------//
	-----------------------------------*/
$(".slider-range").slider({
	range: true,
	min: 500000,
	max: 4500000,
	step: 50000,
	values: [700000, 2500000],
	slide: function (event, ui) {
		$(".slider_amount").val("₹" + ui.values[0].toLocaleString("en-IN") + " - ₹" + ui.values[1].toLocaleString("en-IN"));
	}
});
$(".slider_amount").val("Budget: ₹" + $(".slider-range").slider("values", 0).toLocaleString("en-IN") + " - ₹" + $(".slider-range").slider("values", 1).toLocaleString("en-IN"));
