$(document).ready(function() {

	// 1. Load navigation & highlight the active page link once loaded
	$('.header-top').load('/includes/navigation.html', function() {
		const currentFile = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';

		$('.nav a').each(function() {
			const linkFile = $(this).attr('href').split('/').pop().toLowerCase();
			if (linkFile === currentFile) {
				$(this).addClass('current');
			}
		});
	});

	// 2. Load footer
	$('.footer-bottom').load('/includes/footer.html');

	// 3. Copy email address & show popup confirmation
	$(document).on('click', '#email', function() {
		copyToClipboard($(this).children('em'));
		$('.popup').css('visibility', 'visible').hide().fadeIn('slow');
		setTimeout(function() {
			$(".popup").fadeOut();
		}, 3000);
	});

	// 4. Add shadow/background to navbar on scroll
	$(window).scroll(function() {
		if ($(window).scrollTop() > 0) {
			$(".nav").addClass("active");
		} else {
			$(".nav").removeClass("active");
		}
	});

	// 5. Init Masonry only if a .grid exists on the current page
	if ($('.grid').length) {
		var $grid = $('.grid').masonry({
			itemSelector: '.grid-item',
			columnWidth: '.grid-sizer',
			percentPosition: true
		});

		$grid.imagesLoaded().progress(function() {
			$grid.masonry('layout');
		});
	}

});

function copyToClipboard(element) {
	const text = $(element).text();

	if (navigator.clipboard && window.isSecureContext) {
		navigator.clipboard.writeText(text);
	} else {
		var $temp = $("<input>");
		$("body").append($temp);
		$temp.val(text).select();
		document.execCommand("copy");
		$temp.remove();
	}
}