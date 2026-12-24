var e={name:`src/examples/frontend/example.css`,language:`css`,code:`.example-demo { min-width: 0; color: var(--ink, #23324b); }
.example-demo *, .example-demo *::before, .example-demo *::after { box-sizing: border-box; }
.example-demo .example-heading { display: flex; align-items: start; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 22px; }
.example-demo h2 { margin: 0; font-size: 22px; font-weight: 550; line-height: 1.6; }
.example-demo .example-heading p, .example-demo .example-note { margin: 9px 0 0; color: var(--muted, #5d6b82); font-size: 13px; line-height: 1.9; }
.example-demo .example-controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 16px; margin-bottom: 20px; }
.example-demo .example-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; color: var(--muted, #5d6b82); font-size: 13px; }
.example-demo input:not([type='checkbox']):not([type='range']), .example-demo select { width: 100%; min-width: 0; min-height: 44px; padding: 9px 12px; border: 1px solid var(--line, #d5dce5); border-radius: 8px; color: var(--ink, #23324b); background: var(--paper, #f4f7fb); font: inherit; font-size: 15px; }
.example-demo input[type='range'] { width: 100%; min-height: 30px; accent-color: var(--accent, #3766c6); }
.example-demo input[type='checkbox'] { width: 17px; height: 17px; accent-color: var(--accent, #3766c6); }
.example-demo .example-switch { display: flex; align-items: center; gap: 9px; min-height: 44px; color: var(--muted, #5d6b82); font-size: 14px; }
.example-demo .example-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-block: 18px; }
.example-demo .example-button { min-height: 40px; padding: 8px 14px; border: 1px solid var(--line, #d5dce5); border-radius: 8px; color: var(--accent, #3766c6); background: var(--surface, #fff); font: inherit; font-size: 13px; cursor: pointer; }
.example-demo .example-button.primary { color: var(--on-accent, #fff); border-color: transparent; background: var(--accent, #3766c6); }
.example-demo button:disabled { opacity: 0.45; cursor: default; }
.example-demo .example-result { min-width: 0; padding: 20px; border: 1px solid var(--card-line, #d5dce5); border-radius: 12px; background: var(--soft-accent, #edf2fa); }
.example-demo .example-result > span { color: var(--muted, #5d6b82); font-size: 12px; }
.example-demo .example-result output { display: block; margin-top: 8px; color: var(--accent, #3766c6); font-size: clamp(18px, 2.3vw, 25px); font-weight: 550; line-height: 1.6; overflow-wrap: anywhere; }
.example-demo .example-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 13px; margin-top: 19px; }
.example-demo .example-stat { min-width: 0; padding: 17px; border: 1px solid var(--line, #d5dce5); border-radius: 10px; }
.example-demo .example-stat h3 { margin: 0; font-size: 14px; font-weight: 500; }
.example-demo .example-stat strong { display: block; margin-block: 7px; color: var(--accent, #3766c6); font-size: 25px; }
.example-demo .example-stat p { margin: 0; color: var(--muted, #5d6b82); font-size: 13px; overflow-wrap: anywhere; }
.example-demo .example-json { max-width: 100%; margin: 14px 0 0; padding: 16px; overflow: auto; border: 1px solid var(--line, #d5dce5); border-radius: 10px; color: var(--ink, #23324b); background: var(--paper, #f4f7fb); font-family: var(--font-mono, monospace); font-size: 13px; line-height: 1.8; white-space: pre-wrap; overflow-wrap: anywhere; }
.example-demo .example-error { margin: 0; color: var(--tertiary, #a84469); font-size: 12px; line-height: 1.7; }
.example-demo .example-table { max-width: 100%; margin-top: 18px; overflow-x: auto; }
.example-demo table { width: 100%; border-collapse: collapse; font-size: 13px; }
.example-demo th, .example-demo td { padding: 11px 13px; border-bottom: 1px solid var(--line, #d5dce5); text-align: left; }
.example-demo td { color: var(--muted, #5d6b82); }
.example-demo button:focus-visible, .example-demo input:focus-visible, .example-demo select:focus-visible { outline: 2px solid var(--accent, #3766c6); outline-offset: 3px; }
@media (max-width: 640px) { .example-demo h2 { font-size: 20px; } .example-demo .example-result { padding: 17px; } .example-demo .example-button { min-height: 44px; } }
`};export{e as t};