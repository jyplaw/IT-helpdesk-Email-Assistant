# Changelog

## [2026-05-15]
### Changed
- Froze the Selector bar (Template / Escalation Template Header) to the top of the view so it remains accessible while scrolling through templates. 
- Implemented a "Back to Top" button that dynamically appears on scrolling down.

## [2026-05-13]
### Changed
- Configured the Input Content Box in the Draft Generator to automatically resize and show all input content simultaneously without using a scrollbar.

## [2026-05-12]
### Changed
- Replaced the icon for Escalation Template Selector to a Wrench (tools) design.
- Enforced English language only for the Escalation Template Selector; hidden the language and variant selectors for this tab.
- Added new "Password Reset" escalation template.

## [2026-05-11]
### Changed
- Extended the 1-Click "Convert to" variant feature (Simplified/Traditional) to both the Draft and Escalation Template Selectors.
- Enforced strict Target Language translation rules: the AI will now forcefully translate input content into the specifically selected target language (e.g., Chinese to English) regardless of the original input language.
- Enforced output to be exclusively in Simplified Chinese when the target language is Chinese, and translated terms like "user" correctly (e.g., "用户").
- Implemented a one-click "Convert to" tool under the generated draft for instant switching between Simplified (简体) and Traditional (繁體) Chinese.
- Improved Gemini generation instructions to automatically add appropriate conjunction grammar between sentences for a smoother and more logical flow.
- Refactored Sensitivity Checker: Re-implemented detection to strictly target alphanumeric IDs (e.g., AB1234) and all email address formats.
- Removed ID labels (e.g., "User ID:") from detection rules; highlighting now focuses exclusively on the sensitive alphanumeric or email strings.

## [2026-05-08]
### Added
- Implemented real-time sensitive content highlighting in the "Draft Created Generator" input field (e.g., User IDs and non-allowed email domains).
- Enhanced sensitivity checker:
  - "User ID" and related labels are now case-insensitive.
  - Added detection for standalone alphanumeric IDs (e.g., AB1234), satisfying the requirement for case-sensitive ID detection.
- Refined AI drafting logic to be more efficient and focused; strictly prevents the generation of unnecessary filler or "lousy" extra sentences.
- Added Comprehensive Role Mapping:
  - "We/Our/Us" now consistently represents the Helpdesk/Support team.
  - "ITP" and "user" are recognized as the target audience and are preserved without name changes in "Instant information convey" mode.
  - Support teams (KSC/KOAN) are identified, using "We" for their perspective in relevant drafting modes.
- Implemented Length Consistency: Drafts now strictly match the sentence count of the input (e.g., 1 sentence input results in 1 sentence output).
- Balanced professional politeness with functional conciseness to ensure drafts sound courteous without being verbose.
- Improved "Initial Troubleshooting" and "Rephrase" instructions to strictly stick to provided input information.
- Enhanced sentence flow by using natural conjunctions while avoiding wordiness.

## [2026-05-04]
### Added
- Added "Firewall Alert Detection" template category (English/Chinese) covering outage and recovery notifications.
- Updated Template Selector search logic to include category names in the filtering criteria.
- Added mandatory 24-hour prior notice reminder to "Schedule Remote" templates in both English and Chinese.
- Created `CHANGELOG.md` to track project development history and feature updates.

### Changed
- Improved AI drafting instructions to prioritize "professional and understandable" language over "minimum words".

### Fixed
- Improved template text wrapping to handle long symbols and divider lines (e.g., "==========") without breaking the layout.

## [2026-05-02]
### Added
- Added "Schedule Remote" category with TeamViewer session scheduling templates (EN/ZH).
- Added "Intune Request" category with Device Registration and Removal templates (EN/ZH).
- Added over 10 new technical autocomplete shortcuts (Request ipconfig, ping, tracert, systeminfo, AD, Office, browser, BitLocker, Outlook, Teams, restart).
- Implemented a "Clear" (X) button in the template search bar for quick resets.
- Added 3D Flip animation using `motion/react` when switching template languages or categories.

### Changed
- Refactored Template Selector layout from a simple top-to-bottom list to a responsive grid layout grouped by category.
- Updated AI prompt logic in `geminiService.ts` to improve paragraph structure handling (treating single blank lines as new paragraphs).
- Enhanced autocomplete visual alignment for technical request shortcuts.

### Fixed
- Fixed build failures caused by syntax errors (trailing commas) in the template data file.
- Resolved "Missing source code" and "Failed to find name" errors by correctly importing `motion` and `AnimatePresence`.
- Corrected logic for autocomplete ghost text positioning during scroll events.

## [Initial Version]
- Basic Email Drafter with Gemini AI integration.
- Template selector with Search functionality.
- Sensitivity checker for technical keywords.
