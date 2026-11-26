# NursingFormHPD

A lightweight web application for Hospital Port Dickson that helps nurses prepare ward documentation faster.

Enter a patient's NRIC and the app looks up their details in a Google Sheet (name, MRN, ward, bed, diagnosis). It calculates their age from the NRIC and fills in the selected nursing form, ready to print on A4 or save as PDF.

## Features

- NRIC search with live sync from a published Google Sheet (cached for offline use)
- Ward tabs that filter the available forms
- Forms: Dressing Chart, Circulation Chart, Drain Chart, AG Monitoring, Intake/Output Chart, Morse Fall Scale (auto-scoring) and Surat Arahan Masuk Wad
- Add and remove table rows
- Print-ready A4 output (only the form is printed)

## Tech

HTML, vanilla JavaScript, Tailwind CSS (CDN), Lucide icons. No build step. Open `nursingformhpd_web_application.html` in a browser.

## Adding a form

Add the form to `FORMS`. For a table-style chart, also add its layout to `ROW_FORMS`.

## Data privacy

Patient data comes from your own Google Sheet and is cached only in the browser. Do not commit real patient records or private sheet links to a public repository.
