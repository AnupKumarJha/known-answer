# Other people's work in this project

Published numbers and where they come from are in [data/SOURCES.md](data/SOURCES.md). This page is about code and fonts.

## Rewritten here: the Mersenne Twister

The seeding and the generator in `src/core/random.ts` follow the authors' C code closely enough that its notice belongs here. The Python part uses
the generator that comes with Python. Source: http://www.math.sci.hiroshima-u.ac.jp/m-mat/MT/MT2002/CODES/mt19937ar.c

> Copyright (C) 1997 - 2002, Makoto Matsumoto and Takuji Nishimura, All rights reserved.
>
> Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
>
> 1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
> 2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the
>    documentation and/or other materials provided with the distribution.
> 3. The names of its contributors may not be used to endorse or promote products derived from this software without specific prior written
>    permission.
>
> THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
> TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
> CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
> PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
> LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
> SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Used as they are

| what | where | licence | copyright |
|---|---|---|---|
| [esbuild](https://github.com/evanw/esbuild) | the command line | MIT | 2020 Evan Wallace |
| [@babel/parser](https://github.com/babel/babel) | the command line and the Proof page | MIT | 2012-2014 various contributors |
| [Preact](https://github.com/preactjs/preact) | the site | MIT | 2015-present Jason Miller |
| [STIX Two Text](https://github.com/stipub/stixfonts) | the site | SIL Open Font License 1.1 | 2001-2021 The STIX Fonts Project Authors |
| [Courier Prime](https://github.com/quoteunquoteapps/CourierPrime) | the site | SIL Open Font License 1.1 | 2015 The Courier Prime Project Authors |

Installed by npm with their own licence files. The tools used to build and test are listed in `package.json` and are not shipped.

## Compared with, not used

The kinds of mistake were named beside those of [StrykerJS](https://stryker-mutator.io/) (Apache-2.0). No code was taken from it.
The scripts `scripts/cross-check-numbers.*` ask [SciPy](https://scipy.org/) (BSD-3-Clause) when somebody runs them; it is not installed with this project.
