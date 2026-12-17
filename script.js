(function () {
  'use strict'
  var $ = function (s, r) { return (r || document).querySelector(s) }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }
  var page = document.body.getAttribute('data-page')
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ===== Your Web3Forms access key (get it free at web3forms.com, using info@slmarqueeandevents.uk) =====
  var WEB3FORMS_KEY = 'YOUR_WEB3FORMS_KEY'

  // ===== Splash (home only, and only when arriving from outside the site) =====
  var splash = $('#splash'), homeMain = $('#home-main')
  if (splash) {
    var internal = false
    try { internal = document.referrer && new URL(document.referrer).origin === location.origin } catch (e) {}
    if (internal) { splash.remove() } else {
      if (homeMain) homeMain.classList.add('home-intro')
      setTimeout(function () { splash.remove(); if (homeMain) homeMain.classList.remove('home-intro') }, 2650)
    }
  }

  // ===== Header: transparent over the home hero until scrolled =====
  var header = $('#site-header')
  function updateHeader() { if (header && page === 'home') header.classList.toggle('hero-header', window.scrollY <= 24) }
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true })

  // ===== Mobile menu =====
  var menuBtn = $('#menu-button'), mobileNav = $('#mobile-nav')
  function setMenu(open) { mobileNav.hidden = !open; menuBtn.textContent = open ? 'Close' : 'Menu'; menuBtn.setAttribute('aria-expanded', String(open)) }
  menuBtn.addEventListener('click', function () { setMenu(mobileNav.hidden) })
  $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false) }) })

  // ===== Lumi guide =====
  var lumiBtn = $('#lumi-button'), lumiPanel = $('#lumi-panel')
  function setLumi(open) { lumiPanel.hidden = !open; lumiBtn.setAttribute('aria-expanded', String(open)) }
  lumiBtn.addEventListener('click', function () { setLumi(lumiPanel.hidden) })
  $('#lumi-close').addEventListener('click', function () { setLumi(false) })
  $$('a', lumiPanel).forEach(function (a) { a.addEventListener('click', function () { setLumi(false) }) })

  // ===== Scroll reveal =====
  var reveals = $$('.scroll-reveal')
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); ro.unobserve(e.target) } }) }, { threshold: .14 })
    reveals.forEach(function (el) { ro.observe(el) })
  } else { reveals.forEach(function (el) { el.classList.add('is-visible') }) }

  // ===== Stats counter (home) =====
  var stats = $('#stats')
  if (stats && 'IntersectionObserver' in window) {
    var nums = $$('strong', stats)
    var so = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return
      so.disconnect()
      var t0 = performance.now(), dur = 1100
      function tick(now) {
        var p = Math.min((now - t0) / dur, 1)
        nums.forEach(function (n) { n.textContent = Math.round(+n.dataset.target * p) + n.dataset.suffix })
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: .3 })
    so.observe(stats)
  } else if (stats) { $$('strong', stats).forEach(function (n) { n.textContent = n.dataset.target + n.dataset.suffix }) }

  // ===== Review carousel (home) =====
  var rc = $('#review-carousel')
  if (rc) {
    var cards = $$('.rolling-card', rc), dots = $$('.carousel-dots i', rc), cur = 0
    function show(i) { cur = (i + cards.length) % cards.length; cards.forEach(function (c, k) { c.classList.toggle('active', k === cur) }); dots.forEach(function (d, k) { d.classList.toggle('active', k === cur) }) }
    $$('[data-dir]', rc).forEach(function (b) { b.addEventListener('click', function () { show(cur + +b.dataset.dir) }) })
    setInterval(function () { show(cur + 1) }, 3000)
  }

  // ===== Packages (cards flip open) =====
  var pcards = $$('.package-card')
  function setPackage(card, open) {
    var btn = $('.package-image', card), det = $('.package-details', card)
    card.classList.toggle('is-open', open)
    btn.setAttribute('aria-expanded', String(open))
    $('.package-image-prompt', card).textContent = open ? 'Click to return' : 'Click to see details'
    det.setAttribute('aria-hidden', String(!open))
    if (open) det.removeAttribute('inert'); else det.setAttribute('inert', '')
  }
  pcards.forEach(function (card) {
    $('.package-image', card).addEventListener('click', function () { setPackage(card, !card.classList.contains('is-open')) })
    $('.package-return', card).addEventListener('click', function () { setPackage(card, false); $('.package-image', card).focus() })
  })

  // ===== Gallery (grid on desktop, swipe carousel on mobile, lightbox) =====
  var gal = $('#gallery')
  if (gal) {
    var items = JSON.parse(gal.getAttribute('data-items')), n = items.length
    var track = $('#gallery-track'), count = $('#g-count')
    var mq = window.matchMedia('(max-width: 800px)')
    var mobile = mq.matches, current = 0, trackIndex = 1, animating = false, expanded = null, ignoreClick = false, touch = null, timer = null
    function applyTrack() {
      if (!mobile) { track.style.transform = ''; track.style.transition = ''; return }
      track.style.transform = 'translateX(-' + (trackIndex * 100) + '%)'
      track.style.transition = animating ? 'transform 420ms cubic-bezier(.22,.8,.32,1)' : 'none'
    }
    function render() {
      var list = mobile ? [items[n - 1]].concat(items, [items[0]]) : items
      track.innerHTML = ''
      list.forEach(function (it, idx) {
        var imageIndex = mobile ? (idx - 1 + n) % n : idx
        var fig = document.createElement('figure'); fig.className = 'gallery-item gallery-item-' + (imageIndex + 1)
        var b = document.createElement('button'); b.className = 'gallery-image-button'; b.type = 'button'; b.setAttribute('aria-label', 'Open, or navigate from, image: ' + it[0])
        var img = document.createElement('img'); img.src = it[1]; img.alt = it[0]; b.appendChild(img)
        b.addEventListener('click', function (e) { clickImage(e, imageIndex, b) })
        var cap = document.createElement('figcaption'); cap.innerHTML = '<strong></strong>'; cap.firstChild.textContent = it[0]
        fig.appendChild(b); fig.appendChild(cap); track.appendChild(fig)
      })
      count.textContent = (current + 1) + ' / ' + n
      applyTrack()
    }
    function move(d) { animating = true; trackIndex += d; current = (current + d + n) % n; count.textContent = (current + 1) + ' / ' + n; applyTrack() }
    function clickImage(e, imageIndex, btn) {
      if (ignoreClick) { ignoreClick = false; return }
      if (!mobile) { openLightbox(imageIndex); return }
      var r = btn.getBoundingClientRect(), pos = (e.clientX - r.left) / r.width
      if (pos < .28) { move(-1); return }
      if (pos > .72) { move(1); return }
      openLightbox(imageIndex)
    }
    track.addEventListener('transitionend', function (e) {
      if (!mobile || e.target !== track) return
      if (trackIndex === 0 || trackIndex === n + 1) {
        animating = false; trackIndex = trackIndex === 0 ? n : 1; applyTrack()
        requestAnimationFrame(function () { requestAnimationFrame(function () { animating = true }) })
        return
      }
      animating = false
    })
    $('#g-prev').addEventListener('click', function () { move(-1) })
    $('#g-next').addEventListener('click', function () { move(1) })
    gal.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; touch = t ? { x: t.clientX, y: t.clientY } : null }, { passive: true })
    gal.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], s = touch; touch = null
      if (!s || !t) return
      var dx = t.clientX - s.x
      if (Math.abs(dx) >= 45) { ignoreClick = true; move(dx < 0 ? 1 : -1) }
    }, { passive: true })
    function restartTimer() {
      clearInterval(timer)
      timer = setInterval(function () { if (mobile && expanded === null && current !== n - 1) move(1) }, 5000)
    }
    mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq)
    function onMq() { mobile = mq.matches; trackIndex = current + 1; animating = false; render() }

    // lightbox
    var lb = null
    function openLightbox(i) {
      expanded = i
      lb = document.createElement('div'); lb.className = 'gallery-lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Full-size event image')
      lb.innerHTML = '<div class="gallery-lightbox-content"><button class="gallery-lightbox-close" type="button" aria-label="Close full-size image">×</button><img alt="" /><div class="gallery-lightbox-controls"><button type="button" data-d="-1">Previous</button><button type="button" data-d="1">Next</button></div></div>'
      document.body.appendChild(lb); paintLightbox()
      lb.addEventListener('click', closeLightbox)
      $('.gallery-lightbox-content', lb).addEventListener('click', function (e) { e.stopPropagation() })
      $('.gallery-lightbox-close', lb).addEventListener('click', closeLightbox)
      $$('[data-d]', lb).forEach(function (b) { b.addEventListener('click', function () { expanded = (expanded + +b.dataset.d + n) % n; current = expanded; animating = false; trackIndex = current + 1; applyTrack(); count.textContent = (current + 1) + ' / ' + n; paintLightbox() }) })
    }
    function paintLightbox() { var img = $('img', lb); img.src = items[expanded][1]; img.alt = items[expanded][0] }
    function closeLightbox() { if (lb) { lb.remove(); lb = null } expanded = null }
    document.addEventListener('keydown', function (e) { if (lb && e.key === 'Escape') closeLightbox() })
    render(); restartTimer()
  }

  // ===== Callback form (Web3Forms) =====
  var form = $('#callback-form')
  if (form) {
    var formView = $('#cb-form-view'), reviewView = $('#cb-review-view'), resultView = $('#cb-result-view')
    var details = null, sending = false
    var FAIL = 'Sorry, we are unable to generate your request at the moment. Kindly call the team directly during working hours. Thank you for understanding.'
    function view(v) { formView.hidden = v !== 'form'; reviewView.hidden = v !== 'review'; resultView.hidden = v !== 'result'; $('#callback').scrollIntoView({ block: 'start' }) }
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var f = new FormData(form)
      details = { name: f.get('name') || '', email: f.get('email') || '', phone: f.get('phone') || '', date: f.get('date') || '', guests: f.get('guests') || '', location: f.get('location') || '', vision: f.get('vision') || '' }
      var rows = [['Name', details.name], ['Email', details.email || 'Not provided'], ['Phone', details.phone], ['Event date', details.date], ['Guests', details.guests], ['Location', details.location]]
      if (details.vision) rows.push(['Your event vision', details.vision, true])
      var dl = $('#cb-summary'); dl.innerHTML = ''
      rows.forEach(function (r) {
        var d = document.createElement('div'); if (r[2]) d.className = 'wide'
        var dt = document.createElement('dt'); dt.textContent = r[0]
        var dd = document.createElement('dd'); dd.textContent = r[1]
        d.appendChild(dt); d.appendChild(dd); dl.appendChild(d)
      })
      $('#cb-error').textContent = ''
      view('review')
    })
    $('#cb-edit').addEventListener('click', function () { view('form') })
    function showResult(ok) {
      $('#cb-result-text').textContent = ok ? 'Your callback request has been accepted. The team will get in touch with you soon.' : FAIL
      var extra = $('#cb-result-extra'); extra.innerHTML = ''
      var a = document.createElement('a')
      if (ok) { a.href = 'silver-lining-event-packages.pdf'; a.target = '_blank'; a.rel = 'noreferrer'; a.textContent = 'Download our event packages (PDF)' }
      else { a.href = 'tel:+447448730543'; a.textContent = 'Call +44 7448 730543' }
      extra.appendChild(a); view('result')
    }
    $('#cb-confirm').addEventListener('click', function () {
      if (!details || sending) return
      var btn = this; sending = true; btn.disabled = true; btn.textContent = 'Registering…'
      var payload = {
        access_key: WEB3FORMS_KEY, subject: 'New callback request from the Silver Lining website', from_name: 'Silver Lining website',
        name: details.name, email: details.email, phone: details.phone, event_date: details.date, guests: details.guests, venue_or_location: details.location, event_notes: details.vision,
        botcheck: form.elements.botcheck.checked
      }
      if (!details.email) delete payload.email
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json() })
        .then(function (res) {
          if (res && res.success) { form.reset(); details = null; showResult(true) } else { showResult(false) }
        })
        .catch(function () { showResult(false) })
        .then(function () { sending = false; btn.disabled = false; btn.textContent = 'Confirm callback request' })
    })
  }
})()
