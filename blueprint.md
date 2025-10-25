# Blueprint

## Overview

This document outlines the plan for creating a modern, sleek, and intuitive multilingual translation website. The application features a side-by-side layout for entering text and viewing the translation, with support for multiple languages. The design is modeled after Google Translate, with a light theme and automatic translation as the user types.

### Core Style and Design

*   **Theme:** Light, with a white background and dark text.
*   **Layout:** A two-column layout for text input and translation output.
*   **Typography:** The 'Roboto' font family for a clean, modern look.
*   **Header:** A simple header with the application title.
*   **Language Selection:** Prominent language selection buttons with a "swap languages" feature.
*   **Cards:** The input and output sections are in clean, bordered cards.

### Core Features

*   **Language Selection:** Dropdown menus for selecting the source and target languages.
*   **Text Input:** A text area for users to input the text they want to translate.
*   **Translation Output:** A designated area to display the translated text.
*   **Automatic Translation:** The application translates text automatically as the user types.
*   **Responsive Design:** The application is mobile-responsive.
*   **Loading State:** A loading indicator is displayed during translation.
*   **Error Handling:** The UI displays a message if a translation error occurs.

## Deployment Configuration: Cloudflare Pages

*   **Runtime:** The application has been configured to use the `edge` runtime for optimal performance on Cloudflare Pages.
*   **Build Command:** `next build`
*   **Output Directory:** `.next`
