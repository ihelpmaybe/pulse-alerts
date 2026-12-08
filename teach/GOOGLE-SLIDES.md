# Google Slides path

1. Open [Google Slides](https://slides.google.com) → blank presentation.
2. File → Import slides → Upload → choose **`teach/Pulse-Automation-knowledge.pptx`**
   (also copied as `pulse-automation.pptx` and legacy `pulse-alerts.pptx`).
3. Keep dark theme if Google offers a theme prompt; otherwise leave as imported.

## Rebuild locally

From the presentations workspace:

```bat
python build_pulse_automation_deck.py
```

Copies the PPTX into this `teach/` folder.
