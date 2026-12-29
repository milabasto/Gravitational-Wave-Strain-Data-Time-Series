## Gravitational Wave Strain Data Visualization Prototypes 1.0 to 3.2. (Part 1)

I worked with 4,096 Hz data with JS/HTML/CSS using Gravitational Wave Open Science Center (GWOSC) datasets that hold strain data from LIGO, Virgo, KAGRA, and GEO600 laser interferometers for fun. Original datasets were of HDF5 file type so I had to convert into a browser readable CSV format of 131,072 samples per 32 second window. I also messed around locally with Windows Notepad and experimented on Google Sites.



## Visualization on Version 3.2 (FFT + linear scale (needs to be log) + no windowing) - Still needs notch filters for violin modes and Tukey/Hann window
My current graph was actually close to real known LIGO peaks and had spikes at 8 Hz (noise), 36 Hz (LIGO Pcal system), 60 Hz (exact US AC power line interference!) , 332 Hz (LIGO Pcal system), 504 Hz (violin mode), 996 Hz (second harmonic), 1,484 Hz (third harmonic). Official H1 LIGO peaks can be found [here](https://gwosc.org/o1speclines/) and with more info on photon calibrators/Pcal [here.](https://watermark02.silverchair.com/114503_1_online.pdf?token=AQECAHi208BE49Ooan9kkhW_Ercy7Dm3ZL_9Cf3qfKAc485ysgAABN4wggTaBgkqhkiG9w0BBwagggTLMIIExwIBADCCBMAGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM6pn_PiWWvPnHSQ_nAgEQgIIEkcz03jLM5EndyO4OzYRrW2nr9Rnt-_B1jraj8Amzre9Hnew6MvUdGXToTm2LZeqo9OEP0wWq0IlzbunU4c7VqqMZD3J4EH05yFGY1XUf56ndQBRTzSUoNE5GM4uLj5kH_Ma4dzvBiO3kMBYfjYLzCIZb8MjkmKwiJL704lyVjo-SKX6mDC5NW90qSvmUKZecGcGV-X7GUvtTTyBbDRtRG-UF0WFJXbCQNGcelaoWoRxeuDhfzpZJOihSZmqQsbfMcIELizvfWFGcqluiie6-MctYxdO8q5TYNjV_w7Ef-4WN7nLZgjEJ2iw1HtMZac24tE0UKKo_xdcbxCC_aN8qGy3G7nSsmlKnoburtzDMpsKW0relITaQrGRde1ga1TwHfL8dm3YQOKiDj6if0jayneM500AROtFH_3y89bLbfNYoBmVmLtfac1vwSgzRDy90xolnPVWywi_wSOAM_OoofNT8gulXJFYxnE8Z4QJCxJVvHVRgwMkk2bWDFpelcfq-t3AI9wBbMeR4PcoKig9_1b8tZMJpzdCejXXwbQClVcCad0hnxbtfMLqWIVWzhHlkzUA8SCZPi3L0IRQhtLprT95LB7vdhR8uJVpSZDWqCv5MupPMMC3Ok7isZRm5ufkFGD7uow9WmPP6kQtbVY51M6X-VAHX_uRY8paMQYNxuv064FJL3Fg8J3Yf5ig2NHy_2R0wTX8Z2INhip29PhKi_d9MS7_CMnXEa_LMFs9dZI-5KBYyStLyAxTUGLM3lMpKREjVsdAeCl370qf7XNe80wftxywWh8PiSIlCiw1Ji2QbNU6c-B1XvjD9YNyE2th5k3JV22UxB5ClU531K01x5ndhyMmQ_DPg63lU-p0VMd52qgCEWVidkuLjtuhyj9BFEqFZCnpEWrK8uXGFpoMWcUIPoiB3fo2V5x2MGs6jabtGPynWS2YLDoMoGwU_qLrNPFk6ZVGSKagtCktKxF2sHDVnq6Up2G2gauWj38otitC9oLrESqXM7kNpe8cVeQVvoCazQHtI3N8HBhQavOlD9Z9Mp9UY1Vcv09XEYcKC-LV_BuFnpIiSVMtSMIoCAHEV57Stz9lbq_WtNQ7fsQe9Rkoi2Hmwq6kN9RYB7Hywm-abntxJJFZDpfkS3hniIJBerh8yX3UEgU39yHNtpKVmKkormGJIehjyAJBOrEVNR0R_t667NBiHLtJxe5xaCineZjrRpzwAouORU5mZ0MswtSQkYhY1xre1VQU3fKVCX-PexbijShhxud-5l1rtn8R9Sq8m8QsgPpwA2lr-otkAPt4iubbudKpU0ST2sCDgmgbKMeWhPhdR0twj9sidlOjHaenu-WIrPM6hMsghfX4lSIeUMkPVsrYvghVKuYFa0T_T_NJS5viSaaGQJpvRDXpLVrbRLtqgHEnVaq_qlr8M9gdmKwtawDDVutQKlCockF24cLIxaAvV6ecJu52W4J61TUlE52i-fxwKiRul_uEDV4p77X7wLZ-rPr-3b6ysWLRtSuNOHmJVamXPYHrhnjm469tWwKERud81Mnwm1ZSdjbxU)


<img width="1355" height="961" alt="version3 2" src="https://github.com/user-attachments/assets/702d1662-f4bd-447f-a0e3-3856201557a3" />

## Visualization on Version 3.0/3.1 (Attempting my first FFT on raw data lead to mirroring at 1,024 Hz...)
I accidentally plotted both sides of the FFT because standard FFT algorithms return both positive and negative frequencies. 
<img width="750" height="497" alt="fft" src="https://github.com/user-attachments/assets/37335bc4-f9ad-4c0d-8e7e-6392031d9519" />


## Visualization on Version 2.0 (Raw Data + Zoom Feature with Chart.js)
<img width="797" height="522" alt="Screenshot 2026-12-01 152816" src="https://github.com/user-attachments/assets/18300b8f-3ddd-4122-9f12-10d7fb534396" />

## Version 1.0 (Static Images - GW151226 H1 Strain + Raw Strain Data)
<img width="877" height="557" alt="firstone" src="https://github.com/user-attachments/assets/d406db2a-8b10-4f9d-95bb-ce7e9a361e2a" />

---

## Event Catalog & Interferometer Identification
GWOSC (Gravitational Wave Open Science Center) is the official public repository that contains open data from LIGO, Virgo, and KAGRA events. The actual GWOSC catalog of data that I used in this project can be accessed here: https://gwosc.org/eventapi/html/GWTC/

You can click on the event name in the catalog for more information. Each file is tagged with the corresponding interferometer. H1 - LIGO Hanford, L1 - LIGO Livingston, V1 - Virgo, K1 - KAGRA, G1 - GEO600, etc. H1 = Primary Interferometer (4 km) , H2 = Secondary Interferometer (2km) for LIGO Hanford, etc.





---

## File Formats & Data Processing

GWOSC uses both HDF5 (Hierarchical Data Format) and GWF (Gravitational Wave Frame). 

---

## References

Abbott, B. P., et al. "Observation of Gravitational Waves from a Binary Black Hole Merger." arXiv, 11 Feb. 2016, https://arxiv.org/pdf/1602.03837.

Baghi, Quentin. "ODW 2026: Signal Processing, Quentin Baghi." YouTube, uploaded by GW Open Data Workshop, 3 May 2026, www.youtube.com/watch?v=IZuvWfzDUok.

Berry, Christopher. "An Introduction to LIGO–Virgo Data Analysis." Christopher Berry, 9 Feb. 2020, cplberry.com.

Basic Data Processing of Gravitational Waves." arXiv, 5 Oct. 2024, arxiv.org/html/2410.11858v1.

Callister, Thomas. "An Intro to Gravitational-Wave Astronomy." Data Science Institute, University of Chicago, 4 Apr. 2024, datascience.uchicago.edu/insights/an-intro-to-gravitational-wave-astronomy/.

Chassande-Mottin, Eric. "Data Analysis Methods for Gravitational Waves." Interdisciplinary Time Series Workshop, June 2016, Paris, France. Indico, indico.in2p3.fr/event/13186/contributions/13381/attachments/11265/13897/EricChassandeMottin-InterdisciplinaryTimeSeriesWorkshop-ParisJun2016.pdf.

"Developers." chartjs-plugin-zoom, Chart.js, 16 Nov. 2021, www.chartjs.org/chartjs-plugin-zoom/guide/developers.html. Accessed Nov. 2026.

"Discrete-Time Signal Processing." 3rd ed., Massachusetts Institute of Technology, MIT OpenCourseWare, Accessed Dec. 2026.

"Event List." Gravitational Wave Open Science Center, LIGO Scientific Collaboration, Virgo Collaboration, and KAGRA Collaboration, gwosc.org/eventapi/html/allevents/. Accessed Nov. 2026.

"Gravitational Waves." LISA Pathfinder, European Space Agency, www.cosmos.esa.int/web/lisa-pathfinder/gravitational-waves. Accessed Nov. 2026.

"Gravitational memory effect." Wikipedia, Wikimedia Foundation, 29 Oct. 2026, en.wikipedia.org/wiki/Gravitational_memory_effect.

Gravitational Wave Open Science Center. Introduction to GWOSC Data Files. Google Colab, colab.research.google.com/github/gwosc-tutorial/introduction_gwosc_data/blob/main/. Accessed Nov. 2026.

Gravitational Wave Open Science Center (GWOSC). "index.ipynb." quickview, version 0.10, GitHub, Dec. 2024, github.com/gwosc-tutorial/quickview/blob/master/index.ipynb. Accessed Nov. 2026.

"Indexed collections." MDN Web Docs, Mozilla, 23 Nov. 2026, developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections. Accessed Nov. 2026.

Langgin, Rachel R. "Tutorials." Rachel R. Langgin, 2026, rachellanggin.com/tutorials/. Accessed Nov. 2026.

"Learning Path." Gravitational Wave Open Science Center, gwosc.org/path/. Accessed Nov. 2026.

LIGO Scientific Collaboration, Virgo Collaboration, and KAGRA Collaboration. "Gravitational-Wave Transient Catalog (GWTC)." Gravitational Wave Open Science Center, gwosc.org/eventapi/html/GWTC/. Accessed Nov. 2026.

"Performance." Chart.js, 23 Nov. 2026, www.chartjs.org/docs/latest/general/performance.html. Accessed Nov. 2026.

"Scatter Chart." Chart.js, 23 Nov. 2026, www.chartjs.org/docs/latest/charts/scatter.html. Accessed Nov. 2026.

_____________________________________________________

Fourier and More References (Updated Dec)


Burrus, C. Sidney. “Basic Cooley-Tukey FFT.” Engineering LibreTexts, https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Fast_Fourier_Transforms_(Burrus)/08%3A_The_Cooley-Tukey_Fast_Fourier_Transform_Algorithm/8.02%3A_Basic_Cooley-Tukey_FFT. Accessed Dec. 2026.

Collings, Iain. "What is the Fourier Transform? ("Brilliant explanation!")" YouTube, uploaded by Iain Explains Signals, Systems, and Digital Comms, 16 Mar. 2021, www.youtube.com/watch?v=G74t5az6PLo.

Donnelly, D., and B. W. Rust. “The Fast Fourier Transform for Experimentalists, Part I: Concepts.” Computing in Science & Engineering, 2005. National Institute of Standards and Technology, https://www.nist.gov/publications/fast-fourier-transform-experimentalists-part-i-concepts. Accessed Dec. 2026.

Douglas, Brian. “Introduction to the Fourier Transform (Part 1).” YouTube, uploaded by Brian Douglas, 11 Jan. 2013, www.youtube.com/watch?v=1JnayXHhjlg.

Douglas, Brian. “Introduction to the Fourier Transform (Part 2).” YouTube, uploaded by Brian Douglas, 19 Jan. 2013, www.youtube.com/watch?v=kKu6JDqNma8.

“Cooley-Tukey FFT.” Algorithm Archive, https://www.algorithm-archive.org/contents/cooley_tukey/cooley_tukey.html. Accessed Dec. 2026.

Cornell University. “The Cooley-Tukey FFT.” Cornell University, https://www.cs.cornell.edu/courses/cs621/Books/FFT/TClong.htm. Accessed Dec. 2026.

"DSP Lecture 11: Radix-2 Fast Fourier Transforms." YouTube, uploaded by Rich Radke, 9 Oct. 2014, www.youtube.com/watch?v=1mVbZLHLaf0.

National Instruments. “Understanding FFTs and Windowing.” NI, https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html. Accessed Dec. 2026.

_____________________________________________________________

More on peaks after FFT

"O1 Instrumental Lines." Gravitational Wave Open Science Center, gwosc.org/o1speclines/. Accessed Dec. 2026.









"The Fast Fourier Transform Algorithm." YouTube, uploaded by AllSignalProcessing, 30 Dec. 2012, www.youtube.com/watch?v=EsJGuI7e_ZQ.



</details>
