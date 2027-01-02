![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FFT-orange)
![Chart.js](https://img.shields.io/badge/Chart.js-Visualization-pink)
![GWOSC](https://img.shields.io/badge/Data-GWOSC-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Visitors](https://visitor-badge.laobi.icu/badge?page_id=milabasto.GWOSC-v2)

## Gravitational Wave Strain Data Visualization Prototypes 1.0 to 3.2
I worked with 4,096 Hz data with JS/HTML/CSS using Gravitational Wave Open Science Center (GWOSC) datasets. GWOSC datasets were of HDF5 file type so I had to convert into a browser readable CSV format of 131,072 samples per 32 second window. I also worked around locally with this project.


## Visualization on Version 3.2 (FFT + basic filter + linear scale (needs to be log) + no windowing) - Still needs notch filters for violin modes and Tukey/Hann window
My current graph was actually close to real known LIGO peaks and had spikes at 8 Hz (noise), 36 Hz (LIGO Pcal system), 60 Hz (exact US AC power line interference) , 332 Hz (LIGO Pcal system), 504 Hz (violin mode), 996 Hz (second harmonic), 1,484 Hz (third harmonic). Official H1 LIGO peaks can be found [here.](https://gwosc.org/o1speclines/). 

<img width="1355" height="961" alt="version3 2" src="https://github.com/user-attachments/assets/702d1662-f4bd-447f-a0e3-3856201557a3" />

## Visualization on Version 3.0/3.1

My FFT pipeline can be represented like this:
<img width="960" height="720" alt="FFTPipeline (1)" src="https://github.com/user-attachments/assets/826c0b90-afed-4807-b890-93513e067895" />

A frequency bin is one individual frequency measurement with FFT. Since I am using 32 seconds of GWOSC data, there would be thousands of measurement points. FFT produces a complex number for every frequency bin and TensorFlow.js gives an array of real of bin 0, imaginary of bin 0, real of bin 1...
ComplexLimit should have the corrected number of frequency bins by dividing with two.

The frequency graph appears squished since the y axis is on a linear scale which forces the chart to zoom out. The signal currently has a burst of low frequency noise. 

Corrected var ComplexLimit = ComplexFFT.length/2. However, the frequency should be max Nyquist 2,048 Hz which is corrected later in V3.2.
<img width="750" height="497" alt="correctfft" src="https://github.com/user-attachments/assets/2ffc70c3-327d-462b-9b0e-bccea5a3541c" />


Original error in V3.0 as with var ComplexLimit = ComplexFFT.length there is mirroring and the graph becomes twice as wide:
<img width="750" height="497" alt="fft" src="https://github.com/user-attachments/assets/37335bc4-f9ad-4c0d-8e7e-6392031d9519" />







## Visualization on Version 2.0 (Raw Data + Zoom Feature with Chart.js)
Simplified model of my data visualization pipeline:
<img width="960" height="720" alt="CSV Pipeline (1)" src="https://github.com/user-attachments/assets/c06d2a5a-c7a2-44b4-b806-15157850b84c" />

<img width="797" height="522" alt="Screenshot 2026-12-01 152816" src="https://github.com/user-attachments/assets/18300b8f-3ddd-4122-9f12-10d7fb534396" />



## Version 1.0 (Static Images - GW151226 H1 Strain + Raw Strain Data)
<img width="877" height="557" alt="firstone" src="https://github.com/user-attachments/assets/d406db2a-8b10-4f9d-95bb-ce7e9a361e2a" />

---

## Event Catalog & Interferometer Identification
GWOSC (Gravitational Wave Open Science Center) is the official public repository that contains open data from LIGO, Virgo, and KAGRA events. The actual GWOSC catalog of data that I used in this project can be accessed here: https://gwosc.org/eventapi/html/GWTC/

You can click on the event name in the catalog for more information. Each file is tagged with the corresponding interferometer. H1 - LIGO Hanford, L1 - LIGO Livingston, V1 - Virgo, K1 - KAGRA, G1 - GEO600, etc. H1 = Primary Interferometer (4 km) , H2 = Secondary Interferometer (not currently operating) (2km) for LIGO Hanford, etc.





---

## File Formats & Data Processing

GWOSC uses both HDF5 (Hierarchical Data Format) and GWF (Gravitational Wave Frame). 

---

## Tech Details
- **Programming Language:** JavaScript
- **Front End:** HTML5, CSS3
- **Data Visualization:** Chart.js
- **Scientific Computing:** TensorFlow.js
- **Numerical Precision:** Decimal.js
- **Data Source:** GWOSC

---
<details>
<summary><b>Main References</b></summary>
<br>

Abbott, B. P., et al. "Observation of Gravitational Waves from a Binary Black Hole Merger." arXiv, 11 Feb. 2016, https://arxiv.org/pdf/1602.03837.

Baghi, Quentin. "ODW 2026: Signal Processing, Quentin Baghi." YouTube, uploaded by GW Open Data Workshop, 3 May 2026, www.youtube.com/watch?v=IZuvWfzDUok.

Berry, Christopher. "An Introduction to LIGO–Virgo Data Analysis." Christopher Berry, 9 Feb. 2020, cplberry.com.

Basic Data Processing of Gravitational Waves." arXiv, 5 Oct. 2024, arxiv.org/html/2410.11858v1.

Callister, Thomas. "An Intro to Gravitational-Wave Astronomy." Data Science Institute, University of Chicago, 4 Apr. 2024, datascience.uchicago.edu/insights/an-intro-to-gravitational-wave-astronomy/.

Chassande-Mottin, Eric. "Data Analysis Methods for Gravitational Waves." Interdisciplinary Time Series Workshop, June 2016, Paris, France. Indico, indico.in2p3.fr/event/13186/contributions/13381/attachments/11265/13897/EricChassandeMottin-InterdisciplinaryTimeSeriesWorkshop-ParisJun2016.pdf.

"Developers." chartjs-plugin-zoom, Chart.js, 16 Nov. 2021, www.chartjs.org/chartjs-plugin-zoom/guide/developers.html. 

"Discrete-Time Signal Processing." 3rd ed., Massachusetts Institute of Technology, MIT OpenCourseWare, 

"Event List." Gravitational Wave Open Science Center, LIGO Scientific Collaboration, Virgo Collaboration, and KAGRA Collaboration, gwosc.org/eventapi/html/allevents/. 

Gravitational Wave Open Science Center. Introduction to GWOSC Data Files. Google Colab, colab.research.google.com/github/gwosc-tutorial/introduction_gwosc_data/blob/main/. 

Gravitational Wave Open Science Center (GWOSC). "index.ipynb." quickview, version 0.10, GitHub, Dec. 2024, github.com/gwosc-tutorial/quickview/blob/master/index.ipynb. 

"Indexed collections." MDN Web Docs, Mozilla, developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections. 

Langgin, Rachel R. "Tutorials." Rachel R. Langgin, 2026, rachellanggin.com/tutorials/. 

"Learning Path." Gravitational Wave Open Science Center, gwosc.org/path/. 

LIGO Scientific Collaboration, Virgo Collaboration, and KAGRA Collaboration. "Gravitational-Wave Transient Catalog (GWTC)." Gravitational Wave Open Science Center, gwosc.org/eventapi/html/GWTC/. 

"Performance." Chart.js, www.chartjs.org/docs/latest/general/performance.html. 

"Scatter Chart." Chart.js, www.chartjs.org/docs/latest/charts/scatter.html. 

"TensorFlow.js | Machine Learning for JavaScript Developers." TensorFlow, Google, www.tensorflow.org/js. 

_____________________________________________________

<details>
<summary><b>Fourier and More References</b></summary>
<br>

- Burrus, C. Sidney. “Basic Cooley-Tukey FFT.” *Engineering LibreTexts*, https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Fast_Fourier_Transforms_(Burrus)/08%3A_The_Cooley-Tukey_Fast_Fourier_Transform_Algorithm/8.02%3A_Basic_Cooley-Tukey_FFT.

- Collings, Iain. "What is the Fourier Transform?" *YouTube*, uploaded by Iain Explains Signals, Systems, and Digital Comms, 16 Mar. 2021, https://youtube.com.

- Donnelly, D., and B. W. Rust. “The Fast Fourier Transform for Experimentalists, Part I: Concepts.” *Computing in Science & Engineering*, 2005. National Institute of Standards and Technology, https://www.nist.gov/publications/fast-fourier-transform-experimentalists-part-i-concepts.

- Douglas, Brian. “Introduction to the Fourier Transform (Part 1).” *YouTube*, uploaded by Brian Douglas, 11 Jan. 2013, https://youtube.com.

- Douglas, Brian. “Introduction to the Fourier Transform (Part 2).” *YouTube*, uploaded by Brian Douglas, 19 Jan. 2013, https://youtube.com.

- “Cooley-Tukey FFT.” *Algorithm Archive*, https://www.algorithm-archive.org/contents/cooley_tukey/cooley_tukey.html.

- Cornell University. “The Cooley-Tukey FFT.” *Cornell University*, https://www.cs.cornell.edu/courses/cs621/Books/FFT/TClong.htm.

- "DSP Lecture 11: Radix-2 Fast Fourier Transforms." *YouTube*, uploaded by Rich Radke, 9 Oct. 2014, https://youtube.com.

- National Instruments. “Understanding FFTs and Windowing.” *NI*, https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html.

---

### More on peaks after FFT

- "O1 Instrumental Lines." *Gravitational Wave Open Science Center*, https://gwosc.org.

</details>
