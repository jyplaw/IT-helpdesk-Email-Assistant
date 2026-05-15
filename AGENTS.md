# Kobelco Global Helpdesk Assistant - Development Instructions

This document summarizes the core logic, role relationships, and features implemented for the Helpdesk Assistant.

## 1. Application Overview
A multi-lingual (English/Chinese) tool for IT Helpdesk engineers to manage email templates and generate professional drafts using AI.

## 2. Role Relationships & Mapping
The AI generator (Gemini Service) follows strict role identification:

### Helpdesk/Support Side
- **Keywords**: "We", "Us", "Our", "Helpdesk".
- **Support Teams**: KSC, KOAN (Represented as "We" in drafts).
- **Behavior**: In all drafts, "We" refers to the helpdesk side providing support.

### Customer Side
- **Keywords**: "User", "ITP".
- **Behavior**: These represent the target audience. In "Instant information convey" mode, these names **must remain unchanged** (ITP remains ITP, user remains user), **EXCEPT** in "From support team to user" mode where "ITP" must be changed to "You".

## 3. AI Drafting Logic (Gemini Service)
- **Target Language Enforcement**: The AI must translate the original input into the requested target language (e.g. English, Simplified Chinese) regardless of the original language of the input text.
- **Tone**: Professional, polite, and courteous.
- **Conjunctions & Flow**: Automatically add appropriate conjunction grammar (e.g., therefore, however, consequently, so) between sentences to ensure smooth, natural, and logical transitions.
- **Conciseness**: Efficient and focused. Strictly avoid "lousy" or redundant sentences (e.g., unnecessary offers of help not in input).
- **Length Consistency**: The output must strictly match the sentence count of the input. (e.g., 1 sentence in = 1 sentence out).
- **Formatting**: No subjects, greetings, or closings. No asterisks (`*`). Strictly follows input paragraph structure.

## 4. Sensitivity Checker Logic
Protects against the leakage of sensitive internal information in the generator input.

### Detection Rules
- **Alphanumeric IDs**: Detection for patterns combining letters and numbers (e.g., AB1234, 1234XY). These are treated as sensitive content.
- **Emails**: Detects any text following a standard email address format.

### UI Behavior
- **Real-time Highlighting**: Sensitive words are highlighted directly in the input field with a red underline/background.
- **Error Message**: Displays "Sensitive information included, please remove!" when matches are found.

## 5. Template Library
- Located in `/src/constants/templates.ts`.
- Categories: Password reset, Firewall Alert Detection, Fact Check FAQ.
- Supports English and Chinese translations for all presets.
