/* Generated. Sources: Store DJ and Mannys product feeds, manufacturer spec pages, Mixxx manual and source tree. */
window.DJ_DATA = {
 "generated": "2026-11-27",
 "priceNote": "Prices are in AUD, read from the Store DJ and Mannys public product feeds on the date above. The two stores have the same owner and listed the same price for every unit on that date. Check the store page before buying.",
 "verdicts": {
  "works-mixxx-bundled": {
   "label": "Mixxx: bundled mapping",
   "rank": 1,
   "included": true,
   "desc": "The Mixxx source tree has a mapping for this unit. Audio works with the Linux kernel USB audio driver. Some mappings are only in Mixxx 2.6, which is not released yet; the latest stable release is 2.5.6."
  },
  "works-mixxx-community": {
   "label": "Mixxx: community mapping",
   "rank": 2,
   "included": true,
   "desc": "A user-made Mixxx mapping exists, as an open pull request or a forum post. It is not shipped with Mixxx, so you install it by hand and it may be incomplete."
  },
  "works-generic": {
   "label": "Linux: make your own mapping",
   "rank": 3,
   "included": true,
   "desc": "Audio and MIDI or HID work on Linux. No Mixxx mapping was found, so you must map the controls yourself."
  },
  "standalone-only": {
   "label": "Stand-alone only",
   "rank": 4,
   "included": true,
   "desc": "Plays music with no computer, so no operating system is needed. Not usable as a controller for a Linux PC."
  },
  "not-supported": {
   "label": "Not supported on Linux",
   "rank": 5,
   "included": false,
   "desc": "Needs a vendor driver or protocol that Linux does not have."
  },
  "unknown": {
   "label": "No evidence found",
   "rank": 6,
   "included": false,
   "desc": "No reliable report of Linux use was found."
  }
 },
 "items": [
  {
   "id": "xon-xonek3",
   "sku": "XON-XONEK3",
   "brand": "Allen & Heath",
   "model": "Xone:K3",
   "name": "Allen & Heath Xone:K3 Universal DJ MIDI Controller w/ Faders, Pads & Encoders",
   "type": "modular",
   "img": "img/xon-xonek3.webp",
   "price": 343.0,
   "rrp": 429.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/allen-heath-xone-k3-universal-dj-midi-controller-w-faders-pads-encoders",
    "mannys": "https://mannys.com.au/products/allen-heath-xone-k3-universal-dj-midi-controller-w-faders-pads-encoders"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "No sound card. The K3 is a MIDI-only controller with no audio interface, so there is no USB audio to configure. (The K2 has a sound card; the K3 does not.)",
    "control": "Class-compliant USB MIDI over USB-C (retailer text says macOS, Windows, iOS, Android; the Linux kernel's generic USB-MIDI driver is the same class driver, an inference). X:Link RJ45 for chaining to Xone mixers and other K-series units.",
    "mixxx": {
     "status": "bundled",
     "since": "from the release after 2.5.6 (merged 2026-05, not released yet)",
     "url": "https://github.com/mixxxdj/mixxx/pull/16453"
    },
    "standalone": false,
    "caveats": [
     "The K3 support was added to the Xone:K2 mapping after Mixxx 2.5.6 was released. On 2.5.6 you must copy the updated K2 mapping files from the Mixxx source tree by hand.",
     "A forum user found that the pad lights only worked correctly after a firmware update (2026-05).",
     "Must update the K3 to firmware v1.0.4 r 93846 before the Mixxx mapping works (per Mixxx K2/K1/K3 manual page and the mapping XML).",
     "The mapping is the K2/K1 mapping extended to the K3. It is in the 2.5 and 2.6 branches but in no release I could confirm (latest release seen: 2.5.6 of 2026-03-27, whose XML has no K3 text). Until a release includes it, it must be copied from the repository.",
     "The firmware updater and the Xone Controller Editor app are described for Windows and macOS only (not checked for Linux).",
     "Not a DJ audio device: no mixer, no sound card. It only sends MIDI."
    ],
    "summary": "The K3 is a class-compliant USB MIDI controller with no sound card. Mixxx maps it using the extended Xone K1/K2 mapping, but only in branches after 2.5.6 and only after a firmware update.",
    "sources": [
     "https://mixxx.discourse.group/t/33765",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/allen_heath_xone_k2_k1.html",
     "https://github.com/mixxxdj/mixxx/pull/16453",
     "https://github.com/mixxxdj/mixxx/pull/16496",
     "https://raw.githubusercontent.com/mixxxdj/mixxx/2.6/res/controllers/Allen%20and%20Heath%20Xone%20K2.midi.xml",
     "https://www.megasound.com.cy/wp-content/uploads/2026/04/RS5652_XoneK3-Technical-Specifications.pdf"
    ]
   },
   "specs": {
    "decks": 0,
    "channels": 0,
    "jog": "none",
    "padsPerDeck": null,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "none (MIDI controller)",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     135,
     358,
     49.5
    ],
    "weight": 1.25,
    "inputs": [],
    "outputs": [],
    "usb": [
     "1 x USB-C (device, bus power and class-compliant MIDI; USB 2.0 Full Speed per the technical sheet)"
    ],
    "otherPorts": [
     "2 x X:Link RJ45 (in/out, data only, cable not included)"
    ],
    "soundcard": "none",
    "power": "USB-C bus power",
    "software": [
     "Xone Controller Editor (free mapping app)",
     "any MIDI software"
    ],
    "released": 2025,
    "sources": [
     "https://www.megasound.com.cy/wp-content/uploads/2026/04/RS5652_XoneK3-Technical-Specifications.pdf",
     "store-desc/XON-XONEK3.txt"
    ]
   }
  },
  {
   "id": "alp-ddjflx2",
   "sku": "ALP-DDJFLX2",
   "brand": "AlphaTheta",
   "model": "DDJ-FLX2",
   "name": "AlphaTheta DDJ-FLX2 Compact 2-Channel DJ Controller",
   "type": "controller",
   "img": "img/alp-ddjflx2.webp",
   "price": 289.0,
   "rrp": 319.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-flx2-compact-2-channel-dj-controller",
    "mannys": "https://mannys.com.au/products/alphatheta-ddj-flx2-compact-2-channel-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [
    {
     "sku": "ALP-PK-DDJFLX2PA",
     "price": 757.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-flx2-bundle-w-presonus-eris-e3-5-monitors-hd25-light-headphones",
      "mannys": "https://mannys.com.au/products/alphatheta-ddj-flx2-bundle-w-presonus-eris-e3-5-monitors-and-hd25-light-headphones"
     },
     "name": "Bundle w/ Presonus Eris E3.5 Monitors & HD25 Light Headphones"
    }
   ],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Class compliant per the Mixxx manual pull request text (PR author tested on a live unit). No kernel quirk exists or is needed. Built-in stereo interface: 3.5 mm master out and 3.5 mm headphones out.",
    "control": "Standard USB MIDI. Also Bluetooth LE MIDI. MIDI message list: https://assets.pioneerdjhub.com/DDJ-FLX2_MIDI_Message_List_E1.pdf",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/16567"
    },
    "standalone": false,
    "caveats": [
     "Forum users report that the bundled DDJ-400 mapping also works for most controls (operating system not stated).",
     "One Debian user (2026-02) could not load a different, incomplete script and returned the unit. No Linux success post was found.",
     "With the DDJ-400 mapping the headphone output repeats the main mix unless the script sets the head mix to 0.",
     "Mapping is an open pull request, not merged. Updated 2026-11-21. Manual pull request: https://github.com/mixxxdj/manual/pull/1002",
     "Bluetooth MIDI does not matter on Linux. Use the USB-C cable: it gives MIDI and audio, and the mapping and manual are written for the wired connection. BLE MIDI carries no audio.",
     "Master and headphone level knobs are hardware-only and are not mapped.",
     "The Pioneer MIDI list swaps two BEAT SYNC messages. The mapping uses the values verified on hardware."
    ],
    "summary": "Standard USB MIDI and class-compliant audio, with a community Mixxx mapping in an open pull request. Bluetooth MIDI is irrelevant on Linux because USB gives both audio and MIDI.",
    "sources": [
     "https://mixxx.discourse.group/t/31083",
     "https://mixxx.discourse.group/t/33347",
     "https://github.com/mixxxdj/mixxx/pull/16567",
     "https://github.com/mixxxdj/manual/pull/1002",
     "https://assets.pioneerdjhub.com/DDJ-FLX2_MIDI_Message_List_E1.pdf",
     "https://alphatheta.com/en/product/dj-controller/ddj-flx2/black/",
     "https://raw.githubusercontent.com/torvalds/linux/master/sound/usb/quirks-table.h"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "Capacitive jog wheels, size not stated by manufacturer",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Smart CFX, pad FX, filter. No beat FX levers.",
    "stems": "none",
    "battery": "none. Bus powered, or a 9 V adapter for phones.",
    "wireless": "Bluetooth Low Energy MIDI, 2.4 GHz, about 10 m",
    "dims": [
     383.2,
     208,
     48.2
    ],
    "weight": 1.2,
    "inputs": [
     "none (no mic input listed)"
    ],
    "outputs": [
     "master 3.5 mm stereo mini",
     "headphones 3.5 mm stereo mini"
    ],
    "usb": [
     "1 x USB Type-C (device)"
    ],
    "otherPorts": [],
    "soundcard": "Frequency response 20 Hz to 20 kHz, S/N 102 dB, THD 0.006% (USB). Bit depth and sample rate not stated.",
    "power": "USB bus power, 5 V DC 500 mA",
    "software": [
     "rekordbox",
     "djay Pro",
     "Serato DJ Lite",
     "Serato DJ Pro (licence needed)",
     "Traktor Play"
    ],
    "released": 2024,
    "sources": [
     "https://alphatheta.com/en/product/dj-controller/ddj-flx2/black/",
     "https://www.storedj.com.au/products/alphatheta-ddj-flx2-compact-2-channel-dj-controller"
    ]
   }
  },
  {
   "id": "alp-ddjgrv6",
   "sku": "ALP-DDJGRV6",
   "brand": "AlphaTheta",
   "model": "DDJ-GRV6",
   "name": "AlphaTheta DDJ-GRV6 4 Channel DJ Controller",
   "type": "controller",
   "img": "img/alp-ddjgrv6.webp",
   "price": 1299.0,
   "rrp": 1529.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller",
    "mannys": "https://mannys.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-ALP-DDJGRV6*5",
     "price": 1375.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller?obx=true",
      "mannys": "https://mannys.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [
    {
     "sku": "ALP-PK-DDJGRV6EO",
     "price": 4355.0,
     "inStock": false,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-grv6-bundle-w-aiaiai-tma-2-dj-headphones-2x-jbl-eon715-speakers-stands",
      "mannys": "https://mannys.com.au/products/alphatheta-ddj-grv6-bundle-w-aiaiai-tma-2-dj-headphones-2x-jbl-eon715-speakers-and-stands"
     },
     "name": "Bundle w/ AIAIAI TMA-2 DJ Headphones, 2x JBL EON715 Speakers & Stands"
    },
    {
     "sku": "ALP-PK-DDJGRV6",
     "price": 5895.0,
     "inStock": false,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-ddj-grv6-bundle-w-hdjf10-headphones-2x-wave-eight-speakers-stands",
      "mannys": "https://mannys.com.au/products/alphatheta-ddj-grv6-bundle-w-hdjf10-headphones-2x-wave-eight-speakers-and-stands"
     },
     "name": "Bundle w/ HDJF10TX Headphones, 2x Wave Eight Speakers & Stands"
    }
   ],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Described as class compliant by the store text and by the Mixxx manual pull request, which says it works with Linux with no drivers. That claim is from a pull request author. The pull request has review comments, so some testing is implied, but I did not see an explicit Linux audio test. No kernel quirk exists.",
    "control": "Standard USB MIDI (Mixxx mapping is generated XML with scripts)",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/15801"
    },
    "standalone": false,
    "caveats": [
     "Forum mappings are early: basic functions work, jog wheels behave oddly (2025-06 to 2026-01). No poster states Linux use.",
     "Groove Circuit and drum replacement features have no equivalent in Mixxx.",
     "Mapping is an open pull request ('initial support'). Updated 2026-05-05. Review comments are still being addressed, for example an unresolved {i+1} template bug.",
     "Documentation pull request: https://github.com/mixxxdj/manual/pull/827",
     "Jog displays are not driven (inference: no screen support in Mixxx)."
    ],
    "summary": "Class-compliant USB audio and MIDI, with a community Mixxx mapping in an open pull request. Evidence for audio on Linux is a pull request statement, not an independent report.",
    "sources": [
     "https://mixxx.discourse.group/t/33114",
     "https://mixxx.discourse.group/t/31528",
     "https://github.com/mixxxdj/mixxx/pull/15801",
     "https://github.com/mixxxdj/manual/pull/827",
     "https://alphatheta.com/en/product/dj-controller/ddj-grv6/black/",
     "https://www.storedj.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "206 mm, CDJ-3000X-sized (type not stated, probably capacitive)",
    "padsPerDeck": 8,
    "screens": "none (jog wheel ring lights only; not confirmed)",
    "standaloneMixer": false,
    "fx": "Beat FX from DJM-A9, Drum Roll/Trans, Drum Release FX, Echo Out, Delay, Groove Circuit",
    "stems": "Stems pad mode. Stems FX in Serato DJ Pro (drums, bass, vocals, melody).",
    "battery": "none",
    "wireless": "none",
    "dims": [
     711.4,
     375.9,
     75.7
    ],
    "weight": 4.6,
    "inputs": [
     "1 x mic 6.35 mm TRS"
    ],
    "outputs": [
     "2 x master (each 6.35 mm TRS plus RCA)",
     "1 x booth RCA",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "2 x USB Type-C"
    ],
    "otherPorts": [],
    "soundcard": "Frequency response 20 Hz to 20 kHz, S/N 104 dB, THD 0.003% (USB). Bit depth and sample rate not stated.",
    "power": "USB bus power (5 V 1.5 A) or USB power adapter (9 V 3.0 A)",
    "software": [
     "rekordbox (PC/Mac, iOS/Android)",
     "Serato DJ Pro",
     "djay Pro (paid)"
    ],
    "released": 2024,
    "sources": [
     "https://alphatheta.com/en/product/dj-controller/ddj-grv6/black/",
     "https://www.storedj.com.au/products/alphatheta-ddj-grv6-4-channel-dj-controller"
    ]
   }
  },
  {
   "id": "alp-omnisduo",
   "sku": "ALP-OMNISDUO",
   "brand": "AlphaTheta",
   "model": "OMNIS-DUO",
   "name": "AlphaTheta OMNIS-DUO Portable All-in-One DJ System w/ Bluetooth Audio Input",
   "type": "all-in-one",
   "img": "img/alp-omnisduo.webp",
   "price": 1999.0,
   "rrp": 2499.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-w-bluetooth-audio-input",
    "mannys": "https://mannys.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-w-bluetooth-audio-input"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-ALP-OMNISDUO*1",
     "price": 1990.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-w-bluetooth-audio-input?obx=true",
      "mannys": "https://mannys.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-w-bluetooth-audio-input?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [
    {
     "sku": "ALP-PK-OMNISWAVE",
     "price": 6897.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-pack-w-2-x-wave-eight-speakers",
      "mannys": "https://mannys.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-pack-w-2-x-wave-eight-speakers"
     },
     "name": "Pack w/ 2 x Wave Eight Speakers"
    },
    {
     "sku": "ALP-PK-OMNISDVM",
     "price": 3948.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-pack-w-vm50-monitors-black",
      "mannys": "https://mannys.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-pack-w-vm50-monitors-black"
     },
     "name": "Pack w/ VM50 Monitors (Black)"
    }
   ],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated by AlphaTheta. Not in kernel quirks tables. No Linux report found, so unconfirmed.",
    "control": "USB-C 'PC/Mac control' port for rekordbox Performance mode and Serato DJ Lite. Protocol not documented. No Linux report found.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "PC mode on Linux is unverified, not known to be broken.",
     "Bluetooth in/out and SD card slot work with no computer.",
     "Music preparation: rekordbox or streaming; Linux alternatives are the unproven third-party exporters listed above."
    ],
    "summary": "Plays from USB stick, SD card, Bluetooth and streaming with no computer, so the host OS does not matter. PC mode on Linux has no evidence either way and no Mixxx mapping exists.",
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-system/omnis-duo/",
     "https://github.com/torvalds/linux/blob/master/sound/usb/quirks-table.h",
     "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": null,
    "padsPerDeck": 8,
    "screens": "Touchscreen (size not stated on AlphaTheta page), light/dark modes",
    "standaloneMixer": true,
    "fx": "Beat FX: Delay, Echo, Spiral, Reverb, Trans, Flanger, Pitch, Roll; Sound Color FX: Space, Dub Echo, Sweep, Noise, Crush, Filter",
    "stems": null,
    "battery": "47.52 Wh Li-ion, about 5 h play, about 3 h charge",
    "wireless": "Wi-Fi 802.11a/b/g/n/ac; Bluetooth 5.2 (SBC, AAC) in or out, not both at once",
    "dims": [
     500,
     307,
     71
    ],
    "weight": 4.6,
    "inputs": [
     "2 x mic (1 x XLR/6.35 mm TRS combo, 1 x 6.35 mm TRS)",
     "1 x line via Bluetooth"
    ],
    "outputs": [
     "master XLR",
     "master RCA",
     "master Bluetooth (not with Bluetooth input)",
     "booth (shared with RCA)",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "1 x USB-A (drive)",
     "1 x USB-C (PC/Mac control)",
     "1 x USB-C (power input, USB PD 45 W)"
    ],
    "otherPorts": [
     "SD card slot"
    ],
    "soundcard": "20 Hz-20 kHz, S/N 112 dB, THD below 0.003% (USB, SD); bit depth and sample rate not stated",
    "power": "Battery, or USB-C PD 45 W adapter or power bank",
    "software": [
     "rekordbox (Performance mode)",
     "Serato DJ Lite"
    ],
    "released": 2024,
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-system/omnis-duo/",
     "https://www.storedj.com.au/products/alphatheta-omnis-duo-portable-all-in-one-dj-system-w-bluetooth-audio-input"
    ]
   }
  },
  {
   "id": "alp-xdjan",
   "sku": "ALP-XDJAN",
   "brand": "AlphaTheta",
   "model": "XDJ-AN",
   "name": "AlphaTheta XDJ-AN All-In-One DJ System w/ Streaming & SonicLink",
   "type": "all-in-one",
   "img": "img/alp-xdjan.webp",
   "price": 1699.0,
   "rrp": 2049.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-an-all-in-one-dj-system-w-streaming-soniclink",
    "mannys": "https://mannys.com.au/products/alphatheta-xdj-an-all-in-one-dj-system-w-streaming-soniclink"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated. AlphaTheta lists 'USB Type-C for PC/Mac/mobile device' only. No Linux evidence.",
    "control": "Same USB-C port is used for rekordbox, djay and Serato DJ Lite. Protocol not documented.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "New (July 2026), so no Linux reports exist yet.",
     "Only one USB-C port takes a storage drive, so a USB-C drive or adapter is needed.",
     "Streaming (Apple Music, TIDAL, Beatport) needs Wi-Fi and a login; there is no Ethernet port."
    ],
    "summary": "Plays from a USB-C drive or streaming with no computer, so the host OS does not matter. PC mode on Linux is unverified and no Mixxx mapping exists.",
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-systems/xdj-an/black/",
     "https://djtechtools.com/2026/07/09/alphatheta-xdj-an-a-1200-standalone-2-channel-replacing-the-xdj-rr-only-takes-usb-c-drives/"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "132 mm",
    "padsPerDeck": null,
    "screens": "7-inch touchscreen, 1024 x 600",
    "standaloneMixer": true,
    "fx": "3 Beat FX (Reverb, Echo, Flanger); 6 Sound Color FX (Space, Dub Echo, Sweep, Noise, Crush, Filter)",
    "stems": null,
    "battery": "none stated",
    "wireless": "Wi-Fi 802.11a/b/g/n/ac; Bluetooth Classic (SBC, AAC); SonicLink 2.4 GHz monitoring",
    "dims": [
     638,
     359.2,
     89.9
    ],
    "weight": 5.2,
    "inputs": [
     "1 x mic 6.35 mm TRS"
    ],
    "outputs": [
     "master XLR",
     "master RCA",
     "headphones 3.5 mm"
    ],
    "usb": [
     "1 x USB-C (storage)",
     "1 x USB-C (PC/Mac/mobile)",
     "1 x USB-C (power supply)"
    ],
    "otherPorts": [],
    "soundcard": "20 Hz-20 kHz, S/N 112 dB, THD 0.003% (USB); bit depth and sample rate not stated",
    "power": "Mains adapter (AC adapter supplied)",
    "software": [
     "rekordbox (hardware unlock)",
     "rekordbox for iOS",
     "djay Pro / djay for iOS",
     "Serato DJ Lite",
     "Serato DJ Pro (subscription)"
    ],
    "released": 2026,
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-systems/xdj-an/black/",
     "https://djtechtools.com/2026/07/09/alphatheta-xdj-an-a-1200-standalone-2-channel-replacing-the-xdj-rr-only-takes-usb-c-drives/"
    ]
   }
  },
  {
   "id": "alp-xdjaz",
   "sku": "ALP-XDJAZ",
   "brand": "AlphaTheta",
   "model": "XDJ-AZ",
   "name": "AlphaTheta XDJ-AZ All-In-One DJ System w/ SonicLink & 10.1\" Touchscreen",
   "type": "all-in-one",
   "img": "img/alp-xdjaz.webp",
   "price": 5299.0,
   "rrp": 5699.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-w-soniclink-10-1-touchscreen",
    "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-w-soniclink-and-10-1-touchscreen"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-ALP-XDJAZG*4",
     "price": 4829.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-gold-model-limited-edition?obx=true",
      "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-gold-model-limited-edition?obx=true"
     },
     "label": "Gold limited edition"
    },
    {
     "sku": "OBX-ALP-XDJAZ*7",
     "price": 5199.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-w-soniclink-10-1-touchscreen?obx=true",
      "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-w-soniclink-and-10-1-touchscreen?obx=true"
     },
     "label": null
    },
    {
     "sku": "OBX-ALP-XDJAZG*2",
     "price": 5399.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-gold-model-limited-edition?obx=true",
      "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-all-in-one-dj-system-gold-model-limited-edition?obx=true"
     },
     "label": "Gold limited edition"
    }
   ],
   "bundles": [
    {
     "sku": "ALP-PK-XDJAZPACK",
     "price": 10505.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-dj-bundle-hdjf10-headphones-2x-wave-eight-speakers-stands",
      "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-dj-bundle-hdjf10-headphones-2x-wave-eight-speakers-and-stands"
     },
     "name": "DJ Bundle HDJF10 Headphones, 2x Wave Eight Speakers & Stands"
    },
    {
     "sku": "ALP-PK-XDJAZEON",
     "price": 9025.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/alphatheta-xdj-az-dj-bundle-w-aiaiai-tma-2-dj-headphones-2x-jbl-eon715-speakers-stands",
      "mannys": "https://mannys.com.au/products/alphatheta-xdj-az-dj-bundle-w-aiaiai-tma-2-dj-headphones-2x-jbl-eon715-speakers-and-stands"
     },
     "name": "DJ Bundle w/ AIAIAI TMA-2 DJ Headphones, 2x JBL EON715 Speakers & Stands"
    }
   ],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated. USB-C for PC/Mac. No Linux evidence.",
    "control": "USB-C used for rekordbox Performance mode and Serato DJ Pro. Protocol not documented.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "PC mode on Linux is unverified.",
     "4-deck standalone playback; also PRO DJ LINK over LAN."
    ],
    "summary": "Plays from USB drives, streaming and cloud with no computer, so the host OS does not matter. PC mode on Linux has no evidence and no Mixxx mapping exists.",
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-systems/xdj-az/black/"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "206 mm full-size",
    "padsPerDeck": 8,
    "screens": "10.1-inch capacitive touchscreen",
    "standaloneMixer": true,
    "fx": "Beat FX and Sound Color FX (counts not on page)",
    "stems": null,
    "battery": "none",
    "wireless": "Wi-Fi 802.11a/b/g/n/ac; Bluetooth 5.3 (SBC, AAC); SonicLink for HDJ-F10",
    "dims": [
     895,
     504.1,
     133.4
    ],
    "weight": 13.5,
    "inputs": [
     "2 x line/phono RCA",
     "2 x mic (XLR/6.35 mm TRS)"
    ],
    "outputs": [
     "master XLR",
     "master RCA",
     "booth 6.35 mm TRS",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "2 x USB-A (top, storage)",
     "1 x USB-C (PC/Mac)"
    ],
    "otherPorts": [
     "1 x LAN 100BASE-TX"
    ],
    "soundcard": "ESS 32-bit D/A; 20 Hz-20 kHz, S/N 115 dB, THD 0.0018% (USB); sample rate not stated",
    "power": "Mains",
    "software": [
     "rekordbox (hardware unlock)",
     "rekordbox for iOS/Android",
     "Serato DJ Pro"
    ],
    "released": 2024,
    "sources": [
     "https://alphatheta.com/en/product/all-in-one-dj-systems/xdj-az/black/"
    ]
   }
  },
  {
   "id": "den-prime4g2",
   "sku": "DEN-PRIME4G2",
   "brand": "Denon DJ",
   "model": "Prime 4 G2",
   "name": "Denon Prime 4 G2 4-Channel Standalone DJ System w/ FX, Lighting Output & Stems",
   "type": "all-in-one",
   "img": "img/den-prime4g2.webp",
   "price": 3759.0,
   "rrp": 3995.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/denon-prime-4-g2-4-channel-standalone-dj-system-w-fx-lighting-output-stems",
    "mannys": "https://mannys.com.au/products/denon-prime-4-g2-4-channel-standalone-dj-system-w-fx-lighting-output-stems"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated. Dual-role USB-C 'Computer/Media' port. The older Prime 4 exposes 8 output channels under PipeWire, per PR #4027 comments. No G2 evidence.",
    "control": "MIDI expected from the Prime family; no G2 evidence. OmniSource (Serato, djay, VirtualDJ with Engine OS) is 'coming soon'.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/4027"
    },
    "standalone": true,
    "caveats": [
     "New (September 2026); the Prime 4 draft mapping (#4027) is for the older unit and its fit to the G2 is untested.",
     "Engine DJ desktop has no Linux version; Mixxx's Export to Engine DJ or on-unit analysis are the Linux routes."
    ],
    "summary": "Runs 4 decks, stems, streaming and DMX with no computer, so the host OS does not matter. No Mixxx mapping for G2 exists, and computer mode is not evidenced on Linux.",
    "sources": [
     "https://www.denondj.com/prime-4-g2",
     "https://enginedj.com/news/articles/introducing-denon-dj-prime-4-g2",
     "https://github.com/mixxxdj/mixxx/pull/4027"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "8-inch, RGB LED array (60 LEDs)",
    "padsPerDeck": 16,
    "screens": "10.1-inch 1280 x 800 multi-touch",
    "standaloneMixer": true,
    "fx": "2 internal FX modules, 25+ effects, 10 Touch FX, 4 Sweep FX, fader FX",
    "stems": "Onboard stem rendering, Instrumental and Acapella buttons, Stem FX, Stem Level EQ",
    "battery": "none",
    "wireless": "Wi-Fi 5 (802.11a/b/g/n/ac); Bluetooth 5.4",
    "dims": [
     762,
     497.1,
     104.9
    ],
    "weight": 9.9,
    "inputs": [
     "Mic 1 + Mic 2/instrument (XLR/6.35 mm combo)",
     "2 x stereo RCA (channels 3 and 4, line or phono)",
     "SD card slot",
     "optional internal SATA drive"
    ],
    "outputs": [
     "main 2 x XLR + 1 x RCA pair",
     "booth 2 x XLR",
     "zone 2 x XLR",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "USB 1: Type-C USB 2.0",
     "USB 2: Type-A USB 2.0",
     "USB 3: Type-A USB 3.0",
     "Computer/Media: Type-C USB 3.0, dual-role"
    ],
    "otherPorts": [
     "DMX 3-pin, 1 universe",
     "SD card",
     "internal SATA bay"
    ],
    "soundcard": "ESS ES9017S 32-bit DAC, main dynamic range up to 119 dB; no USB audio spec listed",
    "power": "100-240 V AC, 100 W, locking IEC inlet",
    "software": [
     "Engine DJ OS",
     "Engine Lighting",
     "Serato DJ Pro / djay / VirtualDJ via OmniSource (coming soon)"
    ],
    "released": 2026,
    "sources": [
     "https://www.denondj.com/prime-4-g2",
     "https://enginedj.com/news/articles/introducing-denon-dj-prime-4-g2"
    ]
   }
  },
  {
   "id": "den-primegoplus",
   "sku": "DEN-PRIMEGOPLUS",
   "brand": "Denon DJ",
   "model": "Prime Go+",
   "name": "Denon Prime Go + 2-Deck Rechargeable Smart DJ Console w/ 7\" Touchscreen",
   "type": "all-in-one",
   "img": "img/den-primegoplus.webp",
   "price": 1499.0,
   "rrp": 1599.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/denon-prime-go-plus-2-deck-rechargeable-smart-dj-console-w-7-touchscreen",
    "mannys": "https://mannys.com.au/products/denon-prime-go-plus-2-deck-rechargeable-smart-dj-console-w-7-touchscreen"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-DEN-PRIMEGOPLUS*2",
     "price": 1535.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/denon-prime-go-plus-2-deck-rechargeable-smart-dj-console-w-7-touchscreen?obx=true",
      "mannys": "https://mannys.com.au/products/denon-prime-go-plus-2-deck-rechargeable-smart-dj-console-w-7-touchscreen?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated by Denon. primemixxx claims the (older) Prime Go shows up as a standard USB audio device; unverified and not about the Go+.",
    "control": "USB port to computer. MIDI. Reportedly differs from the original Prime Go (pad modes and LEDs).",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/12047"
    },
    "standalone": true,
    "caveats": [
     "The Mixxx PR is for the original Prime Go, still a draft, with no hardware test results.",
     "A forum post reports Go+ MIDI commands appear different from the Go (not independently confirmed).",
     "primemixxx runs Mixxx on the unit itself; this is not PC-controller support and is verified only on the Prime Go."
    ],
    "summary": "Plays from USB, SD card, streaming and battery with no computer, so the host OS does not matter. PC mode on Linux is not evidenced for the Go+ and the only Mixxx mapping is an unfinished draft for the older Prime Go.",
    "sources": [
     "https://github.com/mixxxdj/mixxx/pull/12047",
     "https://community.enginedj.com/t/denon-dj-prime-4-traktor-mapping/64090",
     "https://github.com/gueritta/primemixxx",
     "https://www.denondj.com/prime-go-plus"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "Touch-capacitive; size not stated",
    "padsPerDeck": 4,
    "screens": "7-inch multi-gesture HD touchscreen",
    "standaloneMixer": true,
    "fx": "26 Main FX, 2 Sweep FX, Fader Echo, 10 Touch FX",
    "stems": null,
    "battery": "Built-in rechargeable; Denon press coverage says about 4 hours; capacity not stated",
    "wireless": "Wi-Fi (streaming, OTA updates); Bluetooth in and out",
    "dims": [
     411,
     274,
     53
    ],
    "weight": 3.68,
    "inputs": [
     "2 x mic XLR/6.35 mm combo",
     "1 x aux RCA pair",
     "USB for drives",
     "SD card slot",
     "Bluetooth in"
    ],
    "outputs": [
     "2 x XLR master",
     "RCA master",
     "2 x 6.35 mm booth",
     "headphones 6.35 mm + 3.5 mm",
     "Bluetooth out"
    ],
    "usb": [
     "1 x USB (drives)",
     "1 x USB (computer)"
    ],
    "otherPorts": [
     "SD card slot"
    ],
    "soundcard": "20 Hz-20 kHz +/-1 dB, dynamic range above 109 dB, S/N above 92 dB; converter not named",
    "power": "DC 19 V 3.42 A (30 W max) or battery",
    "software": [
     "Engine DJ OS",
     "Engine Lighting",
     "Serato DJ",
     "VirtualDJ"
    ],
    "released": 2024,
    "sources": [
     "https://www.denondj.com/prime-go-plus",
     "https://magneticmag.com/2024/10/denon-dj-drops-the-prime-go/"
    ]
   }
  },
  {
   "id": "den-prime4plus",
   "sku": "OBX-DEN-PRIME4PLUS*4",
   "brand": "Denon DJ",
   "model": "Prime 4+",
   "name": "Denon Prime 4+ Standalone 4-Deck DJ System w/ WiFi, Streaming & 10\" Screen",
   "type": "all-in-one",
   "img": "img/den-prime4plus.webp",
   "price": 2999.0,
   "rrp": null,
   "inStock": true,
   "openBoxOnly": true,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true",
    "mannys": "https://mannys.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-DEN-PRIME4PLUS*4",
     "price": 2999.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true",
      "mannys": "https://mannys.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true"
     },
     "label": null
    },
    {
     "sku": "OBX-DEN-PRIME4PLUS*6",
     "price": 3099.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true",
      "mannys": "https://mannys.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true"
     },
     "label": null
    },
    {
     "sku": "OBX-DEN-PRIME4PLUS*5",
     "price": 3200.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true",
      "mannys": "https://mannys.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Not stated by Denon. PR #4027 comments report 8 output channels on Linux that appear as 7.1 under PipeWire's default profile; the 'Pro Audio' profile gives Main on 1-2 and Cue on 3-4. This implies the Prime 4 audio interface works with Linux drivers (inference; not 'class compliant' stated).",
    "control": "MIDI. The Prime 4 mapping was reported working by testers in 2023.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/4027"
    },
    "standalone": true,
    "caveats": [
     "The Prime 4 mapping author tested mostly on Ubuntu Studio (2021). No forum post reports Mixxx use with the Prime 4+.",
     "The main touch screen is not driven by Mixxx.",
     "The mapping is an open draft; in October 2024 a tester found a JavaScript error in the jog code on Mixxx main. A fork reports it revived on 2.6.",
     "The browse encoder only scrolls the library when the pane has focus; VU meters flicker.",
     "Mapping is for the Prime 4; no confirmation it matches the Prime 4+.",
     "The PipeWire default profile must be changed to 'Pro Audio'.",
     "Mixxx running on the unit itself is not available: primemixxx lists the Prime 4 as untested with a display crash."
    ],
    "summary": "Plays 4 decks, streaming and stems with no computer, so the host OS does not matter. A community Prime 4 mapping exists as an unmerged draft, and its fit to the Prime 4+ and Mixxx main is uncertain.",
    "sources": [
     "https://mixxx.discourse.group/t/22404",
     "https://mixxx.discourse.group/t/32070",
     "https://github.com/mixxxdj/mixxx/pull/4027",
     "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility",
     "https://github.com/gueritta/primemixxx",
     "https://www.denondj.com/prime-4-plus"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "Denon spec sheet says 6-inch capacitive touch, RGB lighting, centre HD display; store text says 10% larger than Prime 4",
    "padsPerDeck": 16,
    "screens": "10.1-inch HD multi-touch; OLED screens for FX; HD jog centre displays",
    "standaloneMixer": true,
    "fx": "25+ Main FX (2 modules with OLED), 4 Sweep FX, Touch FX",
    "stems": "Standalone stem separation (Engine DJ)",
    "battery": "none",
    "wireless": "Wi-Fi; Bluetooth in and out",
    "dims": [
     728.5,
     496.8,
     103.6
    ],
    "weight": 9.68,
    "inputs": [
     "1 x mic XLR/6.35 mm combo (spec page; store text says 2 mic sections)",
     "2 x stereo RCA phono/line",
     "2 x stereo RCA line",
     "4 x USB-A",
     "1 x USB-B",
     "SD/SDHC slot",
     "Bluetooth in"
    ],
    "outputs": [
     "main 2 x XLR",
     "zone 2 x XLR",
     "booth 2 x XLR",
     "1 x dual RCA",
     "headphones 3.5 mm + 6.35 mm",
     "Bluetooth out"
    ],
    "usb": [
     "4 x USB-A",
     "1 x USB-B"
    ],
    "otherPorts": [
     "1 x Ethernet",
     "SD/SDHC",
     "internal 2.5-inch SATA bay"
    ],
    "soundcard": "not listed",
    "power": "Mains, IEC cable",
    "software": [
     "Engine DJ OS",
     "Engine DJ desktop",
     "Engine Lighting",
     "Serato DJ Pro (unlocked in computer mode)",
     "VirtualDJ (paid licence)"
    ],
    "released": 2023,
    "sources": [
     "https://www.denondj.com/prime-4-plus",
     "https://www.storedj.com.au/products/denon-prime-4-standalone-4-deck-dj-system-w-wifi-streaming-and-10-screen?obx=true"
    ]
   }
  },
  {
   "id": "ni-tks3",
   "sku": "NI-TKS3",
   "brand": "Native Instruments",
   "model": "Traktor Kontrol S3",
   "name": "Native Instruments Traktor Kontrol S3 4-Deck DJ Controller",
   "type": "controller",
   "img": "img/ni-tks3.webp",
   "price": 759.0,
   "rrp": 759.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-kontrol-s3-4-deck-dj-controller",
    "mannys": "https://mannys.com.au/products/native-instruments-traktor-kontrol-s3-4-deck-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "USB audio class compliant (Mixxx manual: works without proprietary drivers on GNU/Linux and macOS). Main out channels 1-2, headphones channels 3-4.",
    "control": "USB HID (USB ID 17cc:1900, usage page 0xff01). Select the HID device in Mixxx Preferences to load the mapping.",
    "mixxx": {
     "status": "bundled",
     "since": "since 2.3 or earlier",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_s3.html"
    },
    "standalone": false,
    "caveats": [
     "The Mixxx manual page lists no udev rules; HID access may need a rule (not verified).",
     "Mixxx manual says nothing about firmware.",
     "Line vs mic input is selected with SHIFT + EXT; peak/clip display is software only.",
     "Runs on USB bus power but a power supply gives brighter LEDs and louder headphones."
    ],
    "summary": "The S3 is class-compliant USB audio plus HID, with a mapping bundled in Mixxx. Linux needs no vendor driver.",
    "sources": [
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_s3.html",
     "https://raw.githubusercontent.com/mixxxdj/mixxx/2.6/res/controllers/Traktor%20Kontrol%20S3.hid.xml"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "14 cm (5.5 in) touch-sensitive wheels with RGB ring (capacitive; not motorised)",
    "padsPerDeck": 8,
    "screens": "none (jog ring lights only)",
    "standaloneMixer": null,
    "fx": "Mixer FX: 8 effects and 3 filters per channel, plus Traktor deck FX",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     544,
     316,
     61.3
    ],
    "weight": 3.23,
    "inputs": [
     "1 x combo XLR/6.35 mm mic (front)",
     "RCA line input (rear, for external audio; mic and line are not both active; SHIFT+EXT switches)"
    ],
    "outputs": [
     "main XLR",
     "main RCA",
     "booth 6.35 mm TRS",
     "headphones 3.5 mm + 6.35 mm"
    ],
    "usb": [
     "1 x USB (device; B type assumed, not confirmed)"
    ],
    "otherPorts": [
     "DC power input"
    ],
    "soundcard": "24-bit/96 kHz is stated by NI for the S4 MK3; for the S3 the retailer text does not give bit depth",
    "power": "USB bus power or included power supply",
    "software": [
     "Traktor Pro (3/4 depending on listing)",
     "Traktor DJ 2 (iOS)",
     "Serato DJ (as of 3.2.1)"
    ],
    "released": 2017,
    "sources": [
     "store-desc/NI-TKS3.txt",
     "https://www.native-instruments.com/en/products/traktor/dj-controllers/traktor-kontrol-s3/compare/",
     "https://moogaudio.com/products/native-instruments-traktor-kontrol-s3-dj-controller"
    ]
   }
  },
  {
   "id": "ni-tks4mk3",
   "sku": "NI-TKS4MK3",
   "brand": "Native Instruments",
   "model": "Traktor Kontrol S4 MK3",
   "name": "Native Instruments Traktor Kontrol S4 MK3 4-Deck DJ Controller",
   "type": "controller",
   "img": "img/ni-tks4mk3.webp",
   "price": 1359.0,
   "rrp": 1359.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-kontrol-s4-mk3-4-deck-dj-controller",
    "mannys": "https://mannys.com.au/products/native-instruments-traktor-kontrol-s4-mk3-4-deck-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "USB audio class compliant per the Mixxx manual. Main out channels 1-2, headphones channels 3-4. Sound card is 24-bit/96 kHz (store text).",
    "control": "USB HID. A newer bulk-endpoint mapping exists on Mixxx main only (per the brief).",
    "mixxx": {
     "status": "bundled",
     "since": "since 2.4",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_s4_mk3.html"
    },
    "standalone": false,
    "caveats": [
     "Screens are not drawn by Mixxx.",
     "Haptic Drive jog motors are only partly implemented and in beta; they are disabled by default (UseMotors = true in the mapping options to enable).",
     "Hardware mixer knobs change output gain physically; enable the mapping options to control the Mixxx mixer instead.",
     "Mixxx manual says non-ALSA sound APIs reportedly break the master VU meter and halve output volume.",
     "The S4 MK3 needs its own power supply and cannot run on USB power.",
     "Beatjump and stems support arrived in Mixxx 2.6.0."
    ],
    "summary": "The S4 MK3 is class-compliant USB audio plus HID, and Mixxx has had a mapping since 2.4. The screens are not driven and the jog motors are beta.",
    "sources": [
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_s4_mk3.html",
     "https://www.adorama.com/ni25221.html"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "motorised Haptic Drive, touch-sensitive jog wheels with RGB ring (diameter not confirmed; about 5 in per one review)",
    "padsPerDeck": 8,
    "screens": "2 x high-resolution colour displays",
    "standaloneMixer": null,
    "fx": "Mixer FX (8 effects + 3 filters per channel) plus Traktor deck FX",
    "stems": "Stem control in Traktor Pro 4",
    "battery": "none",
    "wireless": "none",
    "dims": [
     542,
     339,
     60.5
    ],
    "weight": 4.3,
    "inputs": [
     "2 x stereo phono/line",
     "2 x stereo line",
     "2 x mic (XLR and 6.35 mm TRS)"
    ],
    "outputs": [
     "2 x stereo main (RCA phono/line and XLR)",
     "1 x stereo booth 6.35 mm TRS",
     "2 x mirrored headphones (3.5 mm TRS and 6.35 mm TRS)"
    ],
    "usb": [
     "USB hub (store text; port count and types not confirmed)"
    ],
    "otherPorts": [
     "DC power input"
    ],
    "soundcard": "24-bit / 96 kHz",
    "power": "mains adapter (cannot run on USB power per the Mixxx manual)",
    "software": [
     "Traktor Pro 4",
     "Serato DJ Pro (per NI marketing, not checked)"
    ],
    "released": 2023,
    "sources": [
     "store-desc/NI-TKS4MK3.txt",
     "https://www.adorama.com/ni25221.html",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_s4_mk3.html"
    ]
   }
  },
  {
   "id": "ni-tkx1mk3",
   "sku": "NI-TKX1MK3",
   "brand": "Native Instruments",
   "model": "Traktor Kontrol X1 MK3",
   "name": "Native Instruments Traktor Kontrol X1 MK3 Controller for Effects, Loops & Mixing",
   "type": "modular",
   "img": "img/ni-tkx1mk3.webp",
   "price": 429.0,
   "rrp": 429.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-kontrol-x1-mk3-controller",
    "mannys": "https://mannys.com.au/products/native-instruments-traktor-kontrol-x1-mk3-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "No sound card (the X1 is an add-on controller with a USB hub). Nothing to configure for audio.",
    "control": "Not confirmed. NI-supplied Traktor mapping uses NI software; the USB protocol (HID or MIDI mode) was not verified for Linux.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/32843"
    },
    "standalone": false,
    "caveats": [
     "No confirmed Linux report. The unit has no sound card, so only control data matters.",
     "FX knobs were not mapped in the tested branch (2025-12).",
     "On Linux the unit must be used through HID, because the Native Instruments MIDI mode is provided by a vendor driver (forum statement).",
     "The bundled Mixxx 'Traktor Kontrol X1' mapping is for an older X1 (MIDI), not the MK3. Pull request 17361 (open, 2026-10-25) adds X1 MK1 support, again not the MK3.",
     "A community gist for Mixxx 2.5 covers X1 MK2 HID (USB ID 17cc:1220), not the MK3.",
     "NI says the factory X1 MK3 mapping is built into Traktor (QML), so the MK3 may be unusable without a custom mapping.",
     "I found no Mixxx forum, GitHub issue or PR for the X1 MK3."
    ],
    "summary": "A community Mixxx mapping exists in the GitHub repository infifox/mixxx-traktor-controllers. One tester found that the FX knobs do nothing. No post shows complete use on Linux.",
    "sources": [
     "https://mixxx.discourse.group/t/32843",
     "https://mixxx.discourse.group/t/32417",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_x1.html",
     "https://github.com/mixxxdj/mixxx/pull/17361",
     "https://gist.github.com/stotes/17e2c7b9f8b2d002ed6358bf8d16f05b",
     "https://support.native-instruments.com/support/solutions/articles/69000879388-traktor-x1-mk3-overmapping-instructions"
    ]
   },
   "specs": {
    "decks": 0,
    "channels": 0,
    "jog": "none (add-on controller with a rotary encoder section)",
    "padsPerDeck": null,
    "screens": "5 x OLED displays",
    "standaloneMixer": false,
    "fx": "Controls Traktor effects",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     192.22,
     323.22,
     55.96
    ],
    "weight": 0.754,
    "inputs": [],
    "outputs": [],
    "usb": [
     "1 x USB-B (to computer)",
     "3 x USB-A (powered hub, needs the included power supply)"
    ],
    "otherPorts": [
     "15 V 1.2 A centre-positive DC input"
    ],
    "soundcard": "none",
    "power": "USB bus power with the computer; included mains supply needed to power hub devices",
    "software": [
     "Traktor Pro 4",
     "Traktor Pro 3 (store text)"
    ],
    "released": 2022,
    "sources": [
     "https://www.andertons.co.uk/traktor/native-instruments-traktor-kontrol-x1-mk3",
     "store-desc/NI-TKX1MK3.txt"
    ]
   }
  },
  {
   "id": "ni-tkmx2",
   "sku": "NI-TKMX2",
   "brand": "Native Instruments",
   "model": "Traktor MX2",
   "name": "Native Instruments Traktor MX2 DJ Controller 2-Deck DJ Controller",
   "type": "controller",
   "img": "img/ni-tkmx2.webp",
   "price": 659.0,
   "rrp": 699.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-mx2-dj-controller-2-deck-dj-controller",
    "mannys": "https://mannys.com.au/products/native-instruments-traktor-mx2-dj-controller-2-deck-dj-controller"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-NI-TKMX2*3",
     "price": 669.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-mx2-dj-controller-2-deck-dj-controller?obx=true",
      "mannys": "https://mannys.com.au/products/native-instruments-traktor-mx2-dj-controller-2-deck-dj-controller?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Built-in sound card, 24-bit/96 kHz. The Mixxx manual lists main out channels 1-2 and headphones channels 3-4. The manual does not explicitly say class compliant (an inference from HID plus a working Mixxx mapping).",
    "control": "USB HID (USB ID 17cc:2420).",
    "mixxx": {
     "status": "bundled",
     "since": "from 2.6 (not released yet; latest stable is 2.5.6)",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_mx2.html"
    },
    "standalone": false,
    "caveats": [
     "The mapping is in the Mixxx 2.6 branch only. Mixxx 2.6 is not released yet. On Mixxx 2.5.6 you must copy the mapping files from the Mixxx source tree by hand, and they may need 2.6 features.",
     "A forum user ran it on Kubuntu 25.10 with the Mixxx 2.6 beta (2026-03). Loops and hotcues worked; pad colours did not always update.",
     "The Mixxx manual has no Linux section and mentions no udev rule.",
     "The Gain knob is unmapped. The Patterns button is not implemented.",
     "Mixxx 2.6 had not been released when I checked the release list (latest 2.5.6), so the mapping may not be in a release yet."
    ],
    "summary": "The MX2 has a mapping bundled from Mixxx 2.6 and uses HID with a built-in sound card. The manual has no Linux-specific notes.",
    "sources": [
     "https://mixxx.discourse.group/t/33225",
     "https://mixxx.discourse.group/t/34243",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_mx2.html",
     "https://github.com/mixxxdj/mixxx/pull/15897",
     "https://raw.githubusercontent.com/mixxxdj/mixxx/2.6/res/controllers/Traktor%20MX2.hid.xml"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "touch-sensitive jog wheels with Turntable and Jog modes (not motorised)",
    "padsPerDeck": 8,
    "screens": "none stated (backlit shell and LEDs)",
    "standaloneMixer": null,
    "fx": "Mixer FX (9 effects, one dial); over 40 Traktor effects",
    "stems": "Stem control (volume, filter, FX per stem); Pattern Player",
    "battery": "none",
    "wireless": "none",
    "dims": [
     511.4,
     323.1,
     61.9
    ],
    "weight": 2.73,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "master 2 x RCA",
     "master 3.5 mm stereo mini jack",
     "headphones 3.5 mm",
     "headphones 6.35 mm (store text)"
    ],
    "usb": [
     "1 x USB-C (device)"
    ],
    "otherPorts": [
     "DC power input"
    ],
    "soundcard": "24-bit / 96 kHz",
    "power": "included power supply (Thomann); USB-C also connects the computer",
    "software": [
     "Traktor Pro 4"
    ],
    "released": 2025,
    "sources": [
     "https://www.thomannmusic.com/native_instruments_traktor_mx2.htm",
     "store-desc/NI-TKMX2.txt"
    ]
   }
  },
  {
   "id": "ni-traktorz1mk2",
   "sku": "NI-TRAKTORZ1MK2",
   "brand": "Native Instruments",
   "model": "Traktor Z1 MK2",
   "name": "Native Instruments Traktor Z1 MKII Ultra-Compact Mixer Controller & Soundcard",
   "type": "modular",
   "img": "img/ni-traktorz1mk2.webp",
   "price": 369.0,
   "rrp": 369.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/native-instruments-traktor-z1-mkii-ultra-compact-mixer-controller-and-soundcard",
    "mannys": "https://mannys.com.au/products/native-instruments-traktor-z1-mkii-ultra-compact-mixer-controller-and-soundcard"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "No direct source for the MK2. The original Z1 is USB audio class compliant per the Mixxx manual; the MK2 is a different device, so class compliance for the MK2 is an inference. The MK2 has a 24-bit/96 kHz sound card.",
    "control": "HID presumably (Traktor Z1 MK2 mapping by a forum user exists); not confirmed from a readable source.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/mappings-for-the-native-instruments-traktor-z1-mk2/32417"
    },
    "standalone": false,
    "caveats": [
     "The mapping author states full feature parity with Traktor. No other user confirms it, and no post states Linux use.",
     "The bundled 'Traktor Kontrol Z1' mapping does NOT cover the Z1 MK2 (a Mixxx maintainer, https://github.com/mixxxdj/mixxx/issues/14154). USB ID of the bundled mapping is 17cc:1210, the original Z1.",
     "With the bundled mapping an MK2 user got only the main and headphone volume knobs working (same issue).",
     "A community MK2 mapping exists on the Mixxx forum, pointed to by a maintainer. I could not open the page (HTTP 403), so I cannot state its quality or Linux testing.",
     "Bundled Z1 mapping had a 2.5.5 regression, fixed by pull request 16182 (https://github.com/mixxxdj/mixxx/pull/16182). Not relevant to the MK2."
    ],
    "summary": "The Z1 MK2 is not covered by the bundled Z1 mapping. A community mapping exists on the Mixxx forum, but I could not read it.",
    "sources": [
     "https://github.com/mixxxdj/mixxx/issues/14154",
     "https://mixxx.discourse.group/t/mappings-for-the-native-instruments-traktor-z1-mk2/32417",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/native_instruments_traktor_kontrol_z1.html"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "none (mixer controller, no jog wheels)",
    "padsPerDeck": null,
    "screens": "3 x OLED displays",
    "standaloneMixer": null,
    "fx": "Mixer FX (9 effects, one knob)",
    "stems": "Stem control layer (volume per stem)",
    "battery": "none",
    "wireless": "none",
    "dims": [
     323,
     129,
     56
    ],
    "weight": 0.754,
    "inputs": [],
    "outputs": [
     "2 x RCA line out (Thomann text); NI/store text also mentions a mini-jack main out (conflict, see Uncertain)",
     "headphones 3.5 mm"
    ],
    "usb": [
     "1 x USB-B"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 96 kHz",
    "power": "USB bus power (assumed from original Z1; not verified for MK2)",
    "software": [
     "Traktor Pro 4"
    ],
    "released": 2022,
    "sources": [
     "https://www.thomannmusic.com/native_instruments_traktor_z1_mk2.htm",
     "store-desc/NI-TRAKTORZ1MK2.txt"
    ]
   }
  },
  {
   "id": "num-mixstreampp",
   "sku": "NUM-MIXSTREAMPP",
   "brand": "Numark",
   "model": "Mixstream Pro+",
   "name": "Numark Mixstream Pro + Standalone Streaming DJ Controller w/ Wi-Fi Streaming",
   "type": "all-in-one",
   "img": "img/num-mixstreampp.webp",
   "price": 1049.0,
   "rrp": 1199.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-mixstream-pro-standalone-streaming-dj-controller-w-wi-fi-streaming",
    "mannys": "https://mannys.com.au/products/numark-mixstream-pro-standalone-streaming-dj-controller-w-wi-fi-streaming"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-NUM-MIXSTREAMPP*2",
     "price": 1159.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/numark-mixstream-pro-standalone-streaming-dj-controller-w-wi-fi-streaming?obx=true",
      "mannys": "https://mannys.com.au/products/numark-mixstream-pro-standalone-streaming-dj-controller-w-wi-fi-streaming?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Class compliant per the Mixxx 2.6 page for the Mixstream Pro (no driver on Linux or macOS). The Pro+ is not named on that page, so this is an inference.",
    "control": "USB MIDI in Computer Mode",
    "mixxx": {
     "status": "bundled",
     "since": "from 2.6 (not released yet; latest stable is 2.5.6)",
     "url": "https://github.com/mixxxdj/mixxx/pull/15732"
    },
    "standalone": true,
    "caveats": [
     "The mapping is in the Mixxx 2.6 branch only. Mixxx 2.6 is not released yet. On Mixxx 2.5.6 you must copy the mapping files from the Mixxx source tree by hand, and they may need 2.6 features.",
     "The mapping is named for the Mixstream Pro. Its fit to the Pro+ is an inference from the shared hardware layout.",
     "The touch screen does not work with Mixxx in computer mode.",
     "A forum user (2026-10) says the Mixstream Pro mapping covers the Pro+ after fixes to the pitch fader direction and cue button.",
     "Mixxx mapping is named 'Numark Mixstream Pro'; no explicit confirmation it covers the Pro+ (inference from same hardware family)",
     "Computer Mode must be selected on the unit's Source screen; the unit restarts",
     "Touchscreen and Lighting unused in Mixxx",
     "Windows driver 1.0.5 is for Windows only"
    ],
    "summary": "Runs stand-alone with no computer and has a Computer Mode that works with Mixxx 2.6 on Linux. Pro+ coverage by the Pro mapping is inferred, not confirmed.",
    "sources": [
     "https://mixxx.discourse.group/t/24858",
     "https://mixxx.discourse.group/t/34401",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixstream_pro.html",
     "https://github.com/mixxxdj/mixxx/pull/15732",
     "https://www.numark.com/product/mixstream-pro-plus"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "6 in capacitive-touch scratch wheels (Smart Scratch)",
    "padsPerDeck": 4,
    "screens": "7 in multi-gesture touchscreen",
    "standaloneMixer": true,
    "fx": "4 built-in effects plus 2 toggles (Engine OS)",
    "stems": null,
    "battery": "none (mains adapter 12 V 3 A)",
    "wireless": "Wi-Fi (streaming); Bluetooth not listed",
    "dims": [
     566,
     284,
     74
    ],
    "weight": 3.68,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "2 x balanced XLR main",
     "1 x RCA main",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "2 x USB host (drives)",
     "1 x USB to computer"
    ],
    "otherPorts": [
     "SD card slot"
    ],
    "soundcard": "Not stated on page; Mixxx page: 4.0 output, stereo input",
    "power": "Mains adapter 12 V 3 A",
    "software": [
     "Engine DJ OS (built in)",
     "Serato DJ Lite/Pro",
     "VirtualDJ",
     "Engine DJ desktop"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/mixstream-pro-plus"
    ]
   }
  },
  {
   "id": "num-mixstreampgo",
   "sku": "NUM-MIXSTREAMPGO",
   "brand": "Numark",
   "model": "Mixstream Pro Go",
   "name": "Numark Mixstream Pro Go Standalone DJ Controller w/ Rechargeable Battery & Wifi",
   "type": "all-in-one",
   "img": "img/num-mixstreampgo.webp",
   "price": 1249.0,
   "rrp": 1499.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-mixstream-pro-go-standalone-dj-controller-w-rechargeable-battery-and-wifi",
    "mannys": "https://mannys.com.au/products/numark-mixstream-pro-go-standalone-dj-controller-w-rechargeable-battery-and-wifi"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Same family as Mixstream Pro (class compliant, inference; Pro Go not named on the Mixxx page).",
    "control": "USB MIDI in Computer Mode",
    "mixxx": {
     "status": "bundled",
     "since": "from 2.6 (not released yet; latest stable is 2.5.6)",
     "url": "https://github.com/mixxxdj/mixxx/pull/15732"
    },
    "standalone": true,
    "caveats": [
     "The mapping is in the Mixxx 2.6 branch only. Mixxx 2.6 is not released yet. On Mixxx 2.5.6 you must copy the mapping files from the Mixxx source tree by hand, and they may need 2.6 features.",
     "The mapping is named for the Mixstream Pro. Its fit to the Pro Go is an inference from the shared hardware layout.",
     "The touch screen does not work with Mixxx in computer mode.",
     "Pro Go coverage is inferred; the combined Pro and Pro GO pull request #15644 was closed unmerged, the merged one names only the Pro",
     "Numark lists Serato DJ support as 'planned'; VirtualDJ only at launch",
     "Touchscreen and Lighting unused in Mixxx"
    ],
    "summary": "Battery-powered stand-alone unit that also has a Computer Mode usable with Mixxx on Linux. Coverage by the Mixstream Pro mapping is an inference.",
    "sources": [
     "https://mixxx.discourse.group/t/24858",
     "https://mixxx.discourse.group/t/34401",
     "https://github.com/mixxxdj/mixxx/pull/15644",
     "https://github.com/mixxxdj/mixxx/pull/15732",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixstream_pro.html",
     "https://www.numark.com/product/mixstream-pro-go"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "6 in capacitive-touch scratch wheels",
    "padsPerDeck": 4,
    "screens": "7 in multi-gesture touchscreen",
    "standaloneMixer": true,
    "fx": "4 effects (Echo, Flanger, Delay, Phaser) plus 2 toggles",
    "stems": null,
    "battery": "built-in rechargeable (capacity not stated)",
    "wireless": "Wi-Fi; Bluetooth not listed",
    "dims": [
     566,
     284,
     74
    ],
    "weight": 3.7,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "1 x XLR pair main",
     "1 x RCA pair main",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "2 x USB host",
     "1 x USB to computer"
    ],
    "otherPorts": [
     "SD card slot"
    ],
    "soundcard": null,
    "power": "Internal battery or mains adapter (19 V 3.42 A)",
    "software": [
     "Engine DJ OS",
     "VirtualDJ",
     "Serato DJ (planned)",
     "Engine DJ desktop"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/mixstream-pro-go"
    ]
   }
  },
  {
   "id": "num-mixtrackgo",
   "sku": "NUM-MIXTRACKGO",
   "brand": "Numark",
   "model": "Mixtrack Go",
   "name": "Numark Mixtrack Go Pocket DJ Controller",
   "type": "controller",
   "img": "img/num-mixtrackgo.webp",
   "price": 159.0,
   "rrp": 159.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-mixtrack-go-pocket-dj-controller",
    "mannys": "https://mannys.com.au/products/numark-mixtrack-go-pocket-dj-controller"
   },
   "variants": [
    {
     "sku": "NUM-MIXTGOCREAM",
     "price": 159.0,
     "inStock": false,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/numark-mixtrack-go-pocket-dj-controller-cream",
      "mannys": "https://mannys.com.au/products/numark-mixtrack-go-pocket-dj-controller-cream"
     },
     "label": "Cream"
    }
   ],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Numark: class-compliant USB, no driver installation, 24-bit/48 kHz",
    "control": "USB MIDI, plus Bluetooth LE MIDI",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/16813"
    },
    "standalone": false,
    "caveats": [
     "Two forum mappings also exist (2026-07). No poster states the operating system used.",
     "The LEDs flash in a demo pattern until the mapping sends a stop message.",
     "Mapping is an open pull request, not bundled in any release",
     "Linux use is inferred from the class-compliant claim; no Linux report found"
    ],
    "summary": "Class-compliant and bus-powered, so it should work on Linux. A community Mixxx mapping exists as an open pull request.",
    "sources": [
     "https://mixxx.discourse.group/t/34022",
     "https://mixxx.discourse.group/t/33967",
     "https://www.numark.com/new/mixtrack-go/",
     "https://github.com/mixxxdj/mixxx/pull/16813"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "capacitive touch (small)",
    "padsPerDeck": 4,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Pad FX mode",
    "stems": "Pad mode plus Acapella/Instrumental buttons",
    "battery": "none (USB bus power)",
    "wireless": "Bluetooth LE MIDI",
    "dims": [
     324,
     93,
     40
    ],
    "weight": 0.6,
    "inputs": [],
    "outputs": [
     "built-in audio interface for headphone preview (jack not listed on page)"
    ],
    "usb": [
     "1 x USB-C (device)"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 48 kHz",
    "power": "USB bus power 5 V 500 mA",
    "software": [
     "Serato DJ Lite",
     "Algoriddim djay",
     "Serato DJ Pro (licence)",
     "VirtualDJ (licence)"
    ],
    "released": 2026,
    "sources": [
     "https://www.numark.com/new/mixtrack-go/"
    ]
   }
  },
  {
   "id": "num-mtplatfx",
   "sku": "NUM-MTPLATFX",
   "brand": "Numark",
   "model": "Mixtrack Platinum FX",
   "name": "Numark Mixtrack Platinum FX 4-Deck Advanced DJ Controller w/ Jog Wheel Displays & FX",
   "type": "controller",
   "img": "img/num-mtplatfx.webp",
   "price": 439.0,
   "rrp": 439.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-mixtrack-platinum-fx-4-deck-advanced-dj-controller-w-jog-wheel-displays-and-fx",
    "mannys": "https://mannys.com.au/products/numark-mixtrack-platinum-fx-4-deck-advanced-dj-controller-w-jog-wheel-displays-and-fx"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Class compliant (Mixxx manual)",
    "control": "USB MIDI",
    "mixxx": {
     "status": "bundled",
     "since": "since 2.5",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixtrack_platinum_fx.html"
    },
    "standalone": false,
    "caveats": [
     "Firmware v1.10 needed; installer runs only on Windows or macOS",
     "Mic not available to the computer",
     "Jog displays: time-remaining shows elapsed time only"
    ],
    "summary": "Class compliant and has a bundled Mixxx mapping. Firmware v1.10 must be installed from Windows or macOS first.",
    "sources": [
     "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixtrack_platinum_fx.html",
     "https://www.numark.com/product/mixtrack-platinum-fx"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 2,
    "jog": "6 in capacitive touch with displays",
    "padsPerDeck": 8,
    "screens": "2 jog wheel displays",
    "standaloneMixer": false,
    "fx": "6 quick-launch FX with paddles",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     536,
     246,
     51
    ],
    "weight": 2.3,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "1 x RCA stereo",
     "1 x 6.35 mm TRS",
     "1 x 3.5 mm TRS (headphones)"
    ],
    "usb": [
     "1 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 44.1 kHz",
    "power": "USB bus power",
    "software": [
     "Serato DJ Lite",
     "Serato DJ Pro (upgrade)",
     "SoundSwitch trial"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/mixtrack-platinum-fx"
    ]
   }
  },
  {
   "id": "num-mtprofx",
   "sku": "NUM-MTPROFX",
   "brand": "Numark",
   "model": "Mixtrack Pro FX",
   "name": "Numark Mixtrack Pro FX 2-Deck DJ Controller w/ Effects Paddles",
   "type": "controller",
   "img": "img/num-mtprofx.webp",
   "price": 369.0,
   "rrp": 369.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-mixtrack-pro-fx-2-deck-dj-controller-w-effects-paddles",
    "mannys": "https://mannys.com.au/products/numark-mixtrack-pro-fx-2-deck-dj-controller-w-effects-paddles"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Class compliance not stated on the Mixxx page; the sister Platinum FX and NS4FX pages state class compliant (inference)",
    "control": "USB MIDI",
    "mixxx": {
     "status": "bundled",
     "since": "since 2.3 or earlier",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixtrack_pro_fx.html"
    },
    "standalone": false,
    "caveats": [
     "Mic knob is hardware-mixed",
     "Pitch range set separately in Mixxx preferences",
     "Possible firmware update (Platinum FX needs v1.10); Pro FX not stated"
    ],
    "summary": "Has a bundled Mixxx mapping and no Linux problems are documented. Class compliance is inferred from sibling models.",
    "sources": [
     "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_mixtrack_pro_fx.html",
     "https://www.numark.com/product/mixtrack-pro-fx"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "6 in capacitive touch",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "6 quick-launch FX with paddles",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     536,
     246,
     51
    ],
    "weight": 2.4,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "1 x RCA stereo",
     "1 x 6.35 mm TRS",
     "1 x 3.5 mm TRS"
    ],
    "usb": [
     "1 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 44.1 kHz",
    "power": "USB bus power",
    "software": [
     "Serato DJ Lite",
     "Serato DJ Pro (upgrade)",
     "SoundSwitch trial"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/mixtrack-pro-fx"
    ]
   }
  },
  {
   "id": "num-ns4fx",
   "sku": "NUM-NS4FX",
   "brand": "Numark",
   "model": "NS4FX",
   "name": "Numark NS4FX Professional 4-Deck DJ Controller",
   "type": "controller",
   "img": "img/num-ns4fx.webp",
   "price": 679.0,
   "rrp": 679.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-ns4fx-professional-4-deck-dj-controller",
    "mannys": "https://mannys.com.au/products/numark-ns4fx-professional-4-deck-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "Class compliant (Mixxx manual)",
    "control": "USB MIDI",
    "mixxx": {
     "status": "bundled",
     "since": "from 2.6 (not released yet; latest stable is 2.5.6)",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_ns4fx.html"
    },
    "standalone": false,
    "caveats": [
     "The mapping is in the Mixxx 2.6 branch only. Mixxx 2.6 is not released yet. On Mixxx 2.5.6 you must copy the mapping files from the Mixxx source tree by hand, and they may need 2.6 features.",
     "The mapping does not support Mixxx 2.5.x (mapping author, 2026-11).",
     "A Linux Mint user reported Mixxx working with the unit when installed with apt; the Flatpak build did not work for them (2025-09).",
     "Mic goes to hardware main mix only, not the computer",
     "Both sampler pad sets control the same Mixxx slots",
     "Jog wheel display not driven (TODO in manual)",
     "Stem control needs a preference"
    ],
    "summary": "Class compliant with a bundled Mixxx mapping since 2.6. Jog displays are not driven.",
    "sources": [
     "https://mixxx.discourse.group/t/32767",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/numark_ns4fx.html",
     "https://www.numark.com/product/ns4fx"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "6 in capacitive touch with multicolour LED display",
    "padsPerDeck": 8,
    "screens": "jog wheel LED displays",
    "standaloneMixer": false,
    "fx": "6 quick-launch FX, 2 paddles",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     597,
     274,
     61
    ],
    "weight": 3.0,
    "inputs": [
     "1 x RCA stereo",
     "2 x mic 6.35 mm (rear switchable to aux)"
    ],
    "outputs": [
     "2 x balanced XLR main",
     "1 x RCA booth",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "1 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 44.1 kHz",
    "power": "Mains adapter 12 V 2 A",
    "software": [
     "Serato DJ Lite",
     "Serato DJ Pro (upgrade)",
     "VirtualDJ",
     "djay Pro AI"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/ns4fx"
    ]
   }
  },
  {
   "id": "num-partymix3",
   "sku": "NUM-PARTYMIX3",
   "brand": "Numark",
   "model": "Party Mix III",
   "name": "Numark Party Mix III DJ Controller w/ Built-In Light Show",
   "type": "controller",
   "img": "img/num-partymix3.webp",
   "price": 219.0,
   "rrp": 219.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-party-mix-iii-dj-controller-w-built-in-light-show",
    "mannys": "https://mannys.com.au/products/numark-party-mix-iii-dj-controller-w-built-in-light-show"
   },
   "variants": [
    {
     "sku": "NUM-PMIX3CREAM",
     "price": 219.0,
     "inStock": false,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/numark-party-mix-iii-dj-controller-w-built-in-light-show-cream",
      "mannys": "https://mannys.com.au/products/numark-party-mix-iii-dj-controller-w-built-in-light-show-cream"
     },
     "label": "Cream"
    }
   ],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Numark: class-compliant USB, no driver installation, 24-bit/48 kHz",
    "control": "USB MIDI plus Bluetooth LE MIDI",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/34354"
    },
    "standalone": false,
    "caveats": [
     "On Linux the ALSA device gave \"Invalid sample rate\" until the rate was set to 48000 Hz (forum user, 2026-11-25).",
     "The same user could not use the headphone jack for cueing on Linux.",
     "Stems control needs Mixxx 2.6, which is not released yet.",
     "The bundled 'Numark Party Mix' mapping covers the original only; no evidence it covers the III",
     "No Linux owner report found",
     "Related community work: open pull request for the Party Mix II (#16155)"
    ],
    "summary": "Community Mixxx mappings exist on the Mixxx forum. One user reports a working Linux session on the Mixxx 2.6 beta after setting the sound card to 48000 Hz.",
    "sources": [
     "https://mixxx.discourse.group/t/34354",
     "https://mixxx.discourse.group/t/33978",
     "https://www.numark.com/new/party-mix-3/",
     "https://github.com/mixxxdj/mixxx/pull/16155"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "touch platters (type not specified)",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Pad FX mode; built-in LED light show",
    "stems": "Stems pad mode",
    "battery": "none",
    "wireless": "Bluetooth LE MIDI",
    "dims": [
     339,
     205,
     47
    ],
    "weight": 1.1,
    "inputs": [],
    "outputs": [
     "not stated on the page"
    ],
    "usb": [
     "1 x USB-C (device)"
    ],
    "otherPorts": [],
    "soundcard": "24-bit / 48 kHz",
    "power": "USB bus power 5 V 500 mA",
    "software": [
     "Serato DJ Lite",
     "Algoriddim djay",
     "Serato DJ Pro (licence)",
     "VirtualDJ (licence)"
    ],
    "released": 2026,
    "sources": [
     "https://www.numark.com/new/party-mix-3/"
    ]
   }
  },
  {
   "id": "num-partymixlive",
   "sku": "NUM-PARTYMIXLIVE",
   "brand": "Numark",
   "model": "Party Mix Live",
   "name": "Numark Party Mix Live DJ Controller w/ Built-In Light Show & Speakers",
   "type": "controller",
   "img": "img/num-partymixlive.webp",
   "price": 209.0,
   "rrp": 229.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/numark-party-mix-live-dj-controller-w-built-in-light-show-and-speakers",
    "mannys": "https://mannys.com.au/products/numark-party-mix-live-dj-controller-w-built-in-light-show-and-speakers"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Numark page says a Windows driver (v1.0.1) is required, which suggests it is not class compliant on Windows; the page does not state Linux or macOS behaviour",
    "control": "USB MIDI (inference)",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/28861"
    },
    "standalone": false,
    "caveats": [
     "No confirmed Linux report for this exact model. Linux audio is an inference from the USB class-compliant design.",
     "One user reported that the headphone output repeats the main mix.",
     "One user reported deck 2 buttons failing after a Mixxx update (2025-07).",
     "No Mixxx mapping or Linux report found; the bundled Party Mix mapping is for the original",
     "Two built-in speakers and light show are not driven by Mixxx"
    ],
    "summary": "A community Mixxx mapping for the Party Mix II and Party Mix Live is on the Mixxx forum, and several users report regular use. No post confirms the Party Mix Live on Linux; one user ran the Party Mix II on a Steam Deck (Linux).",
    "sources": [
     "https://mixxx.discourse.group/t/28861",
     "https://www.numark.com/product/party-mix-live"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "touch-sensitive jog wheels",
    "padsPerDeck": 4,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Effect pad mode; built-in light show",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     326,
     256,
     66
    ],
    "weight": 1.22,
    "inputs": [],
    "outputs": [
     "1 x 3.5 mm main",
     "1 x 3.5 mm headphones",
     "2 built-in speakers (2 in, 5 W each)"
    ],
    "usb": [
     "1 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": null,
    "power": "Mains/power adapter",
    "software": [
     "Serato DJ Lite",
     "djay Pro AI",
     "DJ Player Pro",
     "VirtualDJ"
    ],
    "released": null,
    "sources": [
     "https://www.numark.com/product/party-mix-live"
    ]
   }
  },
  {
   "id": "pio-ddjflx10",
   "sku": "PIO-DDJFLX10",
   "brand": "Pioneer DJ",
   "model": "DDJ-FLX10",
   "name": "Pioneer DDJFLX10 4 Channel Stems DJ Controller for Rekordbox & Serato DJ Pro",
   "type": "controller",
   "img": "img/pio-ddjflx10.webp",
   "price": 2689.0,
   "rrp": 2799.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx10-4-channel-stems-dj-controller-for-rekordbox-and-serato-dj-pro",
    "mannys": "https://mannys.com.au/products/pioneer-ddjflx10-4-channel-stems-dj-controller-for-rekordbox-and-serato-dj-pro"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-PIO-DDJFLX10*9",
     "price": 2739.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx10-4-channel-stems-dj-controller-for-rekordbox-and-serato-dj-pro?obx=true",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx10-4-channel-stems-dj-controller-for-rekordbox-and-serato-dj-pro?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Not working on Linux according to forum users. One user (2025-10, PipeWire and ALSA) wrote that the sound card does not work on Linux. The unit is not USB Audio Class compliant. Use a separate audio interface.",
    "control": "USB MIDI. HID is used for jog display and lighting in a forum mapping.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/16539"
    },
    "standalone": false,
    "caveats": [
     "Built-in audio does not work on Linux (forum users, 2025-10 and 2026-05). The hardware effects section depends on that sound card.",
     "One Linux user needed a personal Python script to get the jog wheels working.",
     "Two open pull requests: https://github.com/mixxxdj/mixxx/pull/15789 (updated 2026-09-25) and https://github.com/mixxxdj/mixxx/pull/16539 (updated 2026-09-26, tested on 2.5.6).",
     "Jog displays and waveforms need C++ support that is not merged. A forum user got waveforms with an HID reverse-engineered mapping on Mixxx 2.7.",
     "A forum user reported needing a Python script to get the jog wheels working on Linux ('no audio driver' on the jog wheels).",
     "Forum reports of an inverted tempo slider and crossfader curve not respected (2.6 beta)."
    ],
    "summary": "Community Mixxx mappings exist and MIDI control works on Linux. The built-in sound card does not work on Linux according to forum users, so a separate audio interface is needed.",
    "sources": [
     "https://mixxx.discourse.group/t/28683",
     "https://mixxx.discourse.group/t/33085",
     "https://github.com/mixxxdj/mixxx/pull/16539",
     "https://github.com/mixxxdj/mixxx/pull/15789",
     "https://mixxx.discourse.group/t/pioneer-ddj-flx-10/28683",
     "https://mixxx.discourse.group/t/pioneer-ddj-flx10-good-scratch-and-jog-displays-mixxx-2-6/33085",
     "https://mixxx.discourse.group/t/someone-tested-pioneer-a9-xone-96-flx10-or-ddj-grv6-with-mixxx/32802",
     "https://support.serato.com/hc/en-us/articles/11158556414223-Pioneer-DJ-DDJ-FLX10-Quickstart-Guide"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "Large CDJ-style jog wheels with colour displays (diameter not stated by Pioneer)",
    "padsPerDeck": 8,
    "screens": "Jog wheel displays (deck info, waveform, artwork)",
    "standaloneMixer": false,
    "fx": "Beat FX (DJM-style), Sound Color FX, pad FX",
    "stems": "Track separation: vocals, drums, inst (rekordbox and Serato DJ Pro)",
    "battery": "none",
    "wireless": "none",
    "dims": [
     716,
     400.3,
     73.4
    ],
    "weight": 6.7,
    "inputs": [
     "mic 1 combo XLR/6.35 mm TRS",
     "mic 2 6.35 mm TRS",
     "2 x line RCA",
     "2 x phono/line RCA"
    ],
    "outputs": [
     "master 1 XLR balanced",
     "master 2 RCA",
     "booth 6.35 mm TRS",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "1 x USB Type-C per Pioneer (Serato says 2)"
    ],
    "otherPorts": [
     "DMX output"
    ],
    "soundcard": "Retailers say 24-bit/44.1 kHz. Not confirmed on a Pioneer page.",
    "power": "Not found on the Pioneer pages (presumably a mains adapter)",
    "software": [
     "rekordbox",
     "Serato DJ Pro"
    ],
    "released": 2023,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-flx10/black/specifications/",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-flx10/black/overview/",
     "https://virtualdj.com/manuals/hardware/pioneer/ddjflx10/layout/frontrear.html"
    ]
   }
  },
  {
   "id": "pio-ddjflx4",
   "sku": "PIO-DDJFLX4",
   "brand": "Pioneer DJ",
   "model": "DDJ-FLX4",
   "name": "Pioneer DDJFLX4 2-Channel DJ Controller for Rekordbox & Serato DJ (Black)",
   "type": "controller",
   "img": "img/pio-ddjflx4.webp",
   "price": 519.0,
   "rrp": 545.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-and-serato-dj-black",
    "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-and-serato-dj-black"
   },
   "variants": [
    {
     "sku": "PIO-DDJFLX4W",
     "price": 549.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-serato-dj-white",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-serato-dj-white"
     },
     "label": "White"
    }
   ],
   "openBox": [
    {
     "sku": "OBX-PIO-DDJFLX4*22",
     "price": 529.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-and-serato-dj-black?obx=true",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-and-serato-dj-black?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [
    {
     "sku": "PIO-PK-DDJFLX42",
     "price": 859.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddj-flx4-complete-home-dj-setup-w-krk-kreate-3-monitors-hdj-cue1-headphones",
      "mannys": "https://mannys.com.au/products/pioneer-ddj-flx4-complete-home-dj-setup-w-krk-kreate-3-monitors-hdj-cue1-headphones"
     },
     "name": "Setup w/ KRK Kreate 3 Monitors & HDJ-CUE1 Headphones"
    },
    {
     "sku": "PIO-PK-DDJFLX4DM",
     "price": 898.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-2-ch-rekordbox-dj-controller-pack-w-dm50d-monitors-black",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-2-ch-rekordbox-dj-controller-pack-w-dm50d-monitors-black"
     },
     "name": "Pack w/ DM50D Monitors (Black)"
    },
    {
     "sku": "PIO-PK-DDJFLX4",
     "price": 899.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-pack-w-dm40d-monitors-and-hdj-cue1-headphones",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-pack-w-dm40d-monitors-and-hdj-cue1-headphones"
     },
     "name": "Pack w/ DM40D Monitors & HDJ-CUE1 Headphones"
    },
    {
     "sku": "PIO-PK-DDJFLX4PR",
     "price": 1107.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjflx4-bundle-w-presonus-studio-4-monitors-hd25-light-headphones",
      "mannys": "https://mannys.com.au/products/pioneer-ddjflx4-bundle-w-presonus-studio-4-monitors-and-hd25-light-headphones"
     },
     "name": "Bundle w/ Presonus Studio 4 Monitors & HD25 Light Headphones"
    },
    {
     "sku": "PIO-PK-DDJFLX41",
     "price": 728.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-dj-ddj-flx4-dj-starter-pack-w-krk-kreate-3-monitors",
      "mannys": "https://mannys.com.au/products/pioneer-dj-ddj-flx4-dj-starter-pack-w-krk-kreate-3-monitors"
     },
     "name": "Pack w/ KRK Kreate 3 Monitors"
    },
    {
     "sku": "PIO-PK-DDJFLX43",
     "price": 1199.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-dj-ddj-flx4-pro-dj-pack-w-krk-kreate-5-monitors-hdj-cx-headphones",
      "mannys": "https://mannys.com.au/products/pioneer-dj-ddj-flx4-pro-dj-pack-w-krk-kreate-5-monitors-hdj-cx-headphones"
     },
     "name": "Pack w/ KRK Kreate 5 Monitors & HDJ-CX Headphones"
    }
   ],
   "linux": {
    "verdict": "works-mixxx-bundled",
    "usbAudio": "USB audio and MIDI class compliant. Pioneer says 'class compliant (no audio driver needed on PC/Mac)'. The Mixxx manual says it works on Linux, Windows and macOS with no drivers. Master is channels 1-2, headphones are channels 3-4.",
    "control": "Standard USB MIDI",
    "mixxx": {
     "status": "bundled",
     "since": "since 2.4",
     "url": "https://manual.mixxx.org/2.6/en/hardware/controllers/pioneer_ddj_flx4.html"
    },
    "standalone": false,
    "caveats": [
     "The 6.35 mm mic input is not routed back to the computer, so it cannot be recorded or broadcast in Mixxx.",
     "Mapping was created on firmware 1.02. Firmware updates are done with Pioneer's Firmware Update Manager, which runs on Windows and macOS.",
     "The mapping page does not say which hardware colour it covers. Black and white share the same electronics (inference)."
    ],
    "summary": "Class-compliant audio and MIDI with a bundled Mixxx mapping. The mic input does not reach the computer.",
    "sources": [
     "https://manual.mixxx.org/2.6/en/hardware/controllers/pioneer_ddj_flx4.html",
     "https://manual.mixxx.org/2.4/en/hardware/controllers/pioneer_ddj_flx4.html",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-flx4/black/specifications/"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "Capacitive jog wheels (size not stated by manufacturer)",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Smart CFX, Beat FX, pad FX",
    "stems": "none",
    "battery": "none",
    "wireless": "Bluetooth to phones/tablets (rekordbox iOS/Android only, wired USB-C also works)",
    "dims": [
     482,
     272.8,
     59.2
    ],
    "weight": 2.1,
    "inputs": [
     "1 x mic 6.35 mm TRS"
    ],
    "outputs": [
     "master RCA",
     "headphones (6.35 mm and 3.5 mm per retail listings, not confirmed on the manufacturer page)"
    ],
    "usb": [
     "1 x USB Type-C (device)"
    ],
    "otherPorts": [
     "Kensington lock slot"
    ],
    "soundcard": "Built-in, class compliant. Bit depth and sample rate not stated.",
    "power": "USB bus power",
    "software": [
     "rekordbox",
     "Serato DJ Lite",
     "Serato DJ Pro (licence)"
    ],
    "released": 2022,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-flx4/black/specifications/",
     "https://www.storedj.com.au/products/pioneer-ddjflx4-2-channel-dj-controller-for-rekordbox-and-serato-dj-black"
    ]
   }
  },
  {
   "id": "pio-ddjrev1",
   "sku": "PIO-DDJREV1",
   "brand": "Pioneer DJ",
   "model": "DDJ-REV1",
   "name": "Pioneer DDJREV1 Scratch Style Two Channel Serato DJ Controller",
   "type": "controller",
   "img": "img/pio-ddjrev1.webp",
   "price": 375.0,
   "rrp": 455.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjrev1-scratch-style-two-channel-serato-dj-controller",
    "mannys": "https://mannys.com.au/products/pioneer-ddjrev1-scratch-style-two-channel-serato-dj-controller"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-PIO-DDJREV1*1",
     "price": 450.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-ddjrev1-scratch-style-two-channel-serato-dj-controller?obx=true",
      "mannys": "https://mannys.com.au/products/pioneer-ddjrev1-scratch-style-two-channel-serato-dj-controller?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [
    {
     "sku": "PIO-PK-DDJREV11",
     "price": 714.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-dj-ddj-rev1-serato-dj-starter-pack-w-krk-kreate-3-monitors",
      "mannys": "https://mannys.com.au/products/pioneer-dj-ddj-rev1-serato-dj-starter-pack-w-krk-kreate-3-monitors"
     },
     "name": "Pack w/ KRK Kreate 3 Monitors"
    }
   ],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "Pioneer's product page says class compliant, no audio driver install needed. The draft Mixxx manual says it is a class-compliant USB MIDI and audio device usable with no drivers on Linux. Built-in 4-channel sound card: outputs 1-2 main, 3-4 headphones, input 1-2 mic 1. No kernel quirk exists.",
    "control": "Standard USB MIDI",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/16722"
    },
    "standalone": false,
    "caveats": [
     "An active forum mapping (2025-08 to 2026-08) covers stems, scratch bank and 4 decks; its newest version needs Mixxx 2.6. No poster states Linux use.",
     "Open pull request #16722 (updated 2026-10-24), needs Mixxx 2.5 or newer. An older draft pull request #13109 (draft, last updated 2025-09-07) also exists.",
     "Manual draft: https://deploy-preview-874--mixxx-manual.netlify.app/hardware/controllers/pioneer_ddj_rev1",
     "Controller Utility mode may not expose all fader-start MIDI variants.",
     "If scratching or lighting fails on first run: close Mixxx, replug the unit, restart Mixxx.",
     "ASIO driver is Windows only and not needed on Linux."
    ],
    "summary": "Class-compliant audio and MIDI with a community Mixxx mapping in an open pull request. Pioneer and the draft Mixxx manual both say no driver is needed.",
    "sources": [
     "https://mixxx.discourse.group/t/32603",
     "https://mixxx.discourse.group/t/27062",
     "https://github.com/mixxxdj/mixxx/pull/16722",
     "https://github.com/mixxxdj/mixxx/pull/13109",
     "https://deploy-preview-874--mixxx-manual.netlify.app/hardware/controllers/pioneer_ddj_rev1",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev1/black/overview/"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "154 mm (6.06 in), top surface scratches in vinyl mode, outer ring bends pitch (not motorised)",
    "padsPerDeck": null,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Lever FX, Serato DJ Lite effects",
    "stems": "none (Mixxx mapping adds stems on 2.6)",
    "battery": "none",
    "wireless": "none",
    "dims": [
     526,
     255.5,
     59.2
    ],
    "weight": 2.1,
    "inputs": [
     "1 x mic 6.35 mm TS (unbalanced)"
    ],
    "outputs": [
     "master RCA",
     "headphones 3.5 mm stereo"
    ],
    "usb": [
     "1 x USB (hubs not supported)"
    ],
    "otherPorts": [],
    "soundcard": "Built-in, 4-channel, class compliant. Bit depth and sample rate not stated.",
    "power": "USB bus power (inferred, not stated on the Pioneer page)",
    "software": [
     "Serato DJ Lite (bundled)",
     "Serato DJ Pro",
     "rekordbox"
    ],
    "released": 2022,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev1/black/specifications/",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev1/black/overview/"
    ]
   }
  },
  {
   "id": "pio-ddjrev5",
   "sku": "PIO-DDJREV5",
   "brand": "Pioneer DJ",
   "model": "DDJ-REV5",
   "name": "Pioneer DDJREV5 Professional Scratch Style Two Channel DJ Controller",
   "type": "controller",
   "img": "img/pio-ddjrev5.webp",
   "price": 1869.0,
   "rrp": 2135.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjrev5-professional-scratch-style-two-channel-dj-controller",
    "mannys": "https://mannys.com.au/products/pioneer-ddjrev5-professional-scratch-style-two-channel-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Unconfirmed. Serato says the REV5 is class compliant on macOS but needs a manufacturer driver on Windows. That pattern suggests class compliance, but it is an inference. No Linux user report found. No kernel quirk exists.",
    "control": "Presumably standard USB MIDI (inference, not confirmed).",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "none found"
    },
    "standalone": false,
    "caveats": [
     "No Mixxx mapping, pull request or forum thread found.",
     "Not bundled in Mixxx 2.5, 2.6 or main (per brief)."
    ],
    "summary": "No Linux or Mixxx evidence for this model was found. Serato's driver pattern (macOS class compliant, Windows needs a driver) hints it may enumerate on Linux, but that is untested.",
    "sources": [
     "https://support.serato.com/hc/en-us/articles/10173685541775",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev5/black/overview/",
     "https://raw.githubusercontent.com/torvalds/linux/master/sound/usb/quirks-table.h"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "Large CDJ-like jog wheels with playhead display (diameter not stated)",
    "padsPerDeck": 8,
    "screens": "Small display in each jog wheel",
    "standaloneMixer": false,
    "fx": "Lever FX, filter, pad FX, Auto BPM Transition",
    "stems": "Stems buttons: vocal, melody, bass, drums (Serato); vocal, drums, inst (rekordbox)",
    "battery": "none",
    "wireless": "none",
    "dims": [
     736,
     377.2,
     73.4
    ],
    "weight": 6.2,
    "inputs": [
     "mic 1 combo XLR/6.35 mm TRS",
     "mic 2 6.35 mm TRS",
     "1 x AUX RCA"
    ],
    "outputs": [
     "master 1 XLR",
     "master 2 RCA",
     "booth 6.35 mm TRS",
     "headphones 6.35 mm + 3.5 mm"
    ],
    "usb": [
     "2 x USB Type-C (PC/Mac)",
     "1 x USB Type-C power input (per a third-party spec sheet)"
    ],
    "otherPorts": [],
    "soundcard": "Not stated by Pioneer",
    "power": "Mains/USB-C power supply (inferred: third-party sheet lists a USB-C power input)",
    "software": [
     "Serato DJ Pro",
     "rekordbox"
    ],
    "released": 2023,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev5/black/specifications/",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev5/black/overview/",
     "https://cdn.teufelaudio.com/products/PIONEER/DDJ-REV5/DDJ-REV5-spec-sheet-LR"
    ]
   }
  },
  {
   "id": "pio-ddjrev7",
   "sku": "PIO-DDJREV7",
   "brand": "Pioneer DJ",
   "model": "DDJ-REV7",
   "name": "Pioneer DDJREV7 Professional Scratch Style Two Channel Serato DJ Controller",
   "type": "controller",
   "img": "img/pio-ddjrev7.webp",
   "price": 2949.0,
   "rrp": 3249.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjrev7-scratch-style-two-channel-serato-professional-dj-controller",
    "mannys": "https://mannys.com.au/products/pioneer-ddjrev7-scratch-style-two-channel-serato-professional-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Unconfirmed. Serato says the REV7 needs manufacturer drivers on both macOS and Windows, which points against class compliance. Two ESS DACs are used. No Linux user report found. No kernel quirk exists.",
    "control": "Unknown (most likely USB MIDI, since it is a Serato controller).",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "none found"
    },
    "standalone": false,
    "caveats": [
     "No Mixxx mapping, pull request or forum thread found.",
     "Motorised jog wheels and On Jog Displays have no Mixxx support."
    ],
    "summary": "No Linux evidence was found. Serato says it needs a driver even on macOS, which makes class-compliant audio unlikely. Treat as not working until someone tests it.",
    "sources": [
     "https://support.serato.com/hc/en-us/articles/10173700481551",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev7/black/overview/",
     "https://raw.githubusercontent.com/torvalds/linux/master/sound/usb/quirks-table.h"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "7 inch motorised VINYLIZED JOG wheels, 3.5 inch On Jog Display each",
    "padsPerDeck": 8,
    "screens": "2 x 3.5 inch jog displays",
    "standaloneMixer": false,
    "fx": "22 Beat FX, effect levers",
    "stems": "Deck Pads include Serato Stems controls",
    "battery": "none",
    "wireless": "none",
    "dims": [
     732,
     382.2,
     82.4
    ],
    "weight": 10.7,
    "inputs": [
     "mic 1 combo XLR/TRS",
     "AUX line input (RCA)"
    ],
    "outputs": [
     "master XLR balanced",
     "headphones 6.35 mm + 3.5 mm (front panel)"
    ],
    "usb": [
     "2 x USB Type-B"
    ],
    "otherPorts": [],
    "soundcard": "ESS DAC. Sample rate and bit depth not stated.",
    "power": "Mains adapter (not stated; motorised jogs imply mains)",
    "software": [
     "Serato DJ Pro",
     "rekordbox"
    ],
    "released": 2022,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev7/black/specifications/",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-rev7/black/overview/",
     "https://virtualdj.com/manuals/hardware/pioneer/ddjrev7/layout/rear.html"
    ]
   }
  },
  {
   "id": "pio-ddjxp2",
   "sku": "PIO-DDJXP2",
   "brand": "Pioneer DJ",
   "model": "DDJ-XP2",
   "name": "Pioneer DDJXP2 Add-On Controller for rekordbox dj and Serato DJ Pro",
   "type": "modular",
   "img": "img/pio-ddjxp2.webp",
   "price": 649.0,
   "rrp": 649.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-ddjxp2-add-on-controller-for-rekordbox-dj-and-serato-dj-pro",
    "mannys": "https://mannys.com.au/products/pioneer-ddjxp2-add-on-controller-for-rekordbox-dj-and-serato-dj-pro"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "No sound card. It sends control data only.",
    "control": "Standard USB MIDI (per the Mixxx pull request)",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/pull/15791"
    },
    "standalone": false,
    "caveats": [
     "The forum mapping author says it may not be stable. No poster states Linux use.",
     "Open pull request (updated 2026-10-27). Documentation pull request: https://github.com/mixxxdj/manual/pull/824",
     "Needs a separate DJ controller or audio interface for sound."
    ],
    "summary": "An add-on pad controller with no audio. A community Mixxx mapping is in an open pull request.",
    "sources": [
     "https://mixxx.discourse.group/t/33094",
     "https://github.com/mixxxdj/mixxx/pull/15791",
     "https://github.com/mixxxdj/manual/pull/824",
     "https://www.pioneerdj.com/en-au/product/controller/ddj-xp2/black/overview/"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 0,
    "jog": "none",
    "padsPerDeck": 16,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Slide FX",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     333,
     235,
     42
    ],
    "weight": 1.5,
    "inputs": [],
    "outputs": [],
    "usb": [
     "1 x USB Type-B"
    ],
    "otherPorts": [
     "Kensington lock slot"
    ],
    "soundcard": "none",
    "power": "USB bus power, 5 V DC 500 mA",
    "software": [
     "rekordbox dj (licences included)",
     "Serato DJ Pro"
    ],
    "released": 2019,
    "sources": [
     "https://www.pioneerdj.com/en-au/product/controller/ddj-xp2/black/overview/",
     "https://www.storedj.com.au/products/pioneer-ddjxp2-add-on-controller-for-rekordbox-dj-and-serato-dj-pro",
     "https://www.pioneerdj.com/en/news/2019/ddj-xp2-dj-controller-for-rekordbox-dj-and-serato-dj-pro"
    ]
   }
  },
  {
   "id": "pio-opusquad",
   "sku": "PIO-OPUSQUAD",
   "brand": "Pioneer DJ",
   "model": "OPUS-QUAD",
   "name": "Pioneer OPUS-QUAD Professional All-in-One DJ System w/ Bluetooth & Wifi",
   "type": "all-in-one",
   "img": "img/pio-opusquad.webp",
   "price": 4899.0,
   "rrp": 4899.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-opus-quad-professional-all-in-one-dj-system-w-bluetooth-and-wifi",
    "mannys": "https://mannys.com.au/products/pioneer-opus-quad-professional-all-in-one-dj-system-w-bluetooth-and-wifi"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-PIO-OPUSQUAD*3",
     "price": 4499.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-opus-quad-professional-all-in-one-dj-system-w-bluetooth-and-wifi?obx=true",
      "mannys": "https://mannys.com.au/products/pioneer-opus-quad-professional-all-in-one-dj-system-w-bluetooth-and-wifi?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated. Windows needs a driver downloaded from Pioneer (per VirtualDJ manual). Not in kernel quirks. No Linux evidence.",
    "control": "USB-C to PC/Mac for rekordbox Performance mode and Serato DJ Pro. Protocol not documented.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "PC mode on Linux unverified.",
     "Uses the new rekordbox 'Device Library Plus'; USB prep in rekordbox, which has no Linux version."
    ],
    "summary": "Plays 4 decks from USB drives with no computer, so the host OS does not matter. PC mode on Linux has no evidence and no Mixxx mapping exists.",
    "sources": [
     "https://www.virtualdj.com/manuals/hardware/pioneer/opusquad/installation.html",
     "https://www.pioneerdj.com/en-us/product/all-in-one-system/opus-quad/black/specifications/",
     "https://www.storedj.com.au/products/pioneer-opus-quad-professional-all-in-one-dj-system-w-bluetooth-and-wifi"
    ]
   },
   "specs": {
    "decks": 4,
    "channels": 4,
    "jog": "206 mm full-size",
    "padsPerDeck": 8,
    "screens": "10.1-inch electrostatic touchscreen",
    "standaloneMixer": true,
    "fx": "Beat FX, XY-Pad, Smooth Echo (counts not on page)",
    "stems": null,
    "battery": "none",
    "wireless": "Wi-Fi; Bluetooth input",
    "dims": [
     925.7,
     499.7,
     142
    ],
    "weight": 13.2,
    "inputs": [
     "2 x mic (MIC1 rear, MIC2 front with trim and 3-band EQ)",
     "Bluetooth audio input"
    ],
    "outputs": [
     "master (with ESS 32-bit D/A)",
     "zone"
    ],
    "usb": [
     "1 x USB 3.2 Type-A rear (storage)",
     "2 x USB 2.0 Type-A top (storage)",
     "1 x USB Type-C (PC/Mac)"
    ],
    "otherPorts": [
     "LAN"
    ],
    "soundcard": "ESS 32-bit D/A; sample rate not stated",
    "power": "Mains",
    "software": [
     "rekordbox (hardware unlock)",
     "rekordbox for iOS/Android",
     "Serato DJ Pro"
    ],
    "released": 2022,
    "sources": [
     "https://www.pioneerdj.com/en-us/product/all-in-one-system/opus-quad/black/specifications/"
    ]
   }
  },
  {
   "id": "pio-xdjrr",
   "sku": "PIO-XDJRR",
   "brand": "Pioneer DJ",
   "model": "XDJ-RR",
   "name": "Pioneer XDJRR All-in-One DJ System for Rekordbox",
   "type": "all-in-one",
   "img": "img/pio-xdjrr.webp",
   "price": 1699.0,
   "rrp": 1749.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-xdjrr-all-in-one-dj-system-for-rekordbox",
    "mannys": "https://mannys.com.au/products/pioneer-xdjrr-all-in-one-dj-system-for-rekordbox"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Not stated. The kernel has a quirk for the DDJ-RR (a different product), none for the XDJ-RR. No XDJ-RR Linux report found.",
    "control": "USB-B to PC/Mac for rekordbox Performance mode. Protocol not documented.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "Discontinued; AlphaTheta describes the XDJ-AN as its replacement.",
     "Each USB must be prepared in rekordbox, which has no Linux version.",
     "Do not rely on the DDJ-RR kernel quirk; it is a different model."
    ],
    "summary": "Plays from USB drives with no computer, so the host OS does not matter. PC mode on Linux has no evidence and no Mixxx mapping exists.",
    "sources": [
     "https://www.pioneerdj.com/en/product/all-in-one-system/xdj-rr/black/specifications/",
     "https://github.com/torvalds/linux/blob/master/sound/usb/quirks-table.h"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": null,
    "padsPerDeck": 8,
    "screens": "7-inch colour screen",
    "standaloneMixer": true,
    "fx": "3 Beat FX (Echo, Reverb, Flanger); 4 Sound Color FX (Filter, Noise, Dub Echo, Pitch)",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     625,
     388.5,
     74.2
    ],
    "weight": 5.2,
    "inputs": [
     "1 x aux RCA",
     "1 x mic combo XLR/6.35 mm TRS"
    ],
    "outputs": [
     "master XLR",
     "master RCA",
     "2 x headphone monitor (6.35 mm + 3.5 mm)"
    ],
    "usb": [
     "2 x USB-A (storage)",
     "1 x USB-B (PC/Mac)"
    ],
    "otherPorts": [],
    "soundcard": "S/N 112 dB, THD 0.003%, 20 Hz-20 kHz (USB); bit depth and sample rate not found",
    "power": "Mains",
    "software": [
     "rekordbox dj (licence key bundled)"
    ],
    "released": 2018,
    "sources": [
     "https://www.pioneerdj.com/en/product/all-in-one-system/xdj-rr/black/specifications/",
     "https://www.storedj.com.au/products/pioneer-xdjrr-all-in-one-dj-system-for-rekordbox"
    ]
   }
  },
  {
   "id": "pio-xdjrx3",
   "sku": "PIO-XDJRX3",
   "brand": "Pioneer DJ",
   "model": "XDJ-RX3",
   "name": "Pioneer XDJRX3 All-in-One DJ System for Rekordbox w/ 10.1\" Touch Screen",
   "type": "all-in-one",
   "img": "img/pio-xdjrx3.webp",
   "price": 3195.0,
   "rrp": 3549.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/pioneer-XDJRX3-all-in-one-dj-system-for-rekordbox-w-10-inch-touch-screen",
    "mannys": "https://mannys.com.au/products/pioneer-XDJRX3-all-in-one-dj-system-for-rekordbox-w-10-inch-touch-screen"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-PIO-XDJRX3*10",
     "price": 3299.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-XDJRX3-all-in-one-dj-system-for-rekordbox-w-10-inch-touch-screen?obx=true",
      "mannys": "https://mannys.com.au/products/pioneer-XDJRX3-all-in-one-dj-system-for-rekordbox-w-10-inch-touch-screen?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [
    {
     "sku": "PIO-PK-XDJRX3VM",
     "price": 3859.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-xdjrx3-all-in-one-dj-system-pack-w-vm50-monitors-black",
      "mannys": "https://mannys.com.au/products/pioneer-xdjrx3-all-in-one-dj-system-pack-w-vm50-monitors-black"
     },
     "name": "Pack w/ VM50 Monitors (Black)"
    },
    {
     "sku": "PIO-PK-XDJRX3EON",
     "price": 6199.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/pioneer-xdjrx3-bundle-w-2x-jbl-eon715-speakers-aiaiai-tma-2-dj-headphones-stands",
      "mannys": "https://mannys.com.au/products/pioneer-xdjrx3-bundle-w-2x-jbl-eon715-speakers-aiaiai-tma-2-dj-headphones-and-stands"
     },
     "name": "Bundle w/ 2x JBL EON715 Speakers, AIAIAI TMA-2 DJ Headphones & Stands"
    }
   ],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "A community post says the unit is not USB Audio class compliant and needs vendor drivers (macOS 4.0.1 and Windows 1.110 exist). Not official. Not in kernel quirks.",
    "control": "USB-HID for rekordbox Link Export / Performance mode, per Pioneer's launch release.",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/wiki/Hardware%20compatibility"
    },
    "standalone": true,
    "caveats": [
     "Vendor driver is needed on macOS and Windows for Serato.",
     "Mixxx maintainers described the earlier XDJ-RX audio as not class-compliant; for the RX3 this is an inference.",
     "USB prep in rekordbox, which has no Linux version."
    ],
    "summary": "Plays from USB drives with no computer, so the host OS does not matter. PC mode on Linux is likely blocked by its vendor audio driver and no Mixxx mapping exists.",
    "sources": [
     "https://community.algoriddim.com/t/macos-compatibility-with-xdj-rx3/36817",
     "https://support.serato.com/hc/en-us/articles/202918970-Pioneer-DJ-Hardware-Drivers",
     "https://www.pioneerdj.com/en/news/2021/xdj-rx3-new-2-channel-performance-all-in-one-dj-system/",
     "https://github.com/mixxxdj/mixxx/pull/3008"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "Not given in mm; reviewer says same size as XDJ-RX2 and DDJ-800; colour LCD in centre",
    "padsPerDeck": 8,
    "screens": "10.1-inch touchscreen; Color On Jog Display",
    "standaloneMixer": true,
    "fx": "14 Beat FX, 6 Sound Color FX, Release FX",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     728.1,
     469.5,
     118.4
    ],
    "weight": 9.3,
    "inputs": [
     "2 x mic (XLR/6.35 mm TRS)",
     "2 x line/phono RCA",
     "4 x aux"
    ],
    "outputs": [
     "master 1 XLR",
     "booth 6.35 mm TRS"
    ],
    "usb": [
     "2 x USB-A (storage)",
     "1 x USB-B (PC)"
    ],
    "otherPorts": [],
    "soundcard": "20 Hz-20 kHz, S/N 110 dB (USB); bit depth and sample rate not found",
    "power": "Mains",
    "software": [
     "rekordbox (Performance mode, free via hardware unlock)",
     "Serato DJ Pro"
    ],
    "released": 2021,
    "sources": [
     "https://www.pioneerdj.com/en-us/product/all-in-one-system/xdj-rx3/black/specifications/",
     "https://www.pioneerdj.com/en/news/2021/xdj-rx3-new-2-channel-performance-all-in-one-dj-system/"
    ]
   }
  },
  {
   "id": "ran-four",
   "sku": "RAN-FOUR",
   "brand": "Rane",
   "model": "Four",
   "name": "Rane Four Advanced 4-Channel Serato Stems DJ Controller",
   "type": "controller",
   "img": "img/ran-four.webp",
   "price": 2339.0,
   "rrp": 2499.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-four-advanced-4-channel-serato-stems-dj-controller",
    "mannys": "https://mannys.com.au/products/rane-four-advanced-4-channel-serato-stems-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Not found. Rane states class compliance only for the Rane One (macOS), with Windows drivers; nothing for the Four or Linux",
    "control": "Not documented",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": false,
    "caveats": [
     "No Mixxx mapping, pull request or forum evidence found",
     "Designed around Serato Stems"
    ],
    "summary": "No Linux or Mixxx evidence found. Class compliance is not confirmed.",
    "sources": [
     "https://support.rane.com/en/support/solutions/articles/69000814127-rane-dj-one-frequently-asked-questions"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 4,
    "jog": "8.5 in capacitive, static, with display",
    "padsPerDeck": 8,
    "screens": "centre jog display, OLED pad displays",
    "standaloneMixer": false,
    "fx": "22 main FX plus 4 channel FX",
    "stems": "Stem Split, Acapella/Instrumental buttons, Stems pad mode",
    "battery": "none",
    "wireless": "none",
    "dims": null,
    "weight": 8.27,
    "inputs": [
     "2 x line/phono",
     "2 x mic"
    ],
    "outputs": [
     "master (XLR and RCA)",
     "booth"
    ],
    "usb": [
     "2 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": "Cirrus Logic 24-bit / 48 kHz",
    "power": "Mains",
    "software": [
     "Serato DJ Pro (Stems)"
    ],
    "released": null,
    "sources": [
     "https://www.storedj.com.au/products/rane-four-advanced-4-channel-serato-stems-dj-controller",
     "https://www.bhphotovideo.com/c/product/1756435-REG/rane_dj_fourxus_four_advanced_four_channel_stems.html"
    ]
   }
  },
  {
   "id": "ran-onemkii",
   "sku": "RAN-ONEMKII",
   "brand": "Rane",
   "model": "One MKII",
   "name": "Rane One MKII 2-Ch Motorized DJ Controller w/ Stem Control & Internal FX Suite (White)",
   "type": "controller",
   "img": "img/ran-onemkii.webp",
   "price": 2329.0,
   "rrp": 2499.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-one-mkii-2-ch-motorized-dj-controller-w-stem-control-internal-fx-suite-white",
    "mannys": "https://mannys.com.au/products/rane-one-mkii-2-ch-motorized-dj-controller-w-stem-control-internal-fx-suite-white"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Not found; the original One is class compliant on macOS and needs Windows drivers (Rane FAQ); Linux not stated",
    "control": "Not documented",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": false,
    "caveats": [
     "No Mixxx forum thread exists for the MKII. The Rane One thread shows partial use on Windows only.",
     "No Mixxx mapping found",
     "Motorised platters not handled by any mapping"
    ],
    "summary": "No Linux or Mixxx evidence found. The original One is class compliant on macOS, which only hints at Linux.",
    "sources": [
     "https://mixxx.discourse.group/t/29696",
     "https://support.rane.com/en/support/solutions/articles/69000814127-rane-dj-one-frequently-asked-questions"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "motorised 7 in platters",
    "padsPerDeck": 8,
    "screens": "OLED FX display",
    "standaloneMixer": true,
    "fx": "29 internal FX plus Fader FX",
    "stems": "Acapella/Instrumental buttons, Stems EQ, pad modes",
    "battery": "none",
    "wireless": "none",
    "dims": [
     674,
     345,
     124
    ],
    "weight": 11.14,
    "inputs": [
     "2 x line/phono",
     "mic inputs"
    ],
    "outputs": [
     "XLR main",
     "XLR booth",
     "RCA master"
    ],
    "usb": [
     "2 x USB Type-B (device)"
    ],
    "otherPorts": [
     "IEC power"
    ],
    "soundcard": "Cirrus Logic 24-bit / 48 kHz",
    "power": "Mains 100-240 V, 50 W",
    "software": [
     "Serato DJ Pro"
    ],
    "released": 2025,
    "sources": [
     "https://www.storedj.com.au/products/rane-one-mkii-2-ch-motorized-dj-controller-w-stem-control-internal-fx-suite-white",
     "https://magneticmag.com/2025/08/rane-one-mkii-drops-ahead-of-club-season-peak/"
    ]
   }
  },
  {
   "id": "ran-one",
   "sku": "OBX-RAN-ONE*4",
   "brand": "Rane",
   "model": "One",
   "name": "Rane One Professional Motorized 2-Ch DJ Controller w/ 7\" Spinning Platters",
   "type": "controller",
   "img": "img/ran-one.webp",
   "price": 2049.0,
   "rrp": null,
   "inStock": true,
   "openBoxOnly": true,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-one-professional-motorized-2-ch-dj-controller-w-7-spinning-platters?obx=true",
    "mannys": "https://mannys.com.au/products/rane-one-professional-motorized-2-ch-dj-controller-w-7-spinning-platters?obx=true"
   },
   "variants": [],
   "openBox": [
    {
     "sku": "OBX-RAN-ONE*4",
     "price": 2049.0,
     "inStock": true,
     "urls": {
      "storedj": "https://www.storedj.com.au/products/rane-one-professional-motorized-2-ch-dj-controller-w-7-spinning-platters?obx=true",
      "mannys": "https://mannys.com.au/products/rane-one-professional-motorized-2-ch-dj-controller-w-7-spinning-platters?obx=true"
     },
     "label": null
    }
   ],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Rane FAQ: fully class compliant for macOS, drivers required on Windows; Linux not stated",
    "control": "Not documented",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": false,
    "caveats": [
     "A forum project (2024 to 2026) uses the Rane One with Mixxx on Windows, mainly for timecode (DVS). The author says a full mapping is still needed.",
     "The motorised platters are not driven by Mixxx.",
     "No poster states Linux use.",
     "No Mixxx mapping found",
     "Motorised platters not handled",
     "Class compliance on macOS suggests Linux audio may work (inference)"
    ],
    "summary": "Class compliant on macOS per Rane, but Linux is untested in any source found. No Mixxx mapping exists.",
    "sources": [
     "https://mixxx.discourse.group/t/29696",
     "https://mixxx.discourse.group/t/32866",
     "https://support.rane.com/en/support/solutions/articles/69000814127-rane-dj-one-frequently-asked-questions"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "motorised 7.2 in platters",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": true,
    "fx": "6 software FX buttons with paddles",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     674,
     345,
     124.3
    ],
    "weight": 10.68,
    "inputs": [
     "2 x RCA phono/line",
     "1 x RCA aux",
     "2 x mic XLR/6.35 mm combo"
    ],
    "outputs": [
     "2 x XLR main",
     "2 x XLR booth",
     "1 x RCA master",
     "headphones 6.35 + 3.5 mm"
    ],
    "usb": [
     "2 x USB Type-B (device)"
    ],
    "otherPorts": [
     "IEC power"
    ],
    "soundcard": "Cirrus Logic 24-bit / 48 kHz",
    "power": "Mains 100-240 V, 50 W",
    "software": [
     "Serato DJ Pro",
     "djay Pro AI",
     "VirtualDJ"
    ],
    "released": null,
    "sources": [
     "https://support.rane.com/en/support/solutions/articles/69000814127-rane-dj-one-frequently-asked-questions",
     "https://www.storedj.com.au/products/rane-one-professional-motorized-2-ch-dj-controller-w-7-spinning-platters?obx=true"
    ]
   }
  },
  {
   "id": "ran-performer",
   "sku": "RAN-PERFORMER",
   "brand": "Rane",
   "model": "Performer",
   "name": "Rane Performer Motorized 4-Channel Serato Stems DJ Controller",
   "type": "controller",
   "img": "img/ran-performer.webp",
   "price": 2599.0,
   "rrp": 3199.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-performer-motorized-4-channel-serato-stems-dj-controller",
    "mannys": "https://mannys.com.au/products/rane-performer-motorized-4-channel-serato-stems-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "Not found",
    "control": "Not documented",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": false,
    "caveats": [
     "No Mixxx mapping or forum evidence found",
     "Motorised platters and wheel screens not handled by any mapping"
    ],
    "summary": "No Linux or Mixxx evidence found.",
    "sources": [
     "https://www.storedj.com.au/products/rane-performer-motorized-4-channel-serato-stems-dj-controller"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 4,
    "jog": "motorised 7 in platters",
    "padsPerDeck": 8,
    "screens": "3.5 in LCD in each platter; OLED pad displays",
    "standaloneMixer": false,
    "fx": "29 main FX, 4 channel FX, Fader FX",
    "stems": "Stem Split, Stem Level, Stem pad mode, Acapella/Instrumental buttons",
    "battery": "none",
    "wireless": "none",
    "dims": [
     783,
     393,
     110
    ],
    "weight": 12.79,
    "inputs": [
     "2 x line/phono",
     "2 x mic XLR/6.35 mm combo"
    ],
    "outputs": [
     "XLR and RCA main",
     "6.35 mm booth/zone"
    ],
    "usb": [
     "2 x USB (device)"
    ],
    "otherPorts": [],
    "soundcard": null,
    "power": "Mains",
    "software": [
     "Serato DJ Pro"
    ],
    "released": null,
    "sources": [
     "https://www.storedj.com.au/products/rane-performer-motorized-4-channel-serato-stems-dj-controller"
    ]
   }
  },
  {
   "id": "ran-systemone",
   "sku": "RAN-SYSTEMONE",
   "brand": "Rane",
   "model": "System One",
   "name": "Rane System One All-In-One Standalone Motorized DJ System",
   "type": "all-in-one",
   "img": "img/ran-systemone.webp",
   "price": 3539.0,
   "rrp": 3799.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-system-one-all-in-one-standalone-motorized-dj-system",
    "mannys": "https://mannys.com.au/products/rane-system-one-all-in-one-standalone-motorized-dj-system"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "standalone-only",
    "usbAudio": "Computer mode not documented for Linux; B&H lists Windows and macOS only",
    "control": "Not documented",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": true,
    "caveats": [
     "Runs Engine DJ OS stand-alone from USB, SD, internal drive or streaming; no computer needed",
     "Computer mode (Serato) lists only Windows and macOS",
     "No Mixxx mapping found"
    ],
    "summary": "Plays music with no computer from USB, SD or an internal drive. Linux computer mode is not documented or supported.",
    "sources": [
     "https://www.bhphotovideo.com/c/product/1938972-REG/rane_dj_systemonexus_system_one_motorized_dj.html",
     "https://www.thomann.co.uk/rane_system_one.htm"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "motorised 7.2 in platters",
    "padsPerDeck": 8,
    "screens": "7 in vertical HD touchscreen; OLED pad displays",
    "standaloneMixer": true,
    "fx": "Main FX, Sweep FX, Touch FX, Fader FX",
    "stems": "Standalone stems, Acapella/Instrumental",
    "battery": "none",
    "wireless": "Wi-Fi and Bluetooth 5.4",
    "dims": [
     737,
     403,
     145
    ],
    "weight": 13.33,
    "inputs": [
     "2 x mic XLR combo",
     "1 x RCA aux (switchable with Bluetooth)"
    ],
    "outputs": [
     "XLR main",
     "RCA main",
     "6.35 mm booth",
     "Bluetooth output"
    ],
    "usb": [
     "3 x USB-A 3.0",
     "1 x USB-A/C media port",
     "1 x USB-C to computer"
    ],
    "otherPorts": [
     "SD slot",
     "internal drive bay"
    ],
    "soundcard": null,
    "power": "Mains 100-240 V, 150 W",
    "software": [
     "Engine DJ OS",
     "Serato DJ",
     "SoundSwitch lighting"
    ],
    "released": 2026,
    "sources": [
     "https://www.bhphotovideo.com/c/product/1938972-REG/rane_dj_systemonexus_system_one_motorized_dj.html",
     "https://www.guitarcenter.com/RANE/System-One-Standalone-Motorized-DJ-System-Black-1500000465716.gc"
    ]
   }
  },
  {
   "id": "ran-twelve2",
   "sku": "RAN-TWELVE2",
   "brand": "Rane",
   "model": "Twelve MKII",
   "name": "Rane Twelve MkII 12\" Motorized Turntable Controller w/ USB MIDI & DVS Control",
   "type": "modular",
   "img": "img/ran-twelve2.webp",
   "price": 1179.0,
   "rrp": 1299.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/rane-twelve-mkii-12-motorized-turntable-controller-w-usb-midi-and-dvs-control",
    "mannys": "https://mannys.com.au/products/rane-twelve-mkii-12-motorized-turntable-controller-w-usb-midi-and-dvs-control"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "unknown",
    "usbAudio": "No USB sound card. DVS tones come out of analogue RCA outputs.",
    "control": "USB MIDI (Rane user guide); class compliance not explicitly stated",
    "mixxx": {
     "status": "none",
     "since": null,
     "url": "https://github.com/mixxxdj/mixxx/issues?q=Rane"
    },
    "standalone": false,
    "caveats": [
     "Platter position decoding is not solved in Mixxx (forum threads 2020 to 2026).",
     "No poster states Linux use.",
     "No Mixxx mapping; you would write your own",
     "Platter motor/touch handling not in any mapping",
     "Useful for Mixxx DVS only with your own audio interface"
    ],
    "summary": "No working Mixxx mapping exists. Two forum efforts to decode the motorised platter stopped without success. Forum users only show use as a timecode (DVS) source through a separate mixer or audio interface.",
    "sources": [
     "https://mixxx.discourse.group/t/23928",
     "https://mixxx.discourse.group/t/18411",
     "https://cdn.inmusicbrands.com/rane/twelveMKII/Twelve_MKII-UserGuide-v1.1.pdf",
     "https://rane.com/twelve-mkii"
    ]
   },
   "specs": {
    "decks": 1,
    "channels": 0,
    "jog": "12 in motorised turntable-style platter",
    "padsPerDeck": 0,
    "screens": "OLED (control selection, BPM)",
    "standaloneMixer": false,
    "fx": "none",
    "stems": null,
    "battery": "none",
    "wireless": "none",
    "dims": [
     368,
     413,
     90
    ],
    "weight": 9.3,
    "inputs": [],
    "outputs": [
     "1 x RCA stereo (DVS tone)"
    ],
    "usb": [
     "1 x USB Type-B"
    ],
    "otherPorts": [
     "IEC power"
    ],
    "soundcard": "none",
    "power": "Mains 100-240 V, 60 W",
    "software": [
     "Serato DJ",
     "Traktor",
     "VirtualDJ"
    ],
    "released": 2020,
    "sources": [
     "https://rane.com/twelve-mkii",
     "https://djtechtools.com/2020/08/06/rane-releases-mkii-editions-of-seventy-two-mixer-twelve-controller/"
    ]
   }
  },
  {
   "id": "rol-dj202",
   "sku": "ROL-DJ202",
   "brand": "Roland",
   "model": "DJ-202",
   "name": "Roland DJ202 Serato DJ Intro Controller w/ Large Platters Optimized for Scratching",
   "type": "controller",
   "img": "img/rol-dj202.webp",
   "price": 499.0,
   "rrp": 559.0,
   "inStock": true,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/roland-dj202-serato-dj-intro-controller-w-large-platters-optimized-for-scratching",
    "mannys": "https://mannys.com.au/products/roland-dj202-serato-dj-intro-controller-w-large-platters-optimized-for-scratching"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "USB class-compliant audio and MIDI per the Mixxx wiki (https://github.com/mixxxdj/mixxx/wiki/Roland%20DJ-202). 24-bit/48 kHz. The kernel has no DJ-202-specific quirk (searched quirks-table.h and quirks.c), consistent with the generic snd-usb-audio driver.",
    "control": "USB MIDI (class compliant). If Linux does not see it as MIDI, switch it to generic mode with the button sequence on the wiki page.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/29618"
    },
    "standalone": false,
    "caveats": [
     "Newest mapping: GitHub ilvinc3nt/Roland-DJ-202, reported as fully working for 4 decks (2025-12).",
     "Older versions of the mapping give errors on Mixxx 2.4 and 2.5.",
     "No Mixxx mapping is bundled. Pull request 1595 is an open WIP described as abandoned. A community gist exists (https://gist.github.com/upCASE/88fb258e85546092af18bc3ff924f752). Status: unfinished, last wiki edit 2021-04-20.",
     "May need generic mode set by a button sequence at power-up (see Mixxx wiki).",
     "Roland's drivers and firmware are for Windows and macOS only."
    ],
    "summary": "A community Mixxx mapping exists and several forum users report using the DJ-202 with Mixxx on Linux. The mapping is not merged into Mixxx.",
    "sources": [
     "https://mixxx.discourse.group/t/29618",
     "https://mixxx.discourse.group/t/17099",
     "https://github.com/mixxxdj/mixxx/wiki/Roland%20DJ-202",
     "https://github.com/mixxxdj/mixxx/pull/1595",
     "https://github.com/mixxxdj/mixxx/issues/11497",
     "https://gist.github.com/upCASE/88fb258e85546092af18bc3ff924f752",
     "https://manual.mixxx.org/2.6/en/hardware/controllers/roland_dj_505.html",
     "https://raw.githubusercontent.com/torvalds/linux/master/sound/usb/quirks-table.h"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 2,
    "jog": "large platters (size not stated by Roland); not motorised (assumed)",
    "padsPerDeck": 8,
    "screens": "none",
    "standaloneMixer": false,
    "fx": "Serato DJ Lite effects; mic vocal FX (gate, hi-pass, reverb, echo)",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     478,
     297,
     62
    ],
    "weight": 2.1,
    "inputs": [
     "1 x mic 6.35 mm"
    ],
    "outputs": [
     "master RCA",
     "headphones 6.35 mm"
    ],
    "usb": [
     "1 x USB-B (PC port)"
    ],
    "otherPorts": [
     "1 x MIDI OUT"
    ],
    "soundcard": "24-bit / 48 kHz",
    "power": "USB bus power (500 mA)",
    "software": [
     "Serato DJ Lite",
     "Serato DJ Pro (upgrade)",
     "VirtualDJ"
    ],
    "released": 2018,
    "sources": [
     "https://www.roland.com/global/products/dj-202/specifications/",
     "store-desc/ROL-DJ202.txt"
    ]
   }
  },
  {
   "id": "rol-dj707m",
   "sku": "ROL-DJ707M",
   "brand": "Roland",
   "model": "DJ-707M",
   "name": "Roland DJ707M Mobile Serato DJ Controller",
   "type": "controller",
   "img": "img/rol-dj707m.webp",
   "price": 1509.0,
   "rrp": 1679.0,
   "inStock": false,
   "openBoxOnly": false,
   "urls": {
    "storedj": "https://www.storedj.com.au/products/roland-dj707m-mobile-serato-dj-controller",
    "mannys": "https://mannys.com.au/products/roland-dj707m-mobile-serato-dj-controller"
   },
   "variants": [],
   "openBox": [],
   "bundles": [],
   "linux": {
    "verdict": "works-mixxx-community",
    "usbAudio": "The manual's PC-B USB setting offers VENDOR (Roland driver) or GENERIC (the OS built-in driver). I take GENERIC to mean the standard class driver, so snd-usb-audio is the likely driver. This is an inference; I found no report from a Linux user.",
    "control": "The manual says 'Ctrl surface' ON makes the unit act as a general-purpose MIDI controller. In GENERIC mode Serato DJ Pro cannot be used. This is unverified on Linux.",
    "mixxx": {
     "status": "community",
     "since": null,
     "url": "https://mixxx.discourse.group/t/21300"
    },
    "standalone": true,
    "caveats": [
     "No confirmed Linux report. Linux audio and MIDI are an inference from the unit's generic USB mode.",
     "Slicer, Slicer Loop, TR mode and OSC are not mapped.",
     "The unit works as a standalone mixer and speaker processor without a computer (line and mic inputs, scenes, zone out), but it cannot play music by itself.",
     "The default PC-B setting is VENDOR, which expects a Roland driver that exists only for Windows and macOS. The user must change the PC-B USB setting to GENERIC in the system menu. The PC-A port is described as needing the driver.",
     "An Algoriddim staff member said the 'class compliant mode cannot be used with DJ software' (djay).",
     "No Mixxx mapping found. The user must build one.",
     "Roland's driver list shows only macOS and Windows."
    ],
    "summary": "A first community Mixxx mapping was posted in 2026-01 (GitHub krisquigley/mixxx-Roland-DJ707M). No poster states that they used it on Linux.",
    "sources": [
     "https://mixxx.discourse.group/t/21300",
     "https://static.roland.com/assets/media/pdf/DJ-707M_eng01_W.pdf",
     "https://community.algoriddim.com/t/support-for-the-roland-dj-707m/14929.md?page=6",
     "https://www.roland.com/global/products/dj-707m/specifications/",
     "https://www.sweetwater.com/sweetcare/articles/getting-started-with-the-roland-dj-707m/"
    ]
   },
   "specs": {
    "decks": 2,
    "channels": 4,
    "jog": "jog wheels (size and type not listed by Roland)",
    "padsPerDeck": 8,
    "screens": "small display for menu/system settings (type not stated)",
    "standaloneMixer": true,
    "fx": "Serato FX; mic vocal FX; DSP, 4-band EQ, compression, limiter on master/booth/zone",
    "stems": "none",
    "battery": "none",
    "wireless": "none",
    "dims": [
     474,
     331,
     73
    ],
    "weight": 3.5,
    "inputs": [
     "4 x line RCA (channels 1 and 2 also phono)",
     "2 x mic XLR",
     "1 x aux 6.35 mm TRS (switchable AUX/MIC)",
     "1 x aux 3.5 mm stereo mini"
    ],
    "outputs": [
     "master 1 XLR balanced",
     "master 2 RCA",
     "booth 6.35 mm TRS balanced",
     "zone RCA",
     "headphones 6.35 mm and 3.5 mm"
    ],
    "usb": [
     "2 x USB-B (PC A and PC B)"
    ],
    "otherPorts": [
     "1 x MIDI OUT"
    ],
    "soundcard": "48 kHz (bit depth not stated)",
    "power": "AC adaptor (2000 mA)",
    "software": [
     "Serato DJ Pro",
     "VirtualDJ"
    ],
    "released": 2019,
    "sources": [
     "https://www.roland.com/global/products/dj-707m/specifications/",
     "store-desc/ROL-DJ707M.txt"
    ]
   }
  }
 ]
};
