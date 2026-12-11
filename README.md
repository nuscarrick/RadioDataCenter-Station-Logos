# Station Logo Plugin for [FM-DX-Webserver](https://github.com/NoobishSVK/fm-dx-webserver)

This script provides a logo for identified radio stations.

![image](https://github.com/user-attachments/assets/db9c267c-bf2b-45bd-9c99-d030a80e60f8)


## Version 1.1 (RadioDataCenter)

- Logos come from FMLIST only (api.fmlist.org logobystation.php), by frequency, PI and the tuner's position. The older search chain (local /logos folder, tef.noobish.eu logo server and country list, Google image search, onlineradiobox via a CORS proxy) is removed, and with it every request to those third parties.
- Pressing and holding the logo reloads it from FMLIST (bypassing the browser cache); clicking it opens the large logo.
- No GitHub update check.
- Interface texts in StationLogo/locales/en.json and tr.json.

## Installation notes:

On FMSCAN tuners the plugin is deployed by the tuner repository (fm-dx-webserver): `plugin_sources/webserver-station-logos` is this repository as a submodule, `update_plugins.sh` copies `StationLogo.js` and the `StationLogo` folder into `plugins/`. Activate the plugin in the settings.

## Important notes:

- The tuner's own position must be set: it is sent to FMLIST to pick the right transmitter for the logo.
- The `turkiye` branch of this repository is the build used by the tuner's `latest-template` branch; `main` is used by `turkiye-commercial-1.0`.

## Disclaimer: 
If a logo used in the plugin violates copyright, please let [me](mailto:highpoint2000@googlemail.com) know. I will remove it immediately.

## Contact

If you have any questions, would like to report problems, or have suggestions for improvement, please feel free to contact me! You can reach me by email at highpoint2000@googlemail.com. I look forward to hearing from you!

<a href="https://www.buymeacoffee.com/Highpoint" target="_blank"><img src="https://tef.noobish.eu/logos/images/buymeacoffee/default-yellow.png" alt="Buy Me A Coffee" ></a>

<details>
<summary>History</summary>

### v3.7:

- The use of the directory on the server has been removed; the logos are now loaded directly again.

### v3.6b:

- incorrect country corrected in Google logo search

### v3.6a:

- Revised socket logic to avoid duplicate connections (thanks to AmateurAudioDude)

### v3.6:

- automatic reconnect of the websocket built in (this could eliminate the hanging logo)

### v3.5:

- Fixed logo display for identified US Stations
- Updates are now displayed in Setup

### v3.4g:

- Logo display now also in landscape format on smartphones (side reload required!)

### v3.4f:

- Google Image Search opens in a new window

### v3.4e:

- Added local search for default-logo.png

### v3.4d:

- Added console output for Program Name Search (PI_PROGRAMNAME.svg/.png)
- Problems with quick PI code changes fixed 
- minor code optimizations

### v3.4c:
- Removed unnecessary console output


### v3.4b:
- Added support for Proxy and VPN-Connections


### v3.4a:
- Added Program Name Search (PI_PROGRAMNAME.svg/.png) for local directory 
- Implemented handling of special characters in program names  (Everything must be in capital letters and without spaces or special characters!)

### v3.4:
- Server request via directory file (faster and no error messages)
- Daily update check for admin login installed

### v3.3b:
- Improved cors proxy mechanism
- Query order adjusted
- small design adjustment

### v3.3a:
- Built-in switch to deactivate local search (reduction of error messages in the console!)

### v3.3:
- compatible with changed websocket data in version 1.2.6

### v3.2c (only works from web server version 1.2.5!!!):
- Design adjustment for transparent background
- Stereo toggle problem fixed on mobile devices
- mouseover show plugin version

### v3.2b (only works from web server version 1.2.4!!!):
- Design correction for stereo symbol in mobile layout
- CORS PROXY HTTPS Support for onlineradiobox.com 

### v3.2a
- Added switch for alternative search at onlineradiobox.com
- Added switch for logo reload when PI code changes, recommended for SDR receivers (e.g.: Airspy)

### v3.2
- Switching the query process to JSON
- Reduction of query values
- Stability and performance improvements
- Bug fixing
- Countrylist (ITU codes) were moved to the server

### v3.12a
- program name logo query in capital letters
- itu code additions
- code optimization & bug fixing

### v3.12
- additional query for PI code and program name (Local + Server)

### v3.11
- Play/Stop button back to original size
- Problem with logo retrieval from onlineradiobox.com fixed

### v3.1
- Instead of Lyngsat, missing logos are now downloaded from onlineradiobox.com
- Fixed the disappearance of the PS identifier
- remove tooltip
- code optimizations

### v3.0
- additional logo query via the Lyngsat website
- fixed missing display of TP/TA/MO/ST on mobile devices

### v2.25c
- local folder "/web/logos" is prioritized
- further optimized Google Search Function (e.g. country name added)

### v2.25b
- Tooltip has been bugfixed

### v2.25a
- optimized Google Search Function (ITU code added)
  
### v2.25
- Google Search Function
  -> When a RDS Station has been identified, the logo field is highlighted. Now you can click on the field and go directly to Google image search to download a suitable logo quickly and easily

### v2.2
- code optimizing
- The script now also searches the local directory /web/logos


