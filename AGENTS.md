# Documentation maintenance

Keep the human-facing HTML concise, and preserve independently measured evidence, limits, and exact historical results. Before changing compression notes, consult Numerion's current development checkpoint and native compression reference.

* Numerion ships default-enabled native C LZMA2 (bundled 7-Zip C codec with governed encode/decode), independent native BWT and reversible prefilters, framed layout/segment selection, and mathematical byte/recipe encoding. Do not describe the native codec as missing or conflate it with an external gzip/XZ executable.
* Compare complete encoded frames including metadata, verify exact byte replay, and distinguish direct native LZMA2, transform compositions, and the separately callable calculator portfolio. A unified selector across all backends is not yet claimed.
* Native routes first; external compressors such as bzip3, gzip, XZ and CMIX are optional matched benchmark peers only. Never generalize results from one corpus or reproduce unverified comparisons. Update linked references and compression notes across the home, technical reference, demos/evidence and file-comparison pages.
* Do not publish confidential or unpublished research. Keep old measured evidence intact and annotate later comparisons separately.
