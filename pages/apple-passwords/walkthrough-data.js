/* Content for the Apple Passwords setup walkthrough. Screens are real captures, not renderings. */
window.WALKTHROUGH = {
  title: "Apple Passwords setup walkthrough",
  updated: "December 2026",
  parts: [
    { id: "before", title: "Before you touch anything", desc: "Write down what exists, then bring every device up to date." },
    { id: "account", title: "Secure the Apple Account", desc: "One account, two phone numbers, a strong passcode and both faces on the shared device." },
    { id: "app", title: "Set up the Passwords app", desc: "Switch on syncing and AutoFill, add the first password, then move the rest in." },
    { id: "use", title: "Use it", desc: "Practise signing in on the phone and in Chrome until it feels routine." },
    { id: "otp", title: "2FA using One-time codes (OTP)", desc: "Add six-digit codes that change every 30 seconds." },
    { id: "safety", title: "Safety net", desc: "Seal an emergency sheet, add a recovery contact, then hand over the device and say nothing." }
  ],
  steps: [
    {
      id: "inventory", part: "before", title: "Write the inventory", tags: ["Paper"],
      screens: [
        { src: "assets/screens/s01-inventory.png", type: "paper", alt: "A printable account list template with columns for the account, where the password lives now, and whether it sends a text code.", cap: "Template: copy this onto one sheet of paper. Write down every account and where its password lives today." }
      ],
      do: [
        "List every account to be moved, and where each password lives today.",
        "Write down the Apple Account email and each device passcode. Confirm the Apple Account password is known.",
        "Mark the three that matter most. Email is always one of them."
      ],
      proof: "Every account used in the last month is on the list, and the Apple Account can be signed in to from memory or paper."
    },
    {
      id: "update", part: "before", title: "Update every device", tags: ["Each iPhone and iPad"],
      screens: [
        { src: "assets/screens/r02-settings.png", type: "phone", alt: "iPhone Settings screen showing the Apple Account card at the top.", cap: "Open Settings. The list scrolls down to General." },
        { src: "assets/screens/r02-general.png", type: "phone", alt: "General screen on iOS 27 with Software Update at the top.", cap: "General → tap Software Update." },
        { src: "assets/screens/r02-update.png", type: "phone", alt: "Apple's Software Update screen with Update Now highlighted.", cap: "If an update is offered, tap Update Now (or Download and Install). The version number will differ." }
      ],
      do: [
        "Install the latest iOS on every device, including shared ones. The Passwords app is built into iOS 18 and later.",
        "Swipe down on the Home Screen and type “Passwords” to confirm the app is installed."
      ],
      proof: "Swipe down on the Home Screen, type “Passwords”, and the Passwords app appears.",
      links: [
        ["Apple’s guide: update iOS", "https://support.apple.com/guide/iphone/update-ios-iph3e504502/ios"]
      ]
    },
    {
      id: "account", part: "account", title: "Check it is the same Apple Account everywhere", tags: ["Each device"],
      screens: [
        { src: "assets/screens/r02-settings.png", type: "phone", alt: "iPhone Settings screen with the Apple Account name card at the top.", cap: "Tap the name at the very top of Settings." },
        { src: "assets/screens/r03-account.png", type: "phone", alt: "Apple Account screen showing the name and email address under it.", cap: "Read the email under the name and compare it with your inventory." }
      ],
      do: ["Compare the email address on each device with the one on your inventory."],
      proof: "All devices show the same email address."
    },
    {
      id: "twofa", part: "account", title: "Turn on two-factor authentication for the Apple Account", tags: ["One device is enough"],
      screens: [
        { src: "assets/screens/r04-security.png", type: "phone", alt: "Sign-In & Security screen with the email address, Change Password and Two-Factor Authentication.", cap: "On the Apple Account screen, tap Sign-In & Security." },
        { src: "assets/screens/r04-twofa.png", type: "phone", alt: "Two-Factor Authentication screen listing trusted devices, a trusted phone number and Add a Trusted Phone Number.", cap: "Tap Two-Factor Authentication. It should already say On and list trusted numbers." },
        { src: "assets/screens/r04-addphone.png", type: "phone", alt: "Add Phone Number sheet with a country code, phone number field and Continue button.", cap: "Tap Add a Trusted Phone Number, enter the second mobile, then enter the code Apple sends." }
      ],
      do: [
        "Most Apple Accounts already have this on. You are mainly checking.",
        "Add a second trusted number. It can be any mobile, including yours, even if your phone is not an Apple device."
      ],
      proof: "The screen lists two phone numbers that someone will answer.",
      links: [
        ["See Apple’s guide and video: two-factor authentication", "https://support.apple.com/en-us/102660"]
      ]
    },
    {
      id: "passcode", part: "account", title: "Set a strong passcode", tags: ["Each device"],
      screens: [
        { src: "assets/screens/r05-faceid.png", type: "phone", alt: "iPhone on a stand showing Face ID & Passcode with Change Passcode and Turn Passcode Off.", cap: "Settings → Face ID & Passcode. On a Touch ID model it is called Touch ID & Passcode. Tap Change Passcode." },
        { src: "assets/screens/r05-enter.png", type: "phone", alt: "Enter your new passcode screen with six empty dots and a Passcode Options link.", cap: "Tap Passcode Options before typing, so you can pick the type of passcode." },
        { src: "assets/screens/r05-options.png", type: "phone", alt: "Passcode Options sheet listing 4-Digit Numeric Code, 6-Digit Numeric Code, Custom Numeric Code and Custom Alphanumeric Code.", cap: "Choose 6-Digit Numeric Code, or Custom Alphanumeric Code for a phrase." }
      ],
      do: [
        "This passcode opens every saved password, so 1234, 000000 and birthdays are out.",
        "Write the new passcode on the emergency sheet straight away."
      ],
      proof: "Lock the device, then have the owner unlock it with the new passcode without help.",
      links: [
        ["Apple’s guide: set a passcode on iPhone", "https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios"]
      ]
    },
    {
      id: "biometric", part: "account", title: "Add both people to the shared device", tags: ["Shared device"],
      screens: [
        { src: "assets/screens/r06-faceid-list.png", type: "phone", alt: "Face ID & Passcode settings on an iPhone on a desk, with a finger pointing at Set Up an Alternate Appearance.", cap: "Face ID: tap Set Up an Alternate Appearance for the second person." },
        { src: "assets/screens/r06-faceid-setup.png", type: "phone", alt: "iPhone showing the How to Set Up Face ID screen with the face circle and a Get Started button.", cap: "Each person follows the circle with their face. On a Touch ID model, add a fingerprint for each person instead." }
      ],
      do: [
        "Face ID keeps one main appearance and one alternate. If the option is missing, tap Reset Face ID and set up both people again.",
        "Leave Password AutoFill switched on."
      ],
      proof: "Each person unlocks the shared device with their own face or finger.",
      links: [
        ["Apple’s guide: set up Face ID or Touch ID", "https://support.apple.com/guide/iphone/set-up-face-id-iph6d162927a/ios"]
      ]
    },
    {
      id: "sync", part: "app", title: "Turn on password syncing", tags: ["Each device"],
      screens: [
        { src: "assets/screens/r07-account.png", type: "phone", alt: "Apple Account screen on iOS 27 with iCloud listed under the account options.", cap: "Settings → your name → iCloud." },
        { src: "assets/screens/r07-icloud.png", type: "phone", alt: "iOS 27 iCloud screen with Saved to iCloud and its list of apps and services.", cap: "Find Passwords & Keychain under Saved to iCloud. If you don’t see it, tap See All." },
        { src: "assets/screens/apple-sync.png", type: "phone", alt: "Apple's iOS 27 Passwords & Keychain screen with Sync this iPhone switched on.", cap: "Open Passwords & Keychain and make sure Sync this iPhone is green." }
      ],
      do: [
        "A device with this switched off keeps its own separate passwords, and nobody notices until it matters.",
        "Repeat on every iPhone, iPad and Mac signed in to the same Apple Account."
      ],
      proof: "The switch is green on every device. Step 9 tests that syncing really works.",
      links: [
        ["Apple’s guide: set up iCloud Keychain", "https://support.apple.com/en-us/109016"]
      ]
    },
    {
      id: "autofill", part: "app", title: "Turn on AutoFill", tags: ["Each device"],
      screens: [
        { src: "assets/screens/r08-general.png", type: "phone", alt: "iOS 27 General settings scrolled down with AutoFill & Passwords visible in the list.", cap: "Settings → General. Scroll down and tap AutoFill & Passwords." },
        { src: "assets/screens/r08-autofill.png", type: "phone", alt: "iOS 27 AutoFill & Passwords screen with AutoFill Passwords and Passkeys switched on, Passwords on, and Chrome off.", cap: "Switch it on. Leave Passwords on and Chrome off under AutoFill From." }
      ],
      do: ["Only Passwords should be switched on under AutoFill From, so there is one place for everything."],
      proof: "“AutoFill Passwords and Passkeys” is green and “Passwords” is the only source switched on.",
      links: [
        ["Apple’s guide: use the Passwords app", "https://support.apple.com/en-gb/120758"]
      ]
    },
    {
      id: "first", part: "app", title: "Add the first password and test syncing", tags: ["Two devices"],
      screens: [
        { src: "assets/screens/apple-passwords-home.png", type: "phone", alt: "Apple's iOS 27 Passwords home screen with tiles for All, Passkeys, Codes, Wi-Fi, Security and Deleted, plus a plus button at the bottom right.", cap: "Open Passwords and tap + in the bottom-right corner." },
        { src: "assets/screens/r09-new.png", type: "phone", alt: "New Password screen on iOS 27 with fields for Title, User Name, Password, Website and Notes, and a blue tick at the top right.", cap: "Fill in the details and tap the blue tick to save." },
        { src: "assets/screens/r09-list.png", type: "phone", alt: "iOS 27 Passwords All list showing saved accounts.", cap: "It appears in All on the second device within a minute." }
      ],
      do: [
        "Pick a low-stakes account from the inventory for the first one.",
        "Keep both devices on Wi-Fi and signed in to the same Apple Account.",
        "In iOS 27 the save button is the blue tick at the top right, not a word."
      ],
      proof: "Within a minute, the new entry shows in the Passwords app on a second device.",
      links: [
        ["Watch Apple’s short video: find saved passwords", "https://www.youtube.com/watch?v=1WrogLzTK1k"]
      ]
    },
    {
      id: "rest", part: "app", title: "Move the rest of the inventory in", tags: ["Any device"],
      screens: [
        { src: "assets/screens/r10-signin.png", type: "phone", alt: "Safari on iPhone showing a sign-in form with a Passwords sheet offering Fill Password.", cap: "Sign in to each site the old way. When Passwords offers to fill or save the login, accept it." },
        { src: "assets/screens/r09-list.png", type: "phone", alt: "The All list in Passwords filling up with saved accounts.", cap: "Each saved login joins the list. Tick each line on paper as it goes in." }
      ],
      do: [
        "Work down the inventory. Sign in to each site and accept the offer to save.",
        "Tick each line on paper as it goes in.",
        "Leave changing weak passwords for a second visit. Getting everything saved comes first."
      ],
      proof: "The number next to “All” in the Passwords app matches the number of lines on the inventory."
    },
    {
      id: "phone", part: "use", title: "Sign in on the phone", tags: ["iPhone or iPad"],
      screens: [
        { src: "assets/screens/r10-signin.png", type: "phone", alt: "Sign-in screen with a Passwords sheet sliding up from the bottom.", cap: "Tap the Passwords key or suggestion on the sign-in screen. Let the owner do the tapping; you only point." },
        { src: "assets/screens/r11-fill.png", type: "phone", alt: "Sign-in screen with a Fill Password button offered under the form.", cap: "Tap Fill Password, then look at the phone for Face ID." }
      ],
      do: [
        "Hand the phone over. Let the owner do the tapping; you only point.",
        "The same thing works inside apps, not only websites.",
        "Apple changes the exact wording between iOS versions: look for the key icon, Passwords, or Fill Password."
      ],
      proof: "The owner signs in to a site without typing a single character of the password."
    },
    {
      id: "chrome", part: "use", title: "Use Apple Passwords in Google Chrome", tags: ["Chrome on iPhone, iPad or Mac"],
      screens: [
        { src: "assets/screens/r12-store.png", type: "mac", alt: "Chrome on a Mac on the Chrome Web Store page for Apple's iCloud Passwords extension, with an Add to Chrome button.", cap: "On a Mac, open Chrome and add Apple’s free iCloud Passwords extension." },
        { src: "assets/screens/r12-extension.png", type: "mac", alt: "Chrome on a Mac with iCloud Passwords added, a confirmation toast and a password suggestion over a login form.", cap: "Once added, it suggests saved logins in Chrome. On iPhone and iPad, Chrome simply uses the AutoFill from step 8." }
      ],
      do: [
        "On iPhone and iPad, Chrome uses the same AutoFill you turned on in step 8. Nothing to install.",
        "On a Mac, Chrome needs Apple’s free “iCloud Passwords” extension and a recent macOS.",
        "Switch off Chrome’s own password saving in its Password Manager settings so passwords do not end up in two places."
      ],
      proof: "The owner signs in to a site in Chrome with no typing, and Chrome no longer offers to save passwords itself.",
      links: [
        ["Apple’s guide: iCloud Passwords extension on Mac", "https://support.apple.com/guide/passwords/mchlf7ac261e/mac"],
        ["Chrome’s password settings", "https://support.google.com/chrome/answer/7378684?hl=en"]
      ]
    },
    {
      id: "otp", part: "otp", title: "Set up a verification code", tags: ["Phone plus a second screen"],
      screens: [
        { src: "assets/screens/r13-account.png", type: "phone", alt: "A saved account in Passwords on iOS 27 with a Set Up Code option near the bottom and Edit at the top right.", cap: "In Passwords, open the account. Tap Edit, then Set Up Code." },
        { src: "assets/screens/r13-sheet.png", type: "phone", alt: "Set Up Verification Code sheet with a Setup Key field and a Scan QR Code with Camera button.", cap: "Enter the setup key from the website, or choose Scan QR Code with Camera." },
        { src: "assets/screens/r13-code.png", type: "phone", alt: "Passwords account detail showing a six-digit Code under the password field.", cap: "The six-digit code appears under Code. Type it into the website to finish." }
      ],
      do: [
        "Start with the email account, then the bank, then anything else that offers “authenticator app”.",
        "Only one device? Touch and hold the QR code with the Camera on the iPhone and choose Add Verification Code in Passwords.",
        "The site will offer backup codes. Write them on the emergency sheet."
      ],
      proof: "Sign out of the site and back in. The six-digit code is offered above the keyboard and fills in with one tap.",
      links: [
        ["Apple’s guide: use verification codes on iPhone", "https://support.apple.com/guide/iphone/automatically-fill-in-verification-codes-ipha6173c19f/ios"]
      ]
    },
    {
      id: "sheet", part: "safety", title: "Write and store the emergency sheet", tags: ["Paper"],
      screens: [
        { src: "assets/screens/s14-sheet.png", type: "paper", alt: "A printable emergency sheet template listing five things: Apple Account email, Apple Account password, passcode for each device, trusted phone numbers and backup codes.", cap: "Template: five things, on paper, in a sealed envelope." }
      ],
      do: [
        "Seal it and keep it with the will or in a home safe.",
        "Replace it whenever a passcode or the Apple Account password changes."
      ],
      proof: "You and the account owner can say where the envelope is."
    },
    {
      id: "recovery", part: "safety", title: "Add an Apple recovery contact", tags: ["Safety net"],
      screens: [
        { src: "assets/screens/r16-recovery-contacts.png", type: "phone", alt: "Apple's iOS 27 Sign-In & Security screen with Recovery Contacts highlighted under Recovery Methods.", cap: "Settings → your name → Sign-In & Security → Recovery Contacts." },
        { src: "assets/screens/r16-choose-contact.png", type: "phone", alt: "Apple's iOS 27 Add Recovery Contact screen with suggested contacts, an Add Recovery Contact button and a Choose Someone Else button.", cap: "Tap Add Recovery Contact, then pick someone you trust or choose someone else." }
      ],
      do: [
        "Choose someone trusted who has an Apple device with two-factor authentication turned on. They must be at least 13 years old.",
        "If they are in Family Sharing they are added automatically. Otherwise they accept the invitation in Messages.",
        "Wait until the Recovery Contacts screen confirms they have been added. A recovery contact cannot see anything in the account; they can only provide a recovery code if access is lost."
      ],
      proof: "Recovery Contacts lists the person you chose, and they can see you listed as someone they are a recovery contact for.",
      links: [
        ["Apple’s guide: set up a recovery contact", "https://support.apple.com/en-us/102641"]
      ]
    },
    {
      id: "exam", part: "safety", title: "Final check, hands off", tags: ["Each person"],
      screens: [
        { src: "assets/screens/r15-security.png", type: "phone", alt: "iOS 27 Security screen in Passwords explaining that weak and leaked passwords are listed, with an Automatically Fix button.", cap: "Open Passwords → Security. It lists weak, reused and leaked passwords. Note what it flags for your next visit." },
        { src: "assets/screens/r15-search.png", type: "phone", alt: "Apple's Passwords search screen with a saved Google login matching the search.", cap: "Type part of a name in the search field at the bottom to find a password in the app." }
      ],
      do: [
        "Each person, alone: sign in to one site on the phone, one in Chrome, and look up one password in the app.",
        "Note what the Security section flags. Fixing those is the job for your next visit."
      ],
      proof: "Each person completes all three without you touching the device.",
      links: [
        ["Passwords User Guide", "https://support.apple.com/guide/passwords/toc"]
      ]
    }
  ]
};
