/* =================================================================
   Tea & Tumbles - Main JS
   Handles the mobile nav toggle and the gallery lightbox.
   ================================================================= */

document.addEventListener('DOMContentLoaded', function () {

	/* ---- Mobile nav toggle ---- */
	const navToggle = document.querySelector('.nav-toggle');
	const mainNav = document.querySelector('.main-nav');

	if (navToggle !== null && mainNav !== null) {
		navToggle.addEventListener('click', function () {
			if (mainNav.classList.contains('open')) {
				mainNav.classList.remove('open');
			} else {
				mainNav.classList.add('open');
			}
		});
	}

	/* ---- Gallery lightbox ---- */
	const galleryItems = document.querySelectorAll('.gallery-item img');
	const lightbox = document.querySelector('.lightbox');
	const lightboxImg = document.querySelector('.lightbox img');
	const lightboxClose = document.querySelector('.lightbox-close');

	if (lightbox !== null && lightboxImg !== null) {

		// open the lightbox when a gallery image is clicked
		galleryItems.forEach(function (img) {
			img.addEventListener('click', function () {
				lightboxImg.setAttribute('src', img.getAttribute('src'));
				lightboxImg.setAttribute('alt', img.getAttribute('alt'));
				lightbox.classList.add('open');
			});
		});

		// close on the X button
		if (lightboxClose !== null) {
			lightboxClose.addEventListener('click', function () {
				lightbox.classList.remove('open');
			});
		}

		// close when clicking the dark background (but not the image)
		lightbox.addEventListener('click', function (event) {
			if (event.target === lightbox) {
				lightbox.classList.remove('open');
			}
		});
	}

});
