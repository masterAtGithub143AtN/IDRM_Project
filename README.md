# Institute of Digital Risk – Homepage Project

## Overview

This project is a responsive single-page website for the **Institute of Digital Risk (IDR)**.
The website introduces the institute, its services, community, and provides a contact form for users to register interest.

The contact form is integrated with **EmailJS**, allowing messages to be sent directly to email without requiring a backend server.

---

# Features

* Responsive single-page layout
* Sticky navigation bar
* Smooth scrolling between sections
* Hero section introducing IDR
* Service pillars (Academy, Innovation & Incubation, Advisory Services)
* Community section
* Contact form with email functionality
* Email sending using EmailJS (no backend required)

---

# Technologies Used

* HTML5 (semantic structure)
* CSS3 (Flexbox for layout)
* Vanilla JavaScript
* EmailJS (for sending emails)
* Google Fonts (Inter)

---

# Project Structure

```
project-folder
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets
    └── idr-logo1.png
```

---

# Running the Project

1. Download or clone the project files.
2. Open the project folder.
3. Open **index.html** in a web browser.

No server is required since the project uses frontend technologies only.

---

# EmailJS Configuration (Required)

To enable the contact form, you must configure EmailJS.

## Step 1 – Create EmailJS Account

Go to:

https://www.emailjs.com

Create an account.

---

## Step 2 – Connect Email Service

1. Go to **Email Services**
2. Connect your Gmail or Outlook account
3. Copy the **Service ID**

Example:

```
service_xxxxxx
```

---

## Step 3 – Create Email Template

Go to **Email Templates** and create a template.

Template content should use the following variables:

```
{{user_name}}
{{user_email}}
{{message}}
{{subject}}
```

Example template body:

```
A message by {{user_name}} has been received.

New message received from the Institute of Digital Risk website.

Name: {{user_name}}
Email: {{user_email}}

Message:
{{message}}
```

Subject field example:

```
Contact Us: {{subject}}
```

Copy the **Template ID**.

Example:

```
template_xxxxxx
```

---

## Step 4 – Get Public Key

Go to:

```
EmailJS Dashboard → Account → Public Key
```

Example:

```
AbC123XYZ
```

---

# Update script.js

Replace the following placeholders in **script.js**:

```
PUBLIC_KEY
SERVICE_ID
TEMPLATE_ID
```

Example:

```javascript
emailjs.init("YOUR_PUBLIC_KEY");

emailjs.sendForm(
"YOUR_SERVICE_ID",
"YOUR_TEMPLATE_ID",
this
)
```

---

# Contact Form Fields

The form sends the following fields to EmailJS:

```
user_name
user_email
message
subject
```

The subject is automatically generated using a hidden field:

```
Message from Institute of Digital Risk Web Application
```

---

# Troubleshooting

If emails are not sending:

1. Ensure Gmail service is connected in EmailJS.
2. Verify Service ID, Template ID, and Public Key are correct.
3. Ensure template variables match the form field names.
4. If you see **Gmail_API: Invalid grant**, reconnect your Gmail account in EmailJS.

---

# Author

Created By Saket Suman as part of a web design assignment for the **Institute of Digital Risk homepage and branding task**.
