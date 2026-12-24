# Sources

Every published number in this project, who published it, and what was changed. All pages and files were opened on 24 December 2026.
The publications themselves are not in this folder: only the numbers, cited as facts, and the public-domain NIST data. The SHA-256 lets you
tell whether a file you download today is the one the numbers were read from.

## In this folder

| file | what | from | licence | changed |
|---|---|---|---|---|
| `strd.json` | nine data sets with certified mean and standard deviation | NIST Statistical Reference Datasets, univariate summary statistics | US government work, public domain | the numbers only, as JSON; certified values kept as printed. Made by `node scripts/make-strd.mjs` |
| `printed.ts`, wind chill | 216 cells | US National Weather Service, [Wind Chill Chart](https://www.weather.gov/media/safety/windchillchart3.pdf) (2001) | US government work, public domain | turned: temperature runs down, wind across |
| `printed.ts`, sea depth | 55 cells and the check value | Fofonoff and Millard 1983, [UNESCO Technical Papers in Marine Science 44](https://doi.org/10.25607/OBP-1450), pp. 27-28 | no open licence stated; numbers cited as facts | read from a scan |
| `printed.ts`, kidney | eight examples | National Kidney Foundation, [Example request or ticket to the IT team](https://kidney.org/sites/default/files/example_it_ticket-implement_2021_ckd-epi_equation_to_calculate_egfr_from_creatinine_1.pdf), p. 2 | copyright NKF; numbers cited as facts | serum creatinine in mg/dL as printed |

The three formulas in `src/formulas/` are those printed in the same publications: below the chart, on the page before the table, and in the
ticket itself.

## Files the numbers were read from

| file | SHA-256 |
|---|---|
| [windchillchart3.pdf](https://www.weather.gov/media/safety/windchillchart3.pdf) | `3d8816c3d0bc696abd019412676d20ec04cd5bdfce4dd7b07b3fd54b82ee3dcb` |
| [UNESCO-TechPaper44_eo.pdf](https://raw.github.com/ocefpaf/python-seawater/master/docs/UNESCO-TechPaper44_eo.pdf), a copy; the record is [here](https://doi.org/10.25607/OBP-1450) | `f0d0c19f4604612250e579a727e74def9de0890b0c4dfabbe1848db7a13624b8` |
| NKF example ticket (address above) | `3b1db0547878f1fbd7ece0d6d71c195e92d431355300fe5a90b5ebbd18e72234` |
| [Newcombe.1998.pdf](https://www.site.uottawa.ca/~nat/Courses/csi5388/Newcombe.1998.pdf), a copy in a course folder; the paper is [here](https://doi.org/10.1002/(SICI)1097-0258(19981130)17:22%3C2635::AID-SIM954%3E3.0.CO;2-C) | `90a3a04944c41bebde4d92d4b9cce9c77f3b67f407433b7a103bebc35e0d0f87` |
| [sir20235079.pdf](https://pubs.usgs.gov/sir/2023/5079/sir20235079.pdf) | `90f956a09af8a1d32e0f18a04d6a75587b2c8b7c06f423c6cc4eede1a5333ea9` |
| [sir20225118.pdf](https://pubs.usgs.gov/sir/2022/5118/sir20225118.pdf) | `c9ea8d2fa94c0ac618b874e294edef4a6c4ced4e0f4a843396edc6e6865e2a0f` |
| [sir20235058.pdf](https://pubs.usgs.gov/sir/2023/5058/sir20235058.pdf) | `6b165c9c54df9556485246db7d4798af5787bcf61ffb11bbccecc92e5ff717ff` |
| [PiDigits.dat](https://www.itl.nist.gov/div898/strd/univ/data/PiDigits.dat) | `e9421a2f4c0a31c505099332b4d22e507e808953c3c57bddae9226f25587d7d2` |
| [Lottery.dat](https://www.itl.nist.gov/div898/strd/univ/data/Lottery.dat) | `956cb33392ee28683aa7978326fc356d1461e4a3b0e5a69d317fd481d02d6255` |
| [Lew.dat](https://www.itl.nist.gov/div898/strd/univ/data/Lew.dat) | `081b231f686d01fa00247b8072909206947c8321bd62e060d9aaae5f4866c44e` |
| [Mavro.dat](https://www.itl.nist.gov/div898/strd/univ/data/Mavro.dat) | `6b967538d6a607fdf30df054c6fbf4ca6bfb4fa6dc2ecbe613d4f93237a0b1dd` |
| [Michelso.dat](https://www.itl.nist.gov/div898/strd/univ/data/Michelso.dat) | `68cad435641539ca020adafb4c9a6b7fcc4fefe1d6ab8f2af8fb858d4f1b12ab` |
| [NumAcc1.dat](https://www.itl.nist.gov/div898/strd/univ/data/NumAcc1.dat) | `ce7c7a0fc6d7cedd0d5e1f9911afb9337544be6836730beb9968ca0a4571d375` |
| [NumAcc2.dat](https://www.itl.nist.gov/div898/strd/univ/data/NumAcc2.dat) | `5be29522dfbe299541f0ec98ec1c22a51a5587bf06561ba21a92c209fb7ef0f9` |
| [NumAcc3.dat](https://www.itl.nist.gov/div898/strd/univ/data/NumAcc3.dat) | `66df1b96596735936f37fd889e7c1c6ce998eb2b523bfc46c98ec1737e992aec` |
| [NumAcc4.dat](https://www.itl.nist.gov/div898/strd/univ/data/NumAcc4.dat) | `ca310dc767f5130f980f8280bbe69e26ba414a4d85a89fc11b6c767b828e5fe4` |

## Pages, which can change

Read as web pages or long scans, so no fingerprint was kept. The numbers stand in `src/proof/checks.ts`, each with its place on the page.

- NIST Dataplot, [Proportion Confidence Limits](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm)
- NIST/SEMATECH e-Handbook, [7.2.4.1](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm) and [1.3.6.7.2](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm)
- CAMIS, [Confidence intervals for a proportion in R](https://psiaims.github.io/CAMIS/R/ci_for_prop.html)
- Fisher, [The Design of Experiments](https://openlibrary.org/works/OL1153859W) (1937 edition), section 21, read in [this scan](https://gwern.net/doc/statistics/decision/1937-fisher-thedesignofexperiments.pdf)
- Matsumoto and Nishimura, [output of mt19937ar.c](http://www.math.sci.hiroshima-u.ac.jp/m-mat/MT/MT2002/CODES/mt19937ar.out), and the C++20 draft, [rand.predef](https://timsong-cpp.github.io/cppwp/n4861/rand.predef)
- NIST Fundamental Constants, [the rule](https://physics.nist.gov/cuu/Constants/definitions.html) and five values
- NIST Special Publication 811, [Appendix B.8](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8)
- StrykerJS, [Supported mutators](https://stryker-mutator.io/docs/mutation-testing-elements/supported-mutators/)
- US National Weather Service, [text beside the chart](https://www.weather.gov/safety/cold-wind-chill-chart)

## Made for this project

The replies of a language model in `study/` are word for word as they came from claude-opus-5-6, and are offered under CC BY 4.0 as far as such
text can carry a licence at all.
