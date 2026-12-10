(() => {
//////////////////////////////////////////////////////////////////////////////////////
///                                                                                ///
///  STATION LOGO INSERT SCRIPT FOR FM-DX-WEBSERVER (V4.0)                        ///
///                                                                                /// 
///  Thanks to Ivan_FL, Adam W, mc_popa, noobish & bjoernv for the ideas/design    /// 
///  and AmateurAudioDude for the code customizations!                             ///
///                                                                                ///
///  New Logo Files (png/svg) and Feedback are welcome!                            ///
///  73! Highpoint                                                                 ///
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

// Shown while there is no logo (also instead of the browser's broken-image icon).
const EMPTY_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAAtJREFUGFdjYAACAAAFAAGq1chRAAAAAElFTkSuQmCC';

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

// Function to update the station logo based on various parameters
function updateStationLogo(piCode, ituCode, Program, frequency) {
  // undefined when the message has no PI / no txInfo (no transmitter identified): '?' too, instead of throwing.
  if (!piCode || piCode.includes('?')) piCode = '?';
  if (!ituCode || ituCode.includes('?')) ituCode = '?';
  if (!Program) Program = '';

  const baseURL = getStationLogoURL(piCode, frequency, 300);
  if (!baseURL) {
    // Position or frequency not known yet: placeholder (not the previous station's logo); the next message tries again.
    if (logoImage.attr('src') !== EMPTY_LOGO) logoImage.attr('src', EMPTY_LOGO);
    return false;
  }
  // getBustedUrl adds a cache buster only right after a long press (forceLogoRefresh), so a long press
  // really fetches the logo again instead of showing the browser's cached copy.
  const logoURL = getBustedUrl(baseURL);
  // Messages also come for PS changes; setting the same address again would only reload the image.
  if (logoImage.attr('src') !== logoURL) logoImage.attr('src', logoURL);
  // The large logo follows a frequency change while its popup is open.
  const $large = $('#large-station-logo');
  if ($('#popup-panel-station-logo').is(':visible') && $large.attr('src') !== logoURL) $large.attr('src', logoURL);
  logoImage.css('cursor', 'pointer');
  logoImage.off('click');
  logoImage.on('click', () => {
      $('#large-station-logo').attr('src', logoURL);
      $('#popup-panel-station-logo').resizable("disable");
      togglePopup('#popup-panel-station-logo');
  });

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

// A logo that does not load (FMLIST unreachable, or an answer that is not an image) shows the empty
// placeholder instead of the browser's broken-image icon. The next station change or a long press tries again.
// Image 'error' events do not bubble, hence a capturing listener on the document.
document.addEventListener('error', (event) => {
  const img = event.target;
  if (img && ['station-logo', 'station-logo-phone', 'large-station-logo'].includes(img.id) && img.src !== EMPTY_LOGO) {
    img.src = EMPTY_LOGO;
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
