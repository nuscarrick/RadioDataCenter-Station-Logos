(() => {
//////////////////////////////////////////////////////////////////////////////////////
///                                                                                ///
///  STATION LOGO PLUGIN FOR FM-DX-WEBSERVER (V1.1)                                ///
///                                                                                ///
///  Author: RadioDataCenter                                                       ///
///  https://github.com/nuscarrick/RadioDataCenter-Station-Logos                   ///
///                                                                                ///
///  Based on the Station Logo plugin (V4.0) by Highpoint,                         ///
///  https://github.com/Highpoint2000/webserver-station-logos (GPL-3.0)            ///
///                                                                                ///
//////////////////////////////////////////////////////////////////////////////////////


//////////////////////////////////////////////////////////////////////////////////////

window.forceImageReload = false; // Flag for Cache-Busting on Long Press

const pluginVersion = '1.1';
// Logos come from FMLIST only.
const logoBaseURL = 'https://api.fmlist.org/fmscan.com/logobystation.php';

const stationLogoPopupHTML = `
    <div class="popup-window" id="popup-panel-station-logo">
      <div class="flex-container flex-column flex-phone flex-phone-column" style="height: calc(100%);">
        <div class="popup-header hover-brighten flex-center">
          <p class="color-4" style="margin: 0; padding-left: 10px;">${t('plugin.stationLogoPlugin.stationLogo', 'Station Logo')}</p>
          <button class="popup-close">✖</button>
        </div>
        <div class="popup-content text-left flex-container flex-phone flex-column" style="flex: 1;">
            <img id="large-station-logo" alt="station-logo" style="width: 300px">
        </div>
      </div>
    </div>
    <style>
        #popup-panel-station-logo {
            width: 300px !important;
            height: auto !important;
        }
    </style>
`;
$('.wrapper-outer.main-content').append(stationLogoPopupHTML);
//////////////// Insert logo code for desktop devices ////////////////////////

// Define the HTML code as a string for the logo container
var LogoContainerHtml = '<div style="width: 5%;"></div> <!-- Spacer -->' +
    '<div class="panel-30 m-0 hide-phone" style="width: 48%" >' +
    '    <div id="logo-container-desktop" style="width: 215px; height: 60px; display: flex; justify-content: center; align-items: center; margin: auto;">' +
    '        <img id="station-logo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAAtJREFUGFdjYAACAAAFAAGq1chRAAAAAElFTkSuQmCC" alt="station-logo-desktop" style="max-width: 140px; max-height: 100%; margin-top: 30px; display: block; cursor: pointer;">' +
    '    </div>' +
    '</div>';
// Insert the new HTML code after the named <div>
document.getElementById("ps-container").insertAdjacentHTML('afterend', LogoContainerHtml);

// The new HTML code for the <div> element with the play / stop button
var buttonHTML = '<div class="panel-10 no-bg h-100 m-0 m-right-20 hide-phone" style="width: 80px;margin-right: 20px !important;">' +
                     '<button class="playbutton" aria-label="' + t('plugin.stationLogoPlugin.playStopButton') + '"><i class="fa-solid fa-play fa-lg"></i></button>' +
                  '</div>';
// Select the original <div> element
var originalDiv = document.querySelector('.panel-10');
// Create a new <div> element
var buttonDiv = document.createElement('div');
buttonDiv.innerHTML = buttonHTML;
// Replace the original <div> element with the new HTML
originalDiv.outerHTML = buttonDiv.outerHTML;

//////////////// Insert logo code for mobile devices ////////////////////////

// Select the existing <div> element with the ID "flags-container-phone"
var flagsContainerPhone = document.getElementById('flags-container-phone');

// Create the new HTML code for the replacement
var MobileHTML = `
    <div id="flags-container-phone" class="panel-33 user-select-none">
        <h2 class="show-phone">    
            <div id="logo-container-phone" style="width: auto; height: 70px; display: flex; justify-content: center; align-items: center; margin: auto;">                 
                <img id="station-logo-phone" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAAtJREFUGFdjYAACAAAFAAGq1chRAAAAAElFTkSuQmCC" alt="station-logo-phone" style="max-width: 160px; padding: 1px 2px; max-height: 100%; margin-top: 0px; display: block;">    
            </div>
            <br>
            <div class="data-pty text-color-default"></div>
        </h2>
        <h3 style="margin-top:0;margin-bottom:0;" class="color-4 flex-center">
                <span class="data-tp">TP</span>
                <span style="margin-left: 15px;" class="data-ta">TA</span>
                <div style="display:inline-block">
                    <span style="margin-left: 20px;display: block;margin-top: 2px;" class="data-flag"></span>
                </div>
                <span class="pointer stereo-container" style="position: relative; margin-left: 20px;" role="button" aria-label="${t('plugin.stationLogoPlugin.stereoMonoToggle')}" tabindex="0">
                    <div class="circle-container">
                        <div class="circle data-st circle1"></div>
                        <div class="circle data-st circle2"></div>
                    </div>
                    <span class="overlay tooltip" data-tooltip="${t('plugin.stationLogoPlugin.stereoMonoToggle')}. <br><strong>${t('menu.clickToToggle')}.</strong></span>
                </span>
                <span style="margin-left: 15px;" class="data-ms">MS</span>
        </h3>
    </div>
`;

// Replace the HTML content of the <div> element with the new HTML code
flagsContainerPhone.innerHTML = MobileHTML;

var logoImage;
if (window.innerWidth < 768) {
    logoImage = $('#station-logo-phone');
} else {
    logoImage = $('#station-logo');
}


// Helper to force image reload by bypassing browser cache
function getBustedUrl(url) {
    if (window.forceImageReload && url && url !== 'DEFAULT') {
        const sep = url.includes('?') ? '&' : '?';
        return `${url}${sep}cb=${Date.now()}`;
    }
    return url;
}

// ==========================================
// LONG PRESS REFRESH LOGIC
// ==========================================
let pressTimer;
window.isLongPressInProgress = false;

function forceLogoRefresh() {
    const piCode = logoImage.attr('data-picode') || '?';
    const ituCode = logoImage.attr('data-itucode') || '?';
    const Program = logoImage.attr('data-Program') || '';
    const frequency = logoImage.attr('data-frequency');

    console.log(`[Force Refresh] Long press detected. Reloading the logo for PI: ${piCode}`);

    // Enable cache busting for the next image load
    window.forceImageReload = true;
    setTimeout(() => { window.forceImageReload = false; }, 3000); // Auto-reset after 3 seconds

    // Visual feedback (blink)
    logoImage.css('opacity', '0.3');
    setTimeout(() => logoImage.css('opacity', '1'), 300);

    // Trigger reload
    updateStationLogo(piCode.trim(), ituCode, Program, frequency);
}

// Bind long press events to the logos
$('#station-logo, #station-logo-phone').on('mousedown touchstart', function(e) {
    if (e.type === 'mousedown' && e.button !== 0) return; // Only allow left-click
    window.isLongPressInProgress = false;
    pressTimer = setTimeout(() => {
        window.isLongPressInProgress = true;
        forceLogoRefresh();
    }, 800); // 800 milliseconds for a long press
}).on('mouseup mouseleave touchend touchmove', function() {
    clearTimeout(pressTimer);
});
// ==========================================

// FMSCAN logo (300 px WebP, embedded: only the plugin's JS file is served to the browser). Shown when the
// tuner has not identified the station, when the position or frequency is not known, and instead of the
// browser's broken-image icon when a logo does not load. FMLIST's "no logo contract" image is kept for
// identified stations only: for an unknown station it would be misleading.
const FMSCAN_LOGO = 'data:image/webp;base64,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';

// The tuner's position from static_data, or null. static_data can hold null (stored as the text "null")
// or nothing yet right after a (re)boot; FMLIST answers such a request with the text "5.04" instead of
// an image, which showed as a broken image. (The old fallback was a position in Munich.)
function tunerPosition() {
  const lat = parseFloat(localStorage.getItem('qthLatitude'));
  const lon = parseFloat(localStorage.getItem('qthLongitude'));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { lat, lon };
}

// FMLIST logo address, or null while the frequency or the tuner's position is not known.
function getStationLogoURL(piCode, frequency, size = 64) {
  const fx = Math.round(parseFloat(frequency) * 1000);
  const pos = tunerPosition();
  if (!Number.isFinite(fx) || fx <= 0 || !pos) return null;
  const lang = getDefaultLang() || 'en';
  return `${logoBaseURL}?fx=${fx}&pi=${piCode === '?' ? 0 : piCode}&size=${size}&pos=${pos.lat},${pos.lon}&lang=${lang}`;
}

// After a tune the tuner clears the station name and sends the new one about a second later, so the logo
// passes through the FMSCAN logo. An open large-logo popup keeps its last real logo for this long and then
// switches straight to the new one; it closes only if the station is still unknown after this time.
const POPUP_GRACE_MS = 4000;
let popupCloseTimer = null;
const popupVisible = () => $('#popup-panel-station-logo').is(':visible');

function cancelPopupClose() {
  clearTimeout(popupCloseTimer);
  popupCloseTimer = null;
}

function closePopupSoon() {
  if (!popupVisible() || popupCloseTimer) return;
  popupCloseTimer = setTimeout(() => {
    popupCloseTimer = null;
    if (popupVisible() && logoImage.attr('src') === FMSCAN_LOGO) togglePopup('#popup-panel-station-logo');
  }, POPUP_GRACE_MS);
}

// Sets the logo, and the large logo while its popup is open (so it follows a frequency change; the FMSCAN
// logo is not put into the popup, see closePopupSoon). Messages also come for PS changes; setting the same
// address again would only reload the image.
function showLogo(url) {
  if (logoImage.attr('src') !== url) logoImage.attr('src', url);
  if (url === FMSCAN_LOGO || !popupVisible()) return;
  cancelPopupClose();
  const $large = $('#large-station-logo');
  if ($large.attr('src') !== url) $large.attr('src', url);
}

// Click to open the large logo, only for a real station logo. The FMSCAN logo (unknown station, no logo)
// is not enlarged: no pointer, no click, and an open popup is closed.
function setEnlargeable(url) {
  logoImage.off('click');
  if (!url || url === FMSCAN_LOGO) {
    logoImage.css('cursor', 'default');
    closePopupSoon();
    return;
  }
  logoImage.css('cursor', 'pointer');
  logoImage.on('click', () => {
      // Long press (forceLogoRefresh) also ends in a click: it must not open the popup.
      if (window.isLongPressInProgress) return;
      $('#large-station-logo').attr('src', url);
      $('#popup-panel-station-logo').resizable("disable");
      togglePopup('#popup-panel-station-logo');
  });
}

// Function to update the station logo based on various parameters
function updateStationLogo(piCode, ituCode, Program, frequency) {
  // undefined when the message has no PI / no txInfo (no transmitter identified): '?' too, instead of throwing.
  if (!piCode || piCode.includes('?')) piCode = '?';
  if (!ituCode || ituCode.includes('?')) ituCode = '?';
  if (!Program) Program = '';

  const baseURL = getStationLogoURL(piCode, frequency, 300);
  if (!baseURL) {
    // Position or frequency not known yet: FMSCAN logo (not the previous station's logo); the next message tries again.
    showLogo(FMSCAN_LOGO);
    setEnlargeable(null);
    return false;
  }
  // Station not identified by the tuner (no name from txInfo): no FMLIST request, the FMSCAN logo.
  // getBustedUrl adds a cache buster only right after a long press (forceLogoRefresh), so a long press
  // really fetches the logo again instead of showing the browser's cached copy.
  const logoURL = Program ? getBustedUrl(baseURL) : FMSCAN_LOGO;
  showLogo(logoURL);
  setEnlargeable(logoURL);

  // The station shown, for the long-press refresh. These were only written once per page: a flag that
  // nothing reset any more (its reset was in the removed search chain) skipped this part afterwards, so a
  // long press reloaded the first station's logo of the session.
  logoImage.attr('data-picode', piCode);
  logoImage.attr('data-itucode', ituCode);
  logoImage.attr('data-Program', Program);
  logoImage.attr('data-frequency', frequency);
  logoImage.attr('title', `Plugin Version: ${pluginVersion}`);
  return true;
}

// A logo that does not load (FMLIST unreachable, or an answer that is not an image) shows the FMSCAN logo
// instead of the browser's broken-image icon. The next station change or a long press tries again.
// Image 'error' events do not bubble, hence a capturing listener on the document.
document.addEventListener('error', (event) => {
  const img = event.target;
  if (img && ['station-logo', 'station-logo-phone', 'large-station-logo'].includes(img.id) && img.src !== FMSCAN_LOGO) {
    img.src = FMSCAN_LOGO;
    setEnlargeable(null); // the FMSCAN logo is not enlarged
  }
}, true);

let lastLogoState = {
    piCode: null,
    ituCode: null,
    Program: null,
    frequenz: null,
    psCode: null
};

let lastProcessedTime_Station = 0;
let executeStationLogo = false;

const TIMEOUT_DURATION_STATION = 75;

window.addEventListener('DOMContentLoaded', () => {
    executeStationLogo = true;
    connectWebSocket_StationLogo();
});

function connectWebSocket_StationLogo() {
    if (!window.socket || window.socket.readyState === WebSocket.CLOSED || window.socket.readyState === WebSocket.CLOSING) {
        try {
            window.socket = new WebSocket(socketAddress);
            console.log('Station Logo: Attempting to create WebSocket...');
        } catch (e) {
            console.error('Station Logo: Failed to create WebSocket:', e);
            return;
        }
    } else if (window.socket.readyState === WebSocket.OPEN) {
        console.log('Station Logo: WebSocket already open.');
    }

    window.socket.removeEventListener('message', handleStationLogoUpdate);
    window.socket.removeEventListener('close', onSocketClose);
    window.socket.removeEventListener('error', onSocketError);

    window.socket.addEventListener('message', handleStationLogoUpdate);
    window.socket.addEventListener('close', onSocketClose);
    window.socket.addEventListener('error', onSocketError);
}

function onSocketClose() {
    setTimeout(() => {
        console.log('Station Logo: WebSocket closed. Attempting to reconnect...');
        connectWebSocket_StationLogo();
    }, 10000);
}

function onSocketError() {
    console.warn('Station Logo: WebSocket error. Attempting to reconnect...');
    setTimeout(connectWebSocket_StationLogo, 10000);
}

function handleStationLogoUpdate(event) {
    const now = Date.now();
    if (now - lastProcessedTime_Station < TIMEOUT_DURATION_STATION) return;
    lastProcessedTime_Station = now;

    try {
        const data = JSON.parse(event.data);
        // Only the tuner's data messages carry the frequency. Others on the same socket (e.g. the 30 s
        // 'userPresets' refresh) were read as "no station" and left the FMSCAN logo up: the next data
        // message looked unchanged, so the station's logo never came back.
        if (data.type || data.freq === undefined) return;
        const piCode   = data.pi?.toUpperCase();
        const ituCode  = data.txInfo?.itu?.toUpperCase();
        const Program  = data.txInfo?.tx?.replace(/%/g, '%25');
        const frequenz = data.freq;
        const psCode   = data.ps;

        if (
            executeStationLogo && (
                piCode !== lastLogoState.piCode ||
                ituCode !== lastLogoState.ituCode ||
                Program !== lastLogoState.Program ||
                frequenz !== lastLogoState.frequenz ||
                psCode !== lastLogoState.psCode
            )
        ) {
            // Remembered only when the logo was set, so a message that came before the tuner's position
            // was known (right after load) is tried again with the next message.
            if (updateStationLogo(piCode, ituCode, Program, frequenz)) {
                lastLogoState = { piCode, ituCode, Program, frequenz, psCode };
            }
        }

    } catch (err) {
        console.error('Station Logo: Failed to parse WebSocket message', err);
    }
}


})();
